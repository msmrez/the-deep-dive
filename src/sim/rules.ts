/**
 * The world's only transition rule: Conway's Life (B3/S23) on a torus.
 *
 * A cell is born with exactly 3 live neighbours and survives with 2 or 3.
 * The eight-cell Moore neighbourhood wraps at every edge. There is no
 * randomness and no special case: identical input always gives identical output.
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

export function step(a: Cells, d: Dims): Cells {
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
