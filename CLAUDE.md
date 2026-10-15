# The Unwritten

The brief is `README.md`. Settled decisions (model, history semantics, interaction,
visual language, persistence, code boundaries) live in `docs/DECISIONS.md`: read it
before changing behaviour, and update it in the same change when a decision moves.

- `npm run dev`: run the app (Vite).
- `npm test`: Vitest. `npm run typecheck`: tsc.
- The simulation must stay deterministic and independent of rendering. Never add
  randomness, frame-time dependence or special cases to `src/sim` or `src/history`.
- Bump `MODEL_VERSION` in `src/sim/world.ts` whenever the rule, world size or initial
  world changes.
- Never claim Turing completeness in the interface.
