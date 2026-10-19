# The Deep Dive

A series of small visual games, each about one big idea from mathematics,
physics, life, mind or society. You learn the idea by doing something to it:
turning a dial, breaking a rule, running it again with one thing changed.

**Start here:** [thedeepdive.cls9.com](https://thedeepdive.cls9.com) lists every
game by field, with links.

149 games so far:

| Field | Games |
|---|---|
| Physics | 29 |
| Mind, logic & philosophy | 24 |
| Mathematics | 23 |
| Society & economics | 21 |
| Life & complexity | 19 |
| Chance & evidence | 17 |
| Computation & information | 16 |

## What every game does

- **Opens on Origins.** Who first had the idea, when, what problem they were
  working on, and what changed. Real, dated milestones only; no invented quotes.
- **Simply put, then properly.** Each chapter starts with a plain explanation
  a child could follow. The full explanation sits behind a toggle, and one
  header switch opens them all.
- **The visual is the lesson.** A working stage on first load, then a few
  chapters that each let you change one thing and watch what happens.
- **Honest about its model.** The last chapter, "What it means", says what the
  game simplifies and cites real sources. Illustrative charts are labelled as
  illustrative. Philosophy games give no verdicts.
- **Works anywhere.** One self-contained HTML page per game, no libraries,
  deterministic seeded simulations, phone-width layouts, keyboard access and
  reduced-motion support.

## Podcasts

Each game can have an audio episode. `podcasts/sources/` holds one NotebookLM
source file per game, written from the checked facts on its page, with a ready
Customize prompt. `podcasts/README.md` explains how to turn one into an episode
and attach it to the game.

## Two flagship pieces

- **The Unwritten** (`index.html`, `src/`): a deterministic emergent world
  built on Conway's Life, where you can rewind, change the past and compare
  futures. Its design brief is `docs/THE-UNWRITTEN-BRIEF.md`; settled decisions
  are in `docs/DECISIONS.md`.
- **The Endless Tape** (`explainers/endless-tape.html`): what a Turing machine
  is, built from rule cards you fill in yourself.

## Repository layout

```
explainers/        one HTML page per Deep Dive game
explainers/atlas.html   the index page (the series hub)
podcasts/          NotebookLM source packs and the episode workflow
index.html, src/   The Unwritten (TypeScript + Vite)
tests/             The Unwritten's tests (Vitest)
docs/              The Unwritten's brief and decision log
```

## Running locally

The games are plain HTML: open any file in `explainers/` in a browser, or serve
the folder:

```
python3 -m http.server -d explainers 8000
```

The Unwritten needs Node:

```
npm install
npm run dev        # Vite dev server
npm test           # Vitest
npm run typecheck  # tsc
```

## Adding a game

Each game is one HTML file in `explainers/` with page content only (no
`<html>`/`<head>`/`<body>` wrapper), a `#logic` script with the pure model,
and a second script for the interface. Links to other games use their
published URLs from `explainers/atlas.html`, never relative file names. When a
game is published, add or update its entry in the `IDEAS` list in
`explainers/atlas.html` with `s: 'built'` and its `url`.

## The site

The series is hosted at https://thedeepdive.cls9.com. `python3 site/build.py`
builds it into `site/dist/`: the atlas becomes `/`, each game `/<game>.html`, and
The Unwritten `/unwritten/`. Every claude.ai game link is rewritten to its page
on the site, so visitors stay on the domain, and each page gets its doctype,
charset and viewport. The build stops if a claude.ai link has no page.
`site/deploy.sh` builds and uploads it.
