# Tiles That Never Repeat

## Episode facts

- **Game:** Tiles That Never Repeat, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/WZtNocw2A45HvgPJ8JePJF
- **One-line idea:** Shapes that cover a floor forever without the pattern ever repeating, from Penrose's two rhombs to a single hat.
- **Chapters:** 0 Origins, 1 Patterns that repeat, 2 Penrose rhombs, 3 Laying by hand, 4 Quasicrystals, 5 One tile, 6 What it means.

## Where the idea came from

In 1961 the logician Hao Wang studied square tiles with coloured edges. You lay them edge to edge without turning them, and touching edges must match in colour. He asked which sets of such tiles can cover the whole plane, and guessed that any set that can do it can also do it periodically, repeating like wallpaper. If that were true, a computer could always decide whether a set tiles the plane.

In 1966 Wang's former student Robert Berger proved the guess false. He built a set of 20,426 tiles that cover the plane but only without repeating, and showed that no general procedure can answer the question. Smaller sets followed. In 1971 Raphael Robinson found six.

In 1974 Roger Penrose, a mathematical physicist at Oxford, published a set of tiles that force a non-repeating pattern, and soon reduced it to two shapes. Martin Gardner described them in his Scientific American column of January 1977.

One question stayed open: is there a single shape that tiles the plane but never periodically? In 2022 David Smith, a retired print technician and shape hobbyist from Yorkshire, found one. With three mathematicians he published the proof in 2023.

The timeline the game shows:

- **1961:** Hao Wang guesses that any set of tiles that covers the plane can do it periodically.
- **1966:** Robert Berger proves him wrong with a set of 20,426 tiles.
- **1971:** Raphael Robinson finds a set of six tiles.
- **1974:** Roger Penrose publishes his tiles and soon cuts the set to two.
- **1977:** Martin Gardner's January column brings Penrose tiles to the public.
- **2023:** The hat: one tile, found by David Smith in 2022 and proved in 2023.

## The idea, simply

People used to think that if some tiles can cover a floor with no gaps, they can always do it in a repeating pattern, like wallpaper. Then mathematicians found tiles that cover the floor but never repeat. Over about 60 years the number of shapes needed fell from thousands to just one.

Turn a tiled floor by a half, a third, a quarter or a sixth of a full turn, and it can look exactly the same again. A fifth or an eighth never works for a pattern that repeats. Penrose used two diamond shapes, a fat one and a thin one, and there are always about 1.6 fat diamonds for every thin one. Little arrows on their edges must match, and if you lay tiles without thinking ahead you soon make a gap no tile can fill.

In 1982 a scientist shone a beam through a metal alloy and saw bright dots in rings of ten, which crystals were thought unable to make. The atoms were arranged a bit like a Penrose tiling: orderly, but never repeating. And in 2022 a hobbyist found one single shape, the hat, that covers a floor only without repeating.

## The idea, properly

**The crystallographic restriction.** A periodic tiling repeats: slide it by some step and it lands exactly on itself, in two different directions. Squares, equilateral triangles and regular hexagons all tile this way. In a repeating pattern, centres of n-fold turning come in a grid, so two of them, A and B, sit closest together at some distance d. Turning B about A by 360°/n gives B′; turning A about B the other way gives A′. Then |A′B′| = d × |1 − 2cos(360°/n)|. For n = 5 that is about 0.38d, and for n = 8 about 0.41d: closer than the closest pair, which is impossible. For n = 2, 3, 4 and 6 the distance is 3d, 2d, d or 0, all allowed. The same restriction holds in three dimensions, which is why textbooks long said no crystal could show five-fold symmetry.

**Penrose rhombs.** Both rhombs have equal sides. The thick one has corners of 72° and 108°; the thin one 36° and 144°. Each splits along a diagonal into two Robinson triangles. Each step, every triangle is cut into smaller ones, shrunk by the golden ratio φ = (1+√5)/2 ≈ 1.618. A thin half becomes one thin half and one thick half; a thick half becomes one thin half and two thick halves. Starting from a sun of 10 thin halves, after n steps there are 10·F(2n−1) thin and 10·F(2n) thick halves, where F are the Fibonacci numbers 1, 1, 2, 3, 5, 8, 13… The ratio of neighbouring Fibonacci numbers tends to φ, so thick tiles outnumber thin ones by φ to 1. A periodic pattern repeats a block with a whole number of each tile, so its ratio would be a fraction. φ is not a fraction, so the pattern never repeats. The tiling still keeps five-fold spots everywhere, but never on a regular grid.

**Matching rules.** On their own the two rhombs can tile periodically. Penrose added matching rules: each edge carries a single or double arrow, and shared edges must have the same kind pointing the same way. With the rules on, every complete tiling is a Penrose tiling and none repeats. But laying a random legal tile at a time usually creates, within a few tiles, an edge where nothing can go. Following the rules locally is not enough; the rules decide the pattern for the whole plane.

**Quasicrystals.** When waves pass through a regular array of atoms you see sharp bright spots, which mean long-range order and share the atoms' symmetry. In April 1982 Dan Shechtman, visiting the US National Bureau of Standards from the Technion in Israel, looked at a rapidly cooled alloy of aluminium and manganese in an electron microscope. Its diffraction pattern had sharp spots in rings of ten. He met strong disbelief. The paper, with Ilan Blech, Denis Gratias and John Cahn, appeared in Physical Review Letters in 1984. Dov Levine and Paul Steinhardt named such materials quasicrystals that same year. Shechtman received the 2011 Nobel Prize in Chemistry. In 2009 a natural quasicrystal was found in a rock sample.

**The hat.** An aperiodic monotile, nicknamed an einstein (German for "one stone"), is a single shape that can tile the plane, but only without repeating. David Smith found the hat in 2022 and worked with Joseph Samuel Myers, Craig S. Kaplan and Chaim Goodman-Strauss to prove it; their paper appeared in March 2023. Split each hexagon of a honeycomb into six kites; the hat is eight of those kites joined together, with 13 sides. Every tiling by hats uses some mirror-image copies. The hat belongs to a family, Tile(a,b): the hat is Tile(1,√3) and the turtle, another einstein, is Tile(√3,1). Tile(1,1) can tile periodically if mirror copies are allowed, but with one handedness only it never repeats. Curve its edges and you get the spectre, published by the same four authors in May 2023, which never needs flipping.

### Key numbers

- **20,426, then 6, then 2, then 1:** the shrinking size of aperiodic tile sets, from 1966 to 2023.
- **2, 3, 4 and 6:** the only turns a repeating pattern can have.
- **About 0.38d and 0.41d:** the impossible distances for five-fold and eight-fold turning.
- **φ ≈ 1.618:** thick tiles per thin tile in every Penrose rhomb tiling.
- **72° and 108°, 36° and 144°:** the corners of the thick and thin rhombs.
- **Rings of ten:** Shechtman's 1982 diffraction spots; Nobel Prize 2011.
- **8 kites, 13 sides:** the hat.

## What you can try in the game

**Chapter 0, Origins.** Follow the timeline from Wang's 1961 guess to the hat.

**Chapter 1, Patterns that repeat.** Try a turn of 1/2, 1/3, 1/4, 1/5, 1/6 or 1/8 and press Turn it, to see which turns land the pattern on itself.

**Chapter 2, Penrose rhombs.** Change the generation with minus and plus, start from the Sun or One thick, zoom with the tiles, show halves, mark 5-fold spots and press Turn 1/5.

**Chapter 3, Laying by hand.** Lay tiles edge by edge with Next edge, Other tile and Place, or press Lay at random and watch it get stuck. Turn the arrow rules off to lay tiles freely. Without the arrows the same shapes can also tile in a plain repeating pattern.

**Chapter 4, Quasicrystals.** Compare the diffraction patterns of a Square crystal, Penrose points and Glass.

**Chapter 5, One tile.** Place Hat, Tile(1,1), Spectre or Turtle tiles, Rotate and Mirror them, or press Fill around.

**Chapter 6, What it means.** A summary of the journey from Wang to the einstein.

## Common mistakes

- **"Any tiles that cover a floor can do it in a repeating pattern."** That was Wang's 1961 guess, proved false by Berger in 1966.
- **"Non-repeating means disorderly."** Penrose tilings and quasicrystals are perfectly orderly, with sharp diffraction spots, yet never repeat.
- **"Five-fold symmetry is impossible."** It is impossible for a repeating pattern. Non-repeating patterns can keep five-fold spots everywhere.
- **"Following the matching rules always works."** Locally legal moves can lead to a gap nothing fits. The rules force the pattern only for the plane as a whole.
- **"The hat is never flipped."** Every hat tiling uses some mirror-image copies. The spectre is the one that never needs flipping.

## What we don't know or simplified

- Penrose tilings in the game are finite patches built by substitution. Thick and thin counts are of half-tiles.
- The 5-fold markers ring only points where five thick rhombs meet.
- "Stuck" means some open edge has no legal tile at all. A patch can also be doomed in subtler ways that show up only later.
- Diffraction is computed for flat 2D points with a soft edge window, not for a real alloy. Shechtman's alloy is ordered in 3D with icosahedral symmetry.
- "Fill around" is a plain search that covers a disc with no gaps; it is not a construction of a full hat tiling, and its mirrored hats are not the pattern of a real hat tiling. The spectre's edge curve is one of many that work.
- How real quasicrystals form is something physicists still study.

## Sources

- Wang, H. (1961). Proving theorems by pattern recognition II. Bell System Technical Journal 40.
- Berger, R. (1966). The undecidability of the domino problem. Memoirs of the AMS 66.
- Robinson, R. M. (1971). Undecidability and nonperiodicity for tilings of the plane. Inventiones Mathematicae 12.
- Penrose, R. (1974). The role of aesthetics in pure and applied mathematical research. Bulletin of the Institute of Mathematics and its Applications 10.
- Gardner, M. (1977). Mathematical Games. Scientific American, January 1977.
- Shechtman, D., Blech, I., Gratias, D. & Cahn, J. W. (1984). Metallic phase with long-range orientational order and no translational symmetry. Physical Review Letters 53.
- Grünbaum, B. & Shephard, G. C. (1987). Tilings and Patterns. W. H. Freeman.
- Smith, D., Myers, J. S., Kaplan, C. S. & Goodman-Strauss, C. (2023). An aperiodic monotile. arXiv.
- Smith, D., Myers, J. S., Kaplan, C. S. & Goodman-Strauss, C. (2023). A chiral aperiodic monotile. arXiv.
- The Nobel Prize in Chemistry 2011, nobelprize.org.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Wang's 1961 guess and Berger's 20,426 tiles. Explain the simple version (floors that never repeat) before the advanced one (the crystallographic restriction, φ, matching rules). Use the key numbers: 2, 3, 4 and 6-fold turns, φ ≈ 1.618, rings of ten, 8 kites. Correct the mistakes. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Laying by hand.
