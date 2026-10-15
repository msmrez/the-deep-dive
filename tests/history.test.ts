import { describe, expect, it } from 'vitest';
import { History } from '../src/history/history';
import { equalCells, step, toggleCells } from '../src/sim/rules';
import { initialCells, WORLD } from '../src/sim/world';

/** Straightforward reference: replay from the seed with no caches at all. */
function reference(seed: Uint8Array, ivs: Map<number, number[]>, t: number) {
  let a = seed.slice();
  toggleCells(a, ivs.get(0) ?? []);
  for (let s = 1; s <= t; s++) {
    a = step(a, WORLD);
    toggleCells(a, ivs.get(s) ?? []);
  }
  return a;
}

describe('History', () => {
  it('matches a cache-free replay at every time, in any query order', () => {
    const h = new History(initialCells(), WORLD);
    h.toggleAt(0, 10, [100, 101, 102]);
    h.toggleAt(0, 70, [3000]);
    const ivs = h.threads[0].interventions;
    for (const t of [150, 3, 64, 65, 200, 0, 71, 70, 33]) {
      expect(equalCells(h.stateAt(0, t), reference(initialCells(), ivs, t))).toBe(true);
    }
  });

  it('is deterministic: identical interventions give identical states', () => {
    const a = new History(initialCells(), WORLD);
    const b = new History(initialCells(), WORLD);
    for (const h of [a, b]) {
      h.toggleAt(0, 5, [1234, 1235, 1236]);
      h.toggleAt(0, 40, [400]);
    }
    for (let t = 0; t <= 300; t += 17) expect(equalCells(a.stateAt(0, t), b.stateAt(0, t))).toBe(true);
  });

  it('cancels an intervention toggled twice', () => {
    const h = new History(initialCells(), WORLD);
    const before = h.stateAt(0, 50).slice();
    h.toggleAt(0, 20, [180, 181, 182]);
    expect(equalCells(h.stateAt(0, 50), before)).toBe(false);
    h.toggleAt(0, 20, [180, 181, 182]);
    expect(equalCells(h.stateAt(0, 50), before)).toBe(true);
    expect(h.threads[0].interventions.size).toBe(0);
  });

  it('forks when the past is changed, leaving the original future intact', () => {
    const h = new History(initialCells(), WORLD);
    h.reach(0, 200);
    const original = h.stateAt(0, 200).slice();
    const { thread, forked } = h.intervene(0, 50, [3650]);
    expect(forked).toBe(true);
    expect(thread).toBe(1);
    expect(h.threads[1]).toMatchObject({ name: 'b', parent: 0, forkT: 50 });
    expect(equalCells(h.stateAt(0, 200), original)).toBe(true);
    expect(equalCells(h.stateAt(1, 49), h.stateAt(0, 49))).toBe(true);
    expect(equalCells(h.stateAt(1, 50), h.stateAt(0, 50))).toBe(false);
  });

  it('records rather than forks at the frontier', () => {
    const h = new History(initialCells(), WORLD);
    h.reach(0, 30);
    expect(h.intervene(0, 30, [10])).toEqual({ thread: 0, forked: false });
    expect(h.threads).toHaveLength(1);
  });

  it('rewrites the current future once the thread limit is reached', () => {
    const h = new History(initialCells(), WORLD, { snapEvery: 8, maxThreads: 2, maxTime: 1000 });
    h.reach(0, 100);
    h.intervene(0, 10, [10]);
    h.reach(1, 100);
    h.toggleAt(1, 90, [20]);
    const r = h.intervene(1, 40, [30]);
    expect(r).toEqual({ thread: 1, forked: false });
    expect(h.threads[1].maxT).toBe(40);
    expect(h.threads[1].interventions.has(90)).toBe(false);
  });

  it('reports the cells that differ between two threads', () => {
    const h = new History(initialCells(), WORLD);
    h.reach(0, 10);
    h.intervene(0, 5, [WORLD.width * 2 + 2]);
    const d = h.diff(1, 0, 5);
    expect(d.count).toBe(1);
    expect(d.onlyA).toEqual([WORLD.width * 2 + 2]);
    expect(d.box).toEqual([2, 2, 2, 2]);
    expect(h.diff(0, 0, 80).count).toBe(0);
  });

  it('round-trips through serialization to the same states', () => {
    const h = new History(initialCells(), WORLD);
    h.reach(0, 120);
    h.intervene(0, 30, [700, 701]);
    h.reach(1, 120);
    const r = History.restore(initialCells(), WORLD, JSON.parse(JSON.stringify(h.serialize())));
    expect(r.threads.map((t) => t.name)).toEqual(['a', 'b']);
    for (const i of [0, 1]) expect(equalCells(r.stateAt(i, 120), h.stateAt(i, 120))).toBe(true);
  });
});
