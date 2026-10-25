# Bigger Infinities

## Episode facts

- **Game:** Bigger Infinities, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/6GTQ3eC7diHZSU3zJp1aop
- **One-line idea:** Cantor's diagonal argument. Pair things off, try to list every endless decimal, and watch one number slip out of every list you make.
- **Chapters:** 0 Origins, 1 Counting by pairing, 2 The diagonal, 3 Power sets, 4 The continuum question, 5 What it means.

## Where the idea came from

For centuries infinity meant a process that never finishes, such as counting on and on. Galileo had noticed in 1638 that the square numbers can be paired with all the numbers, though most numbers are not squares, and concluded that "more" and "fewer" make no sense for the infinite.

Georg Cantor, a young professor at Halle, came to infinite sets through his work on trigonometric series. In late 1873 he wrote to his friend Richard Dedekind in Braunschweig. Can the whole numbers be paired off with all the real numbers? Dedekind could not say, though he showed that the algebraic numbers can be listed. On 7 December 1873 Cantor sent him a proof that the reals cannot. He published it in 1874. In 1878 he stated the question now called the continuum hypothesis. In 1891 he found a shorter proof, the diagonal argument, and it showed more: every set has more subsets than members, so there is no largest infinity.

Not everyone welcomed this. Leopold Kronecker in Berlin held that mathematics should be built from the whole numbers in finitely many steps, and he rejected completed infinite sets. Cantor believed Kronecker worked against him. David Hilbert took Cantor's side. In 1926 he wrote: "No one shall expel us from the paradise that Cantor has created."

The timeline the game shows:

- **1873:** Cantor asks Dedekind by letter whether the whole numbers can be paired with the real numbers.
- **1874:** Cantor publishes his proof that the real numbers cannot be listed.
- **1878:** Cantor states the question now called the continuum hypothesis.
- **1891:** The diagonal argument, and every set has more subsets than members.
- **1940:** Gödel: the continuum hypothesis cannot be disproved from the usual axioms.
- **1963:** Cohen: it cannot be proved from them either.

## The idea, simply

People used to think "endless" was just endless, one size for everything. Georg Cantor found a way to compare endless collections, and showed that some are bigger than others. Many people disliked the idea at first.

Two piles are the same size if you can match them up one to one with nothing left over, like socks with shoes. You never need to count. Matching works for endless piles too, and it says there are as many fractions as counting numbers.

Now write any list of endless decimals you like. Make a new number by changing the 1st digit of the 1st number, the 2nd digit of the 2nd, and so on down the list. The new number disagrees with every number on your list somewhere, so it was never on it. The points on a line are too many to ever list.

And take a few toys: there are always more ways to choose some of them than there are toys. That stays true even with endlessly many toys, so there is always a bigger infinity. Whether there is an endless pile whose size sits between the counting numbers and the points on a line is a question that the usual rules of maths can never settle, one way or the other.

## The idea, properly

**Size means pairing.** Two sets are the same size when they can be matched one to one. Pair 1 with 2, 2 with 4, and n with 2n: every number gets one even partner and every even number is used once. The evens are only part of the numbers, yet the two collections are the same size. For endless sets, a part can be as big as the whole.

**Countable sets.** A set that can be paired with 1, 2, 3, … is called countable. Lay out every positive fraction in a grid and walk it in a zigzag, one short diagonal at a time. Each diagonal is finite, so every fraction is reached after finitely many steps. Skip repeats like 2/4 after 1/2, and each fraction gets exactly one number. Cantor's 1874 paper went further and listed all real algebraic numbers, the real solutions of polynomial equations with whole-number coefficients.

**The diagonal.** Suppose a list claimed to hold every number between 0 and 1, written as an endless decimal. Read down the diagonal: digit 1 of row 1, digit 2 of row 2, and so on. Build a new number whose digit n is 5, or 4 if row n has a 5 there. It differs from row n at digit n for every n, so it is on no row. Add it to the list and the diagonal moves and a fresh number escapes. The reals are uncountable, a bigger infinity than the whole numbers.

Why only 4 and 5? Some numbers have two decimal names: 0.2000… and 0.1999… are equal. A number written with no 0s or 9s has only one name, so differing in a digit really does mean a different number. Cantor's 1891 paper used two letters, m and w. His first proof, in 1874, was different: it trapped a missing number inside a shrinking sequence of intervals.

**Power sets.** The power set P(S) is the set of all subsets of S. A set with n elements has 2ⁿ subsets, and 2ⁿ > n. Cantor's theorem says this holds for every set, infinite ones too: no function f from S to P(S) reaches every subset. Look at D = {x in S : x is not in f(x)}. If x is in f(x), it is not in D; if it is not in f(x), it is in D. Either way f(x) ≠ D, so no element is sent to D. This is the diagonal move again. For the whole numbers, subsets match endless 0/1 strings, so the power set is as big as the reals. Then P(P(S)) is bigger again, and there is no largest infinity.

**The continuum question.** Every infinite set of reals Cantor examined was either countable or as big as all the reals. In 1878 he conjectured that no size lies strictly between. This is the continuum hypothesis (CH). In 1900 Hilbert put it first on his list of open problems. In 1940 Kurt Gödel built a model of set theory, the constructible universe, in which the standard axioms (ZFC) all hold and CH is true, so ZFC cannot disprove CH, provided ZFC is consistent. In 1963 Paul Cohen invented forcing and built models of ZFC in which CH is false, so ZFC cannot prove it either. CH is independent of ZFC.

### Key numbers

- **2ⁿ > n:** a set with n elements has 2ⁿ subsets, always more than its members.
- **0.5555555…:** the number that escapes the game's famous-numbers list.
- **4 and 5:** the only digits the diagonal uses, to avoid numbers with two decimal names.
- **7 December 1873:** Cantor sends Dedekind his proof that the reals cannot be listed.
- **1874, 1878, 1891:** the first proof, the continuum question, the diagonal argument.
- **1940 and 1963:** Gödel and Cohen show CH is independent of ZFC.

## What you can try in the game

**Chapter 0, Origins.** Read the story of the 1873 letters between Cantor and Dedekind, and the timeline from 1873 to 1963.

**Chapter 1, Counting by pairing.** Pair socks and shoes, then press Lose a shoe. Pair numbers with evens. Walk the zigzag through the grid of fractions, and use Find to see which number a chosen fraction gets.

**Chapter 2, The diagonal.** Start from famous numbers or a random list. Press any digit to change it, then Build the diagonal and Add it to the list. A fresh number always escapes.

**Chapter 3, Power sets.** Choose a set size, make a random f or clear it, and watch D, the flipped diagonal, miss every row of the table.

**Chapter 4, The continuum question.** Step through Cantor's question, Gödel 1940, Cohen 1963 and "So, which?".

**Chapter 5, What it means.** A summary: size means pairing, the reals are uncountable, power sets keep growing, and CH is not decided by the standard axioms.

## Common mistakes

- **"Infinity is one size."** Cantor showed that some endless collections are bigger than others. The reals cannot be paired with the whole numbers.
- **"The evens are half the numbers, so there are fewer."** For endless sets a part can be as big as the whole. n pairs with 2n with nothing left over.
- **"Fractions are more crowded, so there must be more of them."** The zigzag gives every positive fraction its own whole number. Same size.
- **"Just add the missing number to the list."** The diagonal moves and a fresh number escapes. No list of real numbers is ever complete.
- **"There is a largest infinity."** Every set has more subsets than members, so there is no largest one.
- **"The continuum hypothesis is still waiting for a clever proof."** Gödel and Cohen showed the standard axioms, if consistent, allow both answers. The game makes no claim about whether CH is "really" true.

## What we don't know or simplified

- The game shows finite pieces of infinite objects: a few rows, a few digits, sets of at most five elements. The arguments themselves work with the whole infinite objects.
- The diagonal shows the first seven rows and digits. The real argument needs the whole endless list.
- The fraction grid shows positive fractions only. Put 0 first and alternate each fraction with its negative to list them all.
- Random lists and functions use a seeded generator, so the same seed always gives the same result.
- The pictures of Gödel's and Cohen's models are sketches; the actual constructions are far subtler.
- The account of Kronecker sticks to what he is known to have held; famous lines attributed to him are left out because they reach us second-hand.

## Sources

- G. Cantor, "Über eine Eigenschaft des Inbegriffes aller reellen algebraischen Zahlen", Journal für die reine und angewandte Mathematik 77 (1874).
- G. Cantor, "Ein Beitrag zur Mannigfaltigkeitslehre", Journal für die reine und angewandte Mathematik 84 (1878).
- G. Cantor, "Über eine elementare Frage der Mannigfaltigkeitslehre", Jahresbericht der Deutschen Mathematiker-Vereinigung 1 (1891).
- D. Hilbert, "Über das Unendliche", Mathematische Annalen 95 (1926).
- K. Gödel, The Consistency of the Continuum Hypothesis, Princeton University Press (1940).
- P. J. Cohen, "The independence of the continuum hypothesis", Proceedings of the National Academy of Sciences 50 (1963).
- J. W. Dauben, Georg Cantor: His Mathematics and Philosophy of the Infinite, Harvard University Press (1979).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Cantor's 1873 letters to Dedekind. Explain the simple version (match piles one to one) before the advanced one (the diagonal, power sets). Use the key numbers: 2ⁿ > n, 1874, 1891, 1940, 1963. Correct the mistakes, especially that infinity is one size. Give no verdict on whether the continuum hypothesis is true. Close by inviting listeners to open the game and try chapter 2, The diagonal.
