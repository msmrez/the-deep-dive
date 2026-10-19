# Turn and Stretch

## Episode facts

- **Game:** Turn and Stretch, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/E81vjSu4TwRXtUn1btE2mN
- **One-line idea:** Numbers that point in every direction. Multiply by one and the whole plane spins and grows.
- **Chapters:** 0 Origins, 1 Numbers as arrows, 2 A quarter-turn, 3 Turn and stretch, 4 Powers and roots, 5 Euler's circle, 6 What it means.

## Where the idea came from

In 1545 Gerolamo Cardano published Ars Magna, a book of methods for cubic and quartic equations. In it he asked for two numbers that add to 10 and multiply to 40. His method gave 5 + √−15 and 5 − √−15. No ordinary number squares to a negative, and Cardano dismissed the answer as subtle but useless. Worse, his cubic formula sometimes passed through square roots of negatives on the way to perfectly real answers.

In 1572 Rafael Bombelli took these quantities seriously. He gave rules for calculating with them and used them to reach the real solution 4 of x³ = 15x + 4. In 1637 René Descartes called such roots "imaginary", and the name stuck. In 1748 Leonhard Euler tied them to sine and cosine, and in a paper written in 1777 he used the letter i for √−1.

What changed things was a picture. The surveyor Caspar Wessel (1799) and Jean-Robert Argand (1806) drew these numbers as arrows in a plane, where multiplying means turning and stretching. Carl Friedrich Gauss gave the picture wide reach in 1831. In 1833 William Rowan Hamilton defined complex numbers as pairs of ordinary numbers with a rule for multiplying them, so nothing mysterious was left.

The timeline the game shows:

- **1545:** Cardano's Ars Magna meets square roots of negative numbers.
- **1572:** Bombelli's Algebra gives rules for calculating with them.
- **1637:** Descartes, in La Géométrie, calls such roots "imaginary".
- **1748:** Euler's Introductio links them to sine and cosine.
- **1799:** Wessel publishes numbers as directed lines in a plane.
- **1833:** Hamilton presents complex numbers as pairs of real numbers.

## The idea, simply

Long ago, people solving puzzles with numbers kept needing a number that, multiplied by itself, gives a negative. That seemed impossible, so they called it "imaginary". It made sense once someone drew numbers as arrows that can point any way, not just left and right.

To add two arrows, put the tail of the second on the tip of the first. Where you end up is the answer. Multiplying by i turns every arrow a quarter of the way round, the opposite way to a clock's hands. Do it twice and the arrow points backwards. That is why i times i is minus one.

In fact every number is a turn plus a stretch. Multiplying by it turns the whole picture by its angle and stretches it by its length: lengths multiply and angles add. Repeat the same multiplication and you spiral out, spiral in, or go round a circle. Euler found a short formula for where you stand after walking any distance round a circle of radius one, and walking half way round lands you on minus one.

## The idea, properly

**The plane.** The plane has a left-right line of ordinary numbers, the real axis, and an up-down line of multiples of i, the imaginary axis. The number 3 + 2i is the arrow that ends 3 to the right and 2 up.

**Adding.** Adding slides one arrow to the tip of the other: (a + bi) + (c + di) = (a + c) + (b + d)i. You can add in either order and land on the same tip, which is why the two routes close into a parallelogram. Subtracting w means adding the arrow that points the opposite way, so z − w is the arrow from the tip of w to the tip of z, and its length is the distance between them. Adding only slides. It never turns anything.

**The quarter-turn.** Multiplying out, i(x + yi) = −y + xi, so the point (x, y) goes to (−y, x). That is exactly a 90° turn counterclockwise about 0. Two quarter-turns make a half-turn, and a half-turn sends every arrow to its opposite. Multiplying by −1 already meant "face the other way" on the number line. So i × i = −1: i is the halfway step that nobody could find while numbers lived only on a line. Counterclockwise is a convention, from putting i above 0, as Wessel and Argand did. The other square root of −1, which is −i, turns clockwise.

**Turn and stretch.** Describe any number z by its length |z| and its angle arg z, measured counterclockwise from the positive real axis. Then |zw| = |z| · |w| and arg(zw) = arg z + arg w. Multiplying by z turns the whole plane about 0 by arg z and scales it by |z|. The number 1 lands exactly on z. Squares in the grid stay squares, just turned and resized. In coordinates, (a + bi)(c + di) = (ac − bd) + (ad + bc)i. It looks unrelated to turning, yet it gives the same answer every time.

**Powers and roots.** zⁿ has length |z|ⁿ and angle n · arg z, so the powers trace a spiral. Which numbers give 1 after n multiplications? The length must be 1, and the angle times n must be a whole number of full turns. That leaves exactly n answers, at angles 0, 360°/n, 2·360°/n and so on: the corners of a regular n-gon on the unit circle. On the number line, z³ = 1 has only the answer 1. In the plane there are three: 1 and −1/2 ± (√3/2)i, a third of a turn apart. More generally, every polynomial equation of degree n has exactly n complex solutions, counting repeats. This is the fundamental theorem of algebra.

**Euler's formula.** Start at 1 on the unit circle and walk counterclockwise a distance θ along it. Your position is e^(iθ) = cos θ + i sin θ. The cosine is how far right you are, the sine how far up. Why should e have anything to do with turning? Multiplying by a number very close to 1, say 1 + iθ/n, turns by almost exactly θ/n and barely stretches. Do it n times and you have turned by about θ. As n grows the stretch vanishes, and (1 + iθ/n)ⁿ approaches e^(iθ), the same limit that defines e for ordinary numbers. With one step and θ = π you overshoot wildly to 1 + πi. With more steps the chain hugs the circle and ends closer and closer to −1. Half a turn round the unit circle is a walk of length π, so e^(iπ) = −1, often written e^(iπ) + 1 = 0. θ is measured in radians, and π radians is 180°.

**Where it leads.** Each step of z → z² + c squares z, which doubles its angle and squares its length, then slides it by c. Start at 0 and repeat. If the points stay near the origin for ever, c belongs to the Mandelbrot set. Engineers use the same arithmetic for alternating current and signals, where a rotating arrow stands for a wave.

### Key numbers

- **5 ± √−15:** Cardano's two numbers that add to 10 and multiply to 40.
- **4:** the real solution of x³ = 15x + 4 that Bombelli reached through imaginary steps.
- **90°:** the turn made by multiplying by i; two of them give −1.
- **Lengths multiply, angles add:** |zw| = |z|·|w| and arg(zw) = arg z + arg w.
- **n:** the number of n-th roots of 1, at the corners of a regular n-gon; z³ = 1 has 3.
- **π radians = 180°:** the walk that takes you from 1 to −1, so e^(iπ) = −1.
- **200:** the steps the game's Mandelbrot readout uses before giving its verdict.

## What you can try in the game

**Chapter 0, Origins.** The story from Cardano's useless-looking answer to Hamilton's pairs of numbers, with the timeline.

**Chapter 1, Numbers as arrows.** Drag the tips of w and z and watch the sum form a parallelogram. Try 3 + (−1 + 2i), z + (−z), and (1 + i) + (1 − i).

**Chapter 2, A quarter-turn.** Press × i and watch the arrow go from 1 to i, −1, −i and home. The flag and every point of the plane turn with it. Compare with × (−1).

**Chapter 3, Turn and stretch.** A game: drag z or use the length and angle sliders so the brass flag lands on the dashed target. Press "Spin from 1 to z" to see the turn, and drag w to test any point. The readout checks the turning rule against the coordinate formula.

**Chapter 4, Powers and roots.** Drag z to see powers spiral out or in. Switch to Roots of 1 and change n to see the regular polygon, or Solve z³ = 1 to find all three answers.

**Chapter 5, Euler's circle.** Set the distance walked θ and press Walk, or Go to π. Change the steps n in (1 + iπ/n)ⁿ and watch the chain close in on −1.

**Chapter 6, What it means.** Drag c, or pick presets such as −1, i or 0.26, and watch z → z² + c either stay near the origin or escape, against the dark shape of the Mandelbrot set.

## Common mistakes

- **"Imaginary numbers aren't real, they're made up."** The game's small print says they are no less real than negative ones; the name is historical.
- **"Adding complex numbers can rotate them."** Adding only slides. Turning needs multiplication.
- **"i × i = −1 is just a rule to memorise."** It follows from the picture: two quarter-turns make a half-turn, which sends every arrow to its opposite.
- **"Multiplying makes things bigger."** A length below 1 shrinks. Multiplying turns by the angle and scales by the length, whatever that length is.
- **"z³ = 1 has only one answer."** On the number line, yes. In the plane there are three, a third of a turn apart.
- **"Euler wrote e^(iπ) + 1 = 0."** He gave the formula in his 1748 Introductio; the tidy form is a later way of writing one case of it.

## What we don't know or simplified

- The stage shows a finite piece of the plane, and every number is a floating-point approximation, so readouts round. The roots check shows tiny rounding errors near 1 + 0i.
- Counterclockwise for i is a convention. Angles wrap round at 360°, so 300° and −60° are the same angle, and the spin animation goes the short way.
- The dark Mandelbrot set behind chapter 6 is drawn coarsely with a fixed number of steps, and the readout's verdict uses 200 steps: a point that escapes later would be misjudged.

## Sources

- Gerolamo Cardano, Ars Magna (1545); English translation by T. Richard Witmer, The Great Art (MIT Press, 1968).
- Rafael Bombelli, L'Algebra (1572).
- René Descartes, La Géométrie (1637).
- Leonhard Euler, Introductio in analysin infinitorum (1748).
- Caspar Wessel, "Om Directionens analytiske Betegning" (Royal Danish Academy, 1799).
- Jean-Robert Argand, Essai sur une manière de représenter les quantités imaginaires dans les constructions géométriques (1806).
- William Rowan Hamilton, "Theory of Conjugate Functions, or Algebraic Couples", Transactions of the Royal Irish Academy 17 (1837).
- Paul J. Nahin, An Imaginary Tale: The Story of √−1 (Princeton University Press, 1998).
- Tristan Needham, Visual Complex Analysis (Oxford University Press, 1997).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Cardano's 1545 "useless" answer and Wessel and Argand's arrows. Explain the simple version (i is a quarter-turn, so i × i = −1) before the advanced one (lengths multiply, angles add; e^(iπ) = −1). Use the key numbers: 90°, n roots, π radians = 180°. Correct the mistakes, especially that imaginary means unreal. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Turn and stretch.
