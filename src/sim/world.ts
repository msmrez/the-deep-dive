import { createCells, type Cells, type Dims } from './rules';

/**
 * Bump when the rule, the dimensions or the initial world change: saved experiments record it.
 * v2 added region boundaries. A v1 save has none, so it replays identically under v2.
 */
export const MODEL_VERSION = 2;
export const READABLE_VERSIONS: readonly number[] = [1, 2];
export const SEED_ID = 'quiet-six';
export const WORLD: Dims = { width: 120, height: 60 };

type Shape = ReadonlyArray<readonly [number, number]>;

const GLIDER_SE: Shape = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]];
const GLIDER_NW: Shape = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 2]];
const BLINKER: Shape = [[0, 0], [1, 0], [2, 0]];
const BEEHIVE: Shape = [[1, 0], [2, 0], [0, 1], [3, 1], [1, 2], [2, 2]];
const BLOCK: Shape = [[0, 0], [1, 0], [0, 1], [1, 1]];
const TOAD: Shape = [[1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1]];

/**
 * The first session's world: a mostly empty field with six small structures.
 * Two travellers will eventually meet the still and pulsing ones; nothing is scripted.
 */
export function initialCells(d: Dims = WORLD): Cells {
  const a = createCells(d);
  const put = (x: number, y: number, shape: Shape) => {
    for (const [dx, dy] of shape) a[((y + dy) % d.height) * d.width + ((x + dx) % d.width)] = 1;
  };
  put(20, 10, GLIDER_SE);
  put(95, 45, GLIDER_NW);
  put(59, 30, BLINKER);
  put(90, 14, BEEHIVE);
  put(24, 44, BLOCK);
  put(40, 22, TOAD);
  return a;
}
