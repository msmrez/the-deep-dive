# The Deep Dive

A series of small visual games, each about one big idea from mathematics,
physics, life, mind or society. You learn the idea by doing something to it:
turning a dial, breaking a rule, running it again with one thing changed.

**Start here:** [thedeepdive.cls9.com](https://thedeepdive.cls9.com) lists every
game by field, with links.

## Our values

These come first. A game that breaks one of them is not finished.

1. **You learn by doing.** The visual is the lesson. Each chapter lets you
   change something and watch what happens.
2. **Simple first, then in full.** Every chapter starts with an explanation a
   child could follow. The full one is a single toggle away.
3. **Honest about the model.** Every game says what it simplifies, labels
   illustrative charts as illustrative and cites real sources.
4. **Real history.** Ideas come from people working on problems. We give real,
   dated milestones and never invent a quote.
5. **No verdicts on open questions.** Philosophy games show you the positions
   and leave the answer to you.
6. **Same input, same result.** Simulations are seeded, so a run can be
   repeated and a surprise can be checked.
7. **Works for everyone.** Phone-width layouts, keyboard access and
   reduced-motion support.
8. **No accounts, ads or trackers.** Settings and progress stay in your own
   browser. The only thing a page loads from elsewhere is its fonts, from Google
   Fonts.
9. **Easy to open up.** One self-contained HTML page per game, with no
   libraries. View the source and you have all of it.

## The games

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

Each game opens on **Origins**: who first had the idea, when, what problem they
were working on, and what changed. A few hands-on chapters follow. The last one,
**What it means**, holds the small print and the sources.

## Podcasts

Each game can have an audio episode. `podcasts/sources/` holds one NotebookLM
source file per game, written from the checked facts on its page, with a ready
Customize prompt. `podcasts/README.md` explains how to turn one into an episode
and attach it to the game.

The episodes, including the voices, are AI-generated with Google's NotebookLM
and may contain mistakes.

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
site/              builds and uploads thedeepdive.cls9.com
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
`site/deploy.sh` builds and uploads it, using two environment variables:

```
DEPLOY_HOST=user@host SSH_KEY=/path/to/key site/deploy.sh
```

## Contributing

Issues and pull requests are welcome. Please check a new or changed game against
the values first, and base every claim on a source you can cite.

## License

[MIT](LICENSE), except the podcast audio. The episodes in `podcasts/audio/` and
on the site are AI-generated with NotebookLM and are not covered by the MIT
license. The source texts in `podcasts/sources/` are.
