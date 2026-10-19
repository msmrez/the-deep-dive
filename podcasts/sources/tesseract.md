# The Fourth Dimension

## Episode facts

- **Game:** The Fourth Dimension, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/SNJAVXa58SCVLwr774xdDt
- **One-line idea:** The tesseract, or four-dimensional cube. See it the only ways a three-dimensional being can: by its slices, its shadows and its unfoldings.
- **Chapters:** 0 Origins, 1 Flatland first, 2 Building up, 3 Shadows, 4 Slicing, 5 Unfolding, 6 What it means.

## Where the idea came from

For most of history, geometry described the space around us, and that space has three dimensions. A fourth seemed to make no sense. In the nineteenth century, algebra changed the question. A point could be written as a list of numbers, and nothing stopped the list from having four entries.

Between 1850 and 1852 the Swiss mathematician Ludwig Schläfli worked out which perfectly regular shapes exist in any number of dimensions. He found six in four dimensions. His long manuscript was not published until 1901, six years after his death. In 1854 Bernhard Riemann's lecture at Göttingen treated spaces of any number of dimensions as ordinary geometry.

In 1884 the London headmaster Edwin Abbott Abbott published Flatland, narrated by "A Square". A sphere visits his flat world and he sees only a circle that grows and shrinks. The book asks you to be the square. In 1888 Charles Howard Hinton's A New Era of Thought named the four-dimensional cube the tesseract and offered coloured cubes as exercises for picturing it.

In 1908 Hermann Minkowski joined space and time into one four-dimensional spacetime. That is a different fourth dimension, as the last chapter explains.

The timeline the game shows:

- **1852:** Ludwig Schläfli finishes his study of regular shapes in any number of dimensions.
- **1854:** Bernhard Riemann's Göttingen lecture treats space of any number of dimensions.
- **1884:** Edwin Abbott Abbott publishes Flatland.
- **1888:** Charles Howard Hinton names the tesseract in A New Era of Thought.
- **1901:** Schläfli's manuscript is published, six years after his death.
- **1908:** Hermann Minkowski joins space and time into spacetime.

## The idea, simply

Our world has three directions: left and right, forward and back, up and down. In the 1800s some writers and mathematicians asked what a fourth direction would be like. You can't point to it, but you can study its slices and shadows, the way a flat creature might study a ball.

Imagine you are a flat drawing living on a tabletop. A ball passing through your table would look to you like a dot that grows into a circle, then shrinks and vanishes. Now we are the flat creature: if a tesseract drifted through our space, we would see a solid shape appear, change and vanish.

Drag a dot and it draws a line. Drag the line sideways and it sweeps out a square; lift the square and it sweeps out a cube. Do the same to a cube in a new, fourth direction and you get a tesseract, with 16 corners. A cardboard box cut open lies flat as a cross of six squares; a tesseract cut open is a cross of eight cubes, and folding it back up needs the fourth direction.

Nobody can see four dimensions, but we can know exactly what is there by counting, slicing and looking at shadows.

## The idea, properly

**Flatland first.** The square lives in a plane and sees only where things from our space overlap it, one slice at a time. A sphere of radius R whose centre is a height h from the plane cuts it in a circle of radius √(R² − h²). A cube is more surprising. Face first, every slice is the same square. Edge first, the slices are rectangles. Corner first, you meet a point, then a growing triangle, then a hexagon at the middle, then a triangle again. Tilted at an odd angle, a cube can even give a five-sided slice. The square has to stack the slices in its mind, in time.

**Building up.** Each shape is two copies of the one before, with every pair of matching corners joined by a new edge. The game does not type the numbers in. It lists every corner as coordinates of ±1, so a tesseract has 2⁴ = 16 corners. Two corners share an edge when they differ in exactly one coordinate; a square face agrees on all but two coordinates, and a cube cell on all but three. Counting gives 16 corners, 32 edges, 24 squares and 8 cubes. Behind the table is a formula: a k-dimensional piece of an n-cube is C(n,k)·2^(n−k), the coefficients of (x + 2)^n, a cousin of Pascal's triangle. And 16 − 32 + 24 − 8 = 0: Euler's alternating sum, one dimension up.

**Shadows.** In three dimensions you turn things within a plane: XY, XZ or YZ. Four dimensions have six such planes. The game turns the tesseract in the three planes that involve the new direction W, each a 4×4 matrix with a cosine and a sine in four places. It checks each matrix is orthonormal, so all 32 edges keep their length of 2, while their shadows stretch and shrink. In perspective, an eye at w = 3 looks along W and scales a point at height w by 3/(3 − w), so the nearer cube looks bigger and the far one sits inside it. In orthographic view, the w coordinate is simply dropped. Two steps happen: 4D to 3D, then 3D to your flat screen.

**Slicing.** Our space is a flat 3D "hyperplane" inside four dimensions. The game finds where it crosses each of the 32 edges; those points are the corners of the slice. Cube first, every slice is the same cube. Square first gives a box whose height grows then shrinks. Edge first gives triangular prisms and, in the middle, hexagonal prisms. Corner first starts as a point, grows into a tetrahedron, loses its corners and becomes an octahedron halfway through, then reverses.

**Unfolding.** A cube's net is six squares; each outer square turns 90° about the edge it shares with its neighbour. A tesseract's net is eight cubes in a cross: a column of four with four more around the second, the arrangement in Salvador Dalí's painting Corpus Hypercubus (1954). Each outer cube turns 90° about a shared square, in a plane that includes W. At 90° the corners meet in exactly the 16 corners of a tesseract. A cube has 11 different nets. The tesseract has 261, a count published by Peter Turney in 1984.

**Time is a different fourth dimension.** In 1908 Minkowski showed that Einstein's 1905 special relativity reads naturally as geometry in four-dimensional spacetime. The game gives a widely quoted English translation of his lecture: "Henceforth space by itself, and time by itself, are doomed to fade away into mere shadows, and only a kind of union of the two will preserve an independent reality." But in the game, distance follows x² + y² + z² + w². In spacetime the time part enters with the opposite sign, x² + y² + z² − (ct)². So you cannot simply turn a ruler until it points along time.

### Key numbers

- **16, 32, 24, 8:** corners, edges, squares and cubes of a tesseract.
- **16 − 32 + 24 − 8 = 0:** Euler's alternating sum one dimension up.
- **6 planes:** the planes of rotation in four dimensions.
- **Length 2:** every edge, which never stretches as the shadow turns.
- **6:** the perfectly regular shapes Schläfli found in four dimensions.
- **11 and 261:** the nets of a cube and of a tesseract.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Schläfli to Minkowski, and drag to turn the tesseract.

**Chapter 1, Flatland first.** Push a sphere, or a cube face first, edge first, corner first or tilted, through the plane and watch the slices the square sees. The strip below shows the line the square would actually see.

**Chapter 2, Building up.** Build a segment, square, cube and tesseract by sweeping, and watch the table of corners, edges, squares, cubes and 4-cubes fill in.

**Chapter 3, Shadows.** Turn the tesseract in the XW, YW and ZW planes, switch between perspective and orthographic, and highlight each of the 8 cubes in turn.

**Chapter 4, Slicing.** Pass the tesseract through our space cube first, square first, edge first or corner first. Corner first, watch a tetrahedron become an octahedron.

**Chapter 5, Unfolding.** Fold the cube net, then the tesseract net, and watch the readout count the corners meeting at 16.

**Chapter 6, What it means.** Read why time is a different fourth dimension from the one in the game.

## Common mistakes

- **"Time is the fourth dimension, the same as a fourth direction of space."** Spacetime's time part enters distance with the opposite sign, so it behaves differently from the W direction in the game.
- **"The tesseract stretches and turns inside out as it rotates."** Only its shadow does. In four dimensions all 32 edges keep their length of 2.
- **"A slice tells you the whole shape."** A cube can arrive as a square, a triangle or a hexagon, depending on how it is tilted. The whole shape comes from stacking slices.
- **"The crossings in the pictures are in the real object."** Pictures are projections onto a flat screen; overlaps and crossings in them are not there in the real object.
- **"Physics has shown there is, or isn't, an extra space direction."** Whether our universe has an extra direction of space is a separate question, which physics has not settled.

## What we don't know or simplified

- Every shape is the cube with corners at ±1 and edges of length 2.
- Pictures are projections onto your flat screen, so overlaps and crossings in them are not there in the real object.
- Slices are computed exactly, but only along the four directions offered. Other tilts give other shapes.
- A real Flatlander would see only the edge of each slice, as a line; the main view shows the plane from above.
- Dragging the picture turns the 3D shadow in our own space, not in W.
- Hinton's coloured cubes are only echoed in the edge colours; the game does not reproduce his exercises.

## Sources

- Edwin A. Abbott, Flatland: A Romance of Many Dimensions (Seeley & Co., 1884).
- Charles Howard Hinton, A New Era of Thought (1888) and The Fourth Dimension (1904).
- Ludwig Schläfli, Theorie der vielfachen Kontinuität (written 1850–52, published 1901).
- Bernhard Riemann, "Über die Hypothesen, welche der Geometrie zu Grunde liegen" (lecture 1854, published 1868).
- Hermann Minkowski, "Raum und Zeit" (lecture, Cologne, 1908).
- H. S. M. Coxeter, Regular Polytopes (1948).
- Thomas F. Banchoff, Beyond the Third Dimension (Scientific American Library, 1990).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Flatland's square in 1884 and Hinton naming the tesseract in 1888. Explain the simple version (slices and shadows of a ball) before the advanced one (coordinates, rotations, nets). Use the key numbers: 16, 32, 24, 8, edges of length 2, 261 nets. Correct the mistakes, especially that time is the same kind of fourth dimension. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, Slicing.
