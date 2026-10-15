import { step, toggleCells, type Cells, type Dims } from '../sim/rules';

/**
 * Experiment history: threads of time made of a seed plus recorded interventions.
 *
 * A thread's state at time t is fully determined by the seed and the interventions
 * with time <= t, so states are never stored for their own sake. Snapshots every
 * `snapEvery` steps and a few recent states are cached purely to make replay cheap;
 * dropping every cache never changes a result.
 *
 * An intervention at time t is applied after the step that produces t:
 *   state(0) = seed ⊕ I(0),  state(t) = step(state(t-1)) ⊕ I(t)
 * where ⊕ flips the listed cells.
 */

export interface Thread {
  readonly id: number;
  readonly name: string;
  /** Index of the thread this one forked from, or -1. */
  readonly parent: number;
  readonly forkT: number;
  /** Furthest time this thread has been run to. */
  maxT: number;
  readonly interventions: Map<number, number[]>;
}

export interface HistoryLimits {
  readonly snapEvery: number;
  readonly maxThreads: number;
  readonly maxTime: number;
}

export const DEFAULT_LIMITS: HistoryLimits = { snapEvery: 32, maxThreads: 6, maxTime: 4000 };

export interface Diff {
  /** Cells live in the first thread only. */
  readonly onlyA: number[];
  /** Cells live in the second thread only. */
  readonly onlyB: number[];
  readonly count: number;
  /** Bounding box [x0, y0, x1, y1] of all differing cells, or null when identical. */
  readonly box: readonly [number, number, number, number] | null;
}

export interface SerializedThread {
  name: string;
  parent: number;
  forkT: number;
  maxT: number;
  interventions: Array<[number, number[]]>;
}

interface Cache {
  snaps: Map<number, Cells>;
  recent: Map<number, Cells>;
}

const NAMES = 'abcdefghijklmnopqrstuvwxyz';
const RECENT_WINDOW = 4;

export class History {
  readonly threads: Thread[] = [];
  private readonly caches = new Map<number, Cache>();
  private nextId = 0;

  constructor(
    readonly seed: Cells,
    readonly dims: Dims,
    readonly limits: HistoryLimits = DEFAULT_LIMITS,
  ) {
    this.addThread(-1, 0, 0, new Map());
  }

  get canFork(): boolean {
    return this.threads.length < this.limits.maxThreads;
  }

  stateAt(index: number, time: number): Cells {
    const th = this.threads[index];
    const cache = this.caches.get(th.id)!;
    const t = Math.max(0, Math.min(time, this.limits.maxTime));
    const hit = cache.recent.get(t);
    if (hit) return hit;

    const every = this.limits.snapEvery;
    let k = t - (t % every);
    while (k > 0 && !cache.snaps.has(k)) k -= every;
    let a: Cells;
    if (k === 0) {
      let s0 = cache.snaps.get(0);
      if (!s0) {
        s0 = this.seed.slice();
        toggleCells(s0, th.interventions.get(0) ?? []);
        cache.snaps.set(0, s0);
      }
      a = s0;
    } else {
      a = cache.snaps.get(k)!;
    }
    for (const [rt, ra] of cache.recent) {
      if (rt <= t && rt > k) {
        k = rt;
        a = ra;
      }
    }
    for (let s = k + 1; s <= t; s++) {
      a = step(a, this.dims);
      const iv = th.interventions.get(s);
      if (iv) toggleCells(a, iv);
      if (s % every === 0) cache.snaps.set(s, a);
    }
    cache.recent.set(t, a);
    for (const rt of [...cache.recent.keys()]) if (Math.abs(rt - t) > RECENT_WINDOW) cache.recent.delete(rt);
    return a;
  }

  /** Record that a thread has been run to time t. */
  reach(index: number, t: number): void {
    const th = this.threads[index];
    th.maxT = Math.max(th.maxT, Math.min(t, this.limits.maxTime));
  }

  /** New thread identical to `index` up to and including time t. Returns its index. */
  fork(index: number, t: number): number {
    if (!this.canFork) throw new Error('thread limit reached');
    const parent = this.threads[index];
    const interventions = new Map<number, number[]>();
    for (const [k, v] of parent.interventions) if (k <= t) interventions.set(k, v.slice());
    const child = this.addThread(index, t, t, interventions);
    const from = this.caches.get(parent.id)!;
    const to = this.caches.get(this.threads[child].id)!;
    for (const [k, v] of from.snaps) if (k <= t) to.snaps.set(k, v);
    return child;
  }

  /** Flip cells at time t on a thread, merging with what was already recorded there. */
  toggleAt(index: number, t: number, cells: readonly number[]): void {
    const th = this.threads[index];
    const merged = new Set(th.interventions.get(t) ?? []);
    for (const c of cells) {
      if (merged.has(c)) merged.delete(c);
      else merged.add(c);
    }
    if (merged.size) th.interventions.set(t, [...merged].sort((a, b) => a - b));
    else th.interventions.delete(t);
    this.invalidate(th.id, t);
  }

  /**
   * Causal gardening's core move. Changing the present just records the change.
   * Changing the past forks a new thread so the original future survives for
   * comparison; at the thread limit the current thread's future is rewritten instead.
   */
  intervene(index: number, t: number, cells: readonly number[]): { thread: number; forked: boolean } {
    let target = index;
    let forked = false;
    if (t < this.threads[index].maxT) {
      if (this.canFork) {
        target = this.fork(index, t);
        forked = true;
      } else {
        this.truncate(index, t);
      }
    }
    this.toggleAt(target, t, cells);
    return { thread: target, forked };
  }

  /** Forget a thread's future after time t. */
  truncate(index: number, t: number): void {
    const th = this.threads[index];
    for (const k of [...th.interventions.keys()]) if (k > t) th.interventions.delete(k);
    th.maxT = Math.min(th.maxT, t);
    this.invalidate(th.id, t + 1);
  }

  diff(a: number, b: number, t: number): Diff {
    const sa = this.stateAt(a, t);
    const sb = this.stateAt(b, t);
    const W = this.dims.width;
    const onlyA: number[] = [];
    const onlyB: number[] = [];
    let x0 = Infinity, y0 = Infinity, x1 = -1, y1 = -1;
    for (let i = 0; i < sa.length; i++) {
      if (sa[i] === sb[i]) continue;
      (sa[i] ? onlyA : onlyB).push(i);
      const x = i % W;
      const y = (i - x) / W;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
    return { onlyA, onlyB, count: onlyA.length + onlyB.length, box: x1 >= 0 ? [x0, y0, x1, y1] : null };
  }

  serialize(): SerializedThread[] {
    return this.threads.map((th) => ({
      name: th.name,
      parent: th.parent,
      forkT: th.forkT,
      maxT: th.maxT,
      interventions: [...th.interventions].map(([k, v]) => [k, v.slice()] as [number, number[]]),
    }));
  }

  static restore(seed: Cells, dims: Dims, threads: SerializedThread[], limits: HistoryLimits = DEFAULT_LIMITS): History {
    const h = new History(seed, dims, limits);
    h.threads.length = 0;
    h.caches.clear();
    h.nextId = 0;
    for (const s of threads.slice(0, limits.maxThreads)) {
      h.addThread(s.parent, s.forkT, s.maxT, new Map(s.interventions.map(([k, v]) => [k, v.slice()])));
    }
    if (!h.threads.length) h.addThread(-1, 0, 0, new Map());
    return h;
  }

  private addThread(parent: number, forkT: number, maxT: number, interventions: Map<number, number[]>): number {
    const id = this.nextId++;
    this.threads.push({ id, name: NAMES[this.threads.length] ?? `t${id}`, parent, forkT, maxT, interventions });
    this.caches.set(id, { snaps: new Map(), recent: new Map() });
    return this.threads.length - 1;
  }

  private invalidate(id: number, from: number): void {
    const cache = this.caches.get(id)!;
    for (const k of [...cache.snaps.keys()]) if (k >= from) cache.snaps.delete(k);
    cache.recent.clear();
  }
}
