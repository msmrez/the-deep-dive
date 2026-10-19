# The Prime Spiral

## Episode facts

- **Game:** The Prime Spiral, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Y3LWsrk2qQZwrKzgac9Zys
- **One-line idea:** A prime divides only by 1 and itself. Sieve them out, wind them into a spiral, count them, and measure the gaps between them.
- **Chapters:** 0 Origins, 1 The sieve, 2 Ulam's spiral, 3 How many, 4 Gaps, 5 What it means.

## Where the idea came from

Around 300 BC, Euclid proved that the primes never run out. Take any finite list of primes, multiply them together and add 1. The result has a prime factor missing from the list, so no list is ever complete. Not long after, Eratosthenes gave a way to find them: cross out the multiples and keep what survives.

Where the primes fall looked lawless. Around 1792–93 the teenage Carl Friedrich Gauss studied tables of primes and guessed a rule for how thinly they are spread: near a number x, about one number in ln x is prime. In 1859 Bernhard Riemann linked the count of primes to a function of complex numbers, his zeta function. In 1896 Jacques Hadamard and Charles de la Vallée Poussin, working separately, proved Gauss's guess. It is now the prime number theorem.

In 1963 Stanisław Ulam, bored in a meeting, wrote the numbers in a spiral and marked the primes. They lined up along diagonals. In 2013 Yitang Zhang proved that gaps of under 70 million between primes come back forever.

The timeline the game shows:

- **c. 300 BC:** Euclid proves there are infinitely many primes (Elements IX.20).
- **1792–93:** Gauss, a teenager, guesses how thinly primes are spread.
- **1859:** Riemann's paper ties the count of primes to his zeta function.
- **1896:** Hadamard and de la Vallée Poussin prove the prime number theorem.
- **1963:** Ulam doodles the number spiral in a meeting.
- **2013:** Yitang Zhang: gaps under 70 million occur forever.

## The idea, simply

A prime is a number that only divides evenly by 1 and by itself, like 2, 3, 5, 7 and 11. Long ago someone proved they never run out, and people have hunted for patterns in where they turn up ever since.

To find them, write out the numbers, take the smallest one left after 1, and cross out all its multiples: for 2, cross out 4, 6, 8 and so on. Repeat with the next number still standing. The numbers that never get crossed out are the primes.

Write the numbers in a spiral, round and round from the middle, and colour in the primes. Step back, and lots of primes line up along slanted lines. Those lines come from simple number patterns, not magic.

Primes get rarer as numbers get bigger, but in a steady way. Around a million, about one number in fourteen is prime. The gaps between neighbouring primes grow on average, but small gaps keep popping up again. Nobody knows if pairs just two apart, like 11 and 13, go on forever. Nobody knows either if every even number bigger than 2 is two primes added together, though computers have checked a huge number of them.

## The idea, properly

**Why 1 is not prime.** A prime needs exactly two divisors, and 1 has only one.

**The sieve.** Start with the smallest number not crossed out. It is prime, because nothing smaller divides it. Strike out all its multiples, and repeat. A number is struck by its smallest prime factor first. The first new number each prime p strikes is p times p, because smaller multiples were already struck by smaller primes. Once the next number squared is bigger than the grid, every survivor is prime.

**Ulam's spiral.** Write 1 in the middle, then 2, 3, 4 and onward, turning left at each corner, and fill in the primes. Zoom out and the primes gather along diagonal lines. Each diagonal half-line holds the values of a quadratic, 4n² + bn + c. Some quadratics hit primes often; others never can, because their values are always even or always factor. In 1772 Leonhard Euler noted that n² + n + 41 is prime for n = 0 to 39. Start the spiral at 41 and those 40 primes sit on one diagonal. The Sacks spiral, from 1994, puts each number n at radius √n, turning once per whole square root. How often a quadratic produces primes is predicted by a 1923 conjecture of Hardy and Littlewood, still unproved.

**How many.** π(x) counts the primes up to x. The prime number theorem says that near x, about one number in ln x is prime. Near a million, ln x is about 13.8, so roughly 1 in 14 numbers is prime. Near a billion it is about 1 in 21. Adding up those chances gives a function called li(x), which tracks π(x) closely. The simpler x divided by ln x is off by more, but the ratio still creeps towards 1, very slowly. The game sieves to one million as you watch.

**Gaps.** For every prime below a million, the game plots the gap to the next prime. Record gaps, bigger than every gap before, are circled. Gaps grow, but slowly and unevenly. The largest gap below a million is 114, after the prime 492,113.

Twin primes differ by 2, like 11 and 13. Are there infinitely many? Nobody knows: the twin prime conjecture is open. In 2013 Zhang proved that some gap below 70,000,000 occurs infinitely often. The Polymath project brought that bound down to 246 by 2014.

Goldbach's conjecture, from 1742, says every even number above 2 is a sum of two primes. Computers have checked it up to 4 × 10 to the 18 (Oliveira e Silva, Herzog and Pardi, 2014). It is still unproved.

**What it means.** The primes never end, and you can list them with nothing but crossing out. One at a time they are hard to predict. In bulk they obey a law: near x, about 1 in ln x numbers is prime. Gaps grow on average, yet some gap below 246 comes back forever. Whether gap 2 does is open. Goldbach's conjecture and the Riemann hypothesis, which would pin down the error in the prime count, are also open.

### Key numbers

- **2:** the number of divisors a prime must have; 1 has only one.
- **p × p:** the first new number each prime strikes in the sieve.
- **n² + n + 41:** Euler's polynomial, prime for n = 0 to 39, so 40 primes on one diagonal.
- **13.8 and 1 in 14:** ln of a million, and the share of primes near it. Near a billion, about 1 in 21.
- **114:** the largest prime gap below a million, after 492,113.
- **70,000,000 and 246:** Zhang's 2013 bound on gaps that recur forever, and the Polymath bound by 2014.
- **4 × 10^18:** how far Goldbach's conjecture has been checked by computer.

## What you can try in the game

**Chapter 0, Origins.** Euclid's proof, Gauss's guess, and Ulam's doodle in a meeting.

**Chapter 1, The sieve.** On a 10 by 10 or 20 by 20 grid, tap the smallest number not crossed out and watch its multiples go, each prime with its own pencil colour. Or press "Do the next one for me".

**Chapter 2, Ulam's spiral.** Switch between the Ulam and Sacks spirals, start at 1 or at 41, mark n² + n + 41, and zoom in and out.

**Chapter 3, How many.** Watch the game sieve to one million, then slide x or tap either chart to compare π(x) with li(x) and x divided by ln x.

**Chapter 4, Gaps.** Find the first gap of size 2, 14, 72 or 100, show the twin primes, and use the Goldbach splitter to split any even number from 4 to 1,000,000 into two primes.

**Chapter 5, What it means.** What is proved, and what is still open.

## Common mistakes

- **"1 is a prime."** A prime needs exactly two divisors, and 1 has only one.
- **"The primes eventually run out."** Euclid proved around 300 BC that they never do.
- **"Ulam's diagonals are a mystery."** Each diagonal is a quadratic, and some quadratics produce primes more often than others.
- **"Primes have no pattern at all."** One at a time they are hard to predict, but in bulk they follow the prime number theorem.
- **"Twin primes and Goldbach are proved, since computers have checked so many."** Patterns seen in a finite range are evidence, not proof. Both are open.
- **"Zhang proved the twin prime conjecture."** He proved some gap below 70 million recurs forever; the bound is now 246, not 2.

## What we don't know or simplified

- The lines in Ulam's spiral are not mystical. Each diagonal is a quadratic polynomial. How often it produces primes is predicted by Hardy and Littlewood's 1923 conjecture, still unproved.
- Every count and gap in the game is computed in your browser up to about one million. Patterns seen in a finite range are evidence, not proof.
- The sieve game strikes from 2p rather than p² so you can see every multiple go.
- li(x) is computed from its series. The ratio of π(x) to li(x) is shown only as a guide to the size of the error.
- The twin prime conjecture, Goldbach's conjecture and the Riemann hypothesis are open.

## Sources

- Euclid, Elements, Book IX, Proposition 20 (c. 300 BC).
- B. Riemann, "Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse", Monatsberichte der Berliner Akademie (1859).
- J. Hadamard, "Sur la distribution des zéros de la fonction ζ(s) et ses conséquences arithmétiques", Bulletin de la Société Mathématique de France 24 (1896).
- C. J. de la Vallée Poussin, "Recherches analytiques sur la théorie des nombres premiers", Annales de la Société scientifique de Bruxelles 20 (1896).
- M. L. Stein, S. M. Ulam and M. B. Wells, "A visual display of some properties of the distribution of primes", American Mathematical Monthly 71 (1964), 516–520.
- Y. Zhang, "Bounded gaps between primes", Annals of Mathematics 179 (2014), 1121–1174.
- J. Maynard, "Small gaps between primes", Annals of Mathematics 181 (2015), 383–413.
- D. H. J. Polymath, "Variants of the Selberg sieve, and bounded intervals containing many primes", Research in the Mathematical Sciences 1 (2014).
- T. Oliveira e Silva, S. Herzog and S. Pardi, "Empirical verification of the even Goldbach conjecture and computation of prime gaps up to 4·10^18", Mathematics of Computation 83 (2014).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Euclid's proof around 300 BC and Ulam's 1963 doodle in a meeting. Explain the simple version (the sieve and the spiral) before the advanced one (the prime number theorem and gaps). Use the key numbers: 1 in 14 near a million, n² + n + 41, 70 million, 246. Correct the mistakes, especially that 1 is prime. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Ulam's spiral.
