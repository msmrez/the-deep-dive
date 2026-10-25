# The Drunkard's Walk

## Episode facts

- **Game:** The Drunkard's Walk, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/TNDRtrXN5ZyjQev4t697RW
- **One-line idea:** Flip a coin, take a step. Follow chance to see who goes broke, who finds home, and why specks in water never sit still.
- **Chapters:** 0 Origins, 1 One walker, 2 Gambler's ruin, 3 Two and three dimensions, 4 Brownian motion, 5 What it means.

## Where the idea came from

In the 1650s Blaise Pascal set Pierre de Fermat a puzzle. Two players bet one coin at a time until one of them holds every coin. What is the chance each ends up broke? Christiaan Huygens printed it in 1657 as the fifth problem at the end of De ratiociniis in ludo aleae. Jacob Bernoulli and Abraham de Moivre later solved it in general. We now call it the gambler's ruin.

The same mathematics turned up far from the gaming table. In 1827 the botanist Robert Brown watched tiny particles released by pollen grains jiggle in water, and nobody could explain why. In 1900 Louis Bachelier modelled the prices of French government bonds on the Paris exchange as random steps.

In 1905 Karl Pearson asked readers of Nature where a man walking in random directions is likely to end up, and called it "the problem of the random walk". Lord Rayleigh replied that he had solved an equivalent problem years earlier. The same year Albert Einstein showed that Brown's jiggling is the sum of countless kicks from molecules, and Jean Perrin's careful measurements of 1908–09 confirmed it, settling the long argument over whether atoms are real. In 1921 George Pólya proved that a walker on a street grid is sure to get home, while one in three dimensions may never return.

The timeline the game shows:

- **1657:** Huygens prints the gambler's ruin, a puzzle from Pascal and Fermat, as problem 5 of his book on games of chance.
- **1827:** Robert Brown sees tiny particles from pollen jiggle in water and cannot say why.
- **1900:** Louis Bachelier's thesis treats French government bond prices on the Paris exchange as random steps.
- **1905:** Karl Pearson names the "random walk" in Nature. Einstein explains Brown's jiggling.
- **1908–09:** Jean Perrin measures the jiggling and weighs the atom. Nobel Prize, 1926.
- **1921:** George Pólya proves a walker on a grid always gets home, but not in 3D.

## The idea, simply

Picture someone walking home at night who picks each step's direction by chance. Flip a coin: heads, one step right; tails, one step left. Send out a crowd of walkers and they spread out, but slowly. To get twice as far from the start, they need about four times as many steps.

Now make the walker's position a pile of coins. You and a bank toss a coin for one coin at a time until one side has nothing left. With a fair coin, your chance of going broke matches the bank's share of all the money.

On a street map, a walker who picks random turns will find their way home if they keep walking long enough, though it can take ages. In three dimensions, like a bird in the sky, there is so much room that only about one walker in three ever comes back. And a speck in water, bumped from every side by molecules far too small to see, jiggles in the same way. Measuring how far it wanders let scientists count the molecules.

## The idea, properly

**One walker.** On average a walker goes nowhere: right and left are equally likely, so the mean position of a crowd stays near 0. Yet each walker wanders. Squared distance is the honest measure. Each step adds exactly 1 to it on average, because the cross terms between different steps cancel out. After n steps the mean squared distance is n, so the typical distance is √n. About two thirds of walkers stay within ±√n and about 95% within ±2√n. The spread of a crowd makes the same bell shape you get from a bean machine. This is why random errors shrink only slowly when you average: 100 times the data buys 10 times the precision.

**Gambler's ruin.** You start with k coins and the house has N − k. Each round you win a coin with chance p or lose one with chance q = 1 − p. Your fortune is a walker on the line between 0, ruin, and N, the house broken. With a fair coin, your expected fortune stays at k, so your chance of winning is k/N and your chance of ruin is 1 − k/N. With 10 coins against a house of 990, you go broke 99% of the time, even though nobody has an edge: you lose small and often, and win big rarely. With a leaning coin, write r = q/p; then ruin = (r^k − r^N) ÷ (1 − r^N). On a red bet at European roulette, p = 18/37. Against a big house the chance you ever break it falls off exponentially with the house's size.

**Two and three dimensions.** On a 2D grid the walker picks one of four directions; on a 3D lattice, one of six. Pólya proved in 1921 that on a line or a flat grid a walker returns home with probability 1, and in fact returns infinitely often. In three or more dimensions the chance of ever returning is less than 1. In 3D it is about 0.3405, now called Pólya's return constant. As Shizuo Kakutani is said to have put it: "A drunk man will find his way home, but a drunk bird may get lost forever." In 2D the walks that come home late can take an astronomically long time: the average return time is infinite.

**Brownian motion.** In the game each grain is one micrometre across and, every tenth of a second, takes 40 equal pushes in random directions, so its motion is a random walk of many tiny steps. Einstein's insight in 1905 was to stop tracking the grain's speed, which is hopeless, and look at its mean squared displacement. Like the coin walker's n, it grows in a straight line with time: ⟨r²⟩ = 4Dt for motion seen in a flat view. He linked the diffusion constant D to the size of molecules: D = RT ÷ (6πηaN_A), where T is temperature, η the water's viscosity, a the grain's radius, R the gas constant and N_A Avogadro's number. Measure the slope, divide by 4 to get D, and solve for N_A. Perrin did this with real grains under a microscope and found values close to today's 6.022 × 10^23.

**Small steps, big patterns.** No single step can be predicted, yet the crowd obeys firm rules: no average drift, spread growing like √n, and a sure return home in one and two dimensions but not three. The same few rules describe a gambler's purse, a pollen speck and a diffusing drop of ink.

### Key numbers

- **√n:** the typical distance after n steps. Twice as far takes four times the steps.
- **Two thirds and 95%:** the shares of walkers within ±√n and ±2√n.
- **1 − k/N:** the chance of ruin with a fair coin.
- **10 against 990, 99%:** how often a small player goes broke in a fair game.
- **18/37:** the chance of winning a red bet at European roulette.
- **About 0.3405, about 34%:** the chance a 3D walker ever returns home.
- **⟨r²⟩ = 4Dt:** mean squared distance growing in a straight line with time.
- **6.022 × 10^23:** today's value of Avogadro's number.

## What you can try in the game

**Chapter 0, Origins.** Follow the thread from Pascal's coin puzzle to Brown's jiggling pollen particles and Pólya's walker.

**Chapter 1, One walker.** Flip once or walk 100 steps, then release 200 walkers and watch them spread inside the ±√n and ±2√n curves. New coins picks a fresh seed.

**Chapter 2, Gambler's ruin.** Set your coins and the total on the table, and choose a fair coin, roulette red at 18/37, or "Small player, big house". Play one game or 2,000, and see the simulated share land on the formula's curve.

**Chapter 3, Two and three dimensions.** Choose a 1D line, 2D grid or 3D lattice, set when walkers give up, at 1,000, 10,000 or 100,000 steps, and send out 1,000 walkers to estimate the return rate.

**Chapter 4, Brownian motion.** Choose 10, 40 or 200 grains, show the kicks, and watch for 30 seconds to measure how far the grains wander and estimate Avogadro's number.

**Chapter 5, What it means.** A summary: small steps, big patterns.

## Common mistakes

- **"A random walker drifts steadily away."** On average it goes nowhere. Its typical distance grows only like √n.
- **"Twice the steps, twice the distance."** Getting twice as far takes about four times as many steps.
- **"A fair game gives a small player even chances."** With 10 coins against 990, you go broke 99% of the time, though nobody has an edge.
- **"Changing stakes or quitting at the right time beats the house."** None of that turns a negative expected value positive.
- **"Every walker comes home eventually."** True on a line or a flat grid, but in 3D only about 34% ever return.
- **"Sure to return means it returns soon."** In 2D the average return time is infinite.

## What we don't know or simplified

- Walkers take equal steps on a grid or line, one per tick. Real Brownian grains move continuously and are hit around 10^20 times a second, not 40 times per tenth of a second.
- The grains ignore each other, the walls and gravity. The temperature (20 °C), viscosity and grain size are typical values chosen for the demo, not Perrin's own. The simulation was built with the true Avogadro's number, so a measurement can only recover it, give or take sampling noise.
- Return rates in chapter 3 are estimates from a finite number of walkers with a step cap. The 2D figure is always below its true value of 1.
- The ruin game uses equal one-coin bets. Real casino bets vary in size and odds, but all carry a house edge. The game is mathematics, not advice.
- Bachelier's random-walk model of prices is a starting point. Real markets have jumps and fat tails it misses.
- All randomness comes from a seeded generator, so each run can be repeated exactly.

## Sources

- C. Huygens, De ratiociniis in ludo aleae (1657), in F. van Schooten, Exercitationum mathematicarum.
- L. Bachelier, "Théorie de la spéculation", Annales scientifiques de l'École Normale Supérieure 17 (1900), 21–86.
- K. Pearson, "The problem of the random walk", Nature 72 (1905), 294. Lord Rayleigh's reply, Nature 72 (1905), 318.
- A. Einstein, "Über die von der molekularkinetischen Theorie der Wärme geforderte Bewegung von in ruhenden Flüssigkeiten suspendierten Teilchen", Annalen der Physik 17 (1905), 549–560.
- J. Perrin, "Mouvement brownien et réalité moléculaire", Annales de Chimie et de Physique, 8e série, 18 (1909), 5–114.
- G. Pólya, "Über eine Aufgabe der Wahrscheinlichkeitsrechnung betreffend die Irrfahrt im Straßennetz", Mathematische Annalen 84 (1921), 149–160.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Pascal's coin puzzle, Brown's pollen particles and Pearson's 1905 letter. Explain the simple version (coin-flip steps) before the advanced one (ruin, Pólya, Einstein, Perrin). Use the key numbers: √n, 99% ruin at 10 vs 990, 34% in 3D, 6.022 × 10^23. Correct the mistakes. Keep it maths, not advice. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Two and three dimensions.
