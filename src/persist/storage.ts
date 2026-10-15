import type { SerializedThread } from '../history/history';
import type { Dims } from '../sim/rules';

/**
 * Experiments kept on this device. An entry holds what is needed to rebuild every
 * thread exactly: model version, rule, seed id, dimensions and the interventions.
 * No states are stored.
 */

export interface KeptExperiment {
  format: 1;
  modelVersion: number;
  rule: string;
  seedId: string;
  dims: Dims;
  savedAt: string;
  current: { thread: number; t: number };
  threads: SerializedThread[];
}

export interface Model {
  modelVersion: number;
  /** Older versions this model replays identically. */
  readable: readonly number[];
  rule: string;
  seedId: string;
  dims: Dims;
}

const KEY = 'unwritten.kept';
export const MAX_KEPT = 24;

export function listKept(): KeptExperiment[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as KeptExperiment[]) : [];
  } catch {
    return [];
  }
}

/** Returns false when the browser refuses storage (private mode, blocked site data). */
export function keep(entry: KeptExperiment): boolean {
  const all = [entry, ...listKept()].slice(0, MAX_KEPT);
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
    return true;
  } catch {
    return false;
  }
}

export function compatibility(e: KeptExperiment, m: Model): { ok: true } | { ok: false; reason: string } {
  if (e.format !== 1) return { ok: false, reason: 'unknown save format' };
  if (!m.readable.includes(e.modelVersion) || e.rule !== m.rule || e.seedId !== m.seedId) {
    return { ok: false, reason: `made with world v${e.modelVersion}; this is v${m.modelVersion} — it can't replay exactly` };
  }
  if (e.dims.width !== m.dims.width || e.dims.height !== m.dims.height) {
    return { ok: false, reason: 'different world size' };
  }
  return { ok: true };
}
