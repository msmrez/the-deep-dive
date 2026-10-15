# The Unwritten — decisions

The README is the brief. This file records what has been decided against it, and why.
Change a decision by editing it here in the same change that changes the code.

Design canvas (all screens, private until shared): https://claude.ai/artifact/MqE42qn7QtxxHCzz7v2tqY

## 1. Computational model

| Decision | Detail |
| --- | --- |
| Model | Two-dimensional cellular automaton: **Conway's Life, B3/S23**. |
| Neighbourhood | Moore (8 cells), wrapping on a **torus**. No hidden walls. |
| World | **120 × 60** cells (`src/sim/world.ts`, `WORLD`). |
| Randomness | None. The initial world is a fixed layout (`SEED_ID = 'quiet-six'`). |
| Versioning | `MODEL_VERSION = 1`. Bump it when the rule, size or initial world changes; saves record it. |

**Why Life and not a reversible lattice gas (the README's option B).** Life's
universality has a published, defensible basis (Berlekamp–Conway–Guy 1982; Rendell's
explicit Turing machine, 2000s), and its vocabulary of travellers, oscillators and still
lifes is easy to discover without instruction. A reversible model (e.g. Critters/BBM)
would give exact rewind for free, but branching here comes from replay instead, so
reversibility isn't needed. Its structures are also harder to read at a glance.

**Honesty.** The interface never claims Turing completeness. Universality is a property
of the rule; a 120 × 60 torus with a 4,000-step limit is finite and does not compute
without bound. Describe the product as an emergent computational sandbox whose rule is
known to be universal.

**The initial world.** Mostly empty, with six structures: two gliders on different
diagonals, a blinker, a beehive, a block and a toad. The gliders eventually hit other
structures; nothing is scripted.

## 2. Causal gardening (history model)

- A **thread** is the seed plus a list of interventions keyed by time.
  `state(0) = seed ⊕ I(0)`, `state(t) = step(state(t−1)) ⊕ I(t)`, where ⊕ flips the listed cells.
- States are **derived, never authoritative**. Snapshots every 32 steps and a small
  window of recent states are caches only; clearing them never changes a result.
- **Changing the present** records an intervention. **Changing the past** (time < the
  thread's furthest point) automatically **forks a new thread** at that time and
  compares it with the one it came from. This is the core mechanic: rewind, change one
  thing, watch both.
- At the thread limit, changing the past **rewrites the current thread's future** instead.
- Compare mode advances both threads together, locked to the same time. Differences are
  hatched and outlined in amber. Cells live only in the current thread get an amber
  **square**; cells live only in the compared thread get an amber **ring**. Shape, not
  colour alone, carries the meaning.
- **Copying a region** stores the cells; placing it becomes an ordinary intervention that
  flips only the cells that differ. Copies obey the same rules as everything else.
- Undo flips the same cells again at the same time (the merge is an XOR, so it cancels).

Limits: 6 threads, 4,000 steps per thread, 24 kept experiments.

## 3. Interaction

- No tutorial and no achievements. One optional overlay (`?`) lists every control.
- Click flips a cell; drag pans; wheel or +/− zooms; S select, D copy, B branch,
  C compare, Z undo, K keep, O kept, R back to the start, space play/pause, `.` `,` step,
  `[` `]` speed.
- The simulation steps at a fixed rate (4/8/16/30 per second) via an accumulator,
  independent of frame rate. Rendering never feeds back into state.
- With reduced motion, it starts paused at the slowest speed.
- Phones start zoomed so the world fills the height; you drag sideways to explore.

## 4. Visual language

- Ground `#050608`. Live cells: a cool-white point `#E8F1F4` with a faint cyan halo. Lattice `#1C252D`.
- Recent past: dim blue `#4A6A8A`, fading over 2 steps.
- **Amber `#E0A458` means cause**: your interventions, and divergence between threads. Nothing else uses it.
- Threads: fine lines. The current one is bright, the compared one amber. Diamonds mark interventions.
- Type: IBM Plex Mono 300/400; numbers only where they are data.
- No gradients, bloom, neon or emoji.

## 5. Persistence

`localStorage['unwritten.kept']` holds up to 24 entries:
`{format, modelVersion, rule, seedId, dims, savedAt, current, threads[]}`. No states are
stored. On load, a different model version, rule, seed or size is refused with a plain
reason ("made with world v0 … can't replay exactly") rather than replayed wrongly.

## 6. Code boundaries

| Area | Path | Notes |
| --- | --- | --- |
| Rule | `src/sim/rules.ts` | Pure functions only. |
| World and version | `src/sim/world.ts` | |
| History, branching, diff | `src/history/history.ts` | No DOM. |
| Rendering | `src/render/renderer.ts` | Reads state only. |
| Input, controls, loop | `src/app/app.ts` | |
| Saving | `src/persist/storage.ts` | |
| Tests | `tests/` | Rule behaviour, determinism, cache equivalence, forking, serialization. |

Stack: TypeScript, Vite, Canvas 2D, Vitest. No framework, no worker yet: one step of
7,200 cells costs well under a millisecond.

## Not built yet

- Isolation with explicit boundary modes (wall / wrap / open). Designed on the canvas,
  not implemented. Selection currently exists only for copying.
- Following a moving structure; sound; an optional seed picker.
- Bookmarks on a thread (kept experiments cover the whole set of threads instead).
- First-time-visitor testing (README §8). Not done; it's the next real validation.
