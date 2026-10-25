# The Mandelbrot Coast

## Episode facts

- **Game:** The Mandelbrot Coast, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/LePF9B9Mwwxp4sptnP1UP6
- **One-line idea:** One short rule, z → z² + c, draws a coastline with detail at every scale.
- **Chapters:** 0 Origins, 1 Measure the coast, 2 One rule, 3 The set, 4 Julia sets, 5 What it means.

## Where the idea came from

In the 1940s the English physicist Lewis Fry Richardson was studying the causes of war. He wanted to test whether neighbours with longer shared borders fought more often, so he looked up border lengths. The published figures disagreed: Spain gave its border with Portugal as 987 km, Portugal gave 1,214 km.

Richardson measured coasts and borders on maps by walking dividers along them. The shorter he set the dividers, the longer the line came out, following a steady power law. He died in 1953, and the study appeared in 1961.

In 1967 Benoit Mandelbrot, a mathematician at IBM, asked in the journal Science how long the coast of Britain is. His answer: it depends on your ruler, and the exponent in Richardson's law acts like a dimension between 1 and 2. Mathematicians had called such curves monsters. In 1975 Mandelbrot named them fractals.

Much earlier, around 1918, Gaston Julia and Pierre Fatou had studied what happens when you repeat a rule like z → z² + c, with no way to see the result. At IBM, Mandelbrot had computers to draw it.

The timeline the game shows:

- **1904:** Helge von Koch publishes a curve with no tangent anywhere.
- **1918:** Gaston Julia's memoir on iterating rational functions. Pierre Fatou's follows in 1919–20.
- **1961:** Richardson's coastline measurements appear, eight years after his death.
- **1967:** Mandelbrot asks "How Long Is the Coast of Britain?" in Science.
- **1980:** Mandelbrot publishes computer pictures of the set made at IBM.
- **1982:** The Fractal Geometry of Nature. Adrien Douady and John Hubbard prove the set is connected.

## The idea, simply

How long is the coast of a country? Richardson found that the answer grows the smaller your ruler, because every bay has smaller bays inside it. Walk a ruler along a wiggly shore and count the steps: a shorter ruler follows more of the little bends, so the coast comes out longer every time. How fast it grows tells you how crinkly the shape is. Shapes like this, with wiggles inside wiggles, are called fractals.

The most famous fractal comes from a tiny recipe. Pick a point, then over and over multiply your number by itself and add the point. For some points the numbers stay close to home forever; for others they run off further and further. Colour every point that stays as land and every point that runs away as sea. The coastline between them is the edge of the Mandelbrot set. Zoom in and you keep finding new curls, spirals and tiny copies of the whole shape.

Keep the recipe the same and change where you start instead, and each point gives its own picture, called a Julia set. When the point is on the Mandelbrot land, its picture is all one piece; when it is out at sea, the picture breaks into dust.

## The idea, properly

**Measuring a coast.** Walk a ruler along the shore, tip to tip, the way Richardson walked dividers over a map. Count the steps and multiply by the ruler. Then pick a shorter ruler. Plotted on log scales, the points fall on a line. If its slope is −s, the dimension is D = 1 + s. A smooth line has D = 1; a curve that crinkles enough to fill a sheet approaches 2. Richardson's figures for the west coast of Britain give about 1.25. A smooth curve settles on one length as the ruler shrinks; a coast never does.

**The Koch curve.** Von Koch's 1904 curve replaces every straight piece with four pieces each a third as long. A ruler three times shorter takes four times as many steps, so the length grows by 4/3 each time, and the dimension is log 4 / log 3, about 1.26.

**One rule.** Pick a point c on the plane of complex numbers. Start at z = 0 and apply z → z² + c again and again. The points z₁, z₂, z₃ and so on are the orbit of c. Why the magic number 2? Once |z| is bigger than 2, and at least |c|, squaring grows it faster than adding c can pull it back, so every later step is further out. Crossing the circle of radius 2 means the orbit is gone for good.

**The set.** The points whose orbits stay bounded form the Mandelbrot set. In the game it is drawn as ochre land; escaping points are sea, shaded by how many steps they took, with contours of escape time. Each pixel runs the rule up to a few thousand times, and a pixel that has not escaped by then is counted as land, so the finest filaments are approximations. The game's numbers are 64-bit floating point, good to about 16 digits. Past a zoom of about ×10¹³ neighbouring pixels get the same coordinates and the picture breaks into blocks, so the zoom stops there.

**Julia sets.** Keep c fixed and test every starting point z₀ under the same rule. The starting points that stay bounded form the filled Julia set of c. Its edge is the Julia set. Julia and Fatou proved the pattern: when c is in the Mandelbrot set its Julia set is one connected piece. When c is outside, the Julia set shatters into dust, infinitely many separate points. The Mandelbrot set is a map of which Julia sets hold together.

**In nature.** The same idea of repeating a rule at smaller scales describes coastlines, ferns, river networks and the branching airways of lungs, over the range of scales where nature keeps it up.

### Key numbers

- **987 km and 1,214 km:** Spain's and Portugal's figures for the same border.
- **D = 1 + s:** the dimension from the slope of Richardson's log plot.
- **About 1.25:** the dimension of the west coast of Britain from Richardson's figures.
- **log 4 / log 3, about 1.26:** the Koch curve's dimension.
- **2:** the escape radius. Once an orbit passes it, it never comes back.
- **200 steps:** the test for a dot in chapter 2; pictures of the set use up to a few thousand.
- **About ×10¹³:** the deepest zoom 64-bit numbers allow.

## What you can try in the game

**Chapter 0, Origins.** Read Richardson's border puzzle and the timeline from von Koch in 1904 to Douady and Hubbard in 1982.

**Chapter 1, Measure the coast.** Pick a ruler and walk it along a coast, or press "Measure with every ruler" and watch the points fall on a line in the log plot. Switch to the Koch curve, or press "New coast" for a fresh shoreline.

**Chapter 2, One rule.** Tap or drag on the plane to choose c and watch its orbit. Try the presets 0, −1, i, −2, 0.26, 1 and −0.12 + 0.75i, then "Test 600 more points" to see which stay inside after 200 steps.

**Chapter 3, The set.** Drag to pan and scroll, pinch or double tap to zoom. Take the dives to Seahorse Valley, Elephant Valley, a small copy of the set, or a deep dive.

**Chapter 4, Julia sets.** Drag c across the Mandelbrot set and watch its Julia set redraw. Compare the Rabbit, the Seahorse, and 0.37 + 0.1i, which breaks into dust.

**Chapter 5, What it means.** See the summary, including Barnsley's fern.

## Common mistakes

- **"A coastline has one true length."** Measured with a shorter ruler it comes out longer. Richardson's figures for Britain give a dimension of about 1.25.
- **"Fractal dimension must be a whole number."** A smooth line has dimension 1, but crinkly curves sit between 1 and 2, like 1.26 for the Koch curve.
- **"The Mandelbrot set is drawn by a complicated formula."** It comes from one squaring and one addition, z → z² + c, repeated.
- **"The pictures are exact."** Every picture is an estimate. A pixel tests one point for a limited number of steps, so slow escapers can be drawn as land and thin filaments can be missed.
- **"Julia sets and the Mandelbrot set are the same thing."** The Mandelbrot set varies c starting from 0; a Julia set fixes c and varies the starting point. The Mandelbrot set maps which Julia sets are connected.
- **"Ferns and lungs are fractal forever."** They repeat their pattern a handful of times, not forever.

## What we don't know or simplified

- The coast in chapter 1 is made by midpoint displacement with a fixed seed. Real coastlines are fractal only between some smallest and largest scale, and their measured dimension depends on the map and method.
- Every picture of the set is an estimate; thin filaments can be missed.
- Zooming is limited by 64-bit numbers, near ×10¹³. Deeper zooms need higher-precision arithmetic.
- The fern is Michael Barnsley's model from 1988, not a measured plant.
- Douady and Hubbard proved the set is connected. Whether it is locally connected is still an open problem.

## Sources

- L. F. Richardson, "The problem of contiguity: an appendix to Statistics of Deadly Quarrels", General Systems Yearbook 6 (1961).
- B. Mandelbrot, "How Long Is the Coast of Britain? Statistical Self-Similarity and Fractional Dimension", Science 156 (1967), 636–638.
- G. Julia, "Mémoire sur l'itération des fonctions rationnelles", J. Math. Pures Appl. (1918).
- P. Fatou, "Sur les équations fonctionnelles", Bull. Soc. Math. France 47 (1919) and 48 (1920).
- H. von Koch, "Sur une courbe continue sans tangente…", Arkiv för Matematik (1904).
- B. Mandelbrot, "Fractal aspects of the iteration of z → λz(1−z) for complex λ and z", Annals of the New York Academy of Sciences 357 (1980).
- B. Mandelbrot, The Fractal Geometry of Nature, W. H. Freeman (1982).
- A. Douady and J. H. Hubbard, "Itération des polynômes quadratiques complexes", C. R. Acad. Sci. Paris 294 (1982), and Étude dynamique des polynômes complexes, Publ. Math. d'Orsay (1984–85). They named the set after Mandelbrot.
- R. Brooks and J. P. Matelski, "The dynamics of 2-generator subgroups of PSL(2,C)", in Riemann Surfaces and Related Topics: Proceedings of the 1978 Stony Brook Conference (1981). An early printed picture of the set.
- M. Barnsley, Fractals Everywhere, Academic Press (1988).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Richardson's border puzzle and Mandelbrot's 1967 coast of Britain question. Explain the simple version (a shorter ruler finds a longer coast) before the advanced one (z → z² + c and Julia sets). Use the key numbers: 987 vs 1,214 km, dimension 1.25, escape radius 2. Correct the mistakes. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, The set.
