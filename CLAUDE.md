# The Unwritten

The Unwritten's brief is `docs/THE-UNWRITTEN-BRIEF.md`. Settled decisions (model, history semantics, interaction,
visual language, persistence, code boundaries) live in `docs/DECISIONS.md`: read it
before changing behaviour, and update it in the same change when a decision moves.

- `npm run dev`: run the app (Vite).
- `npm test`: Vitest. `npm run typecheck`: tsc.
- The simulation must stay deterministic and independent of rendering. Never add
  randomness, frame-time dependence or special cases to `src/sim` or `src/history`.
- Bump `MODEL_VERSION` in `src/sim/world.ts` whenever the rule, world size or initial
  world changes.
- Never claim Turing completeness in the interface.

# The Deep Dive

- The series of explainer games lives in `explainers/`, one self-contained page per
  game; `explainers/atlas.html` is the index. `README.md` describes the series.
- Every game opens on an Origins chapter, has a "Simply put" layer before the full
  explanation, and ends with honest small print and real sources.
- Link between games with their published URLs from `explainers/atlas.html`, never
  relative file names. `site/build.py` rewrites them to pages on
  https://thedeepdive.cls9.com, so every link must resolve to a page there.
- `site/deploy.sh` builds and uploads the site; redeploy after changing a game.
- `podcasts/` holds NotebookLM source packs; see `podcasts/README.md`.
