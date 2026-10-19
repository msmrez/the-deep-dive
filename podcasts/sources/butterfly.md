# The Butterfly

## Episode facts

- **Game:** The Butterfly, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/6Kt8AZEA5XzX4x6V29P8GR
- **One-line idea:** Exact rules, impossible forecasts: how a tiny difference at the start grows until it swamps everything.
- **Chapters:** 0 Origins, 1 Two pendulums, 2 One equation, 3 The butterfly, 4 Laplace's demon, 5 What it means.

## Where the idea came from

In 1814 Pierre-Simon Laplace imagined an intellect that knew every position and every force in nature. For such a mind, he argued, the future would be as clear as the past. Exact laws seemed to promise exact forecasts.

Henri Poincaré found the first crack. Working on the three-body problem for King Oscar II's prize, awarded in 1889, he saw that tiny differences in where the bodies start could grow into large ones. His prize work was published in Acta Mathematica in 1890.

In 1961, at MIT, the meteorologist Edward Lorenz was testing whether a small set of equations could behave like weather. To repeat a run, he typed in numbers from a printout, rounded to three decimals: 0.506 instead of 0.506127. The usual assumption was that a tiny input error gives a tiny forecast error. Instead, the rerun drifted away until it bore no resemblance to the original.

Lorenz published "Deterministic Nonperiodic Flow" in 1963. In a 1972 talk he asked whether a butterfly flapping its wings in Brazil could set off a tornado in Texas, and that question gave the effect its name. In 1975 Tien-Yien Li and James Yorke's paper "Period Three Implies Chaos" gave the field its name.

The timeline the game shows:

- **1814:** Laplace pictures an intellect that could compute the whole future.
- **1890:** Poincaré's prize work on three bodies finds tiny differences that grow large.
- **1963:** Lorenz publishes "Deterministic Nonperiodic Flow".
- **1972:** Lorenz's talk asks if a butterfly in Brazil can set off a tornado in Texas.
- **1975:** Li and Yorke's "Period Three Implies Chaos" gives the field its name.

## The idea, simply

People once thought that if you knew the exact rules and exactly how everything starts, you could tell the future forever. Then scientists found that a tiny, tiny change at the start can grow until everything turns out different. A weather scientist saw it happen just by rounding off one number.

Picture two swinging pendulums that start almost exactly the same, closer than you could ever see. For a while they swing together like twins. Then the tiny difference keeps growing, faster and faster, until they swing in completely different ways.

Something can follow exact rules, with no luck involved, and still be impossible to predict far ahead, because a tiny mistake at the start keeps growing. We can still know the overall shape of what will happen, even when we cannot know the details.

## The idea, properly

**The double pendulum.** Each pendulum in the game is an arm hanging from an arm, 1 metre each, with no friction. Both start at rest. One pendulum's upper arm starts a tiny angle further round than the other's: by default one billionth. Same rules, same computer. For a while you see one pendulum. Then you see two. The gap between the lower bobs climbs a roughly straight line on a log scale, which means it multiplies by about the same factor every second.

The game measures a prediction horizon: how long until the two bobs end up 5 centimetres apart. In the game's own runs, a starting gap of one thousandth gives a horizon of about 3.9 seconds, and a gap of one billionth about 11.6 seconds. Going from a gap of 10 to the minus 3 to 10 to the minus 12 makes the start a billion times more precise, and buys only about 13 more seconds. On average, each 1,000 times smaller gap adds about 4 seconds. The horizon grows with the logarithm of the gap.

**One line of algebra.** Take a number x between 0 and 1. Replace it with r times x times (1 minus x). Repeat. That is the whole rule: the logistic map, which Robert May held up in 1976 as a warning about simple models. Turn r up slowly. One long-run value splits into 2 at r = 3, into 4 near 3.449, into 8 near 3.544, and the splits come faster and faster until about 3.5699, where the cycles give way to chaos. Inside the chaos sit calm windows, like the cycle of 3 starting near 3.828. The gaps between splits shrink by a factor that approaches about 4.669. Mitchell Feigenbaum found in 1978 that the same number appears for a whole family of maps with one smooth hump.

**The butterfly.** In 1963 Lorenz boiled a model of convection, warm air rising and cool air sinking, down to three numbers, x, y and z, and three equations: x′ = 10(y − x), y′ = x(28 − z) − y, and z′ = xy − (8/3)z. The point traces a two-winged shape forever without repeating. In the game, two paths start 10 to the minus 8 apart in x. They ride together, then end up on different wings.

**Laplace's demon.** Give the demon the Lorenz system and a forecast horizon. How precisely must it know where it starts, so that its forecast stays within 1 unit of the truth? The game measures the average growth rate itself: separations grow by a factor e to the power λt, with λ about 0.9 per Lorenz time unit. So each extra correct digit buys only about 2.5 time units. A horizon of 10 time units needs about 4 decimal places. A horizon of 30 needs about 12. A demon with exact rules and nearly exact measurements still runs out of road. Determinism says the future is fixed. It does not say you can work it out.

**What it means.** A system can follow exact rules with no chance in them and still be unpredictable in practice. The trouble is growth. A starting error multiplies at a steady average rate, so each extra digit of precision buys the same fixed slice of extra time. You can still say useful things: the shape the motion stays on, its averages, how long forecasts last.

### Key numbers

- **0.506 and 0.506127:** Lorenz's rounded restart and the full value, in 1961.
- **One billionth:** the default starting gap between the two pendulums.
- **5 cm:** the gap that counts as the pendulums parting.
- **About 4 seconds:** extra horizon bought by each 1,000 times smaller pendulum gap.
- **3, 3.449, 3.544, 3.5699, 3.828:** the logistic map's splits, the onset of chaos, and the period-3 window.
- **4.669:** Feigenbaum's constant.
- **10, 28 and 8/3:** the numbers in Lorenz's equations.
- **λ about 0.9 and about 2.5 time units per digit:** the Lorenz system's growth rate, measured in the game.
- **600 points in a ball 0.0001 wide:** the cloud in chapter 5.

## What you can try in the game

**Chapter 0, Origins.** A night weather chart where two forecast traces run together and then drift apart, as Lorenz's rerun did from a three-decimal printout.

**Chapter 1, Two pendulums.** Set the starting gap from one thousandth to one trillionth and start again. Watch the one pendulum become two, and read the prediction horizon table, where each row is a separate run measured in the game.

**Chapter 2, One equation.** Pick a growth rate r, such as 2.8, 3.2, 3.5, 3.56, 3.83 or 3.9, and watch the cobweb. Press "Sweep r" to see the cascade of splits.

**Chapter 3, The butterfly.** Watch two Lorenz paths 10 to the minus 8 apart. Drag the picture, or use the arrow keys, to turn it.

**Chapter 4, Laplace's demon.** Slide the forecast horizon from 2 to 30 time units and see how many decimal places the demon needs, and when the forecast from that many digits actually parts from the truth.

**Chapter 5, What it means.** Release a cloud of 600 starting points packed into a ball 0.0001 wide, and watch them spread over the whole attractor.

## Common mistakes

- **"Chaos means randomness."** Chaos is different from randomness. Run the same start twice and the game gives the same path, digit for digit.
- **"Exact rules give exact forecasts."** Determinism says the future is fixed. It does not say you can work it out, because a tiny starting error keeps growing.
- **"Measure ten times more precisely and you can forecast ten times further."** Each extra digit buys the same fixed slice of extra time. A billion times more precision buys the pendulum only about 13 more seconds.
- **"Chaos needs complicated rules."** The logistic map is one line of algebra, and Lorenz's model has only three equations.
- **"If you cannot forecast the details, you know nothing."** You can still say useful things: the shape the motion stays on, its averages, and how long forecasts last.
- **"A butterfly really causes tornadoes."** The butterfly comes from the title of Lorenz's 1972 talk, a question about how small differences grow.

## What we don't know or simplified

- Every path in the game is a numerical approximation, using fourth-order Runge–Kutta with a fixed small step. For chaotic systems the computed path itself drifts from the exact one over time, though its statistics stay faithful.
- The double pendulum is idealised: point masses, rigid weightless rods, no friction, no air.
- Chaos is different from randomness. The game gives the same path, digit for digit, from the same start.
- Lorenz time units are model units, not hours or days.
- Single runs wander around the average growth rate, because errors grow faster on some parts of the attractor than others.

## Sources

- E. N. Lorenz, "Deterministic Nonperiodic Flow", Journal of the Atmospheric Sciences 20 (1963).
- R. M. May, "Simple mathematical models with very complicated dynamics", Nature 261 (1976).
- M. J. Feigenbaum, "Quantitative universality for a class of nonlinear transformations", Journal of Statistical Physics 19 (1978).
- P.-S. Laplace, A Philosophical Essay on Probabilities (1814).
- H. Poincaré, "Sur le problème des trois corps et les équations de la dynamique", Acta Mathematica 13 (1890).
- E. N. Lorenz, "Predictability: Does the Flap of a Butterfly's Wings in Brazil Set Off a Tornado in Texas?", talk to the American Association for the Advancement of Science (1972).
- T.-Y. Li and J. A. Yorke, "Period Three Implies Chaos", American Mathematical Monthly 82 (1975).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Lorenz's 1961 rerun from 0.506 instead of 0.506127. Explain the simple version (tiny differences grow) before the advanced one (each digit buys a fixed slice of time). Use the key numbers: one billionth, 4.669, λ about 0.9, 2.5 time units per digit. Correct the mistakes, especially that chaos means randomness. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, Laplace's demon.
