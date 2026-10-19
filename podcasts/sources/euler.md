# Euler's Jewel

## Episode facts

- **Game:** Euler's Jewel, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Mo3WL8gVSAx1mhQsaqWed5
- **One-line idea:** Why does e^(iπ) + 1 = 0? Because growing sideways is turning. Walk the steps and land on −1.
- **Chapters:** 0 Origins, 1 Growing money, 2 A quarter turn, 3 Growing sideways, 4 The whole circle, 5 What it means.

## Where the idea came from

In 1683 Jacob Bernoulli asked a lender's question. If a debt grows by 100% a year, and the interest is added in ever smaller pieces, how much is owed at the end? The answer creeps up towards a number near 2.718, which we now call e.

Square roots of negative numbers had turned up much earlier, in formulas for solving cubic equations. Cardano printed them in 1545 and Bombelli worked out rules for them, but most people treated them as useful nonsense. In 1714 Roger Cotes found a link between logarithms and the circle, written in logarithm form.

In his Introductio in analysin infinitorum of 1748, Leonhard Euler wrote what we now write as e^(ix) = cos x + i sin x, with √−1 where we put i. Set x = π and out falls e^(iπ) + 1 = 0. As far as is known, Euler never wrote it in that form.

The picture came later. Caspar Wessel in 1799 and Jean-Robert Argand in 1806, independently, drew complex numbers as points in a plane, so multiplying could be seen as turning. That picture is the game. In 1990 readers of The Mathematical Intelligencer ranked the formula the most beautiful.

The timeline the game shows:

- **1683:** Jacob Bernoulli meets e in a question about compound interest.
- **1714:** Roger Cotes, Logometria: logarithms and the circle linked.
- **1748:** Euler's Introductio: e^(ix) = cos x + i sin x.
- **1799:** Caspar Wessel draws complex numbers as arrows in a plane.
- **1806:** Jean-Robert Argand does the same, independently.
- **1990:** Mathematical Intelligencer readers rank it most beautiful.

## The idea, simply

There is a special number, about 2.7, that comes from money growing a tiny bit at a time. Put £1 in a pretend bank that doubles your money in a year. If the bank adds the interest in smaller and smaller bits, you end up with a little more, but never more than about £2.72. That limit is the special number called e.

There are also strange "imaginary" numbers that people once thought were nonsense. Picture numbers as points on a flat sheet, not just along a line. Multiplying by the strange number i spins a point a quarter of the way round the middle. Do it twice and you have spun half way round, so 1 becomes −1.

Now grow in tiny steps, but make each step push sideways instead of straight out. Sideways pushes make you walk round a circle instead of moving away from the middle. With more and more tiny steps you walk half way round and land closer and closer to −1. Add 1 and you get 0.

Growing at an ordinary rate makes things bigger. Growing at an imaginary rate makes them turn. That is all the famous formula says.

## The idea, properly

**What e means.** Lend £1 at 100% a year. Paid once, at the end, you get £2 back. Split the year into n pieces and add 1/n of the interest each time. Each piece then earns interest on the earlier pieces too. After a year you have (1 + 1/n)^n. More pieces always help, but by less and less: monthly gives about 2.613, daily about 2.715. The total never passes e = 2.71828… That limit is what e means. The same recipe works with any rate x: (1 + x/n)^n approaches e^x.

**Multiplying by i is a quarter turn.** Draw ordinary numbers along the real axis and multiples of i up the imaginary axis. The point a + bi sits at (a, b). Two quarter turns make a half turn, so i × i = −1. Multiplying by any number one unit from the centre turns by that number's angle. A longer number also stretches.

**Growing sideways.** Now feed the interest recipe the rate iπ: (1 + iπ/n)^n. Start at 1 and multiply by (1 + iπ/n), n times. Each multiply adds iπ/n times where you are. Times i means turned a quarter, so every step points at right angles to the line back to the centre. A push at right angles turns you more than it stretches you. The steps add up to a walk of length about π, and half a unit circle is π long. As n grows the chain hugs the half-circle and lands on −1. So e^(iπ) = −1.

**The whole circle.** Swap π for any angle θ. Then e^(iθ) is the point you reach after walking θ round the unit circle. Its left-right shadow is cos θ and its up-down shadow is sin θ. That is Euler's formula, e^(iθ) = cos θ + i sin θ. In the jewel itself, each symbol has a job: e is growth, i is the quarter turn, π is half a turn measured along the circle, 1 is where every walk starts, and 0 is where a half turn plus 1 leaves you.

**Where it is used.** Anything that repeats can be written with turning arrows. A sine wave is the shadow of an arrow turning at a steady rate. Engineers write alternating voltages and currents as turning arrows, called phasors, so that delays become angles. In quantum mechanics the state of a particle carries a phase e^(iθ), and i sits in Schrödinger's equation itself. The Fourier transform splits a sound or an image into turning arrows.

### Key numbers

- **2.71828…:** e, the limit of (1 + 1/n)^n.
- **£2:** what £1 at 100% gives when interest is paid once a year; about £2.613 monthly, about £2.715 daily.
- **i × i = −1:** two quarter turns make a half turn.
- **π:** the length of half a unit circle, and the angle that takes 1 to −1.
- **1 to 1,000:** the number of steps n you can play through in chapter 3.
- **1748:** Euler's Introductio.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Bernoulli's interest question in 1683 to the 1990 readers' poll.

**Chapter 1, Growing money.** Add more pieces, from once a year to twice a year, quarterly, monthly, weekly, daily, hourly, every minute and every second, and watch how little each extra piece adds as the total creeps towards e.

**Chapter 2, A quarter turn.** Pick a number and tap the plane to multiply z by it, again and again. Try the goals: turn 1 into −1; leave 1 and come back to it; reach −1 using only 30° turns; and use × (1 + i) until z is more than 2 from the centre.

**Chapter 3, Growing sideways.** Set the number of steps n and press "Play 1 → 1000" to watch the chain of sideways steps hug the half-circle, with its distance from −1 shrinking.

**Chapter 4, The whole circle.** Slide θ or jump to π/2, π, 3π/2 or 2π, and watch the cos and sin shadows rise and fall. Try θ = π.

**Chapter 5, What it means.** See three turning arrows, e^(iθ) at three speeds, added tip to tip, and read where turning arrows are used.

## Common mistakes

- **"More compounding keeps making you richer without limit."** More pieces always help, but by less and less. The total never passes e, about 2.718.
- **"Imaginary numbers are nonsense."** People once treated them as useful nonsense. Drawn as points in a plane, multiplying by i is simply a quarter turn.
- **"Euler wrote e^(iπ) + 1 = 0."** The form follows at once from his formula, but as far as is known it does not appear in his writing.
- **"Euler found it by drawing circles."** He reached his formula through infinite series. The rotation picture came after him, from Wessel and Argand.
- **"Watching the steps land on −1 proves it."** The game shows numbers, not a proof.
- **"It is officially the most beautiful formula."** That came from a readers' poll. It is a matter of taste.

## What we don't know or simplified

- The game shows numbers, not a proof. A proof must show that (1 + x/n)^n has a limit for complex x and that it matches cos and sin.
- Euler reached his formula through infinite series, not pictures. The rotation picture came after him, from Wessel and Argand.
- The form e^(iπ) + 1 = 0 follows at once from Euler's formula, but it is not known to appear in his writing.
- No bank adds 100% interest every second. The money is there for the arithmetic.
- The computer works in rounded floating point, and numbers on screen are rounded further.
- "Most beautiful" came from a readers' poll. It is a matter of taste.
- The page in the origins scene is a sketch, not a copy of the printed book.

## Sources

- L. Euler, Introductio in analysin infinitorum, vol. 1, Lausanne (1748), chapter 8.
- R. Cotes, "Logometria", Philosophical Transactions of the Royal Society 29 (1714).
- C. Wessel, "Om Directionens analytiske Betegning", Royal Danish Academy of Sciences (1799).
- J.-R. Argand, Essai sur une manière de représenter les quantités imaginaires dans les constructions géométriques, Paris (1806).
- D. Wells, "Are these the most beautiful?", The Mathematical Intelligencer 12 (1990).
- P. J. Nahin, Dr. Euler's Fabulous Formula, Princeton University Press (2006).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Bernoulli's 1683 interest question and Euler's 1748 book. Explain the simple version (i is a quarter turn) before the advanced one (sideways growth (1 + iπ/n)^n walks to −1). Use the key numbers: 2.718, i × i = −1, π, 1,000 steps. Correct the mistakes, especially that Euler wrote e^(iπ) + 1 = 0. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Growing sideways.
