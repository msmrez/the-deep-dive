# How the Leopard Got Its Spots

## Episode facts

- **Game:** How the Leopard Got Its Spots, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Dr4EkDXPmpvGHPgdRj385B
- **One-line idea:** Two chemicals, one spreading faster than the other, can paint a coat from a smooth start.
- **Chapters:** 0 Origins, 1 Two chemicals, 2 Paint and grow, 3 The map, 4 Animal coats, 5 What it means.

## Where the idea came from

In 1952 Alan Turing, then working on computers at the University of Manchester, published a paper on a biologist's question. How does a ball of identical cells, the same in every direction, become a creature with a front and a back, or a coat with spots? Most people assumed the embryo must already carry some hidden map.

Turing proposed something simpler. Picture two chemicals, which he called morphogens, reacting and spreading through tissue. Spreading normally smooths things out. He showed that if the two spread at different rates, the even mix can become unstable, and tiny random ripples grow into a regular pattern of peaks.

"The Chemical Basis of Morphogenesis" appeared in the Philosophical Transactions of the Royal Society. Turing died two years later. Biologists mostly ignored the idea until Alfred Gierer and Hans Meinhardt revived it in 1972. Chemists grew the first Turing patterns in the lab in 1990.

The game's title nods to Rudyard Kipling's Just So Stories (1902), which has a tale called "How the Leopard Got His Spots".

The timeline the game shows:

- **1952:** Alan Turing's The Chemical Basis of Morphogenesis appears.
- **1972:** Gierer and Meinhardt's activator and inhibitor revive the idea.
- **1983:** Gray and Scott model a self-feeding reaction in a stirred tank.
- **1990:** Castets, Dulos, Boissonade and De Kepper see Turing spots in a gel.
- **1993:** John Pearson maps the many patterns of the Gray–Scott model.
- **1995:** Kondo and Asai watch angelfish stripes split and move as predicted.

## The idea, simply

How does a leopard get its spots when it starts as a tiny ball of cells that all look the same? A famous scientist guessed that two chemicals spreading through the skin at different speeds could draw the pattern all by themselves. Years later, chemists made patterns like this in the lab.

Imagine one chemical that says "make a spot here!" and stays close by, and another that says "no spots near me!" and wanders much further. Each spot helps itself grow but stops new spots right next to it. If the stopper spreads fast enough, a smooth start breaks up into evenly spaced bumps.

Change the recipe a little and you get stripes, holes or nothing at all. Change the shape of the body and the pattern changes too: on a wide body there is room for spots side by side, but around a thin tail a spot stretches all the way round and becomes a ring. Real animal coats also depend on genes and growth, so this is only part of the story.

## The idea, properly

**Activator and inhibitor.** The activator makes more of itself and also makes the inhibitor. It stays close to home. The inhibitor shuts the activator down, and it spreads further. A small bump of activator feeds itself, while the inhibitor it makes leaks out and stops bumps from forming next door. In chapter 1 the game uses Gierer–Meinhardt style equations with fixed numbers chosen for clarity. A chart worked out straight from the equations, with no simulation, shows how fast a ripple of each size would grow from a nearly smooth start. Below a ratio of about 8.7, meaning the inhibitor spreads less than about 8.7 times faster than the activator, every ripple shrinks. Above it, some ripple sizes grow, and the even mix breaks into a pattern. The game starts the ratio at 12.

**Why it is surprising.** Spreading usually blurs things. Turing showed that two substances spreading at different rates can do the opposite and turn a smooth start into a pattern. The pattern needs no map. A short-range activator and a long-range inhibitor are enough.

**The Gray–Scott model.** Chapter 2 runs a different model, first written in 1983 by Gray and Scott for a self-feeding reaction in a stirred tank. A chemical V feeds on a chemical U and makes more V. U is topped up at the feed rate F, and V is removed at the kill rate k. U spreads twice as fast as V. Different values of F and k grow different patterns. The game's presets include Spots (F = 0.030, k = 0.062), Stripes (F = 0.029, k = 0.057), Holes (F = 0.039, k = 0.058), Mitosis and Coral.

**The map.** In 1993 John Pearson ran this model across a range of F and k and sorted what grew: spots, stripes and mazes, holes, patterns that keep moving, ones that fill in evenly, and ones that fade to plain. Small moves on the map change the coat completely. A dashed curve marks where a second even mix of U and V stops existing, and the patterns live in a thin band along it.

**Lab and living evidence.** In 1990 Castets, Dulos, Boissonade and De Kepper saw Turing spots in a gel. In 1995 Shigeru Kondo and Rihito Asai watched angelfish stripes split and move as predicted.

**Bodies and tails.** The mathematician James Murray asked what happens when the same rule runs on a body that narrows into a tail. On the wide body there is room for spots in every direction. Around a thin tail there is no room for a spot to sit beside another, so each one wraps all the way round and becomes a ring. That is one reason a cheetah or a jaguar can have a spotted body and a ringed tail. Murray pointed out the reverse should not happen: a striped body with a spotted tail. Make the tail thicker and spots come back.

### Key numbers

- **2:** the number of chemicals, an activator and an inhibitor.
- **About 8.7:** the spreading ratio below which every ripple shrinks, for the game's chapter 1 equations only.
- **12:** the ratio the game starts at.
- **Twice:** how much faster U spreads than V in Gray–Scott; the grid uses spreading rates 1 and 0.5.
- **F and k:** the feed and kill rates; Spots sits at F = 0.030, k = 0.062.
- **16:** the default tail girth in cells around.
- **1952 and 1990:** Turing's paper and the first lab Turing patterns.

## What you can try in the game

**Chapter 0, Origins.** Turing's question and his answer, and the timeline from 1952 to the angelfish of 1995.

**Chapter 1, Two chemicals.** Slide how many times faster the inhibitor spreads, tap the strip to add bumps of activator, and press New noise or Start smooth again. Watch the growth chart change as the ratio crosses about 8.7.

**Chapter 2, Paint and grow.** Drag on the square to paint V, wipe, pause or restart from a square. Pick a preset to change F and k and watch spots, stripes or holes grow from your marks. Steps per frame changes only the speed, never the result.

**Chapter 3, The map.** Click anywhere on Pearson's map of F and k to grow that pattern, then open the point in Paint and grow. Notice how close very different patterns sit.

**Chapter 4, Animal coats.** Watch the rule run on a tube that narrows into a tail, shown wrapped and cut open flat. Change the tail girth and press Grow again: thin tails give rings, thicker ones bring spots back.

**Chapter 5, What it means.** Five squares side by side show how one rule gives many coats.

## Common mistakes

- **"Spreading can only smooth things out."** On its own, yes. Two substances spreading at different rates can turn a smooth start into a pattern.
- **"The embryo must carry a hidden map of the spots."** Turing's point is that the pattern needs no map. A short-range activator and a long-range inhibitor are enough.
- **"Any two chemicals will make spots."** The inhibitor must spread fast enough. In the game's chapter 1 numbers, below a ratio of about 8.7 every ripple shrinks.
- **"Leopard skin runs the Gray–Scott reactions."** The game calls Gray–Scott a toy chemistry. Nobody claims a leopard's skin runs these exact reactions.
- **"A spotted tail on a striped body is just as likely."** Murray's argument says the reverse should not happen: thin tails turn spots into rings, not stripes into spots.
- **"This fully explains animal coats."** How mammal coats are actually patterned is still being worked out, and genes, cell movement and growth all play a part.

## What we don't know or simplified

- The Gray–Scott model is a toy chemistry. How mammal coats are actually patterned is still being worked out.
- The grid uses a common discrete scheme (spreading rates 1 and 0.5, time step 1), so F and k values are close to Pearson's but not identical. Edges wrap around in chapter 2.
- Chapter 1 uses Gierer–Meinhardt style equations with fixed numbers chosen for clarity. The threshold of about 8.7 belongs to these numbers only.
- The map was precomputed on small grids and sorted automatically, so its edges are rough.
- The tail is a tube of fixed size; real tails grow while the pattern forms.
- Every run starts from seeded noise and steps the same way, so it repeats exactly.

## Sources

- A. M. Turing, "The Chemical Basis of Morphogenesis", Philosophical Transactions of the Royal Society of London B 237 (1952).
- A. Gierer and H. Meinhardt, "A theory of biological pattern formation", Kybernetik 12 (1972).
- V. Castets, E. Dulos, J. Boissonade and P. De Kepper, "Experimental evidence of a sustained standing Turing-type nonequilibrium chemical pattern", Physical Review Letters 64 (1990).
- J. E. Pearson, "Complex Patterns in a Simple System", Science 261 (1993).
- S. Kondo and R. Asai, "A reaction–diffusion wave on the skin of the marine angelfish Pomacanthus", Nature 376 (1995).
- J. D. Murray, "How the Leopard Gets Its Spots", Scientific American (March 1988), and Mathematical Biology, Springer (first edition 1989).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Turing's 1952 paper and the 1990 lab spots. Explain the simple version (a stay-at-home activator and a far-spreading inhibitor) before the advanced one (Gray–Scott, Pearson's map, rings on tails). Use the key numbers: 2 chemicals, about 8.7, feed F and kill k. Correct the mistakes, especially that spreading only smooths. Give no verdicts on how real coats form. Close by inviting listeners to open the game and try chapter 2, Paint and grow.
