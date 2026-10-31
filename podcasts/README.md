# The Deep Dive podcasts: NotebookLM source packs

One episode per game. Each file in `sources/` is a single NotebookLM source,
written from the published game page, using the facts already checked there.

## Making an episode (about a minute)

1. Open https://notebooklm.google.com and create a new notebook named after the game.
2. **Add source → Copied text**, and paste the whole of `sources/<game>.md`.
3. In the **Audio Overview** panel, click **Customize**, and paste the prompt from
   the "Customize prompt" section at the bottom of that source file.
4. Choose **Deep Dive**, length **Shorter**, then **Generate**. Every episode's
   transcript is fact-checked against its page and regenerated until it has no
   error or misleading statement. Games whose Deep Dive kept failing use the
   **Brief** format instead, asked to cover every point in the Customize prompt.
5. Download the audio, and name it `<game>.m4a` (the file name of the game, for example `schrodinger.m4a`).

## Getting the audio onto the game page

Put the downloaded file in `podcasts/audio/`, named after the game's page
(`circles.m4a` for `explainers/circles.html`), and push it. No need to shrink it.
Claude runs `podcasts/bind.py`, which makes a speech-quality copy under the
15 MB limit, adds a "Listen" player under the game's chapter tabs, and
republishes the game with the audio. See `audio/README.md`.

## What goes in each source file

- **Episode facts**: the game's title, link and one-line idea.
- **Where the idea came from**: who, when, what problem, what changed. Dated, real.
- **The idea, simply**: the "Simply put" layer.
- **The idea, properly**: the fuller explanation, with the key numbers.
- **What you can try in the game**: one short paragraph per chapter.
- **Common mistakes**: misconceptions the hosts should correct, not repeat.
- **What we don't know or simplified**: the page's small print.
- **Sources**: the page's real references.
- **Customize prompt**: the text for NotebookLM's Customize box.

Rules: only facts that are on the published page; no invented quotes; no
verdicts on open philosophical questions; say "the game" rather than "the app".
