# The Sandpile

## Episode facts

- **Game:** The Sandpile, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/WhfCd6qWEKTb2YrPnu2bgS
- **One-line idea:** Add one grain at a time. Most do nothing. A few move the whole table. Nobody tunes it.
- **Chapters:** 0 Origins, 1 Drop a grain, 2 Let it pile, 3 Every size, 4 Order and identity, 5 What it means.

## Where the idea came from

In 1987 three physicists at Brookhaven National Laboratory on Long Island, Per Bak, Chao Tang and Kurt Wiesenfeld, were puzzling over a pattern that turns up all over nature. One form is flicker, or "1/f noise", where slow swings and fast jitters mix at every timescale. Another is fractal shapes, with detail at every size.

Physicists knew one way to get behaviour with no typical size: tune a system to a critical point, such as a magnet held at exactly the temperature where it loses its magnetism. But nobody tunes a river, a fault or a star.

Their answer was a toy on a grid. Add grains one at a time. When a spot holds four, it topples and passes one to each neighbour, which may topple in turn. The pile builds itself into a state where the next grain may do nothing, or set off an avalanche across the whole pile. They called this self-organised criticality.

In 1990 Deepak Dhar found exact mathematics inside the toy. Real sand proved messier.

The timeline the game shows:

- **1944:** Gutenberg and Richter count California earthquakes: each step up in magnitude is a steady factor rarer.
- **1987:** Bak, Tang and Wiesenfeld publish "Self-organized criticality" in Physical Review Letters.
- **1990:** Deepak Dhar shows the order of adding grains never changes the result.
- **1990:** Held and colleagues at IBM weigh a real sandpile as grains are added.
- **1996:** Bak's book How Nature Works makes the case to a wide audience.
- **1996:** Frette and colleagues in Oslo report avalanches of all sizes in a pile of rice, in Nature.

## The idea, simply

Pour sand onto a pile one grain at a time. Mostly nothing happens, but now and then a slide starts, sometimes tiny and sometimes huge.

Each square can hold up to three grains. Put a fourth on it and it tips over, giving one grain to each of its four neighbours. That can make a neighbour tip too, so one grain can start a whole chain.

Let grains land one at a time in random spots, and the pile builds up until it is just on the edge of sliding. Then it stays that way by itself. Nobody has to adjust anything to keep it there. Small slides happen all the time and big ones are rarer, but there is no usual size.

The order you drop grains in never changes how the pile ends up. Some people think earthquakes, forest fires and even brain activity might work a bit like this, but scientists still argue about it.

## The idea, properly

**The rule.** Each square holds 0 to 3 grains. A square that reaches 4 topples: it gives one grain to each neighbour above, below, left and right. Those may reach 4 and topple too. Grains pushed past the edge fall off the table. That is the whole rule. Fill every square with 3 and add one grain anywhere, and you may see a large avalanche.

**Letting it pile.** On a 128 by 128 table that starts empty, grains land one at a time. The average height climbs, then levels off a little above 2 and stays there. Nobody set that number. Grains arrive, avalanches carry the surplus to the edges, and the pile holds itself where one grain can do anything from nothing to everything.

**Avalanches of every size.** Count avalanches by size, meaning the number of topplings, and plot how common each size is with both axes logarithmic. For the sandpile, the points fall along a fairly straight line. That shape, a power law, means there is no typical avalanche: each size is a fixed factor rarer than one a step smaller, all the way up until avalanches reach the size of the table. On a bigger table, the line runs further before it bends down.

Compare a leaky pile: the same rule, except every grain passed in a topple is lost with some chance p. It never reaches the critical state. Small avalanches look similar, then large ones drop away fast, and with p = 0.05 or 0.2 the leaky pile's cut-off stays put as the table grows. At p = 0.01 the leak is so slight that the table edge still matters on the game's small tables, so its cut-off creeps up too.

The game measures the slope of the sandpile's line by a straight-line fit on your run. The line runs downhill, so the slope shows as negative; published estimates give its size, which varies, roughly 1.0 to 1.3 depending on method and grid size, and some researchers argue it is not one clean power law at all. Treat the number as approximate.

**Patterns from one cell.** Pour a heap of grains, up to 65,536, on one single cell and let it settle. The toppling rule alone draws nested triangles, stripes and patches, symmetric four ways. Nobody designed it.

**Order does not matter.** Dhar's discovery: the order in which grains arrive, or in which squares topple, never changes where the pile ends up. Add a grain at A then at B, or at B then at A. The avalanches in between run differently, yet the final piles match cell for cell, and every square topples the same number of times either way. Order not mattering is what "abelian" means, as in a + b = b + a.

**The identity.** Dhar also showed that the stable piles of the critical state can be added: stack two and let them topple. One of them acts like zero: add it to any critical pile and nothing changes. The recipe for it on a square table: fill every square with 6, let it topple, take that result away from 6, and let it topple again. This zero is not the empty table. The empty table is not a critical state; add the identity pattern to it and you simply get the pattern.

**Beyond the toy.** The sandpile shows that a simple, slowly fed system with a threshold can organise itself into a state where events of every size happen, with no one tuning it. That made people look again at things with heavy-tailed records:

- **Earthquakes.** The Gutenberg–Richter law says that in a region, each step up in magnitude is about ten times rarer. Stress builds slowly and releases in slips of every size. Whether faults are truly self-organised critical is still argued.
- **Forest fires.** Fire-size records span many scales, and a forest-fire model by Drossel and Schwabl in 1992 showed behaviour like self-organised criticality. Real fires also depend on weather, fuel and firefighting.
- **Neuronal avalanches.** Beggs and Plenz in 2003 recorded bursts of activity in slices of rat cortex whose sizes followed a power law. Whether the brain sits near a critical point is an active debate.

### Key numbers

- **4:** the toppling threshold; each square holds 0 to 3 grains.
- **128 by 128:** the table in chapter 2.
- **A little above 2:** the average height where the pile settles by itself.
- **Roughly 1.0 to 1.3:** published estimates for the avalanche slope, which vary with method and grid size.
- **65,536:** the most grains you can pour on one cell in chapter 4.
- **6:** the number every square starts with in the recipe for the identity.
- **About ten times:** how much rarer each step up in earthquake magnitude is, in the Gutenberg–Richter law.

## What you can try in the game

**Chapter 0, Origins.** The puzzle of 1/f noise and fractals, and the toy that answered it.

**Chapter 1, Drop a grain.** Tap squares to add grains, drop them at random, or press "Fill with 3s" and add one grain. The counters show the topplings, squares involved, and grains that fell off the edge. Slow it down to follow the chain.

**Chapter 2, Let it pile.** Feed the 128 by 128 table at up to 20,000 grains a second, anywhere or at the centre only, and watch the average height level off. A seed replays the same run.

**Chapter 3, Every size.** Run the sandpile and the leaky pile side by side. Change the table size from 32 by 32 to 128 by 128 and the leak chance from 0.01 to 0.2, and watch the measured slope.

**Chapter 4, Order and identity.** Pour 4,096, 16,384 or 65,536 grains on one cell. Run both orders and compare the final piles. Build the identity and add it to a critical pile.

**Chapter 5, What it means.** A record of avalanches drawn like a seismograph, and the debates about earthquakes, fires and brains.

## Common mistakes

- **"Big avalanches need big causes."** In the sandpile, the same single grain can do nothing or move the whole table.
- **"Someone has to tune the pile to the edge."** The pile organises itself there: the average height levels off a little above 2 with no one setting it.
- **"Order of adding grains changes the result."** Dhar showed it never changes the final pile, though the avalanches along the way differ.
- **"The identity is the empty table."** It is not. The empty table is not a critical state.
- **"A straight line on a log-log plot proves a power law."** That is weak evidence on its own. Many mechanisms produce power laws, and careful tests often reject them.
- **"Earthquakes and brains are proven to be sandpiles."** Whether faults or brains are truly self-organised critical is still argued.
- **"Real sand behaves like the model."** Experiments on real sandpiles mostly did not show clean power laws.

## What we don't know or simplified

- This is the Bak–Tang–Wiesenfeld model: a square grid, a threshold of 4, open edges, one grain at a time, each avalanche allowed to finish before the next grain. Real sand has friction, inertia and grain shape.
- Experiments on real sandpiles mostly did not show clean power laws; Frette and colleagues found them in rice only for elongated grains.
- A straight-ish line on a log-log plot is weak evidence on its own.
- The exponents shown in chapter 3 are measured on small grids and are approximate.
- Random landing spots come from a seeded generator so runs repeat exactly.

## Sources

- P. Bak, C. Tang and K. Wiesenfeld, "Self-organized criticality: An explanation of the 1/f noise", Physical Review Letters 59, 381 (1987).
- D. Dhar, "Self-organized critical state of sandpile automaton models", Physical Review Letters 64, 1613 (1990).
- P. Bak, How Nature Works: The Science of Self-Organized Criticality, Copernicus (1996).
- V. Frette, K. Christensen, A. Malthe-Sørenssen, J. Feder, T. Jøssang and P. Meakin, "Avalanche dynamics in a pile of rice", Nature 379, 49 (1996).
- B. Gutenberg and C. F. Richter, "Frequency of earthquakes in California", Bulletin of the Seismological Society of America 34, 185 (1944).
- G. A. Held et al., "Experimental study of critical-mass fluctuations in an evolving sandpile", Physical Review Letters 65, 1120 (1990).
- B. Drossel and F. Schwabl, "Self-organized critical forest-fire model", Physical Review Letters 69, 1629 (1992).
- J. M. Beggs and D. Plenz, "Neuronal avalanches in neocortical circuits", Journal of Neuroscience 23, 11167 (2003).
- A. Clauset, C. R. Shalizi and M. E. J. Newman, "Power-law distributions in empirical data", SIAM Review 51, 661 (2009).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Bak, Tang and Wiesenfeld's 1987 toy at Brookhaven. Explain the simple version (four grains topple) before the advanced one (power laws, Dhar's order and identity). Use the key numbers: 4, a little above 2, slope roughly 1.0 to 1.3. Correct the mistakes, especially that a log-log line proves a power law. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, Drop a grain.
