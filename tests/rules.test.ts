import { describe, expect, it } from 'vitest';
import { createCells, equalCells, population, step, type Dims } from '../src/sim/rules';

const D: Dims = { width: 16, height: 12 };

function cells(points: Array<[number, number]>, d: Dims = D) {
  const a = createCells(d);
  for (const [x, y] of points) a[y * d.width + x] = 1;
  return a;
}

function run(a: Uint8Array, n: number, d: Dims = D) {
  for (let i = 0; i < n; i++) a = step(a, d);
  return a;
}

describe('B3/S23 on a torus', () => {
  it('keeps a block still', () => {
    const block = cells([[4, 4], [5, 4], [4, 5], [5, 5]]);
    expect(equalCells(step(block, D), block)).toBe(true);
  });

  it('oscillates a blinker with period 2', () => {
    const h = cells([[4, 4], [5, 4], [6, 4]]);
    const v = cells([[5, 3], [5, 4], [5, 5]]);
    expect(equalCells(step(h, D), v)).toBe(true);
    expect(equalCells(run(h, 2), h)).toBe(true);
  });

  it('moves a glider one cell diagonally every 4 steps', () => {
    const g = cells([[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]);
    const moved = cells([[2, 1], [3, 2], [1, 3], [2, 3], [3, 3]]);
    expect(equalCells(run(g, 4), moved)).toBe(true);
  });

  it('wraps around the edges', () => {
    const g = cells([[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]);
    // A full lap: lcm(16, 12) = 48 cells diagonally, 4 steps each.
    expect(equalCells(run(g, 48 * 4), g)).toBe(true);
    expect(population(run(g, 37))).toBe(5);
  });

  it('kills a lone cell', () => {
    expect(population(step(cells([[3, 3]]), D))).toBe(0);
  });

  it('does not mutate its input', () => {
    const a = cells([[4, 4], [5, 4], [6, 4]]);
    const copy = a.slice();
    step(a, D);
    expect(equalCells(a, copy)).toBe(true);
  });
});
