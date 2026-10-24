# The Unwritten — decisions

The brief is `THE-UNWRITTEN-BRIEF.md` in this folder. This file records what has been decided against it, and why.
Change a decision by editing it here in the same change that changes the code.

Design canvas (all screens, private until shared): https://claude.ai/artifact/MqE42qn7QtxxHCzz7v2tqY

## 1. Computational model

| Decision | Detail |
| --- | --- |
| Model | Two-dimensional cellular automaton: **Conway's Life, B3/S23**. |
| Neighbourhood | Moore (8 cells), wrapping on a **torus**. No hidden walls. |
| World | **120 × 60** cells (`src/sim/world.ts`, `WORLD`). |
| Randomness | None. The initial world is a fixed layout (`SEED_ID = 'quiet-six'`). |
| Boundaries | An optional rectangular region with a **wall** or **wrap** edge; see §2a. |
| Versioning | `MODEL_VERSION = 2` (v2 added boundaries). Bump it when the rule, size or initial world changes; saves record it. `READABLE_VERSIONS = [1, 2]`: a v1 save has no boundaries and replays identically. |

**Why Life and not a reversible lattice gas (the brief's option B).** Life's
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

## 2a. Region boundaries (isolation)

A boundary is part of a thread's recorded history, like an intervention. It is not a
view setting, and it changes only which cells count as neighbours, never the
birth/survival rule.

| Mode | Inside cells | Outside cells |
| --- | --- | --- |
| **wall** | A neighbour outside the region counts as empty. | A neighbour inside the region counts as empty. |
| **wrap** | The region is its own torus: past one edge is the opposite edge. | A neighbour inside the region counts as empty. |
| **open** | No boundary: removes it. Selecting a region alone only dims the surroundings. | — |

- **Timing:** a boundary set at time t governs the step from t to t+1, so the state
  shown at t is unchanged:
  `state(t) = step(state(t−1), B(t−1)) ⊕ I(t)`, where B(t) is the latest boundary event ≤ t.
- **One boundary per thread at a time.** Setting a new one replaces it; an event of
  `null` removes it. An event that wouldn't change what's in force isn't recorded.
- **Past changes fork**, exactly like interventions, so "the same experiment with a wall"
  can be compared with the original. Undo restores precisely what was recorded at that time.
- **Region:** an inclusive rectangle inside the world. It never crosses the torus seam
  (selection is clamped).
- **Visual:** the outside is dimmed. A wall is a solid cool-white frame labelled "wall".
  Wrap is a dashed cyan frame with paired ticks on opposite edges, labelled "wrap · edges
  join". Boundary events show on threads as amber squares (interventions are diamonds).
- **Controls:** a chip under the selection holds copy / wall / wrap / open. It also shows
  under an active boundary while paused, and hides while the world runs. W cycles
  wall → wrap → open.

**Why both directions are blocked.** Isolation has to mean the region's fate depends
only on what's inside it. A one-way wall would let the outside leak in, and that leak
is exactly what the player is trying to rule out.

## 2b. Following a structure (discovery analysis)

Following is **observation only**: `src/analysis/follow.ts` reads states and moves the
camera. Nothing in `src/sim` or `src/history` depends on it.

- **What counts as a structure:** live cells linked by gaps of at most one empty cell
  (Chebyshev distance ≤ 2), so a glider's or oscillator's changing shape stays one
  cluster. Distances wrap on the torus. Over 160 cells it is "merged": no longer
  meaningfully the same thing.
- **Picking:** F follows the cluster within 3 cells of the pointer, or the one under the
  selection (the region panel's "follow" button). Nothing near → "nothing there to follow".
- **Tracking:** each time the shown state changes, it looks within 6 cells of where the
  structure should be. Velocity is estimated only from same-size observations, because
  a shape change moves the centre without any motion.
- **Near misses:** if the cluster suddenly grows past 1.5× its usual size, the follower
  **coasts** on its estimate for up to 40 steps instead of jumping to the merged blob's
  centre. This is what keeps it on the glider when it brushes past the beehive at
  t ≈ 263 instead of swapping to the bystander. While coasting, the ring is dashed and
  the readout says "following · estimated".
- **Time jumps** (scrubbing, switching threads, stepping back): the estimate is
  discarded and it re-finds the structure near its last position.
- **Camera:** eases toward the structure, snaps when it crosses the world's seam, and
  always snaps with reduced motion. Dragging, arrow keys or F stops following.
- **Known limit:** the tracker uses whole-world geometry, not a wrap region's joined
  edges, so a structure crossing such an edge is usually lost. The message says only
  "lost it", never that the structure died.

## 2c. Sound

Optional and **off by default**. Turned on with the speaker button or M; the choice is
remembered on this device. Presentation only: `src/sound/sound.ts` never reads or
writes simulation state, and every sound comes from a real change, never from time
spent or progress. No loops and no reward sounds. All tones are quiet sines.

| Sound | Caused by | Form |
| --- | --- | --- |
| Activity | Each step that changes cells | A low pulse (196 Hz), gain logarithmic in the number of changed cells (capped low), panned toward where they changed. Pulses closer than 120 ms merge, so fast play is a texture, not a buzz. A repeating structure becomes a steady rhythm. |
| Cause | Changing cells or setting a boundary | A short tone (523 Hz, faint 784 Hz overtone). |
| Diverged | Compared threads go from identical to different at the current step | Falling pair, 392 → 294 Hz. |
| Reconverged | Compared threads become identical again | Rising pair, 294 → 392 Hz. |
| Lost | A followed structure is lost | Downward glide, 330 → 220 Hz. |

Activity and divergence are heard only as time moves forward (play or step), not
while scrubbing. A context created on load starts suspended until the first gesture,
per browser autoplay rules.

## 3. Interaction

- No tutorial and no achievements. One optional overlay (`?`) lists every control. It opens with a
  one-paragraph "Simply put" statement of the rule in everyday words (matching the explainers'
  simple-first layer), and ends with a short note on where the rule comes from (von Neumann and Ulam, Conway 1970,
  Gardner's column): history only, no instructions, and no claim about what the rule can compute.
  Below "Simply put", a "Listen" player plays the series' podcast episode,
  `/podcasts/unwritten.m4a` on thedeepdive.cls9.com (`explainers/podcasts/unwritten.m4a`).
  It looks like the explainers' "Listen · podcast" player and never plays by itself; where the
  file isn't served (the dev server) it says "Episode not available yet." The episode must not
  claim anything about what the rule can compute, like the overlay itself. The overlay's last
  line links back to The Deep Dive's hub (`/`).
- Click flips a cell; drag pans; wheel or +/− zooms; F follow; M sound; S select, D copy, B branch,
  C compare, Z undo, K keep, O kept, R back to the start, space play/pause, `.` `,` step,
  `[` `]` speed.
- Clicking a control with the pointer releases its focus, so Space always plays or pauses.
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

Settings: `localStorage['unwritten.settings']` holds `{ sound }`. A refused write lasts
for the visit only.

`localStorage['unwritten.kept']` holds up to 24 entries:
`{format, modelVersion, rule, seedId, dims, savedAt, current, threads[]}`. No states are
stored. Threads also store their boundary events (absent in v1 saves). On load, a model version
outside `READABLE_VERSIONS`, or a different rule, seed or size, is refused with a plain
reason ("made with world v0 … can't replay exactly") rather than replayed wrongly.

## 6. Code boundaries

| Area | Path | Notes |
| --- | --- | --- |
| Rule, boundaries | `src/sim/rules.ts` | Pure functions only. The bounded step is a separate path; the unbounded fast path is unchanged. |
| World and version | `src/sim/world.ts` | |
| History, branching, diff | `src/history/history.ts` | No DOM. |
| Rendering | `src/render/renderer.ts` | Reads state only. |
| Input, controls, loop | `src/app/app.ts` | |
| Saving | `src/persist/storage.ts` | |
| Discovery analysis | `src/analysis/follow.ts` | Reads states only; never written back. |
| Sound | `src/sound/sound.ts` | Web Audio. Pure mapping functions (`activityGain`, `panFor`) are unit-tested. |
| Tests | `tests/` | Rule behaviour, determinism, cache equivalence, forking, serialization, wall/wrap semantics, boundary history, v1 save compatibility, following (seam, near miss, time jumps), sound mapping. |

Stack: TypeScript, Vite, Canvas 2D, Vitest. No framework, no worker yet: one step of
7,200 cells costs well under a millisecond.

## Not built yet

- An optional seed picker.
- Bookmarks on a thread (kept experiments cover the whole set of threads instead).
- First-time-visitor testing (brief §8). Not done; it's the next real validation.
