# The Random Chord

## Episode facts

- **Game:** The Random Chord, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/4bky2Gw7dp9PJAnd2rvbyi
- **One-line idea:** Bertrand's paradox: why "at random" needs a method.
- **Chapters:** 0 Origins, 1 Draw chords, 2 Three methods, 3 Why they differ, 4 Jaynes's straws, 5 What it means.

## Where the idea came from

In 1889 the French mathematician Joseph Bertrand published Calcul des probabilités, a textbook on chance. Near the start he asked a simple question. Draw an equilateral triangle inside a circle and pick a chord of the circle at random. What is the probability that the chord is longer than a side of the triangle?

Since Laplace, people had leaned on a rule of thumb: if nothing favours one case over another, treat them all as equally likely. For a die that works well. Bertrand showed that with infinitely many chords the rule settles nothing, because there is more than one way to make every chord "equally likely". He gave three reasonable ways, which lead to 1/3, 1/2 and 1/4, and concluded that the question as asked has no single answer.

In 1921 John Maynard Keynes named the rule the principle of indifference and gathered its paradoxes. In 1973 the physicist Edwin Jaynes argued that the chord problem does have a best answer, 1/2, found by asking which answer stays the same when the circle is moved, turned or resized. Philosophers still debate whether that settles it.

The timeline the game shows:

- **1814:** Laplace's Essai philosophique sur les probabilités measures chance by counting equally possible cases.
- **1889:** Joseph Bertrand's Calcul des probabilités poses the random chord problem.
- **1921:** Keynes's A Treatise on Probability names the principle of indifference and lists its paradoxes.
- **1957:** Edwin Jaynes proposes maximum entropy as a rule for choosing probabilities.
- **1973:** Jaynes's "The Well-Posed Problem" argues for an answer of 1/2.
- **2007:** Nicholas Shackel argues that the paradox still stands.

## The idea, simply

Draw a straight line across a circle "at random". How often is it longer than one side of a triangle that fits snugly inside? A French mathematician showed that three sensible ways of drawing the line give three different answers.

If you pick two spots on the edge of the circle without looking and join them, about one line in three is longer than the triangle's side. But there is more than one way to pick a line "at random". Each fair-sounding way spreads its chances evenly over a different thing: the edge of the circle, one spoke from the centre, or the whole inside. Spreading evenly over one of these makes it uneven over the others. So "pick at random" has to say what you are picking.

If you stand back and toss straws at a circle drawn on the floor, you no longer choose a method, because the tossing is the method, and the count comes out near one in two. The lesson: when someone says "pick at random", ask how.

## The idea, properly

**The setup.** The triangle fits exactly inside the circle. With a radius of 1, each side is √3, about 1.732, long. A useful fact: a chord is longer than the triangle's side exactly when its midpoint lies inside the circle of half the radius. So the whole question comes down to where the midpoints land.

**Three methods.**

- **Random endpoints** picks two points on the rim. Fix the first point and put a corner of the triangle there. The chord beats the side only when the second point lands on the far third of the rim, between the other two corners. That gives 1/3.
- **Random radius** picks a direction from the centre, then a point along that radius at random, and draws the chord at right angles through it. The chord is long when the point lies in the inner half of the radius. That gives 1/2.
- **Random midpoint** picks a point anywhere in the disc and draws the chord with that point as its middle. The chord is long when the point falls inside the circle of half the radius, which has a quarter of the area. That gives 1/4.

All three methods draw every possible chord; they weigh them differently. The midpoint method spreads midpoints evenly. The radius method piles them up near the centre. The endpoints method crowds them near the centre and near the rim.

**Why they differ.** Every chord has a midpoint some distance from the centre: 0 for a diameter, nearly 1 for a chord that grazes the rim. Long chords are exactly those with distance under 1/2. Under endpoints, the density of that distance is 2/(π√(1−x²)), piling up near the rim, and the share under 1/2 is 1/3. Under radius, the density is flat, equal to 1, and the share is 1/2. Under midpoint, the density is 2x, because there is more area far from the centre, and the share is 1/4.

The principle of indifference says "spread your belief evenly". With a die there is an obvious list of six equal cases. With chords there is none: evenly by angle on the rim, evenly by distance, and evenly by area are three different choices, and a change of description turns one even spread into an uneven one. The words of the question do not pick between them, which was Bertrand's point.

**Jaynes's straws.** In "The Well-Posed Problem" (1973), Jaynes asked what someone tossing straws from a distance would actually see. A thrower that far away cannot aim finely, so the answer should not change if the circle is turned, made a little bigger or smaller, or moved a little. Jaynes showed that only one way of spreading chords passes all three tests: the chord's distance from the centre is spread evenly. That is the radius method, and it gives 1/2. Jaynes reported that he and a colleague tried it with broom straws tossed onto a circle drawn on the floor, and that the counts agreed with 1/2 and fitted 1/3 and 1/4 badly.

**The reply.** Many readers find Jaynes's case convincing for straws. Others, such as Nicholas Shackel (2007), argue it does not settle Bertrand's question. A different physical process gives a different answer: a spinner pinned to a point on the rim, pointing in a random direction, produces the endpoints method and 1/3. On that view the physics chooses the method, and the bare words "at random" still leave the answer open.

**The wider lesson.** The same question returns whenever you must put a number on ignorance. In Bayesian reasoning you start from a prior, a spread of belief before the data arrive. A prior that is flat over one quantity is not flat over its square, so "knowing nothing" needs a choice of description. The reference-class problem is a cousin: the chance of something about you depends on which group you count yourself in.

### Key numbers

- **√3, about 1.732:** the side of the triangle in a circle of radius 1.
- **1/2 the radius:** a chord is long exactly when its midpoint lies inside this inner circle.
- **1/3:** random endpoints.
- **1/2:** random radius, and Jaynes's straws.
- **1/4:** random midpoint, because the inner circle has a quarter of the area.

## What you can try in the game

**Chapter 0, Origins.** Watch a chalkboard animation of Bertrand's circle, triangle and question, and read the timeline from Laplace in 1814 to Shackel in 2007.

**Chapter 1, Draw chords.** Throw 1, 10, 100 or 1,000 chords made from two random points on the rim, or let them run on Auto. Long chords are drawn bright and short ones grey. You can also tap the circle twice to draw your own chord. The running fraction wobbles at first and then settles near 1/3.

**Chapter 2, Three methods.** Three machines throw chords side by side, one per method. Switch between Chords and Midpoints to see the different patterns each method paints, and watch the counts settle near 1/3, 1/2 and 1/4.

**Chapter 3, Why they differ.** Charts show how each method spreads the distance of the midpoint from the centre, with the exact curve drawn in white and a line at 1/2. Add 20,000 chords per method and see the bars fit the curves.

**Chapter 4, Jaynes's straws.** Toss straws onto a chalk circle on a wooden floor. Change the circle to small, medium or large, or move it off to one side. The count stays near 1/2.

**Chapter 5, What it means.** A summary card lists the four answers, 1/3, 1/2, 1/4 and about 1/2 for straws, with the lesson that "choose at random" is short for "choose by some process".

## Common mistakes

- **"Random means one thing."** "Choose at random" is short for "choose by some process". Name the process and the probability is fixed. Leave it out and the same words can mean 1/4, 1/3, 1/2 or many other values.
- **"One of Bertrand's methods is simply wrong."** All three draw every possible chord; they weigh them differently. Each looks even under its own description.
- **"The principle of indifference always tells you what to do."** It works for a die, with six obvious equal cases. With infinitely many chords there is no single obvious list, so it cannot choose.
- **"Jaynes proved the paradox is solved."** Jaynes argued that a well-posed physical setup, such as straws thrown from afar, picks 1/2 by symmetry. Whether this resolves the paradox in general is still argued, for example by Shackel.
- **"Knowing nothing means a flat spread."** A spread that is flat over one quantity is not flat over its square, so even "knowing nothing" needs a choice of description.

## What we don't know or simplified

- All chords come from a seeded pseudo-random generator, so a given seed always gives the same results.
- The circle has radius 1, and "longer than the side" means longer than √3.
- In the straw chapter each straw stands for a straight line: if its line crosses the circle, the part inside is the chord. Straws land evenly over a round patch six times the medium circle's radius, which makes the spread across the circle very nearly flat; the leftover bias is under 0.005. Counting only straws whose physical length touches the circle would tilt the count slightly towards long chords.
- Jaynes's own experiment is described from his paper, and its numbers are not reproduced in the game.
- The philosophy is summarised in a few lines and the game gives no verdict.

## Sources

- J. Bertrand, Calcul des probabilités, Paris: Gauthier-Villars, 1889.
- P.-S. Laplace, Essai philosophique sur les probabilités, Paris, 1814.
- J. M. Keynes, A Treatise on Probability, London: Macmillan, 1921, chapter IV.
- E. T. Jaynes, "Information Theory and Statistical Mechanics", Physical Review 106 (1957).
- E. T. Jaynes, "The Well-Posed Problem", Foundations of Physics 3 (1973), 477–492.
- H. Jeffreys, "An invariant form for the prior probability in estimation problems", Proceedings of the Royal Society A 186 (1946).
- N. Shackel, "Bertrand's Paradox and the Principle of Indifference", Philosophy of Science 74 (2007).
- A. Hájek, "The reference class problem is your problem too", Synthese 156 (2007).
- A. Hájek, "Interpretations of Probability", Stanford Encyclopedia of Philosophy.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Bertrand's 1889 chord question. Explain the simple version (three fair ways to draw a line give three answers) before the advanced one (even over what?). Use the key numbers: 1/3, 1/2, 1/4, √3. Correct the mistakes, especially that random means one thing. Present Jaynes and Shackel fairly, with no verdict. Close by inviting listeners to open the game and try chapter 4, Jaynes's straws.
