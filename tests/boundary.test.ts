import { describe, expect, it } from 'vitest';
import { History } from '../src/history/history';
import { createCells, equalCells, population, step, toggleCells, type Boundary, type Dims } from '../src/sim/rules';
import { initialCells, WORLD } from '../src/sim/world';

const D: Dims = { width: 24, height: 20 };

function cells(points: Array<[number, number]>, d: Dims = D) {
  const a = createCells(d);
  for (const [x, y] of points) a[y * d.width + x] = 1;
  return a;
}

function run(a: Uint8Array, n: number, b: Boundary | null, d: Dims = D) {
  for (let i = 0; i < n; i++) a = step(a, d, b);
  return a;
}

const live = (a: Uint8Array, x: number, y: number, d: Dims = D) => a[y * d.width + x] === 1;

describe('wall', () => {
  const wall: Boundary = { x0: 8, y0: 6, x1: 15, y1: 13, mode: 'wall' };

  it('splits a block that straddles it, so both halves die', () => {
    const block = cells([[7, 8], [8, 8], [7, 9], [8, 9]]);
    expect(equalCells(step(block, D), block)).toBe(true);
    expect(population(step(block, D, wall))).toBe(0);
  });

  it('stops the outside from seeing in', () => {
    // A vertical bar just inside the left edge would give (7, 9) three neighbours.
    const bar = cells([[8, 8], [8, 9], [8, 10]]);
    expect(live(step(bar, D), 7, 9)).toBe(true);
    expect(live(step(bar, D, wall), 7, 9)).toBe(false);
  });

  it('stops the inside from seeing out', () => {
    const bar = cells([[7, 8], [7, 9], [7, 10]]);
    expect(live(step(bar, D), 8, 9)).toBe(true);
    expect(live(step(bar, D, wall), 8, 9)).toBe(false);
  });

  it('leaves structures away from the edge exactly as without it', () => {
    const blinker = cells([[11, 9], [12, 9], [13, 9], [2, 2], [3, 2], [2, 3], [3, 3]]);
    expect(equalCells(run(blinker, 7, wall), run(blinker, 7, null))).toBe(true);
  });
});

describe('wrap', () => {
  const wrap: Boundary = { x0: 4, y0: 4, x1: 11, y1: 11, mode: 'wrap' };

  it('makes the region a small torus: a glider laps an 8 × 8 region in 32 steps', () => {
    const g = cells([[5, 4], [6, 5], [4, 6], [5, 6], [6, 6]]);
    const lapped = run(g, 32, wrap);
    expect(equalCells(lapped, g)).toBe(true);
    expect(equalCells(run(g, 32, null), g)).toBe(false);
  });

  it('never lets anything leave the region', () => {
    const g = cells([[5, 4], [6, 5], [4, 6], [5, 6], [6, 6]]);
    let a = g;
    for (let i = 0; i < 64; i++) {
      a = step(a, D, wrap);
      for (let y = 0; y < D.height; y++) {
        for (let x = 0; x < D.width; x++) {
          if (a[y * D.width + x]) {
            expect(x >= 4 && x <= 11 && y >= 4 && y <= 11).toBe(true);
          }
        }
      }
    }
  });

  it('is seen from outside as empty', () => {
    const bar = cells([[4, 8], [4, 9], [4, 10]]);
    expect(live(step(bar, D, wrap), 3, 9)).toBe(false);
  });
});

describe('boundaries in history', () => {
  const wall: Boundary = { x0: 50, y0: 20, x1: 70, y1: 40, mode: 'wall' };

  /** Cache-free reference: B(t) governs the step t → t+1. */
  function reference(h: History, i: number, t: number) {
    const th = h.threads[i];
    let a = h.seed.slice();
    toggleCells(a, th.interventions.get(0) ?? []);
    for (let s = 1; s <= t; s++) {
      a = step(a, WORLD, h.boundaryAt(i, s - 1));
      toggleCells(a, th.interventions.get(s) ?? []);
    }
    return a;
  }

  it('takes effect from the next step, not the current one', () => {
    const h = new History(initialCells(), WORLD);
    const before = h.stateAt(0, 10).slice();
    h.bound(0, 10, wall);
    expect(equalCells(h.stateAt(0, 10), before)).toBe(true);
    expect(h.boundaryAt(0, 9)).toBeNull();
    expect(h.boundaryAt(0, 10)).toEqual(wall);
  });

  it('matches a cache-free replay with boundaries set and removed', () => {
    const h = new History(initialCells(), WORLD);
    h.bound(0, 5, wall);
    h.toggleAt(0, 7, [30 * WORLD.width + 59, 30 * WORLD.width + 60, 30 * WORLD.width + 61]);
    h.bound(0, 40, { ...wall, mode: 'wrap' });
    h.bound(0, 90, null);
    for (const t of [100, 3, 41, 64, 39, 6, 91, 0]) {
      expect(equalCells(h.stateAt(0, t), reference(h, 0, t))).toBe(true);
    }
  });

  it('changes what happens only where the edges matter', () => {
    const h = new History(initialCells(), WORLD);
    h.reach(0, 40);
    // Roomy region around the blinker: its edges never touch it, so nothing changes.
    const roomy = h.bound(0, 0, { x0: 55, y0: 26, x1: 65, y1: 34, mode: 'wrap' });
    expect(roomy.forked).toBe(true);
    expect(h.diff(roomy.thread, 0, 40).count).toBe(0);
    // A 3 × 3 world: every cell neighbours every other, and the blinker cannot survive.
    const tight = h.bound(0, 0, { x0: 59, y0: 29, x1: 61, y1: 31, mode: 'wrap' });
    expect(tight.forked).toBe(true);
    expect(h.diff(tight.thread, 0, 5).count).toBeGreaterThan(0);
  });

  it('forks when set in the past, and undoes exactly', () => {
    const h = new History(initialCells(), WORLD);
    h.reach(0, 100);
    const r = h.bound(0, 30, wall);
    expect(r).toMatchObject({ thread: 1, forked: true, previous: { recorded: false } });
    expect(h.threads[0].boundaries.size).toBe(0);
    h.setBoundaryEvent(1, 30, r.previous);
    expect(h.threads[1].boundaries.size).toBe(0);
    expect(equalCells(h.stateAt(1, 100), h.stateAt(0, 100))).toBe(true);
  });

  it('does not record a boundary that changes nothing', () => {
    const h = new History(initialCells(), WORLD);
    h.bound(0, 0, null);
    expect(h.threads[0].boundaries.size).toBe(0);
    h.bound(0, 0, wall);
    h.bound(0, 0, wall);
    expect(h.threads[0].boundaries.size).toBe(1);
  });

  it('round-trips through serialization, and reads saves made before boundaries', () => {
    const h = new History(initialCells(), WORLD);
    h.bound(0, 12, wall);
    h.reach(0, 150);
    const saved = JSON.parse(JSON.stringify(h.serialize()));
    const r = History.restore(initialCells(), WORLD, saved);
    expect(equalCells(r.stateAt(0, 150), h.stateAt(0, 150))).toBe(true);

    const v1 = saved.map(({ boundaries: _omit, ...rest }: Record<string, unknown>) => rest);
    const old = History.restore(initialCells(), WORLD, v1);
    expect(old.threads[0].boundaries.size).toBe(0);
    expect(equalCells(old.stateAt(0, 150), new History(initialCells(), WORLD).stateAt(0, 150))).toBe(true);
  });
});
