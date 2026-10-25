# The Law of Large Numbers

## Episode facts

- **Game:** The Law of Large Numbers, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/NHWncELd15GTxkcvryYWtg
- **One-line idea:** Why averages settle down: flip coins until the wobble fades, and meet a lighthouse whose average never does.
- **Chapters:** 0 Origins, 1 Flip, 2 The gambler's fallacy, 3 Dice and a lighthouse, 4 Insurers and casinos, 5 What it means.

## Where the idea came from

Gamblers have long sensed that luck evens out over many plays. In the 1500s Gerolamo Cardano, a physician and keen gambler, noted in his book on games of chance that results over many throws come close to what counting the possible cases predicts. He gave no proof.

Jacob Bernoulli, a mathematician in Basel, wanted more than a hunch. Picture an urn with 3,000 white and 2,000 black pebbles. You draw one, note its colour and put it back, again and again. Can the draws alone tell you the ratio is 3 to 2, and how sure can you be? He worked on this for about twenty years and proved that with enough draws the observed share is almost certain to land as close to the true one as you like. He called it his golden theorem. His bound was very cautious: it asked for 25,550 draws to make landing within 1/50 of 3/5 a thousand times likelier than missing.

Bernoulli died in 1705. His nephew Nicolaus saw Ars Conjectandi into print in 1713. In 1835 Siméon Denis Poisson gave the result its name, and later mathematicians sharpened it into the law the game tests.

The timeline the game shows:

- **1713:** Jacob Bernoulli's Ars Conjectandi is published, eight years after his death, with his "golden theorem".
- **1835:** Poisson calls it la loi des grands nombres, the law of large numbers, and uses it in his 1837 book.
- **1867:** Chebyshev gives a short, general proof using his inequality.
- **1909:** Borel proves a strong law: the share of heads converges with probability one.
- **1930s:** Kolmogorov sets probability on axioms and proves the strong law in general form.
- **1949:** Metropolis and Ulam publish "The Monte Carlo Method".

## The idea, simply

Toss a coin a few times and you might get mostly heads. Toss it thousands of times and the share of heads ends up very close to half. About three hundred years ago Jacob Bernoulli proved that this always happens if you keep going long enough.

After five heads in a row it feels like tails must come next. It doesn't: the coin can't remember. The average still settles, because the old streak gets buried under thousands of new flips, like a drop of ink stirred into a bath. The luck does not even out by fixing itself; it just gets watered down.

The same idea explains why an insurer can set a price and a casino almost never has a losing night. But when rare values can be too huge, there is no average to settle on at all.

## The idea, properly

**The wobble fades.** After n flips the share of heads is heads ÷ n. For a fair coin, its standard deviation is 1/(2√n). The game draws a band of ½ ± 1/√n, two standard deviations, which holds roughly 95% of runs at any n. To halve the wobble you need four times the flips. The game's own checks: at n = 10,000, all of 1,000 seeded runs land within 3/√n = 0.03 of one half, and about 97% land within 1/√n = 0.01. The exact chance is 95.6%, so this batch of 1,000 runs landed a little high.

This is the weak law of large numbers: for any margin you choose, the chance that the average misses it shrinks to zero. The strong law, proved by Borel for coins in 1909, says more: with probability one, a single endless run settles on one half.

**The gambler's fallacy.** From about a million seeded flips, the game finds every place where the last k flips were all heads and looks at the next flip. Heads comes up about half the time for every k; after streaks of 1 to 8 heads it was within one percentage point of 50%.

**Dilution.** Force the first few flips to be heads, then flip fairly. The average share of heads drifts back to one half. But the lead of heads over tails does not shrink on average: it stays at the head start, because future flips are just as likely to add to it as to cut it. Even without a head start, the gap between heads and tails grows. Its average is close to √(2n/π), about 80 at 10,000 flips, and it roughly doubles each time n is quadrupled. The share still settles, because the gap divided by n shrinks like 1/√n. Nothing corrects the coin. The past is diluted.

**Dice and a lighthouse.** The law works for any source with a finite mean: a coin, with mean ½, a die, with mean 3.5, heights, waiting times. Now picture a lighthouse 1 unit off a straight coast. It turns to an angle chosen evenly between pointing far left and far right, and the beam lands at tan(angle) along the shore. Most landings are near the middle, but angles close to sideways send the beam enormous distances. This is the Cauchy distribution. Its tails are so heavy that the mean does not exist, so the law has nothing to converge to. The average of n lighthouse samples has exactly the same spread as a single sample, for every n. In the game's checks, the middle half of 400 seeded runs spans about 2 units at 10 samples and still about 2 at 10,000.

**Insurers and casinos.** Each insurance member has the same small chance of a costly claim in a year, independently of the others. One member's cost is all or nothing, but the pool's cost per member is an average, so it settles near the expected cost as the pool grows. The game uses round figures for the picture: a 1-in-100 yearly claim chance and a $10,000 claim. A $1 bet on red at a single-zero roulette wheel wins with chance 18/37. The house keeps 1/37, about 2.7 cents per dollar, on average. On a single bet the house loses almost half the time; over thousands of bets a night its result per dollar settles near the edge.

### Key numbers

- **1/√n:** how the typical miss shrinks. Four times the flips, half the wobble.
- **½ ± 1/√n:** the band holding roughly 95% of runs.
- **25,550:** draws Bernoulli's cautious bound asked for in his urn example.
- **50%:** how often heads followed a streak, in a million seeded flips.
- **√(2n/π), about 80 at 10,000 flips:** the typical gap between heads and tails.
- **3.5:** the mean of a die.
- **No mean:** the lighthouse, whose average never settles.
- **18/37 and 1/37:** the chance of red at single-zero roulette, and the house edge, about 2.7 cents per dollar.

## What you can try in the game

**Chapter 0, Origins.** Read about Bernoulli's twenty years with an urn and follow the timeline from Ars Conjectandi to Monte Carlo methods.

**Chapter 1, Flip.** Flip 1, 10, 100 or 1,000 at a time, or play to 10,000, and watch your copper line join a fan of 40 or 200 other seeded runs that narrows like a rope pulled tight.

**Chapter 2, The gambler's fallacy.** In After a streak, set a streak length, find a streak and call heads or tails; your hit rate hovers near half. In Dilution, force the first flips to heads and watch the share recover while the lead does not.

**Chapter 3, Dice and a lighthouse.** Average a coin, a die or the lighthouse, and play to 10,000. The coin and die settle; the lighthouse keeps jumping.

**Chapter 4, Insurers and casinos.** Grow the insurance pool from 100 members and watch sixty seeded years bunch up. Switch to the casino and watch losing nights become rare.

**Chapter 5, What it means.** Review the field notes: 1/√n, streaks at 50%, dilution at √n, and the lighthouse with no mean.

## Common mistakes

- **"After a run of heads, tails is due."** The coin keeps no score. After streaks of 1 to 8 heads, the next flip was heads within one point of 50%. That belief is the gambler's fallacy.
- **"Luck evens out, so the number of heads catches up with tails."** The gap between heads and tails grows, about √n. Only the share settles, because n grows faster.
- **"The law works for every kind of average."** It needs a finite mean. The lighthouse has none, and its average never settles.
- **"A casino never loses a bet."** On a single bet at roulette the house loses almost half the time. It is over thousands of bets that its result settles near the 1/37 edge.
- **"Pooling always makes risk predictable."** Only when risks are independent. A storm or a pandemic hits many members at once, and then pooling helps much less.
- **"The law tells you how many is enough."** It says nothing about how long "large" is for your problem; the central limit theorem and inequalities such as Chebyshev's give that.

## What we don't know or simplified

- All draws come from a seeded pseudo-random generator, so the same seed always gives the same picture.
- The coin is perfectly fair and every flip independent. Real coins are very close to fair but not exactly.
- Real risks are often linked, and linked risks pool less well. That is one reason insurers buy reinsurance.
- The insurance numbers are round figures chosen for the picture, not real insurance statistics.
- The game is maths, not gambling advice: casino games carry a house edge, so players as a whole lose over time.
- The lighthouse coast is drawn to scale near the middle; far landings are shown as arrows at the edge.
- Monte Carlo methods use the same law on purpose: sample at random many times and average. The approach was developed at Los Alamos in the 1940s by Stanislaw Ulam, John von Neumann, Nicholas Metropolis and others.

## Sources

- J. Bernoulli, Ars Conjectandi, Basel, 1713. English translation by E. D. Sylla, The Art of Conjecturing, Johns Hopkins University Press, 2006.
- S.-D. Poisson, Recherches sur la probabilité des jugements en matière criminelle et en matière civile, 1837.
- P. L. Chebyshev, "Des valeurs moyennes", Journal de mathématiques pures et appliquées, 1867.
- É. Borel, "Les probabilités dénombrables et leurs applications arithmétiques", Rendiconti del Circolo Matematico di Palermo, 1909.
- A. N. Kolmogorov, Grundbegriffe der Wahrscheinlichkeitsrechnung, 1933.
- N. Metropolis and S. Ulam, "The Monte Carlo Method", Journal of the American Statistical Association 44 (1949).
- S. M. Stigler, The History of Statistics, Harvard University Press, 1986.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Bernoulli's urn and his 1713 golden theorem. Explain the simple version (the share of heads settles near half) before the advanced one (1/√n, dilution, the lighthouse with no mean). Use the key numbers: 1/√n, 50% after streaks, 1/37. Correct the mistakes, especially that tails is due. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, The gambler's fallacy.
