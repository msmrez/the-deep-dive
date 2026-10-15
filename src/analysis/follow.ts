import type { Cells, Dims } from '../sim/rules';

/**
 * Finding "the same structure" in the next state, for a camera that follows it.
 *
 * This is observation only: it reads cells and never writes them, and nothing in
 * the simulation depends on it. A structure is a cluster of live cells linked by
 * gaps of at most one empty cell (Chebyshev distance ≤ 2), so a glider's or an
 * oscillator's changing shape stays one cluster. All distances wrap on the torus.
 */

export interface Tracked {
  /** Centre of mass in world cells (0 ≤ x < width, 0 ≤ y < height). */
  readonly x: number;
  readonly y: number;
  readonly count: number;
  /** Distance from the centre to the farthest cell, in cells. */
  readonly radius: number;
}

export type Located = { found: true; at: Tracked } | { found: false; reason: 'gone' | 'merged' };

/** How far to look for a structure that moved since the last observation. */
export const SEARCH_RADIUS = 6;
/** How close the pointer must be to pick a structure to follow. */
export const PICK_RADIUS = 3;
export const MAX_CLUSTER = 160;
const LINK = 2;

function wrapDelta(d: number, size: number): number {
  return d - size * Math.round(d / size);
}

/**
 * The cluster nearest `near`, within `radius` cells. `merged` means the cluster
 * grew past MAX_CLUSTER, which is when "the same structure" stops being meaningful.
 */
export function locate(cells: Cells, d: Dims, near: { x: number; y: number }, radius = SEARCH_RADIUS): Located {
  const { width: W, height: H } = d;
  let start = -1;
  let best = Infinity;
  const cx = Math.round(near.x);
  const cy = Math.round(near.y);
  const reach = Math.ceil(radius);
  for (let dy = -reach; dy <= reach; dy++) {
    for (let dx = -reach; dx <= reach; dx++) {
      const x = (((cx + dx) % W) + W) % W;
      const y = (((cy + dy) % H) + H) % H;
      if (!cells[y * W + x]) continue;
      const ex = wrapDelta(x + 0.5 - near.x, W);
      const ey = wrapDelta(y + 0.5 - near.y, H);
      const dist = ex * ex + ey * ey;
      if (dist <= radius * radius && dist < best) {
        best = dist;
        start = y * W + x;
      }
    }
  }
  if (start < 0) return { found: false, reason: 'gone' };

  // Breadth-first over linked cells, keeping unwrapped offsets so a cluster
  // straddling the torus seam still has a sensible centre.
  const sx = start % W;
  const sy = (start - sx) / W;
  const offset = new Map<number, [number, number]>([[start, [0, 0]]]);
  const queue = [start];
  for (let q = 0; q < queue.length; q++) {
    const i = queue[q];
    const [ox, oy] = offset.get(i)!;
    const x = i % W;
    const y = (i - x) / W;
    for (let dy = -LINK; dy <= LINK; dy++) {
      for (let dx = -LINK; dx <= LINK; dx++) {
        const nx = (x + dx + W) % W;
        const ny = (y + dy + H) % H;
        const n = ny * W + nx;
        if (!cells[n] || offset.has(n)) continue;
        offset.set(n, [ox + dx, oy + dy]);
        if (offset.size > MAX_CLUSTER) return { found: false, reason: 'merged' };
        queue.push(n);
      }
    }
  }

  let mx = 0;
  let my = 0;
  for (const [ox, oy] of offset.values()) {
    mx += ox;
    my += oy;
  }
  mx /= offset.size;
  my /= offset.size;
  let extent = 0;
  for (const [ox, oy] of offset.values()) extent = Math.max(extent, Math.hypot(ox - mx, oy - my));
  return {
    found: true,
    at: {
      x: (((sx + 0.5 + mx) % W) + W) % W,
      y: (((sy + 0.5 + my) % H) + H) % H,
      count: offset.size,
      radius: extent,
    },
  };
}

/** How much larger than its usual size a cluster may get before we call it a merge. */
const MERGE_FACTOR = 1.5;
/** Coast through a merge for at most this many steps before giving up. */
export const MAX_COAST = 40;

/**
 * Follows one structure over time. It keeps a velocity estimate from shape-stable
 * observations and looks where the structure should be next. While it is briefly
 * merged with something else (a near miss), it coasts on that estimate instead of
 * jumping to the merged blob's centre, so a passing glider isn't swapped for a
 * bystander. Pure: same observations in, same answers out.
 */
export class Follower {
  private vx = 0;
  private vy = 0;
  private usual: number;
  private coastSteps = 0;

  constructor(
    public at: Tracked,
    private readonly d: Dims,
  ) {
    this.usual = at.count;
  }

  /** True while it is merged with something and the position is an estimate. */
  get coasting(): boolean {
    return this.coastSteps > 0;
  }

  /** Observe the structure `steps` updates after the last observation. */
  update(cells: Cells, steps: number): Located {
    if (steps <= 0 || steps > 16) {
      // Rewound or jumped: forget the motion estimate and look where it was.
      this.vx = 0;
      this.vy = 0;
      this.coastSteps = 0;
      const r = locate(cells, this.d, this.at);
      if (r.found) {
        this.at = r.at;
        this.usual = r.at.count;
      }
      return r;
    }
    const { width: W, height: H } = this.d;
    const predicted = {
      x: (((this.at.x + this.vx * steps) % W) + W) % W,
      y: (((this.at.y + this.vy * steps) % H) + H) % H,
    };
    const r = locate(cells, this.d, predicted);
    if (!r.found) return r;
    if (r.at.count > this.usual * MERGE_FACTOR) {
      this.coastSteps += steps;
      if (this.coastSteps > MAX_COAST) return { found: false, reason: 'merged' };
      this.at = { ...this.at, x: predicted.x, y: predicted.y };
      return { found: true, at: this.at };
    }
    // Only same-shape observations sample velocity: a shape change moves the centre without motion.
    if (r.at.count === this.at.count && this.coastSteps === 0) {
      const k = 0.4;
      this.vx = (1 - k) * this.vx + (k * wrapDelta(r.at.x - this.at.x, W)) / steps;
      this.vy = (1 - k) * this.vy + (k * wrapDelta(r.at.y - this.at.y, H)) / steps;
    }
    this.coastSteps = 0;
    this.usual = r.at.count;
    this.at = r.at;
    return r;
  }
}
