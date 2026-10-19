# Needles and Pi

## Episode facts

- **Game:** Needles and Pi, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/KBw12K69FRvga7ECh5xhqF
- **One-line idea:** Drop needles on a floor of planks, count how many land across a crack, and the number π falls out. This is Buffon's needle.
- **Chapters:** 0 Origins, 1 Drop needles, 2 Why π appears, 3 How fast does it learn?, 4 Monte Carlo today, 5 What it means.

## Where the idea came from

In 1733 Georges-Louis Leclerc, later the Comte de Buffon, a naturalist with a taste for mathematics, brought a parlour question to the Paris Académie royale des sciences. People bet on whether a coin tossed onto a tiled floor would land clear of the joins, a game called franc-carreau. Buffon asked the same of a needle dropped on a floor of parallel planks: how likely is it to land across a join?

Until then, probability was mostly counting: faces of dice, hands of cards, outcomes you could list. A needle can land at any spot and at any angle, so there is nothing to list. Buffon answered with geometry, comparing areas of possibilities instead of counting cases. He published the full solution in 1777 in his Essai d'arithmétique morale, and the answer contained π.

In 1812 Laplace turned the result around: drop many needles, count the crossings, and you can estimate π. In 1860 Joseph-Émile Barbier showed that any curve of the same length crosses the lines as often, on average. In 1901 Mario Lazzarini reported an astonishingly good estimate, now widely doubted. Using chance to compute a fixed number came back in the 1940s at Los Alamos, where it was named the Monte Carlo method, after the casino.

The timeline the game shows:

- **1733:** Buffon brings the franc-carreau coin game and the needle question to the Paris Académie des sciences.
- **1777:** He publishes the solution in his Essai d'arithmétique morale.
- **1812:** Laplace, in Théorie analytique des probabilités, proposes dropping needles to estimate π.
- **1860:** Barbier shows any curve of the same length crosses as often, on average.
- **1901:** Lazzarini reports π ≈ 355/113 from 3,408 tosses, a result now widely doubted.
- **1949:** Metropolis and Ulam publish "The Monte Carlo Method".

## The idea, simply

Drop a sewing needle on a floor made of long boards. Sometimes it lands across a crack between two boards, sometimes it doesn't. How often it lands across is tied to π, the number that links a circle's width to the distance around it. With needles as long as a board is wide, about 64 in every 100 cross. That share comes from π, so counting crossings lets you work π out backwards.

Why π? A tilted needle reaches across less of a board, so it crosses less often. Averaging over every tilt is what brings the circle's number in. Bend the needle into any wiggly noodle and it still crosses just as often on average, because only its length matters.

It works, but slowly. Each new needle helps a little less than the one before. To get one more correct digit of π you need about a hundred times as many drops. Scientists use the same trick, lots of random tries, to work out problems too tangled to solve by hand.

## The idea, properly

**Buffon's formula.** The joins are lines a distance d apart. Each needle has length ℓ, no longer than d, so it crosses at most one line. Where it lands and how it is turned are both random. The chance a needle crosses a line is P(cross) = 2ℓ / (πd). Turn that around: if h of your n needles cross, then h/n is close to P, so π ≈ 2ℓn / (d·h). With ℓ equal to d, P is 2/π, about 0.64.

**The angle.** Turn a needle of length ℓ to an angle θ from the lines. Its reach across the planks is ℓ sin θ, and at that angle the chance of crossing is ℓ sin θ / d. Every angle is equally likely, so you average sin θ over half a turn. That average is 2/π. The π enters because angles live on a circle.

**Barbier's noodle.** In 1860 Barbier gave a slicker argument. Cut any curve into tiny straight pieces. Each piece crosses, on average, a number of lines proportional to its length, and averages add up even when the pieces are joined. So for any curve, average crossings = c × length, with the same constant c. Now pick the one curve where the answer is obvious: a circle of diameter d. However it lands, it meets the lines at exactly two points. Its length is πd, so c = 2/(πd). A straight needle of length ℓ then averages 2ℓ/(πd) crossings, and when ℓ ≤ d that is the chance of a crossing.

**How fast it learns.** The game follows 16 separate runs of up to a million drops each, on charts where both axes are logarithmic. The runs fall along a straight line with slope about −½. The typical error shrinks like 1/√n, here about 2.4/√n. Cutting the error by 10, one more correct digit, takes 10² = 100 times as many drops. This is the usual rate for averages of independent random tries.

**Lazzarini, 1901.** Mario Lazzarini reported 3,408 tosses of a needle five-sixths as long as the gap, with 1,808 crossings. That gives 355/113 = 3.1415929…, off by less than 0.0000003. Lee Badger examined this in 1994 and argued the numbers fit a convenient stopping point far too well. Nobody can prove what happened; the point is that an honest run of that size is very unlikely to land so close unless it was set up and stopped to do so.

**Monte Carlo today.** Take a square of side 1 with a quarter circle of radius 1 in it. The curved part covers π/4 of the square. Scatter points uniformly, and four times the share that lands inside estimates π. It learns at the same 1/√n pace, with a typical error near 1.6/√n. In the 1940s at Los Alamos, Stanisław Ulam, John von Neumann and Nicholas Metropolis used random sampling, run on early electronic computers, to study how neutrons travel through material. Today physicists use Monte Carlo to follow particles and radiation through detectors and shielding, and banks use it to price options and measure risk by simulating many possible paths for markets. For π itself it is a poor method: exact formulas have produced trillions of digits.

### Key numbers

- **2ℓ/(πd):** the chance a needle no longer than the gap crosses a line.
- **About 64 in 100:** the share that cross when the needle is as long as the gap is wide.
- **2/π:** the average of sin θ over half a turn.
- **Exactly 2:** the crossings of a ring as wide as the gap, however it lands.
- **1/√n, about 2.4/√n:** how the needle estimate's typical error shrinks.
- **100 times:** the extra drops needed for each new correct digit.
- **3,408 tosses, 1,808 crossings, 355/113:** Lazzarini's suspicious 1901 result.
- **π/4 and 1.6/√n:** the quarter-circle method and its typical error.

## What you can try in the game

**Chapter 0, Origins.** Follow the timeline from the 1733 franc-carreau question to the 1949 Monte Carlo paper.

**Chapter 1, Drop needles.** Drop 1, 10, 100 or 10,000 needles, or keep dropping, and watch the estimate of π jump around and then settle, slowly. Set the needle length from 0.2 to 1 times the gap; changing it clears the floor, because the formula needs one fixed length.

**Chapter 2, Why π appears.** Choose a shape, Straight, Curve, Zigzag or Ring, set the bend and the length, and drop. The average crossings track the length, and the ring always crosses exactly twice.

**Chapter 3, How fast does it learn?** Press "Run 16 new experiments" and watch the runs line up along a slope of about −½ on the log-log chart, then read about Lazzarini.

**Chapter 4, Monte Carlo today.** Add 100 or 10,000 random points to the square and watch four times the share inside the quarter circle close in on π.

**Chapter 5, What it means.** A summary: chance can measure a fixed number, slowly.

## Common mistakes

- **"Probability is just counting cases."** A needle can land anywhere at any angle, so there is nothing to list. Buffon answered by comparing areas of possibilities.
- **"π appears because the needle is straight."** Barbier showed any curve of the same length crosses as often on average. π comes from angles living on a circle.
- **"More drops means steady gains."** The error shrinks only like 1/√n. Each extra digit costs about 100 times as many drops.
- **"Lazzarini proved the method is very accurate."** His result is widely doubted. An honest run of 3,408 tosses is very unlikely to land so close unless it was set up and stopped to do so. Nobody can prove what happened.
- **"Monte Carlo is a good way to compute π."** For π itself it is a poor method. Its value is for problems too tangled to solve by hand.

## What we don't know or simplified

- Real needles bounce, roll and stick. Buffon's answer assumes a perfectly random position and angle, which the simulation provides exactly.
- The randomness is pseudo-random and seeded, so every run can be repeated. Angles come from random points in a disc, so π is never used to throw a needle. The theory lines on the charts do use π.
- The floor is endless in the maths; on screen, needles near the edge are cut off but still counted correctly.
- Bent noodles are chains of short straight pieces. Barbier's result holds for these exactly, as it does for smooth curves.
- The chances quoted for Lazzarini's result are computed from the standard binomial formula; they describe a model of the experiment, not what he actually did.

## Sources

- G.-L. Leclerc, Comte de Buffon (1777). Essai d'arithmétique morale. Supplément à l'Histoire naturelle, vol. 4.
- P.-S. Laplace (1812). Théorie analytique des probabilités. Paris.
- J.-É. Barbier (1860). Note sur le problème de l'aiguille et le jeu du joint couvert. Journal de mathématiques pures et appliquées, 2e série, 5.
- M. Lazzarini (1901). Periodico di Matematica.
- L. Badger (1994). Lazzarini's lucky approximation of π. Mathematics Magazine 67.
- N. Metropolis & S. Ulam (1949). The Monte Carlo method. Journal of the American Statistical Association 44.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Buffon's 1733 needle question at the Paris Académie. Explain the simple version (count crossings, work out π) before the advanced one (Barbier's ring, error shrinking like 1/√n). Use the key numbers: 2ℓ/(πd), 64 in 100, 100 times per digit. Correct the mistakes. Present Lazzarini's 1901 result as doubted, not proven false. Close by inviting listeners to open the game and try chapter 2, Why π appears.
