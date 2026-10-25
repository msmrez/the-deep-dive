# Collatz Falls

## Episode facts

- **Game:** Collatz Falls, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/YLKFomHCPxi32QPhjtRGEw
- **One-line idea:** Halve it if it is even. Triple it and add one if it is odd. Every number ever tried falls to 1, and nobody can prove they all do.
- **Chapters:** 0 Origins, 1 One number, 2 Many numbers, 3 The tree, 4 Why it's hard, 5 What it means.

## Where the idea came from

In the 1930s Lothar Collatz, a German mathematician at the start of his career, liked to take a simple rule on whole numbers, apply it again and again, and draw the results as a graph. He is credited with posing this rule around 1937. If a number is even, halve it. If it is odd, triple it and add one. Every start he tried rose and fell like a hailstone in a storm cloud, then dropped to 1.

He did not publish it at the time. The puzzle spread by word of mouth and picked up names: the Syracuse problem, Kakutani's problem, Hasse's algorithm, Ulam's problem, the 3n+1 problem. Something so simple looked as if it should give way. It did not. Paul Erdős is reported, by Jeffrey Lagarias, to have said: "Mathematics is not yet ready for such problems."

Evidence has grown since. In 1972 John Conway showed that a generalised version of the problem is undecidable. In 1976 Riho Terras proved that almost all numbers eventually dip below their start. In 1985 Lagarias published a survey of the problem. In 2019 Terence Tao proved that almost all starts fall to values tiny compared with where they began. Computers have now checked every start up to 2^71. Whether every start reaches 1 is still open.

The timeline the game shows:

- **c. 1937:** Lothar Collatz is credited with posing the problem.
- **1972:** John Conway shows a generalised version is undecidable.
- **1976:** Riho Terras proves almost all numbers eventually dip below their start.
- **1985:** Jeffrey Lagarias's survey in the American Mathematical Monthly.
- **2019:** Terence Tao: almost all orbits attain almost bounded values.
- **2021:** David Barina's computer check reaches 2^68.
- **2025:** David Barina's computer check reaches 2^71.

## The idea, simply

Here is a game with numbers. If a number is even, cut it in half. If it is odd, triple it and add one. Keep going, and every number anyone has tried ends up at 1. But nobody has ever proved that every number does, so it is one of mathematics' famous unsolved puzzles.

Follow one number and it bounces up and down like a hailstone in a storm cloud. Some small numbers, like 27, fly very high and take a long time before they finally drop to 1. Numbers right next to each other can take very different times, yet thousands of them together still show a pattern.

Usually the numbers shrink more than they grow, so you might guess they always fall. But "usually" is not a proof. One number could still climb forever or get stuck in a loop. Computers have checked a huge number of starts, and they all reach 1. But checking is not proving.

## The idea, properly

**The rule.** Even: halve it. Odd: triple it and add 1. A path stops when it reaches 1, because after that it would only loop 1, 4, 2, 1. The game counts "total stopping time": the number of steps until a path first reaches 1. Big starts work too: the game switches to exact big-integer arithmetic when numbers pass 2^53, so you can drop in a number as large as 2^100 − 1.

**Many numbers.** Plot thousands of starting numbers by how many steps each takes to reach 1 and a cloud appears. Circled dots are records: they take more steps than every smaller start. The cloud has structure: bands, streaks and a slowly rising floor. Neighbours can behave very differently, yet the histogram of step counts has a steady shape.

**The tree.** Run the rule backwards from 1. Every number n can be reached from 2n. It can also be reached from (n − 1)/3 when that is an odd whole number bigger than 1. Repeat and a tree grows. Each number in it reaches 1 in exactly as many steps as it sits from the root. If the conjecture is true, every whole number appears somewhere in this tree.

**Why it should fall.** An odd n becomes 3n + 1, which is even, so it gets halved at least once. Half the time it is still even and gets halved again, and so on. On average that is two halvings per tripling, so each odd step multiplies by about 3 × ¼ = ¾. Paths should drift down.

**Why that is not a proof.** That argument treats the bits of n like coin flips. They are fixed by the rule, so the average says nothing certain about any one number. A single start that climbs forever, or a second loop, would break the conjecture.

**Change the rule.** Try 3n − 1: the average is the same, yet two more loops appear, 5 → 14 → 7 → 20 → 10 → 5, and an 18-number loop through 17. Try 5n + 1: the average is ×5/4, and many paths climb past the limit of 10^15 the game checks to. For 3n + 1 itself, nobody has found another loop or a start that climbs forever, and nobody has proved there is none.

**What the best results say.** The strongest results say "almost all". Terras in 1976 proved it for dipping below the start, and Tao in 2019 for falling to values tiny compared with the start. A single exception would still be allowed. Conway showed that some rules of the same kind are undecidable: no method can settle every question about them. That does not mean 3n + 1 itself is undecidable. Nobody knows.

### Key numbers

- **About 1937:** when Collatz is credited with posing the problem.
- **1, 4, 2, 1:** the loop every known path ends in.
- **2^71:** how far computers have checked every start, in Barina's 2025 check.
- **¾:** the rough average factor per odd step, from two halvings per tripling.
- **5/4:** the average factor for the 5n + 1 rule, where many paths climb.
- **5 → 14 → 7 → 20 → 10 → 5:** one extra loop under 3n − 1, which also has an 18-number loop through 17.
- **10^15 and 5,000 steps:** the limits the game checks to in chapter 4.
- **2^53:** where the game switches to exact big-integer arithmetic.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Collatz around 1937 to Barina's computer check in 2025.

**Chapter 1, One number.** Type a starting number and drop it, or pick 7, 27, 97, 871, 1024 or 2^100 − 1. Step through the path, run it to the end, and turn on the log scale. Tap or hover the graph to read any step.

**Chapter 2, Many numbers.** Plot starts from 1 to 1,000 or 1 to 10,000, by steps to 1 or by highest value. Look for the records, the bands and the rising floor, and follow any dot back in chapter 1.

**Chapter 3, The tree.** Grow the tree backwards from 1 to a depth of 34, change the turn angles for even and odd steps, and hover a branch to see its way down to 1.

**Chapter 4, Why it's hard.** Change the rule for odd numbers to a·n + b, with a of 1, 3, 5 or 7 and b of −1, +1, +3 or +5. Find the extra loops of 3n − 1 and the paths of 5n + 1 that seem to climb forever. Tap a square to see its path.

**Chapter 5, What it means.** Read what is proved, what is checked and what is still open.

## Common mistakes

- **"Computers checked it, so it is true."** Every start up to 2^71 reaches 1, but computer checks cover a finite range and are not proofs.
- **"The average shows every path falls."** The ¾ argument treats the bits of a number like coin flips. They are fixed by the rule, so the average says nothing certain about any one number.
- **"'Almost all' means all."** Terras and Tao proved results for almost all numbers. A single exception would still be allowed.
- **"Conway proved the Collatz problem is undecidable."** He showed that some rules of the same kind are undecidable. That does not mean 3n + 1 itself is. Nobody knows.
- **"Bigger numbers always take longer."** Numbers next to each other can take very different numbers of steps; small numbers such as 27 fly very high.
- **"A path the game marks 'no end seen' grows forever."** It only means the path passed 10^15 or ran 5,000 steps.

## What we don't know or simplified

- The Collatz conjecture is an open problem. Computer checks cover a finite range and are not proofs.
- Step counts in the game are "total stopping times": steps until the path first reaches 1.
- In chapter 4, "no end seen" means a path passed 10^15 or ran 5,000 steps. It does not prove that path grows forever.
- The coral drawing of the tree is one artistic choice of angles. The shape it makes carries no mathematical meaning beyond the tree's structure.

## Sources

- J. C. Lagarias, "The 3x+1 problem and its generalizations", American Mathematical Monthly 92 (1985), 3–23.
- J. C. Lagarias (ed.), The Ultimate Challenge: The 3x+1 Problem, American Mathematical Society (2010).
- T. Tao, "Almost all orbits of the Collatz map attain almost bounded values", Forum of Mathematics, Pi 10 (2022); preprint 2019.
- J. H. Conway, "Unpredictable iterations", Proceedings of the 1972 Number Theory Conference, University of Colorado, Boulder (1972).
- R. Terras, "A stopping time problem on the positive integers", Acta Arithmetica 30 (1976).
- D. Barina, "Convergence verification of the Collatz problem", The Journal of Supercomputing 77 (2021).
- D. Barina, "Improved verification limit for the convergence of the Collatz conjecture", The Journal of Supercomputing 81 (2025).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Collatz posing the rule around 1937. Explain the simple version (halve or triple and add one; every number tried reaches 1) before the advanced one (why averages and "almost all" are not proofs). Use the key numbers: 2^71, ¾, 5n + 1, 3n − 1 loops. Correct the mistakes, especially that checking is proving. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, Why it's hard.
