/**
 * The world's only transition rule: Conway's Life (B3/S23) on a torus.
 *
 * A cell is born with exactly 3 live neighbours and survives with 2 or 3.
 * The eight-cell Moore neighbourhood wraps at every edge. There is no
 * randomness and no special case: identical input always gives identical output.
 *
 * An optional boundary changes only which cells count as neighbours, never the
 * birth/survival rule itself:
 * - wall: the region and the outside cannot see each other; a neighbour across
 *   the edge counts as empty, in both directions.
 * - wrap: the region is its own small torus — a neighbour past one edge of the
 *   region is the cell at the opposite edge. The outside sees the region as empty.
 */

export interface Dims {
  readonly width: number;
  readonly height: number;
}

/** One byte per cell, row-major: 1 = live, 0 = empty. Treat arrays returned by the engine as read-only. */
export type Cells = Uint8Array;

export const RULE_ID = 'life-B3/S23-torus';

export function createCells(d: Dims): Cells {
  return new Uint8Array(d.width * d.height);
}

export type BoundaryMode = 'wall' | 'wrap';

/** An axis-aligned region, inclusive, inside the world (it does not cross the torus seam). */
export interface Boundary {
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;
  readonly mode: BoundaryMode;
}

export function step(a: Cells, d: Dims, boundary: Boundary | null = null): Cells {
  if (boundary) return stepBounded(a, d, boundary);
  const { width: W, height: H } = d;
  const b = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    const ym = ((y + H - 1) % H) * W;
    const y0 = y * W;
    const yp = ((y + 1) % H) * W;
    for (let x = 0; x < W; x++) {
      const xm = (x + W - 1) % W;
      const xp = (x + 1) % W;
      const n =
        a[ym + xm] + a[ym + x] + a[ym + xp] +
        a[y0 + xm] + a[y0 + xp] +
        a[yp + xm] + a[yp + x] + a[yp + xp];
      const i = y0 + x;
      b[i] = n === 3 || (n === 2 && a[i] === 1) ? 1 : 0;
    }
  }
  return b;
}

function stepBounded(a: Cells, d: Dims, bd: Boundary): Cells {
  const { width: W, height: H } = d;
  const { x0, y0, x1, y1, mode } = bd;
  const rw = x1 - x0 + 1;
  const rh = y1 - y0 + 1;
  const inside = (x: number, y: number) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
  const b = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const selfIn = inside(x, y);
      let n = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          let nx = x + dx;
          let ny = y + dy;
          if (selfIn) {
            if (!inside(nx, ny)) {
              if (mode === 'wall') continue;
              nx = x0 + ((((nx - x0) % rw) + rw) % rw);
              ny = y0 + ((((ny - y0) % rh) + rh) % rh);
            }
          } else {
            nx = (nx + W) % W;
            ny = (ny + H) % H;
            if (inside(nx, ny)) continue;
          }
          n += a[ny * W + nx];
        }
      }
      const i = y * W + x;
      b[i] = n === 3 || (n === 2 && a[i] === 1) ? 1 : 0;
    }
  }
  return b;
}

export function sameBoundary(p: Boundary | null, q: Boundary | null): boolean {
  if (!p || !q) return p === q;
  return p.x0 === q.x0 && p.y0 === q.y0 && p.x1 === q.x1 && p.y1 === q.y1 && p.mode === q.mode;
}

/** Flip each listed cell in place. Flipping the same cell twice is a no-op. */
export function toggleCells(a: Cells, indices: readonly number[]): void {
  for (const i of indices) a[i] ^= 1;
}

export function population(a: Cells): number {
  let n = 0;
  for (let i = 0; i < a.length; i++) n += a[i];
  return n;
}

export function equalCells(a: Cells, b: Cells): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}
