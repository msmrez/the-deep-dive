# Three Bodies

## Episode facts

- **Game:** Three Bodies, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/4XWSVgwrLwbpmHHXd32NpQ
- **One-line idea:** Two stars circle each other forever. Add a third and nobody can write down where they will be.
- **Chapters:** 0 Origins, 1 Two is easy, 2 Add a third, 3 Rare harmonies, 4 Chaos, 5 What it means.

## Where the idea came from

In 1687 Isaac Newton's Principia showed that one law of gravity runs the heavens. For two bodies, such as a planet and the Sun, he solved it completely: each moves on an ellipse, forever. The Moon was harder. It is pulled by Earth and by the Sun at once, and its motion would not fit a clean formula. That is the three-body problem: given three masses, where they are and how they move, say where they will be later.

People expected a formula like the two-body one. Euler in 1767 and Lagrange in 1772 found exact special cases, where the three bodies keep one shape as they turn. In 1885 King Oscar II of Sweden announced a prize for a general solution. Henri Poincaré won it in 1889 without solving the problem in general. While fixing an error in his memoir he found orbits so tangled that tiny differences grow without limit. His corrected memoir of 1890 is where the idea we now call chaos begins.

Karl Sundman found a series solution in 1912, but it converges far too slowly to use. Today we compute instead, one small step at a time.

The timeline the game shows:

- **1687:** Newton's Principia: one law of gravity; two bodies solved exactly.
- **1772:** Lagrange finds the equilateral solutions, today's Lagrange points.
- **1889:** Poincaré wins King Oscar II's prize; corrected memoir 1890.
- **1906:** Achilles, the first Trojan asteroid, found near Jupiter's L4 point.
- **1912:** Sundman's series: a solution in principle, useless in practice.
- **1993:** Moore finds the figure-eight by computer; proved in 2000.

## The idea, simply

Two things pulling on each other by gravity, like the Sun and a planet, move in a simple pattern you can work out once and for all. Throw a planet around a star and, unless you throw it hard enough to fly away, it goes round the same oval path again and again.

Add a third, like the Moon, and it gets much harder. With three stars there is no simple rule for where they will go. A computer works it out in tiny steps, adding up every pull each time. Often two stars swing close and one gets flung far away.

A few special ways of placing three bodies make them repeat the same dance forever. But most starts turn wild. Two copies of the same three stars, starting closer together than any telescope could tell apart, move together for a while, then do completely different things. Nothing is random: the rules are exact, but no measurement of the start is ever good enough to see far ahead.

## The idea, properly

**Two is easy.** The star and planet both swing around their shared centre. Every throw that does not escape gives an ellipse that closes and repeats forever. While you aim, the game draws that ellipse with a formula before the planet moves. That is what "solved" means: with two bodies, you can write the future down.

**Add a third.** With three equal stars there is no formula for what happens next. The computer takes small steps: at each one it adds up every pull and nudges positions and speeds. The game uses a 4th-order symplectic method, Yoshida's. With a fixed step, this kind keeps energy from creeping; here steps shrink when two stars come close, which keeps close passes accurate but gives up part of that guarantee, so over a long run the drift can slowly grow. Real energy never changes, so the readout's energy drift shows the computer's error. As a safety, each star's pull is softened within 0.01 units of its centre, so a direct hit cannot divide by zero.

**Rare harmonies.** Exact solutions exist only in special cases. A nudge in the game speeds one body up by 1% and shifts another by 0.005 units; stable means small nudges stay small.

- **Figure-eight:** three equal masses chase each other around one figure-eight. Cris Moore found it by computer in 1993; Alain Chenciner and Richard Montgomery proved it exists in 2000. It is stable to small nudges, but you will not see one in the sky, because it needs three equal masses started just so.
- **Triangle:** Lagrange's 1772 solution, three bodies at the corners of an equilateral triangle turning as one. It works for any three masses, but with three equal masses it is unstable. Left alone it breaks too, after several turns: the computer's rounding errors are nudge enough.
- **Line:** Euler's 1767 solution, three bodies on a straight line that turns like a spoke. It is unstable: nudged, it breaks within a few turns. Left alone it holds in the game, because the computer keeps it perfectly symmetric; in nature the smallest push would break it.
- **Sun, planet, Trojan:** Lagrange's triangle again, with a Sun, a planet of 1% of its mass and a speck 60° ahead of the planet, at its L4 point. Now the triangle is stable: nudged, the speck sways around L4 but stays.

**Chaos.** Two copies of the same three stars run side by side. In copy B one star starts 10^−9 units, a billionth, to the right, far less than any telescope could measure. For a long time they move as one. On a log scale, where each grid line is ten times the one below, the gap climbs in a rough straight line, which means it multiplies by about the same factor in each stretch of time: exponential growth. Then the copies part completely. Both obey the same law with no randomness at all. That is chaos: the future is fixed by the start, yet no finite measurement of the start is enough to predict it far ahead.

**Stable places exist.** Nature does keep some three-body arrangements. Thousands of Trojan asteroids share Jupiter's orbit around its L4 and L5 points, 60° ahead and behind. The James Webb Space Telescope orbits the Sun–Earth L2 point, about 1.5 million km beyond Earth. L2 is itself unstable, so the telescope fires small thrusters now and then to stay.

### Key numbers

- **1687:** Newton solves two bodies exactly.
- **1767 and 1772:** Euler's line and Lagrange's triangle.
- **1889–1890:** Poincaré's prize and corrected memoir, the start of chaos.
- **1% and 0.005 units:** the nudge in chapter 3.
- **10^−9:** the billionth-of-a-unit difference between the two copies in chapter 4.
- **60°:** how far ahead and behind Jupiter the L4 and L5 points sit.
- **About 1.5 million km:** the distance from Earth to the Sun–Earth L2 point, where the James Webb Space Telescope orbits.

## What you can try in the game

**Chapter 0, Origins.** Follow the problem from Newton's Principia through Poincaré's prize to Moore's figure-eight.

**Chapter 1, Two is easy.** Press, drag and let go to throw a planet. Try Circle, Long ellipse and Too fast, and watch the dashed ellipse predict the path before the planet moves.

**Chapter 2, Add a third.** Pick up a star or place one on empty sky, aim and let go. Watch the close passes, where one star is often flung out, and keep an eye on the energy drift.

**Chapter 3, Rare harmonies.** Choose Figure-eight, Triangle, Line or Sun, planet, Trojan, then press Nudge it and see which shake off the nudge and which fall apart.

**Chapter 4, Chaos.** Run two copies a billionth apart and watch the gap climb on the log plot until they part.

**Chapter 5, What it means.** Review the difference between a formula, special solutions, and step-by-step computing.

## Common mistakes

- **"The three-body problem has no solution at all."** Exact solutions exist in special cases, such as Euler's line, Lagrange's triangle and the figure-eight. Sundman even found a general series in 1912, but it converges far too slowly to use.
- **"Chaos means randomness."** Both copies obey the same law with no randomness at all. The trouble is that tiny differences in the start grow exponentially.
- **"Computers can predict any orbit as far as we like."** They compute step by step and must check their error; long-range forecasts of chaotic starts need impossibly precise starting values.
- **"Poincaré solved the problem to win the prize."** He won without solving it in general, and found chaos while fixing an error.
- **"Lagrange points are all stable."** L4 and L5 hold Trojan asteroids, but L2 is unstable, so the James Webb Space Telescope fires small thrusters to stay.

## What we don't know or simplified

- Bodies in the game are points with Newton's gravity in a flat plane, with G = 1 and made-up units. There is no relativity, no tides and no collisions.
- Motion is computed numerically with a 4th-order symplectic integrator and adaptive steps; the throwing, free play and chaos scenes soften gravity within 0.005 to 0.01 units as a safety.
- The Trojan scene uses a planet of 1% of the Sun's mass so the motion is visible; Jupiter's is about 0.1%.
- The chaos start was picked because it stays bound long enough to watch.

## Sources

- I. Newton, Philosophiæ Naturalis Principia Mathematica, 1687.
- J.-L. Lagrange, Essai sur le problème des trois corps, 1772.
- H. Poincaré, "Sur le problème des trois corps et les équations de la dynamique", Acta Mathematica 13 (1890).
- K. F. Sundman, "Mémoire sur le problème des trois corps", Acta Mathematica 36 (1912).
- C. Moore, "Braids in classical dynamics", Physical Review Letters 70 (1993).
- A. Chenciner and R. Montgomery, "A remarkable periodic solution of the three-body problem in the case of equal masses", Annals of Mathematics 152 (2000).
- J. Barrow-Green, Poincaré and the Three Body Problem, American Mathematical Society, 1997.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Newton's 1687 Principia, the Moon problem and Poincaré's prize. Explain the simple version (two bodies repeat, three usually do not) before the advanced one (special solutions, stability, chaos). Use the key numbers: 1772, 1993, a billionth apart, 60°. Correct the mistakes, especially that chaos means randomness. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, Chaos.
