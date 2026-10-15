import { describe, expect, it } from 'vitest';
import { Follower, locate } from '../src/analysis/follow';
import { createCells, equalCells, step } from '../src/sim/rules';
import { initialCells, WORLD } from '../src/sim/world';

const W = WORLD.width;
const H = WORLD.height;
const wrap = (d: number, size: number) => d - size * Math.round(d / size);

describe('follow', () => {
  it('tracks a lone glider across the world, step by step, including over the seam', () => {
    let a = createCells(WORLD);
    for (const [x, y] of [[21, 10], [22, 11], [20, 12], [21, 12], [22, 12]]) a[y * W + x] = 1;
    // The south-east glider starts in the box (20..22, 10..12).
    let r = locate(a, WORLD, { x: 21.5, y: 11.5 });
    expect(r.found).toBe(true);
    if (!r.found) return;
    const start = r.at;
    expect(start.count).toBe(5);
    let at = start;
    for (let t = 1; t <= 400; t++) {
      a = step(a, WORLD);
      r = locate(a, WORLD, at);
      expect(r.found).toBe(true);
      if (!r.found) return;
      expect(r.at.count).toBe(5);
      at = r.at;
      if (t % 4 === 0) {
        // One cell diagonally every 4 steps, wrapping around the 120 × 60 torus.
        expect(Math.abs(wrap(at.x - (start.x + t / 4), W))).toBeLessThan(0.01);
        expect(Math.abs(wrap(at.y - (start.y + t / 4), H))).toBeLessThan(0.01);
      }
    }
  });

  it('stays with the glider through its near miss with the beehive, not the bystander', () => {
    let a = initialCells();
    const first = locate(a, WORLD, { x: 21.5, y: 11.5 });
    if (!first.found) throw new Error('no glider');
    const f = new Follower(first.at, WORLD);
    let sawMerge = false;
    for (let t = 1; t <= 300; t++) {
      a = step(a, WORLD);
      expect(f.update(a, 1).found).toBe(true);
      if (f.coasting) {
        expect(t).toBeGreaterThan(255);
        expect(t).toBeLessThan(275);
        sawMerge = true;
      }
    }
    expect(sawMerge).toBe(true);
    // Where the glider is at t 300 (a cell every 4 steps), not the beehive at (92, 15.5).
    expect(f.at.count).toBe(5);
    expect(Math.abs(wrap(f.at.x - (first.at.x + 75), W))).toBeLessThan(0.5);
    expect(Math.abs(wrap(f.at.y - (first.at.y + 75), H))).toBeLessThan(0.5);
  });

  it('forgets its motion when time jumps, and finds the structure where it is', () => {
    let a = createCells(WORLD);
    for (const [x, y] of [[21, 10], [22, 11], [20, 12], [21, 12], [22, 12]]) a[y * W + x] = 1;
    const first = locate(a, WORLD, { x: 21.5, y: 11.5 });
    if (!first.found) throw new Error('no glider');
    const f = new Follower(first.at, WORLD);
    for (let t = 0; t < 12; t++) {
      a = step(a, WORLD);
      f.update(a, 1);
    }
    expect(f.update(a, -12)).toMatchObject({ found: true, at: { count: 5 } });
  });

  it('only picks within the given radius', () => {
    const a = initialCells();
    // (36, 19) is about 5.8 cells from the toad's nearest cell.
    expect(locate(a, WORLD, { x: 36.5, y: 19.5 }).found).toBe(true);
    expect(locate(a, WORLD, { x: 36.5, y: 19.5 }, 3)).toEqual({ found: false, reason: 'gone' });
  });

  it('does not change the cells it reads', () => {
    const a = initialCells();
    const copy = a.slice();
    locate(a, WORLD, { x: 60, y: 30 });
    expect(equalCells(a, copy)).toBe(true);
  });

  it('reports a structure that stopped existing', () => {
    const a = createCells(WORLD);
    a[30 * W + 60] = 1;
    expect(locate(a, WORLD, { x: 60.5, y: 30.5 }).found).toBe(true);
    expect(locate(step(a, WORLD), WORLD, { x: 60.5, y: 30.5 })).toEqual({ found: false, reason: 'gone' });
  });

  it('reports a structure that merged into something too large to call the same', () => {
    const a = createCells(WORLD);
    for (let y = 10; y < 30; y++) for (let x = 10; x < 30; x++) if ((x + y) % 2 === 0) a[y * W + x] = 1;
    expect(locate(a, WORLD, { x: 20, y: 20 })).toEqual({ found: false, reason: 'merged' });
  });

  it('keeps one cluster for a structure split across the seam', () => {
    const a = createCells(WORLD);
    for (const x of [W - 1, 0]) for (const y of [5, 6]) a[y * W + x] = 1;
    const r = locate(a, WORLD, { x: 0.2, y: 6 });
    expect(r).toMatchObject({ found: true, at: { count: 4, x: 0, y: 6 } });
  });
});
