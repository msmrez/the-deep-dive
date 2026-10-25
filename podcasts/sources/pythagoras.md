# Proof Without Words

## Episode facts

- **Game:** Proof Without Words, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/87oCuovm2QdVqFZHM2FP3u
- **One-line idea:** Slide the pieces until the areas speak for themselves: why a² + b² = c².
- **Chapters:** 0 Origins, 1 The claim, 2 Four triangles, 3 Perigal's pieces, 4 Euclid's windmill, 5 Beyond, 6 What it means.

## Where the idea came from

The rule is older than the man it is named after. Scribes in Old Babylonian Mesopotamia, around 1800 BC, worked with it. A round school tablet now called YBC 7289 shows a square with its diagonals and a very good value for the square root of 2. A tablet called Plimpton 322 lists numbers that fit right triangles with whole-number sides.

In India, the Baudhayana Sulba Sutra, a manual for laying out fire altars with cords, states that the diagonal of a rectangle makes as much area as its two sides together. In China, the Zhoubi Suanjing discusses the 3, 4, 5 triangle.

Pythagoras of Samos lived in the 500s BC. None of his writing survives, and the stories that credit him come from writers centuries later. Nobody knows whether he proved it. The oldest proof we have in full is in Euclid's Elements, Book I, Proposition 47, around 300 BC.

What changed was the move from "it works every time we tried" to "it must work for every right triangle". People have since found hundreds of proofs. Some need almost no words.

The timeline the game shows:

- **c. 1800 BC:** Old Babylonian tablets such as Plimpton 322 and YBC 7289 use right-triangle relations.
- **c. 800–500 BC:** The Baudhayana Sulba Sutra states the rule for altar building (dates uncertain).
- **c. 300 BC:** Euclid's Elements I.47: the oldest proof that survives in full.
- **3rd century AD:** Zhao Shuang's commentary on the Chinese Zhoubi Suanjing adds the hypotenuse diagram.
- **1873:** Henry Perigal publishes his five-piece dissection.
- **1876:** James A. Garfield publishes a proof with a trapezoid.

## The idea, simply

Take a triangle with one square corner, like the corner of a book. Draw a square on each side. However you stretch it, the two smaller squares cover exactly as much space as the biggest one. People in Babylon used this long before the Greeks, builders in India knew it too, old Chinese books record it, and later people found ways to show it is always true, some with pictures alone.

One way: put four copies of the same triangle inside a square frame. Slide them around and the empty space changes shape, first one tilted square, then two smaller squares. The frame and the triangles stay the same, so the empty space is the same size both times.

Another way: cut the middle-sized square into four pieces with two straight cuts. Without turning anything, slide the four pieces and the small square into the big empty square. They fill it exactly.

A picture can be a proof if you can check every piece of it. Maps, screens and builders use this fact every day to work out straight-line distances.

## The idea, properly

**The claim.** In a right triangle with legs a and b, the longest side, opposite the right angle, is the hypotenuse c, and a² + b² = c². With 3, 4, 5: 9 small squares plus 16 make 25. Whole-number triangles like this are rare; most choices give a hypotenuse with an endless decimal. Checking cases is evidence, and a list of examples can never cover every triangle. The game's next three chapters each prove it for all right triangles at once.

**Four triangles in a frame.** The frame is a square with side a + b, holding four copies of the triangle. In arrangement 1 the uncovered region is a square standing on its corner, with side c. In arrangement 2 the triangles pair up into two a × b rectangles, and the uncovered region is two squares, a² and b². Both times the uncovered area is the frame minus four triangles, so c² = a² + b². One hidden step needs checking: the tilted hole really is a square. At each of its corners, the two sharp angles of the triangle and the hole's angle make a straight line. The sharp angles add to 90°, so the hole's angle is 90° too. This picture is often linked to the hypotenuse diagram, xian tu, in Zhao Shuang's commentary, which shows four triangles around a square on the hypotenuse. Who first drew this exact two-arrangement version is not known.

**Perigal's five pieces.** Henry Perigal, an English amateur mathematician, published this dissection in 1873, after finding it decades earlier. Through the centre of the square on the longer leg b, draw one line parallel to the hypotenuse and one at right angles to it. They cut b² into four matching pieces. Slide them into the square on c, and the small square a² fills the hole in the middle. No piece ever turns. Why it fits: each cut runs across b² in a segment exactly c long, so the pieces line the four sides of c² with no gap. What remains in the middle has area c² − b², and its edges are the old edges of b², making it a square that a² fills.

**Euclid's windmill.** Euclid's figure for I.47 is often called the windmill. Drop a line from the right angle straight across the square on the hypotenuse. It splits c² into two rectangles, and Euclid shows that the square on each leg has the same area as the rectangle on its side. The game shows this with shears. A shear slides every point parallel to one line, by an amount that grows with its distance from that line. Base and height do not change, so area does not change. Each leg square leans, then leans again, straight down, into its rectangle. Euclid himself argues with pairs of matching triangles and the rule that a triangle is half of a parallelogram with the same base and height; the shears are a common modern retelling.

**Whole-number triples.** Pick whole numbers m > n. Then m² − n², 2mn and m² + n² always form a right triangle. Plimpton 322, now at Columbia University, has columns that match the short side and the diagonal of such triangles, for example 119 and 169, with the other side 120. Scholars still disagree about why it was made: as a teacher's aid for setting problems, as a kind of table of angles, or for something else.

**The converse and beyond.** Euclid's next proposition, I.48, proves the rule backwards: if a² + b² = c², the angle opposite c is a right angle. Open the angle past 90° and c² becomes bigger than a² + b²; close it and c² is smaller. The gap is 2ab·cos C, the law of cosines. Any three similar shapes built on the sides add up the same way, because area grows with the square of size; Euclid proves this in Book VI, Proposition 31. In 1876, while a member of the US House of Representatives, James A. Garfield published a proof with a trapezoid made of two copies of the triangle and one right triangle with two sides of length c. Its area is (a + b)²/2, the three triangles give ab + c²/2, and setting them equal leaves a² + b² = c². It is half of the four-triangle frame. Garfield became President in 1881.

### Key numbers

- **a² + b² = c²:** the theorem, for every right triangle on a flat surface.
- **3, 4, 5:** 9 + 16 = 25; also 5, 12, 13.
- **a + b:** the side of the frame holding four triangles.
- **5 pieces:** Perigal's dissection, four from b² plus a².
- **119, 120, 169:** a triple matching numbers on Plimpton 322.
- **m² − n², 2mn, m² + n²:** the recipe for whole-number triples.
- **2ab·cos C:** the gap when the angle is not 90°, the law of cosines.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Babylonian tablets to Garfield in 1876.

**Chapter 1, The claim.** Drag the handles or use the sliders for legs a and b. Press "3, 4, 5" or "5, 12, 13 (scaled)" and switch on the unit squares to count them.

**Chapter 2, Four triangles.** Drag triangles or press "Arrangement 1" and "Arrangement 2" to watch the uncovered area change shape. Try "Random triangle" with different seeds.

**Chapter 3, Perigal's pieces.** Show the slots, then drag each piece into the square on c, place them one at a time, or slide them all in.

**Chapter 4, Euclid's windmill.** Press "Play" or step through the shears and watch the areas stay fixed as each square leans twice, the second time straight down, into its rectangle.

**Chapter 5, Beyond.** Explore whole-number triples, open and close the angle for the converse, build squares, half circles or triangles on the sides, and see Garfield's trapezoid.

**Chapter 6, What it means.** Revisit the claim, the triangles, Perigal and the windmill.

## Common mistakes

- **"Pythagoras discovered it."** Babylonian scribes used it around 1800 BC, and it appears in Indian and Chinese texts. Nobody knows whether Pythagoras proved it.
- **"Checking lots of triangles proves it."** Checking cases is evidence, and no list of examples covers every triangle. A proof covers them all at once.
- **"Most right triangles have whole-number sides."** Whole-number triangles like 3, 4, 5 are rare. Most give a hypotenuse with an endless decimal.
- **"A picture is automatically a proof."** A picture proves only once you check what it quietly assumes, such as that the tilted hole really is a square.
- **"It only works with squares."** Any three similar shapes on the sides add up the same way, such as half circles.
- **"It is true on any surface."** The theorem belongs to flat geometry. On a curved surface such as a sphere it fails.

## What we don't know or simplified

- The game computes in floating-point numbers and rounds readouts to two decimals.
- The code tests the hidden assumptions numerically for many random triangles. That is a check, not a proof.
- Euclid's own argument uses congruent triangles; the shears in chapter 4 retell it.
- The theorem belongs to flat (Euclidean) geometry. On a curved surface such as a sphere it fails.
- Dates for the Sulba Sutras and for the Zhoubi Suanjing are approximate, and what Plimpton 322 was for is debated.

## Sources

- T. L. Heath (trans.), The Thirteen Books of Euclid's Elements, Cambridge, 1908. Book I, Props. 47–48; Book VI, Prop. 31.
- Eli Maor, The Pythagorean Theorem: A 4,000-Year History, Princeton University Press, 2007.
- Eleanor Robson, "Neither Sherlock Holmes nor Babylon: a reassessment of Plimpton 322", Historia Mathematica 28 (2001).
- Henry Perigal, "On geometric dissections and transformations", Messenger of Mathematics 2 (1873).
- Roger B. Nelsen, Proofs Without Words: Exercises in Visual Thinking, Mathematical Association of America, 1993.
- Elisha S. Loomis, The Pythagorean Proposition, 2nd ed. 1940; reprinted by NCTM, 1968.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Babylonian tablets around 1800 BC and Euclid's proof around 300 BC. Explain the simple version (two small squares fill the big one) before the advanced one (Perigal's pieces and Euclid's windmill). Use the key numbers: 3, 4, 5; 9 + 16 = 25; 119, 120, 169. Correct mistakes, especially that examples prove it. Give no verdict on Plimpton 322. Close by inviting listeners to open the game and try chapter 3, Perigal's pieces.
