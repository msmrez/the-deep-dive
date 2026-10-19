# Seventeen Wallpapers

## Episode facts

- **Game:** Seventeen Wallpapers, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/LLgNY9gikELQSX4fUm1G7D
- **One-line idea:** Draw one squiggle, repeat it across a wall, and find out why there are exactly 17 ways to do it.
- **Chapters:** 0 Origins, 1 The four moves, 2 Build a wallpaper, 3 Name that pattern, 4 Only 2, 3, 4 and 6, 5 What it means.

## Where the idea came from

For centuries, craftsmen across the Islamic world covered walls with repeating geometric patterns, laid out with ruler and compass. The Nasrid palaces of the Alhambra in Granada, decorated mostly in the 1300s, are a famous example. Many of the 17 symmetry types can be found there. Whether all 17 appear is debated, and the answer depends on how you treat colour and small details.

There was no list of the possibilities, so nobody could say whether new kinds of repeat were still waiting to be found. In 1891 the Russian crystallographer Evgraf Fedorov, who was classifying the symmetry of crystals, proved that a pattern repeating in two directions has exactly 17 possible symmetry types. In 1924 George Pólya found the same 17 independently and drew a tiling for each.

The artist M. C. Escher visited the Alhambra in 1922 and again in 1936, sketching its tiles. He then studied Pólya's paper and its diagrams, and went on to fill the plane with interlocking birds, fish and lizards.

In the early 1990s John Conway proposed orbifold notation, which names each group by what you can see in it. It is set out in The Symmetries of Things (2008).

The timeline the game shows:

- **1300s:** The Nasrid palaces of the Alhambra, Granada, are decorated with tiled and carved geometric patterns.
- **1891:** Evgraf Fedorov proves there are exactly 17 symmetry types for patterns that repeat in a plane.
- **1922:** M. C. Escher first visits the Alhambra.
- **1924:** George Pólya finds the same 17 independently and draws a tiling for each.
- **1936:** Escher returns to the Alhambra and copies its tile patterns.
- **2008:** Conway, Burgiel and Goodman-Strauss publish The Symmetries of Things.

## The idea, simply

A wallpaper repeats the same little picture over and over. People have tiled walls like this for centuries. About 130 years ago it was proved that, whatever little picture you draw, the copies can be arranged in only 17 different ways.

There are only four ways to move a drawing without stretching it: slide it, turn it, flip it over as in a mirror, or flip it and slide it at once, like left and right footprints in sand. Every wallpaper is built from these moves.

A wallpaper can match itself after a half, a third, a quarter or a sixth of a turn. A fifth never works. If it did, you could always find two turning points closer together than the closest pair, which a repeating pattern cannot have. You can draw any little picture you like, but there are only 17 ways to repeat it across a flat wall. Crystals follow the same kind of rules in three dimensions, where there are 230 ways.

## The idea, properly

**The four moves.** A symmetry of a pattern is a move of the whole plane that keeps every distance the same and lands the pattern exactly on itself. In the flat plane every such move is one of four kinds, or doing nothing:

- **Translation:** slide everything by the same arrow.
- **Rotation:** turn about a fixed point. A turn that needs n repeats to come back round is called n-fold.
- **Reflection:** flip across a mirror line. Left becomes right.
- **Glide reflection:** flip across a line, then slide along that same line. Do it twice and you get a plain slide. Footprints of someone walking are the everyday example.

Slides and turns keep a drawing's handedness; flips and glides swap it. A wallpaper has slides in two different directions, which form its lattice. What else it has, which turns, mirrors and glides, decides which of the 17 groups it belongs to.

**Five lattices, seventeen groups.** Each group sits on one of five lattice shapes: oblique (p1, p2); rectangular (pm, pg, pmm, pmg, pgg); centred rectangular, a rhombus (cm, cmm); square (p4, p4m, p4g); and hexagonal, a 60° rhombus (p3, p3m1, p31m, p6, p6m). In the short names, p or c says whether the usual cell is primitive or has an extra copy at its centre, a digit is the highest order of rotation, m means mirror and g means glide. The number of copies of your stroke in one lattice cell is 1, 2, 3, 4, 6, 8 or 12 depending on the group.

**Naming a pattern.** The first question splits the 17 by the smallest turn that fits the pattern back on itself, then come mirrors, glides and where the turning centres sit. For example, with quarter turns and no mirrors the group is p4; quarter-turn centres on mirrors give p4m, off them p4g. With sixth turns, mirrors give p6m and none p6. Conway's orbifold names list what you see: a digit before any * is a turning centre no mirror passes through, * means mirrors, × marks a glide no mirror explains, and o is the pattern with slides only. So p1 is o, p2 is 2222, pg is ××, p4m is *442 and p6m is *632.

**Why no fivefold wallpaper.** Suppose a wallpaper has n-fold turning centres. Because the pattern repeats, there is a smallest distance between two of them, A and B. Turn B about A by 1/n of a full turn, and A about B by the same amount the other way. The new points B′ and A′ are n-fold centres too, and their distance is |1 − 2cos(360°/n)| × AB. For n = 2, 3 and 4 the new pair is no closer (3, 2 and 1 times AB). For n = 6, A′ and B′ land on the same point. For n = 5 the distance is 0.38 × AB: closer than the closest pair, so impossible. For n = 7, 8 and up it is also closer. A second proof: in lattice coordinates a symmetry's matrix has whole-number entries, so its trace, 2cos(360°/n), must be a whole number, which only happens for n = 1, 2, 3, 4 and 6.

Fivefold order is possible without repeating. Penrose tilings have it, and in 1982 Dan Shechtman found an alloy whose diffraction showed tenfold symmetry, a quasicrystal. He received the 2011 Nobel Prize in Chemistry.

**Three dimensions.** The same question has 230 answers in three dimensions, the space groups, listed in the 1890s by Fedorov, Arthur Schoenflies and William Barlow. Crystallographers use them every day.

### Key numbers

- **17:** the wallpaper groups, proved by Fedorov in 1891 and found again by Pólya in 1924.
- **4:** the kinds of move: slide, turn, flip and glide.
- **5:** the lattice shapes.
- **2, 3, 4 and 6:** the only turns a repeating pattern can have.
- **0.38 × AB:** the impossible distance for fivefold turning.
- **1, 2, 3, 4, 6, 8 or 12:** copies of a stroke per lattice cell.
- **230:** the space groups in three dimensions.

## What you can try in the game

**Chapter 0, Origins.** Follow the timeline from the Alhambra to The Symmetries of Things.

**Chapter 1, The four moves.** Choose Slide, Turn, Flip or Glide, and a turn of 1/2, 1/3, 1/4 or 1/6, and watch the copies: honey ones keep handedness, turquoise ones are mirror images.

**Chapter 2, Build a wallpaper.** Draw a squiggle and press each of the 17 group buttons. Show the symmetry marks and the lattice, and change the cell size.

**Chapter 3, Name that pattern.** Answer the questions about turns, mirrors and glides to name each pattern, then press Next pattern. All 17 appear with the same flag motif.

**Chapter 4, Only 2, 3, 4 and 6.** Try a 1/n turn for different n and press Repeat the trick to see the pair of centres shrink when n is 5 or more.

**Chapter 5, What it means.** A summary, from the flat plane to the 230 space groups.

## Common mistakes

- **"There are endless ways to repeat a pattern."** There are endless motifs, but only 17 ways to repeat one across a flat wall in two directions.
- **"The group belongs to the drawing."** The group belongs to the arrangement. The same squiggle makes 17 different walls.
- **"A glide is just a mirror."** A glide reflection flips and then slides along the same line, like footprints. Done twice, it gives a plain slide.
- **"Fivefold symmetry is impossible."** It is impossible for a repeating pattern. Penrose tilings and quasicrystals have fivefold or tenfold order without repeating.
- **"All 17 are definitely in the Alhambra."** Whether all 17 appear is debated, and depends on how you treat colour and small details.

## What we don't know or simplified

- The patterns are ideal and endless; a real wall stops at its edges and has small errors.
- Each lattice is drawn in one fixed shape, though any rectangle or parallelogram of the right type would do.
- Colour is ignored: counting coloured symmetry gives many more groups.
- The flowchart is one of several in use.
- Glide lines are shown without their glide length, and each rotation centre is marked only with its highest order.
- Strokes are copied exactly, so a stroke drawn on a mirror line will meet its own reflection.

## Sources

- G. Pólya (1924), "Über die Analogie der Kristallsymmetrie in der Ebene", Zeitschrift für Kristallographie 60.
- J. H. Conway, H. Burgiel and C. Goodman-Strauss (2008), The Symmetries of Things, A K Peters.
- D. Schattschneider (1978), "The plane symmetry groups: their recognition and notation", American Mathematical Monthly 85.
- D. Schattschneider (1990), Visions of Symmetry: Notebooks, Periodic Drawings, and Related Work of M. C. Escher, W. H. Freeman.
- B. Grünbaum (2006), "What symmetry groups are present in the Alhambra?", Notices of the AMS 53(6).
- B. Grünbaum and G. C. Shephard (1987), Tilings and Patterns, W. H. Freeman.
- International Tables for Crystallography, Volume A: Space-group symmetry (plane groups 1 to 17).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with the Alhambra's walls and Fedorov's 1891 proof. Explain the simple version (four moves, 17 ways to repeat) before the advanced one (five lattices, why no fivefold turn). Use the key numbers: 17 groups, 2, 3, 4 and 6-fold turns, 0.38 × AB, 230 space groups. Correct the mistakes. Leave the Alhambra debate open. Close by inviting listeners to open the game and try chapter 2, Build a wallpaper.
