# Counting Dots

## Episode facts

- **Game:** Counting Dots, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/PjmgmyW9cXPtW7FyXd3N3Z
- **One-line idea:** Stretch a band over a pegboard, count the pegs it touches and the pegs it traps, and the area falls out. This is Pick's theorem.
- **Chapters:** 0 Origins, 1 Squares and triangles, 2 Your own band, 3 Why it works, 4 Where it fails, 5 What it means.

## Where the idea came from

Georg Alexander Pick was born in Vienna in 1859 and spent most of his working life as a mathematics professor at the German university in Prague. In the 1890s, number theorists were learning to answer questions about whole numbers by drawing grids of points and looking at shapes laid over them. Hermann Minkowski's book on this "geometry of numbers" appeared in 1896.

In 1899 Pick published a short paper, Geometrisches zur Zahlenlehre, in a Prague science journal, Lotos. In it was a rule: for a polygon whose corners are grid points, the area equals the points inside plus half the points on the edge, minus one. Area, a thing you measure, became a thing you count.

The rule drew little notice for decades. Hugo Steinhaus's popular book Mathematical Snapshots later brought it to a wide audience, and it is now a school favourite.

Pick retired in 1927 and moved to Vienna. After Nazi Germany annexed Austria in 1938 he returned to Prague. In July 1942 he was deported to the Theresienstadt concentration camp, where he died on 26 July 1942, aged 82. He was one of the many Jewish people murdered in the Holocaust.

The timeline the game shows:

- **1859:** Georg Alexander Pick is born in Vienna.
- **1896:** Hermann Minkowski's Geometrie der Zahlen makes grids of points a tool of number theory.
- **1899:** Pick publishes his dot-counting area rule in Prague.
- **1942:** Pick, aged 82, dies in the Theresienstadt camp.
- **1957:** John Reeve shows the rule has no simple 3D copy.

## The idea, simply

Put a stretchy band around some pegs on a board. If you count the pegs inside and the pegs the band touches, you can work out how much board the band covers, without a ruler.

Call the pegs trapped inside the green pegs, and the pegs the band touches the blue pegs. Add the green pegs to half the blue pegs, take away one, and you get the area in little squares. However odd your shape, as long as the band does not cross itself and its corners sit on pegs, the count and the measured area come out the same.

Why? Cut a shape into two pieces and the peg counts of the pieces add up the right way, just like the areas do. Keep cutting until every piece is a tiny triangle with no pegs inside. Each tiny triangle covers exactly half a square, so counting them is the same as counting pegs.

## The idea, properly

**The rule.** The pegs sit one unit apart, so each little square of the board has area 1. For a shape on the board write I for the pegs strictly inside and B for the pegs on the band. Pick's theorem says the area is A = I + B/2 − 1. The game checks this against the shoelace formula, which works the area out from the corner coordinates alone: add up x₁y₂ − x₂y₁ around the shape and halve the total.

**Counting the boundary.** B is counted edge by edge. An edge that runs 6 across and 4 up passes through gcd(6, 4) = 2 steps, so it holds 2 pegs if you count one end and not the other. Adding that up around the shape counts every touched peg once.

**Examples.** The 3 × 3 square has I = 4 and B = 12: 4 + 6 − 1 = 9. The tilted square touches only its 4 corners, yet traps 16 pegs: 16 + 2 − 1 = 17. The sliver traps nothing and touches 3 pegs, so its area is ½ even though it is 8 units long.

**Simple polygons.** The theorem is about simple polygons: one closed loop with no crossings. The shape does not have to be convex. Dents, spikes and long thin arms all obey the rule. A peg can lie on the band without being a corner; it still counts in B.

**Why it works, in three steps.** First, the count adds up when you glue. Cut a shape along a line between two corners, and say the cut has k steps, so k + 1 pegs. In the whole shape, the k − 1 pegs in the middle of the cut are inside. In the pieces, each of them is on the edge of both, so it counts ½ + ½ = 1. The two end pegs count ½ each in the whole and ½ + ½ each in the pieces, one extra in total, and the pieces' extra "− 1" pays for it exactly. So I + B/2 − 1 of the whole equals the sum for the pieces, just as areas add.

Second, everything cuts into empty triangles. A triangle with a peg on an edge splits in two; one with a peg inside splits in three. In the end every triangle touches only its 3 corners and traps nothing. Its count is 0 + 3/2 − 1 = ½.

Third, empty triangles have area ½. Turn a copy of an empty triangle around and the two make a parallelogram with pegs only at its corners. Copies of that parallelogram tile the whole board with one peg per tile, so each tile has area 1 and the triangle has area ½. Area and the count both add when you glue, and they agree on the smallest pieces, so they agree on every shape. Counting the pieces gives 2I + B − 2 triangles.

**Where it fails.** For a region with h polygonal holes, counting the pegs on every boundary in B, the area is A = I + B/2 − 1 + h. Each hole is a missing piece, and putting it back costs one. Another way to write it is A = I + B/2 − χ, where χ = 1 − h is the Euler characteristic of the region. Move a corner off the pegs and the rule breaks: in the game's example the triangle keeps its base and height, so its area stays 24, but the peg counts jump around as edges sweep over pegs. In 3D, John Reeve in 1957 described tetrahedra with corners (0,0,0), (1,0,0), (0,1,0) and (1,1,r). For every height r they contain no grid points except their 4 corners, yet their volume is r/6. Same counts, any volume you like, so no formula in those two counts can work. Reeve showed that a correct 3D formula needs extra information, such as counts on a finer grid.

**What it links.** Pick's theorem links two ideas of size. Area is continuous; peg counts are whole numbers. The same tie between counting and measuring runs through the geometry of numbers, and in higher dimensions it grows into the theory of Ehrhart polynomials, which counts grid points in scaled-up shapes.

### Key numbers

- **A = I + B/2 − 1:** Pick's rule.
- **9:** the 3 × 3 square, from I = 4 and B = 12.
- **17:** the tilted square, from 16 trapped pegs and 4 touched.
- **½:** the sliver's area, and the area of every empty grid triangle.
- **2I + B − 2:** the number of empty triangles a shape cuts into.
- **+ h:** one extra unit of area for each hole.
- **r/6:** the volume of Reeve's tetrahedra, whatever their peg counts.
- **11 by 11:** the pegs on the game's board.

## What you can try in the game

**Chapter 0, Origins.** Pick's short paper from Prague in 1899, and his life, with the timeline.

**Chapter 1, Squares and triangles.** Pick a shape: unit square, 3 × 3 square, right triangle, tilted square, sliver or hexagon. Watch the green and blue pegs, and see the last two numbers under the board agree.

**Chapter 2, Your own band.** Tap pegs to hook the band, then close it. Bands that would cross themselves are refused. Drag corners once it is closed, or press Random band for a seeded shape. Keyboard users can move with the arrow keys and press Enter.

**Chapter 3, Why it works.** Three steps: Glue two pieces, Cut into triangles, and The smallest triangle. Lay the triangles one at a time or all at once, and lean the top corner of the smallest triangle to see its area stay ½.

**Chapter 4, Where it fails.** Three tabs. Holes: add 0, 1 or 2 holes and see each add one. Off the grid: move the top corner across and watch the count drift while the true area stays 24. In 3D: change the height of Reeve's tetrahedron and see the volume change while the counts do not.

**Chapter 5, What it means.** Area you can count, and where the idea leads.

## Common mistakes

- **"Pick's rule works for any shape on a grid."** Every corner must sit on a peg, and the band must not cross itself. Off-grid corners break the rule.
- **"It only works for convex shapes."** Dents, spikes and long thin arms all obey it.
- **"A long shape must have a big area."** The sliver is 8 units long, traps nothing, touches 3 pegs, and has area ½.
- **"Only corners count as touched pegs."** A peg lying on the band without being a corner still counts in B.
- **"Holes don't matter."** Each hole adds one: A = I + B/2 − 1 + h.
- **"There's an easy 3D version."** Reeve's tetrahedra have the same counts and any volume you like, so no formula in those two counts can work.

## What we don't know or simplified

- The board is 11 by 11 pegs. The theorem holds on a grid of any size.
- It needs a simple polygon with every corner on a peg. Holes are handled by the + h version.
- It also works on a slanted grid of evenly spaced points, if area is measured in grid cells (the parallelogram between four neighbouring points).
- All counts in the game are exact whole-number arithmetic, and each shape is checked against the shoelace formula.

## Sources

- G. Pick, "Geometrisches zur Zahlenlehre", Sitzungsberichte des deutschen naturwissenschaftlich-medicinischen Vereines für Böhmen "Lotos" in Prag, 1899.
- J. E. Reeve, "On the volume of lattice polyhedra", Proceedings of the London Mathematical Society, 1957.
- H. Steinhaus, Mathematical Snapshots, Oxford University Press.
- B. Grünbaum and G. C. Shephard, "Pick's theorem", The American Mathematical Monthly, 1993.
- J. J. O'Connor and E. F. Robertson, "Georg Alexander Pick", MacTutor History of Mathematics archive, University of St Andrews.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Pick's 1899 paper in Prague, and his death at Theresienstadt in 1942, told with care. Explain the simple version (count inside, add half the edge, take one) before the advanced one (gluing, empty triangles of area ½, holes, Reeve's 3D). Use the key numbers: A = I + B/2 − 1, 9, 17, ½. Correct the mistakes, especially off-grid corners. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Your own band.
