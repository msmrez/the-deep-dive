# Untie It

## Episode facts

- **Game:** Untie It, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/VGEdG1sqnGPZUNTD1MheMH
- **One-line idea:** Knot theory. When is a tangle really a knot? Wiggle drawings with three moves, then prove a knot is knotted with three colours of chalk.
- **Chapters:** 0 Origins, 1 Unknot or not, 2 The three moves, 3 Colour test, 4 The knot table, 5 Cut and rejoin, 6 What it means.

## Where the idea came from

In 1867 William Thomson, later Lord Kelvin, watched his friend Peter Guthrie Tait make smoke rings with a box in Edinburgh. The rings held their shape and bounced off one another. Physicists then believed space was filled with an ether. Thomson proposed that atoms were vortex rings in it, each chemical element a different knot.

If that were true, a table of knots would be a table of the elements. Tait set out to build one. From 1877 he sorted knots by the fewest crossings a drawing of each needs, later joined by Thomas Kirkman and Charles Little. The work was by eye and by hand.

The vortex atom faded along with the ether. The question it raised stayed. Two drawings can look nothing alike and still show the same knot, and a mess can turn out to be no knot at all. In 1926 James Alexander and Garland Briggs, and in 1927 Kurt Reidemeister, showed that three small moves link every pair of drawings of the same knot. The question about rope became a game played with pictures.

The timeline the game shows:

- **1867:** William Thomson proposes that atoms are knotted vortex rings.
- **1877:** Peter Guthrie Tait publishes his first paper on knots and starts the tables.
- **1927:** Reidemeister publishes the three moves, after Alexander and Briggs in 1926.
- **1961:** Wolfgang Haken gives a method that always decides if a knot is the unknot.
- **1974:** Kenneth Perko shows two knots in the tables are the same knot.
- **1999:** Hass, Lagarias and Pippenger show unknot recognition is in NP.

## The idea, simply

Long ago a scientist watched smoke rings bounce off each other without breaking, and wondered if the tiniest bits of matter were little knotted rings. That idea was wrong, but it set people sorting knots, and asking a hard question: how can you tell if a tangle is really knotted?

A knot drawing is like a photo of a tangled loop of string. Some tangles fall apart when you wiggle them, so they were never knotted. There are three small ways to wiggle a bit of string in a drawing: undo a twist, pull one strand off another, or slide a strand past a crossing. If two drawings show the same knot, you can always get from one to the other with only these three.

To prove a tangle really is knotted, colour each piece of string red, yellow or blue. Where pieces meet at a crossing, they must be all one colour or all different. Wiggling never changes how many ways this works. The trefoil can use more than one colour and a plain loop cannot, so the trefoil is really knotted. But no single test catches every knot.

## The idea, properly

**Knots and the unknot.** A knot here is a closed loop with its ends joined, so it can never be untied by pulling an end. The plain loop with no crossings is the unknot. The question is whether a drawing shows the unknot in disguise.

**Reidemeister's three moves.** Move I adds or removes a twist: one crossing. Move II pushes one strand over another or pulls it back: two crossings. Move III slides a strand over or under a crossing: three crossings stay three. The theorem says two drawings show the same knot exactly when a chain of these moves joins them, plus stretching the drawing without changing its crossings. The chain can be long and may have to pass through more complicated drawings on the way. This is what makes knot theory work: to prove two knots are different, find a quantity that none of the three moves can change. Then you only have to check three small pictures, not every possible way to move a rope.

**The colour test.** A drawing breaks into strands: pieces that run from one undercrossing to the next. At each crossing three strands meet: the one passing over and the two ends of the one passing under. They must be all the same colour or all different. Colouring everything one colour always works, which gives 3 trivial colourings. The unknot has 3 colourings, the trefoil 9, the figure-eight 3. None of the moves changes the count, and the game also checks it by computer on over a thousand moves. So no chain of moves turns a trefoil into the unknot. These are known as Fox colourings, after the topologist Ralph Fox; a colouring is a solution of one equation per crossing, counted modulo 3.

**Crossing number and the table.** The crossing number is the fewest crossings any drawing of a knot can have: 0 for the unknot, 3 for the trefoil, 4 for the figure-eight. A name like 5₂ means crossing number 5, second in the list. There is one knot with 3 crossings, one with 4, two with 5, three with 6 and seven with 7, with mirror images not listed separately. The figure-eight 4₁ has only the 3 one-colour colourings, like the unknot, so the colour test cannot see that it is knotted. A stronger invariant, the determinant, is 1 for the unknot and 5 for the figure-eight. A knot passes the colour test exactly when 3 divides its determinant. Even the determinant fails: 4₁ and 5₁ both have 5. Tait guessed that drawings crossing over and under in turn, which can't be undone by flipping part of them, use the fewest crossings. That was proved in 1987 by Kauffman, Murasugi and Thistlethwaite, using the Jones polynomial.

**Cutting and rejoining.** Swapping which strand is on top at a crossing is not a Reidemeister move: it can change the knot. The fewest swaps that unknot a knot is its unknotting number: 1 for the trefoil, 1 for the figure-eight, 2 for the cinquefoil 5₁. Inside cells, enzymes called type II topoisomerases cut a DNA double helix, pass another stretch through the cut and seal it. Each pass is a crossing change, and biologists study the knots found in rings of DNA to learn how these enzymes act.

**Can a computer decide?** Yes. Wolfgang Haken gave a method in 1961. In 1999 Joel Hass, Jeffrey Lagarias and Nicholas Pippenger showed the problem is in NP: when a drawing is the unknot, there is a proof of that a computer can check quickly.

### Key numbers

- **I, II, III:** the three Reidemeister moves, changing one, two and zero crossings in net.
- **3 vs 9:** colourings of the unknot and the trefoil.
- **4₁ = 3:** the figure-eight gets only the 3 one-colour colourings.
- **Determinants 1 and 5:** the unknot and the figure-eight; 4₁ and 5₁ share 5.
- **1, 2, 3, 7:** knots with 4, 5, 6 and 7 crossings; one with 3.
- **Unknotting numbers 1, 1, 2:** trefoil, figure-eight, cinquefoil.

## What you can try in the game

**Chapter 0, Origins.** See smoke rings in Edinburgh, 1867, and read how the vortex atom set off the knot tables.

**Chapter 1, Unknot or not.** Pick drawing A, B, C or D. Tap a crossing with a brass ring, or use Untwist, Unpoke and Slide. A looks like a trefoil and B like a figure-eight, but both are unknots. C needs a slide first: a six-crossing jam where one slide unlocks it and five moves leave a plain loop. D is the trefoil itself.

**Chapter 2, The three moves.** Watch the three moves animate, or move each strand by hand.

**Chapter 3, Colour test.** Choose the Drawing, Look-alike, Trefoil or Figure-eight. Find one colouring, or count all of them, and see 3 against 9.

**Chapter 4, The knot table.** Browse the table up to seven crossings with the colour test on, and read each knot's determinant.

**Chapter 5, Cut and rejoin.** Choose the trefoil, figure-eight or cinquefoil, tap a crossing to swap it, then press Simplify to see whether it becomes the unknot.

**Chapter 6, What it means.** A summary of moves, invariants, tables and algorithms.

## Common mistakes

- **"If a drawing looks knotted, it is."** Drawings A and B look like a trefoil and a figure-eight, and both are unknots.
- **"If no move applies, the knot is knotted."** That alone proves nothing. Some drawings of the unknot can only be untangled after you first add crossings.
- **"If the colour test can't tell two knots apart, they're the same."** An invariant that gives the same answer for two knots has not shown them equal. The figure-eight passes like the unknot, yet it is knotted.
- **"One clever invariant tells every knot apart."** No invariant shown in the game does. Even the determinant gives 5 for both 4₁ and 5₁.
- **"Swapping a crossing is just another wiggle."** It is not a Reidemeister move. It passes string through string and can change the knot.
- **"The knot tables were always right."** They were made by hand. In 1974 Kenneth Perko, a lawyer, showed two 10-crossing knots listed as different were the same knot.

## What we don't know or simplified

- Knots are idealised as thin closed curves without wild infinite tangling.
- Drawings are stored as signed Gauss codes, and moves are exact edits of those codes. The pictures are laid out with Tutte's barycentric method and smoothed into curves. They are correct in their crossings, but the shapes differ from the classic tables.
- The puzzles in chapter 1 were chosen so they can be solved without adding crossings. Many unknot drawings cannot.
- The Simplify search never adds crossings, so it can miss some routes. From the starting drawings, after one or two swaps, it was checked to reach the fewest crossings.
- Mirror images and orientation are ignored in the table.

## Sources

- W. Thomson, "On Vortex Atoms", Proceedings of the Royal Society of Edinburgh 6 (1867).
- P. G. Tait, "On Knots", Transactions of the Royal Society of Edinburgh (1877).
- J. W. Alexander and G. B. Briggs, "On types of knotted curves", Annals of Mathematics 28 (1926–27).
- K. Reidemeister, "Elementare Begründung der Knotentheorie", Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 5 (1927).
- W. Haken, "Theorie der Normalflächen", Acta Mathematica 105 (1961).
- W. T. Tutte, "How to draw a graph", Proceedings of the London Mathematical Society (1963).
- K. A. Perko, "On the classification of knots", Proceedings of the American Mathematical Society 45 (1974).
- D. Rolfsen, Knots and Links (1976).
- J. Hass, J. C. Lagarias and N. Pippenger, "The computational complexity of knot and link problems", Journal of the ACM 46 (1999).
- C. C. Adams, The Knot Book (1994).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Tait's smoke rings and Kelvin's knotted atoms in 1867. Explain the simple version (wiggle a tangle with three moves) before the advanced one (invariants like the colour count). Use the key numbers: three moves, 3 vs 9 colourings, determinant 5, unknotting numbers. Correct the mistakes, especially that a knotted-looking drawing is knotted. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Colour test.
