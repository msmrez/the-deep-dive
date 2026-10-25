# Collect Them All

## Episode facts

- **Game:** Collect Them All, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Crpkc3oHKbkF2JYuQLLTmz
- **One-line idea:** Why the last sticker takes forever: the coupon collector's problem.
- **Chapters:** 0 Origins, 1 Open packs, 2 The long tail, 3 Many collectors, 4 Swap with friends, 5 What it means.

## Where the idea came from

Abraham de Moivre was a French Protestant who had settled in London and earned his living teaching mathematics. In 1711 he presented a long paper on games of chance to the Royal Society, and it was printed in the Philosophical Transactions in 1712 as De Mensura Sortis, "on the measurement of chance". Historians of probability trace the collector's question back to this paper: if chance hands you one of several equally likely things at a time, how long until you have seen them all?

Laplace and Euler both returned to it. Laplace included it in his Théorie analytique des probabilités of 1812. In 1930 George Pólya wrote it up as a question about advertising: a firm puts one picture from a set in each pack and gives a prize for a full set. How many packs does it sell for every prize?

A natural first guess is that a set of 50 takes a little more than 50 packs. The answer is about 225, and the final sticker alone costs 50 on average. In 1960 Donald Newman and Lawrence Shepp worked out the cost of collecting several sets, and in 1961 Paul Erdős and Alfréd Rényi described the shape of the spread around the average.

The timeline the game shows:

- **1712:** De Moivre's De Mensura Sortis is printed in the Royal Society's Philosophical Transactions.
- **1812:** Laplace treats the problem in his Théorie analytique des probabilités.
- **1930:** Pólya frames it as advertising: how many packs a firm sells for each full set.
- **1960:** Newman and Shepp work out the cost of collecting several full sets.
- **1961:** Erdős and Rényi find the limiting shape of the spread around the average.

## The idea, simply

You want every sticker in a set, and each pack gives you one at random. At first nearly every pack brings something new. Near the end you keep getting stickers you already have, so the last few take ages.

Think of filling the album as a row of small waits, one for each new sticker. The first wait is one pack. Each wait is longer than the one before, and the very last one is as many packs as there are stickers in the album.

Give the same album to a thousand children. Most finish somewhere near the average, a few get lucky, and a few wait a very long time. The unlucky ones are much further from the average than the lucky ones. When friends share, spares fill other people's gaps and fewer packs go to waste. Rare stickers do the opposite: one hard-to-find sticker can keep everyone waiting much longer.

## The idea, properly

**One sticker per pack.** Your album has n spaces. Each pack holds one sticker, and every sticker is equally likely, whatever you already own. When you hold k stickers, the chance the next pack is new is (n − k)/n. With an empty album that is 100%. With 49 of 50 it is 2%, so you expect to open 50 packs for the last one. After t packs you hold, on average, about n(1 − (1 − 1/n)^t) different stickers: a line that climbs fast and then flattens.

**The long tail.** Once you hold k − 1 stickers, each pack is new with chance p = (n − k + 1)/n. Waiting for something with chance p each try takes 1/p tries on average, so the wait for the k-th new sticker is n/(n − k + 1) packs. For the last one, k = n, that is exactly n. Add up all the waits and you get E = n(1 + 1/2 + 1/3 + … + 1/n) = n·Hₙ. For 50 stickers that is 224.96 packs, about four and a half times the album. For a die, 6 × 2.45 = 14.7 rolls to see every face. Hₙ grows like ln n + 0.577, so doubling the album slightly more than doubles the packs. The first half of the album is cheap and the second half takes most of the packs.

**Many collectors.** Nobody can finish in fewer than n packs, but there is no upper limit, so the distribution of finishing times leans to the right. The standard deviation tends to πn/√6, about 1.28n, for a large album. For 50 stickers it is about 62 packs (1.24n), so a spread that size either side is ordinary. For 50 stickers, half of collectors are done by about 214 packs and 9 in 10 by about 306. In 1961 Erdős and Rényi showed that for a large album the finishing time, measured as (T − n ln n)/n, settles into a fixed shape now called the Gumbel distribution: the chance of being done by n ln n + cn packs tends to exp(−e^(−c)). It is already close at 50.

**Swapping and rarities.** In the game, a group of f + 1 people pools every pack and passes each duplicate to whoever is missing it. The group is done when every sticker has turned up f + 1 times. Newman and Shepp (1960) showed the group total grows like n ln n + f·n ln ln n, so the slow n ln n part is shared out between everyone. With rare stickers, the wait is ruled by the rarest ones: if one sticker has chance p per pack, you need 1/p packs on average just for that one. The game computes the exact average from an integral formula.

**Where else it appears.** A full set of n costs about n ln n random draws. Hashing random keys into 1,024 buckets takes 7,689 keys on average before every bucket is hit. Random testing needs 519 tests on average to reach all of 100 equally likely branches, and the last branch alone costs about 100. A set of 200 cards takes 1,176 single random cards, nearly six per slot. Ecologists and linguists face the reverse question: having seen some kinds, how many are still out there? I. J. Good, building on an idea of Alan Turing's, showed in 1953 that the share of samples seen exactly once, N₁/N, estimates the chance that the next sample is a new kind.

### Key numbers

- **About 225 (224.96):** the average packs to fill a 50-sticker album, n·Hₙ.
- **50:** the average packs for the last sticker alone in that album.
- **2%:** the chance a pack is new when you hold 49 of 50.
- **14.7:** the average rolls to see every face of a die.
- **About 214 and 306:** half and 9 in 10 of collectors done, for 50 stickers.
- **About 62 packs (1.24n):** the standard deviation for 50 stickers. It tends to 1.28n for large albums.
- **ln n + 0.577:** how Hₙ grows.
- **7,689, 519 and 1,176:** hashing 1,024 buckets, testing 100 branches, completing 200 cards.

## What you can try in the game

**Chapter 0, Origins.** Follow the timeline from de Moivre's 1712 paper to Erdős and Rényi in 1961.

**Chapter 1, Open packs.** Open 1 pack, 10 packs, run Auto or press Finish, with an album of 6 to 100 stickers. Watch the ticks under the chart: tall cyan for new, short magenta for a duplicate, until the magenta crowds out everything else.

**Chapter 2, The long tail.** Tap or hover a bar, or use the slider, to read the wait for any single new sticker, and see how lopsided the split between the two halves of the album is.

**Chapter 3, Many collectors.** Add 100, 1,000 or 10,000 simulated collectors and compare the pile with the exact distribution, the average line and the Gumbel limit.

**Chapter 4, Swap with friends.** Set the number of friends swapping with you from 0 to 9, or switch to Rare stickers and choose how many are rare and how much rarer each one is.

**Chapter 5, What it means.** Try "Your own collection": pick a die, a deck of cards, birthdays or 640 stickers, and read the average packs, the cost of the last one, and when half and 9 in 10 of collectors are done.

## Common mistakes

- **"A set of 50 takes a little more than 50 packs."** It takes about 225 on average, about four and a half times the album.
- **"Each new sticker costs about the same."** The waits grow. The last sticker alone costs n packs on average.
- **"Lucky and unlucky collectors are equally far from the average."** Nobody can finish in fewer than n packs, but there is no upper limit, so the unlucky ones are much further out.
- **"Doubling the album doubles the packs."** It slightly more than doubles them, because Hₙ keeps growing like ln n.
- **"Real swapping is as good as the model."** The model is the best case. Really you need a friend who has your gap and wants one of your spares, at the same time.

## What we don't know or simplified

- Every sticker is equally likely except in the rare-sticker view, and every pack is independent.
- Each pack holds one sticker. Real packs hold several and printers often avoid repeats within a pack, which changes the numbers somewhat.
- The swapping model passes spares on perfectly and at once.
- The rarity model has just two levels.
- Simulations use a seeded pseudo-random generator, so they repeat exactly. Exact figures come from the formulas shown, not from simulation.

## Sources

- A. de Moivre, "De Mensura Sortis", Philosophical Transactions of the Royal Society 27 (1712), 213–264.
- P.-S. Laplace, Théorie analytique des probabilités, 1812.
- G. Pólya, "Eine Wahrscheinlichkeitsaufgabe in der Kundenwerbung", Zeitschrift für Angewandte Mathematik und Mechanik 10 (1930), 96–97.
- D. J. Newman and L. Shepp, "The double dixie cup problem", American Mathematical Monthly 67 (1960), 58–61.
- P. Erdős and A. Rényi, "On a classical problem of probability theory", Publ. Math. Inst. Hung. Acad. Sci. 6 (1961), 215–220.
- I. J. Good, "The population frequencies of species and the estimation of population parameters", Biometrika 40 (1953), 237–264.
- M. Ferrante and M. Saltalamacchia, "The Coupon Collector's Problem", Materials Matemàtics (2014), a short history and survey.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with de Moivre's 1712 paper and Pólya's 1930 advertising question. Explain the simple version (the last stickers take ages) before the advanced one (n·Hₙ and the Gumbel spread). Use the key numbers: about 225 packs for 50 stickers, 50 for the last one, 14.7 rolls for a die. Correct the mistakes. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, Open packs.
