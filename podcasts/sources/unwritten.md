# The Unwritten

## Episode facts

- **Game:** The Unwritten, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/PB8XLd8CCPVNFA5mgNFPm4
- **One-line idea:** A small world run by one simple rule, Conway's Game of Life. Rewind it, change one thing, and watch two futures unfold side by side.
- **Chapters:** The game has no chapters. It is one open world, with a help overlay (the "?" button) that groups its controls as Watch, Touch, and Try again, differently.

## Where the idea came from

In the 1940s John von Neumann and Stanisław Ulam imagined worlds made of cells on a grid, each cell changing by looking only at its neighbours.

In 1970 the mathematician John Horton Conway, at Cambridge, searched by hand for the simplest such rule that would still behave unpredictably. He settled on this one: a cell is born with exactly three live neighbours and survives with two or three.

Martin Gardner described it in his Mathematical Games column in Scientific American that October, and readers everywhere began running it on paper and on early computers. The glider, a small shape that walks diagonally across the grid, was among the first things they found.

The turn in the story is that nobody designs what happens. Everything you see in the game follows from that one rule.

The timeline, as the game tells it:

- **1940s:** von Neumann and Ulam imagine worlds of cells on a grid.
- **1970:** Conway, at Cambridge, settles on the rule by hand.
- **October 1970:** Gardner's Mathematical Games column in Scientific American spreads it.

## The idea, simply

Every square is either alive or empty. Each step, every square looks at its eight neighbours at once. An empty square with exactly three live neighbours comes alive. A live square with two or three live neighbours stays alive. Every other square ends up empty. Nothing else decides what happens, so every shape you see grows from that one rule.

Some shapes sit still, some blink back and forth, and some, like the glider, travel. When travellers bump into other shapes, new things happen that nobody planned.

The game adds one idea of its own: you can go back in time, change one square, and watch the old future and the new future run side by side. Because nothing in the world is random, any difference you see between them was caused by your change.

## The idea, properly

**The rule.** The game runs Conway's Life, written B3/S23: born with 3 live neighbours, survives with 2 or 3. Each cell looks at its eight neighbours, the Moore neighbourhood.

**The world.** The world is 120 cells across and 60 down, 7,200 cells in all. Its edges wrap round, like a torus: walk off the right edge and you come back on the left. There are no hidden walls.

**No randomness.** Nothing is random. The world always starts from the same fixed layout: mostly empty, with six structures. There are two gliders on different diagonals, a blinker, a beehive, a block and a toad. The gliders eventually hit other structures, and nothing is scripted. For example, one glider brushes past the beehive at around step 263.

**Threads.** A thread is the starting world plus a list of your changes, each tied to a moment in time. Each state is worked out from the one before by the rule, with your changes applied at their moments. States are always derived from the rule and the list of changes, never stored as the truth. Snapshots every 32 steps are only shortcuts and never change a result.

**Changing the present and the past.** Change the present and the game records it. Change the past and the game automatically starts a new thread from that moment and compares it with the one it came from. That is the core of the game: rewind, change one thing, watch both.

**Compare.** In compare mode, both threads advance together, locked to the same time. Differences are outlined in amber. A cell alive only in your current thread gets an amber square; a cell alive only in the compared thread gets an amber ring. Amber is used only for cause: your changes, and the divergence they produce.

**Walls and wraps.** You can select a rectangle and give it an edge. A wall stops the region and its surroundings from seeing each other. Wrap joins the region's own edges, so it becomes a small world of its own, and the outside sees it as empty. Boundaries take effect from the next step. Isolation works both ways, so the region's fate depends only on what is inside it.

**Sound.** Sound is off until you turn it on. Then you hear a soft pulse for each step's changes, a tone when you change something, and a falling pair when two compared threads start to differ.

### Key numbers

- **B3/S23:** born with 3, survives with 2 or 3.
- **8:** neighbours each cell looks at.
- **120 × 60, 7,200 cells:** the size of the world, whose edges wrap.
- **6 structures:** two gliders, a blinker, a beehive, a block and a toad.
- **About step 263:** when a glider brushes past the beehive.
- **6 threads, 4,000 steps, 24 kept experiments:** the game's limits.
- **4, 8, 16 or 30 steps a second:** the speeds.
- **1970:** Conway's rule and Gardner's column.

## What you can try in the game

**Watch.** Press space to pause or resume, step one at a time with the full stop and comma keys, change speed with the square brackets, drag to move around, and zoom with the wheel. Press F to follow a structure under the pointer; the camera tracks it as it travels. Find the gliders and watch where they go.

**Touch.** Click to bring a cell to life or clear it. Press S to choose a region, D to copy it elsewhere, and W to give it a wall, a wrap or an open edge. Press M for sound, Z to undo, and R to go back to the start.

**Try again, differently.** Scrub back in time and click to change the past: the game branches a new thread and compares it with the old one. Press B to branch from now, C to compare two threads, K to keep an experiment and O to open what you kept. Try removing one cell from a glider before it reaches the beehive, then watch the two futures split.

## Common mistakes

- **"Something random is going on."** Nothing is random. The same start and the same changes always give the same result.
- **"Someone designed the patterns."** Every shape grows from one rule. Gliders and blinkers were found, not designed.
- **"A cell needs neighbours to be born, so more is better."** Too many neighbours kill a cell. Birth needs exactly three, and survival needs two or three.
- **"Changing the past erases the old future."** It starts a new thread, so you can compare both. Only at the thread limit does it rewrite the current thread's future.
- **"The world in the game can compute anything."** The game makes no claim about what the rule can compute. Its world is finite: 120 × 60 cells, with a limit of 4,000 steps per thread.
- **"A followed structure that is lost has died."** When the tracker loses a structure, the game says only "lost it", never that it died.

## What we don't know or simplified

- The world is small and finite: 120 × 60 cells on a wrapping grid, with a limit of 4,000 steps per thread.
- The starting world is always the same fixed layout. A seed picker is not built yet.
- The follow feature is observation only. It can lose a structure, for example when one crosses the joined edges of a wrap region.
- Threads are limited to 6, and kept experiments to 24, stored only in the player's own browser.
- The game has no tutorial and no achievements by design: only the optional help overlay.

## Sources

- M. Gardner, "Mathematical Games", Scientific American (October 1970).
- J. H. Conway's rule for Life, B3/S23, as described in that column.
- The game's own help overlay and design notes.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with von Neumann and Ulam's grid worlds and Conway's 1970 rule in Gardner's column. Explain the simple version (born with 3, survives with 2 or 3) before the advanced one (threads, branching, compare). Use the key numbers: B3/S23, 120 × 60, 6 structures. Correct the mistakes, especially randomness. No claim about what the rule can compute. Close by inviting listeners to open the game and try "Try again, differently".
