# Bend the Grid

## Episode facts

- **Game:** Bend the Grid, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/TMKCpXYEvcCWuoyHE6aHnQ
- **One-line idea:** A matrix is a recipe for moving every point of the plane at once. Drag two arrows and the whole grid follows.
- **Chapters:** 0 Origins, 1 Two arrows, 2 Named moves, 3 Doing two things, 4 Area and flips, 5 What it means.

## Where the idea came from

About two thousand years ago, a Chinese handbook called The Nine Chapters on the Mathematical Art, compiled by around the 1st century AD, posed a problem. Three bundles of top-grade grain, two of medium and one of low give 39 measures. Two other mixes give 34 and 26. What does one bundle of each give? The method, fangcheng, lays the numbers out as counting rods in columns on a board and clears one column against another. Today we call it elimination.

In 1809 Carl Friedrich Gauss fitted planet orbits to observations by least squares, and he solved the resulting equations by elimination too. For a long time the array was just a way to hold numbers while you worked on them.

In 1850 James Joseph Sylvester called such an array a matrix. In 1858 Arthur Cayley treated matrices as objects in their own right, which you can add and multiply, and he noted that the order of multiplication matters. In 1925 Max Born recognised the tables in Werner Heisenberg's new quantum mechanics as matrices. Today graphics chips and machine learning run on matrix products.

The turn in the story is from a box that holds numbers to a thing that does something. In the game, a matrix is a move: it bends the whole grid at once.

The timeline the game shows:

- **By c. 100 AD:** The Nine Chapters solves linear equations on a counting board.
- **1809:** Gauss publishes least squares in Theoria motus, solved by elimination.
- **1850:** Sylvester names the array a "matrix".
- **1858:** Cayley's Memoir on the Theory of Matrices: matrices multiply, and order matters.
- **1925:** Born sees that Heisenberg's quantum tables are matrices.
- **Today:** Graphics chips and machine learning run on matrix products.

## The idea, simply

Picture a grid on a stretchy sheet, with a red arrow and a blue arrow pinned at the middle. Move the two arrows and the whole grid follows, with its lines kept straight and evenly spaced. So the arrows' new spots tell you where every point goes, and those four numbers are the matrix.

Some ways of bending the grid are so common they have names: turning it, stretching it, slanting it like a pushed stack of cards, or flipping it like a mirror.

Doing one move and then another is also a single move. But the order matters: turning and then stretching usually ends up different from stretching and then turning, just as socks then shoes is not the same as shoes then socks.

One number tells you how much a move grows or shrinks the area of every shape. If that number is below zero, the grid has been flipped over like a mirror image. Some special directions only get stretched or squashed by the move, never turned.

Computers use these notes all the time, to turn and resize pictures in games and films and to find patterns in big tables of data.

## The idea, properly

**Two arrows decide everything.** The red arrow î and the blue arrow ĵ start one square long, pointing right and up. The move keeps the origin still and keeps grid lines straight, parallel and evenly spaced. So once you know where î and ĵ land, you know where every point lands: (x, y) goes to x lots of the new î plus y lots of the new ĵ. Write the two landing spots as columns and you have the matrix. The left column is where î lands; the right column is where ĵ lands.

**Named moves.** Rotate, scale, shear and reflect. Watch the mirror closely: on its way, the house goes flat. A flip that stays inside the flat plane has to pass through a squashed moment. A real mirror flip turns the page over through a third dimension.

**Composition.** Doing A then B is one matrix, written B·A. The move nearest the house acts first, as in f(g(x)). Order usually matters: B·A and A·B differ. Cayley noted this in 1858.

**The determinant.** A unit square starts with area 1. After the move its area is the determinant, ad − bc. Every shape's area is scaled by the same number. If the arrows swap sides, the plane has flipped and the determinant is negative. If it is zero, the plane collapses onto a line or a point, and no move can undo it.

**Eigenvectors.** These are directions that the move only stretches or shrinks, never turns. The stretch factor is the eigenvalue, λ. In the game a grey test arrow sweeps round a circle while its image follows; when the two point along the same line, you have found an eigenvector. A rotation has none in the plane, except a half turn, which flips every direction, and no turn at all, which leaves every direction alone.

**Where it is used.** In graphics, every corner of every shape in a game or film is multiplied by matrices to turn, scale and project it onto the screen, and graphics chips are built to do this very fast. In data, a table of measurements is a matrix. The eigenvectors of its spread point along the main directions in which the data varies; this is principal component analysis. The layers of a neural network are mostly matrix products with a simple bend between them.

### Key numbers

- **2×2:** the size of every matrix in the game: two arrows, four numbers.
- **39, 34 and 26:** the grain totals in the Nine Chapters problem.
- **1850 and 1858:** Sylvester names the matrix; Cayley multiplies them.
- **ad − bc:** the determinant, the area factor. Negative means flipped, zero means collapsed.
- **1:** the area of the shaded square before the move.
- **Rotate 90°, stretch across ×2:** two of the challenges in chapter 1.

## What you can try in the game

**Chapter 0, Origins.** See a sketch of a counting board and the timeline from the Nine Chapters to graphics chips.

**Chapter 1, Two arrows.** Drag the tips of î and ĵ, or type numbers into the matrix, and watch the grid and a little house follow. Try the challenges: rotate 90°, make the house twice as wide, squash it flat onto a line, and flip it so the chimney swaps sides.

**Chapter 2, Named moves.** Pick rotate, scale, shear or mirror, adjust the angle or amount, and watch the plane travel there. Watch the house go flat during the mirror.

**Chapter 3, Doing two things.** Choose a move A and a move B. One panel does A then B, the other B then A. Compare.

**Chapter 4, Area and flips.** Watch the shaded square's area track the determinant, and sweep a test arrow round to find the gold eigenvector lines.

**Chapter 5, What it means.** Read the summary and how matrices drive graphics and data.

## Common mistakes

- **"A matrix is just a table of numbers."** In the game it is a move. Its two columns say where the two arrows land, and that settles where every point goes.
- **"Order does not matter, like ordinary multiplication."** Usually B·A and A·B differ. Socks then shoes is not shoes then socks.
- **"A then B is written A·B."** It is written B·A. The move nearest the house acts first.
- **"A negative determinant means the area is negative."** It means the plane has flipped. The size of the number is the area factor.
- **"Every move has a direction it only stretches."** Most rotations have none in the plane.
- **"Sliding a picture sideways is a matrix move."** These moves keep the origin fixed. Graphics software adds an extra coordinate to fit sliding in.

## What we don't know or simplified

- Everything in the game is 2×2 and flat. The same ideas hold in any number of dimensions, where they are harder to draw.
- These moves always keep the origin fixed.
- The animations show one path from start to finish, chosen for looks. Only the final matrix is the move.
- Numbers on screen are rounded to two decimals.
- A rotation that is not a half turn (or no turn at all) still has eigenvalues, but they are complex numbers, with no direction in the plane to draw.
- The counting board in the origins scene is a sketch. Historical boards and rod layouts varied.

## Sources

- Shen Kangshen, J. N. Crossley and A. W.-C. Lun, The Nine Chapters on the Mathematical Art: Companion and Commentary, Oxford University Press (1999).
- C. F. Gauss, Theoria motus corporum coelestium in sectionibus conicis solem ambientium, Hamburg (1809).
- J. J. Sylvester, "Additions to the articles 'On a new class of theorems' and 'On Pascal's theorem'", Philosophical Magazine 37 (1850).
- A. Cayley, "A Memoir on the Theory of Matrices", Philosophical Transactions of the Royal Society of London 148 (1858).
- W. Heisenberg, "Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen", Zeitschrift für Physik 33 (1925).
- M. Born and P. Jordan, "Zur Quantenmechanik", Zeitschrift für Physik 34 (1925).
- V. J. Katz, A History of Mathematics: An Introduction, 3rd edition, Addison-Wesley (2009).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with the Nine Chapters grain problem, then Sylvester's 1850 name and Cayley's 1858 memoir. Explain the simple version (two arrows move the whole grid) before the advanced one (order, determinant, eigenvectors). Use the key numbers: 2×2, ad − bc, 39, 34, 26. Correct the mistakes, especially that order never matters. No verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Doing two things.
