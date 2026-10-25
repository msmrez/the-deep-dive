# First Digits

## Episode facts

- **Game:** First Digits, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/K77RLjDfBHDiiPzEawLFVj
- **One-line idea:** Benford's law. Grow numbers, count how they begin, and find out why 1 comes first about 30% of the time.
- **Chapters:** 0 Origins, 1 Doubling, 2 Growing, 3 Why: the log ruler, 4 When it fails, 5 The auditor, 6 What it means.

## Where the idea came from

Before calculators, scientists multiplied big numbers with books of logarithm tables. In 1881 the astronomer Simon Newcomb pointed out that the first pages of these books, for numbers beginning with 1, wore out much faster than the last pages. He reasoned that the numbers people meet more often begin with small digits. In a two-page note in the American Journal of Mathematics he gave the rule: the chance that the first digit is d is log₁₀(1 + 1/d).

Most people assume every first digit is equally likely. Newcomb's note was largely forgotten. In 1938 Frank Benford, a physicist at General Electric, found the same pattern on his own and tested it on 20,229 numbers from 20 sources, including the areas of rivers, populations, physical constants and street addresses. The law took his name.

Why it held stayed puzzling. In 1961 Roger Pinkham showed that if a first-digit law does not depend on the units you measure in, it has to be this one. In 1995 Ted Hill gave a probability explanation: mix numbers drawn from many different sources and their first digits tend towards Benford's law. In 2012 Mark Nigrini's book set out how the law is used in auditing and fraud detection.

The timeline the game shows:

- **1881:** Simon Newcomb notes that early pages of logarithm tables wear out first.
- **1938:** Frank Benford tests the pattern on 20,229 numbers from 20 sources.
- **1961:** Roger Pinkham shows a units-free digit law must be this one.
- **1995:** Ted Hill gives a probability explanation.
- **2012:** Mark Nigrini's book on its use in auditing and fraud detection.

## The idea, simply

Long ago people looked numbers up in thick books. Someone noticed that the pages for numbers starting with 1 were the grubbiest, like the most-walked part of a lawn. It turns out real numbers start with 1 far more often than with 9.

Start at 1 and keep doubling: 2, 4, 8, 16, 32, 64, 128. Look only at the first digit each time. The 1s keep coming back, because getting from 1 to 2 means doubling all over again, while getting from 8 to 9 is a tiny step. Money in a savings account behaves the same way: it hangs around in the 100s for a long time, then speeds through the 800s and 900s. Lots of things in the world grow like that, so lots of real numbers start with 1.

The rule only works for numbers that come in many sizes, tiny and huge. Grown-ups' heights are all about the same size, so in centimetres they nearly all start with 1 or 2. Numbers that people hand out, like phone numbers, follow whatever plan the people made. And when people make up numbers, they often spread the first digits too evenly, which a checker can spot. But a funny pattern is a hint, not proof.

## The idea, properly

**The law.** Benford's law says the chance that a number's first digit is d is P(d) = log₁₀(1 + 1/d). That is about 30.1% for 1, 17.6% for 2, and so on down to 4.6% for 9. The nine shares add up to exactly 1.

**The log dial.** The game draws a logarithmic ruler bent into a circle. Its slice for first digit d takes up log₁₀(1 + 1/d) of a full turn. A number's pointer sits at the fractional part of its base-10 logarithm, and that fraction alone fixes the first digit. So 1.5, 15 and 1,500 all sit at the same spot.

**Why doubling works.** Doubling adds log₁₀2, about 0.30103, to the logarithm, so the pointer turns by the same amount every step. Because log₁₀2 is irrational, the pointer never lands on the same spot twice and in the long run covers the dial evenly. The time it spends in each slice is the slice's size: Benford's law. Of the first 1,000 powers of 2, 301 start with 1. Fibonacci numbers grow by a factor close to the golden ratio, about 1.618, so they turn the dial by about 0.209 each step and follow the same law. Tripling works too. Counting does not: adding 1 is not multiplying, and the share of 1s swings between about 11% (at 99 or 999) and about 56% (at 199 or 1,999) without settling.

**Growth by multiplying.** Repeated multiplication spreads logarithms out, and evenly spread logarithms give Benford's digits. That is the law's usual source in nature. A balance growing by a fixed percentage climbs at a steady slope on a log scale, so it spends about 30% of its years between 1 and 2 of each power of ten.

**Scale invariance.** Changing units, from metres to feet say, multiplies every number by the same factor. That adds the same amount to every logarithm, so every dot on the log ruler slides the same distance. If the dots were spread evenly on the log ruler to begin with, the digit counts do not change. Pinkham showed that the only first-digit law that stays the same under every change of scale is Benford's. Hill later showed that the same law follows from a change of base, and from picking numbers from a random mix of distributions.

**Limits.** Benford's law is not a law of all numbers. It needs data that spread across several orders of magnitude, ideally from processes that multiply. Narrow ranges, assigned numbers, prices set by people, quantities with a minimum or maximum, and numbers drawn from a fixed range all break it.

**Auditing.** Auditors and forensic accountants use first-digit tests as one way to choose where to look, as a screening tool followed by real investigation. The game measures the mean absolute deviation: the average gap, across the nine digits, between the share you see and Benford's share.

### Key numbers

- **30.1% and 4.6%:** the share of first digits that are 1, and that are 9, under Benford's law.
- **log₁₀(1 + 1/d):** the law itself, Newcomb's 1881 rule.
- **0.30103:** log₁₀2, the turn of the dial each time a number doubles.
- **301 of 1,000:** powers of 2 that start with 1, among the first 1,000.
- **301 digits:** the length of 2^999, which the game shows exactly.
- **11% to 56%:** how far the share of 1s swings when you simply count.
- **20,229 numbers from 20 sources:** Benford's 1938 test.
- **0.015:** the mean absolute deviation the game uses to flag a set of books.

## What you can try in the game

**Chapter 0, Origins.** Watch a worn logarithm book whose early pages are grubbier than the late ones, while the timeline runs from Newcomb in 1881 to Nigrini in 2012.

**Chapter 1, Doubling.** Guess which first digit will turn up most, then grow a number by doubling, Fibonacci, tripling or counting. Run to 1,000 and watch the pointer turn round the log dial while the bar chart fills in against Benford's red marks.

**Chapter 2, Growing.** Try compound interest with a growth rate and a number of years; the rates are illustrative, not advice. Or switch to random growth: 1,000 quantities all start at 5 and each step every one is multiplied by its own random factor between 0.7 and 1.5. After a few dozen steps the counts settle on Benford's law.

**Chapter 3, Why: the log ruler.** Convert two sets of numbers from metres to feet, km to miles or kg to pounds, or drag any factor. The set spread evenly on the log ruler barely moves. The set picked evenly from 1 to 999 jumps about.

**Chapter 4, When it fails.** Compare simulated adult heights, numbers picked from 1 to 999, phone numbers and invoice numbers, then choose the spread yourself. Wider than about half an order of magnitude either side, and the numbers follow the law closely.

**Chapter 5, The auditor.** Four sets of books, 1,000 payments each. Some are honest and some were made up. Flag the books you would send for a closer look, then reveal.

**Chapter 6, What it means.** A summary of the law, why growth produces it, why it is the only units-free law, and where it fails.

## Common mistakes

- **"Every first digit is equally likely."** For data that spread across many sizes, 1 comes first about 30.1% of the time and 9 only 4.6%.
- **"Benford's law applies to all numbers."** It needs data spread across several orders of magnitude. Heights, assigned numbers and narrow ranges need not follow it.
- **"Counting up gives Benford's law."** Adding 1 is not multiplying. When you count, the share of 1s swings between about 11% and 56% without settling.
- **"Lots of 1s means the data follow the law."** Invoice numbers from 10,001 to 11,000 all start with 1. That looks like an extreme Benford result and means nothing.
- **"A mismatch proves fraud."** A mismatch says look closer. It is never proof. In the game, the test wrongly suspects an honest club whose fees fall in a narrow band.
- **"A match proves the books are honest."** A clerk who knew Benford's law can make amounts that copy it. The test passes them, and only other checks would find them.

## What we don't know or simplified

- Every data set in the game is generated: exact powers and Fibonacci numbers, or simulations from a seeded pseudo-random generator, so a seed always gives the same results. None is a real-world measurement.
- The heights, phone numbers, fees and ledgers are models chosen to show a shape. Nothing is a real company or a real case, and real fabricated data can look many ways.
- Real data rarely follow the law exactly, and finite samples always wobble around it.
- The 0.015 threshold in chapter 5 is the game's choice for illustration. Real practice sets thresholds with care and with the size of the data in mind.

## Sources

- S. Newcomb, "Note on the Frequency of Use of the Different Digits in Natural Numbers", American Journal of Mathematics 4 (1881), 39–40.
- F. Benford, "The Law of Anomalous Numbers", Proceedings of the American Philosophical Society 78 (1938), 551–572.
- R. S. Pinkham, "On the Distribution of First Significant Digits", Annals of Mathematical Statistics 32 (1961), 1223–1230.
- T. P. Hill, "A Statistical Derivation of the Significant-Digit Law", Statistical Science 10 (1995), 354–363.
- M. J. Nigrini, Benford's Law: Applications for Forensic Accounting, Auditing, and Fraud Detection, Wiley (2012).
- A. Berger and T. P. Hill, An Introduction to Benford's Law, Princeton University Press (2015).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Newcomb's worn logarithm tables in 1881 and Benford's 1938 test. Explain the simple version (doubling keeps returning to 1) before the advanced one (the log ruler, units). Use the key numbers: 30.1%, 4.6%, 0.301, 301 of 1,000. Correct the mistakes, especially that a mismatch proves fraud. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 5, The auditor.
