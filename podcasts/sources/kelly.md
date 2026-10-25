# How Much to Bet

## Episode facts

- **Game:** How Much to Bet, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/9JGeijvVhUab7KiHkobE7Z
- **One-line idea:** The Kelly criterion. A coin that favours you can still ruin you. Find the bet size that grows your money fastest, and see why most people bet too much.
- **Chapters:** 0 Origins, 1 The biased coin, 2 Growth rate, 3 Many players, 4 Half-Kelly, 5 The 2016 experiment, 6 What it means.

This episode explains a piece of maths. It is educational, and it is not financial or gambling advice.

## Where the idea came from

In 1738 Daniel Bernoulli suggested that an extra coin matters less to a rich person than to a poor one, and measured that with a logarithm of wealth. For two centuries it stayed an idea about feelings.

In 1948 Claude Shannon, at Bell Telephone Laboratories, showed how to measure information and the rate at which a noisy line can carry it. In 1956 John L. Kelly Jr., a Bell Labs colleague, published "A New Interpretation of Information Rate" in the Bell System Technical Journal. He imagined a gambler who gets tips over a private line that is sometimes wrong. If the gambler bets the right share of his money each time, it grows at an exponential rate, and the best possible rate equals the information rate of the line.

Before this, a common rule was to pick the bet with the highest expected profit. With a favourable coin, that means betting everything every time, which ends in ruin. Kelly's rule instead maximises the expected logarithm of wealth, the same quantity Bernoulli had used.

The mathematician Edward Thorp used Kelly's rule to size his bets when counting cards at blackjack, and described card counting in Beat the Dealer (1962). Economists argued about it for decades. In 1979 Paul Samuelson wrote a short critique of maximising the logarithm, almost entirely in words of one syllable.

The timeline the game shows:

- **1738:** Daniel Bernoulli argues that a gain matters less the richer you are, and measures it with a logarithm.
- **1948:** Claude Shannon publishes "A Mathematical Theory of Communication".
- **1956:** John L. Kelly Jr. of Bell Labs links betting to Shannon's information rate.
- **1962:** Edward Thorp's Beat the Dealer shows card counting at blackjack.
- **1979:** Paul Samuelson argues against the rule in words of one syllable.
- **2016:** Haghani and Dewey hand 61 people a 60% coin and $25.

## The idea, simply

Imagine a coin that lands your way a bit more often than not: heads 6 times out of 10. Heads, you win what you bet; tails, you lose it. If you bet all your money each time, one bad flip wipes you out. If you bet a crumb, you grow very slowly. An engineer worked out the size in between that makes your money grow fastest, and for this coin it is the size of your edge: 20% of what you have.

Give 300 people the same coin and the same plan. A few get very lucky and end up hugely rich, which drags the average up. The person in the middle does much worse than the average, and that middle person is what you should expect to be.

Betting half the best amount still gets you about three quarters of the growth, with a much calmer ride. And if you think the coin is better than it really is, you bet too much and can end up shrinking instead of growing. When researchers gave real people a 60% coin, many bet far too much, and more than a quarter lost everything.

## The idea, properly

**The game.** You start with $100. Each flip you stake a fixed share f of whatever you have right now. Heads, with chance 60%, adds the stake; tails takes it away. So each flip multiplies your money by 1 + f or 1 − f.

**Why expected profit misleads.** Each bet has a positive expected profit: 0.6 × f − 0.4 × f = 0.2f of your money. That makes "bet it all" look best on average. But the chance of 100 heads in a row is 0.6 to the power 100, about 7 in 10^23. Almost surely one tails comes and you are broke.

**The growth rate.** After many flips your money is multiplied by (1+f) about pn times and (1−f) about qn times, where q = 1 − p. Taking logarithms gives the growth rate per bet: g(f) = p·ln(1+f) + q·ln(1−f). Your money then behaves like e to the power n·g. The peak is at the Kelly fraction f* = p − q = 2p − 1. For a 60% coin that is 20%, with g about 0.0201 per flip: your money doubles roughly every 34 flips. If heads pays b to 1, the peak is at (bp − q)/b, the edge divided by the odds. Past the peak the curve falls and crosses zero near twice f*. At 60% it crosses at about 39%. Bet more than that and you lose money in the long run, on a coin that favours you.

**Median versus mean.** With 300 players, the median, the player in the middle, follows the growth-rate prediction 100·e^(n·g) almost exactly. The mean, 100·(1 + 0.2f)^n, is always higher and keeps rising as you bet more, all the way to betting everything. It is held up by a handful of extreme winners. That gap is why Kelly maximises the growth rate and not the expected profit.

**Half-Kelly.** For small edges, g is close to a parabola, so half the peak bet gives 3/4 of the peak growth. At 60% the exact ratio is 0.747. In the smooth approximation Thorp used, the chance of ever falling to half your money is 1/2 at full Kelly and 1/8 at half-Kelly. If you believe the coin is 70% but it is really 60%, full Kelly says bet 40%, just past the zero crossing, and your money slowly shrinks. Half-Kelly on the same mistake still grows. Many practitioners bet a fraction of Kelly for this reason.

**The 2016 experiment.** Victor Haghani and Richard Dewey gave 61 participants, mostly young people with quantitative training, $25 and a coin they were told came up heads 60% of the time, for 30 minutes. Winnings were capped at $250. The paper reports that 28% went bust and only 21% reached the $250 maximum. The authors note that a constant bet of 10% to 20% of current money would have reached the cap far more often.

### Key numbers

- **60%:** the coin's chance of heads.
- **20%:** the Kelly bet for a 60% even-money coin, f* = p − q.
- **0.0201 and 34:** growth per flip at 20%, and flips to double.
- **About 39%:** where growth turns negative.
- **7 in 10^23:** the chance of 100 heads in a row.
- **3/4 (0.747):** growth kept by half-Kelly. **1/2 and 1/8:** chance of ever halving at full and half-Kelly.
- **61 people, $25, $250 cap, 28% bust, 21% at the cap:** the 2016 experiment.

## What you can try in the game

**Chapter 0, Origins.** Read how a telephone engineer and a gambler's wire led to the rule, with the timeline from Bernoulli to 2016.

**Chapter 1, The biased coin.** Pick a bet share (2%, 20%, 50% or all in), play 100 flips, and try new coins. Faint lines show a 5% bettor and an all-in bettor on the same flips.

**Chapter 2, Growth rate.** Change the chance of heads and the payout (1 to 1 or 2 to 1), move your bet, and find the top of the growth hill.

**Chapter 3, Many players.** Give a crowd of 300 the same bet for 50, 100 or 300 flips. Raise the bet past 40% and watch the median sink while the mean climbs.

**Chapter 4, Half-Kelly.** Set the coin's true chance and what you believe it is, then compare full Kelly with half-Kelly.

**Chapter 5, The 2016 experiment.** Replay 61 simulated players who all follow one rule (10%, 20%, 50% or all in) and compare them with the real group.

**Chapter 6, What it means.** Review the five summary sheets.

## Common mistakes

- **"If the odds favour you, bet as much as you can."** Bet everything on a 60% coin and the first tails ends you. Past about 39%, you lose money in the long run.
- **"The average outcome is what you should expect."** The mean is carried by rare winners. The typical, median player grows at the growth rate.
- **"Betting less than Kelly throws away most of the growth."** Half-Kelly keeps about three quarters of it, with half the swing.
- **"Kelly is the right bet for everyone."** Samuelson and others argued that the right bet depends on your own attitude to risk.
- **"Kelly helps you beat a casino."** Real casino and lottery games have negative expected value for the player, and Kelly's rule then says bet nothing.

## What we don't know or simplified

- The game is educational and is not financial or gambling advice.
- The coin's chance is known exactly, bets are independent, there are no fees or taxes, and money can be split finely. Real edges are uncertain, and the guarantees are long-run ones.
- The drawdown formula is a continuous-time approximation, most accurate for small edges; the check uses 400 seeded players and 4,000 flips each.
- The 2016 replay assumes exactly 300 flips, bets rounded to whole cents, and play stopping at the cap. Those are assumptions of the simulation, not the paper.
- With 300 players, the sample mean is itself unreliable.
- Simulations use a seeded pseudo-random generator, so a seed always gives the same results.

## Sources

- J. L. Kelly Jr., "A New Interpretation of Information Rate", Bell System Technical Journal 35 (1956).
- C. E. Shannon, "A Mathematical Theory of Communication", Bell System Technical Journal 27 (1948).
- D. Bernoulli, "Specimen theoriae novae de mensura sortis", 1738. English translation: "Exposition of a New Theory on the Measurement of Risk", Econometrica 22 (1954).
- E. O. Thorp, Beat the Dealer, 1962.
- P. A. Samuelson, "Why We Should Not Make Mean Log of Wealth Big Though Years to Act Are Long", Journal of Banking and Finance 3 (1979).
- V. Haghani and R. Dewey, "Rational Decision-Making Under Uncertainty: Observed Betting Patterns on a Biased Coin", 2016 (SSRN 2856963; arXiv 1701.01427).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Bernoulli's logarithm and Kelly's 1956 Bell Labs paper. Explain the simple version (bet your edge, 20% on a 60% coin) before the advanced one (growth rate, median versus mean, half-Kelly). Use the key numbers: 20%, 39%, 3/4, 61 people, 28% bust. Correct the mistakes, especially betting it all. Say it is not financial advice. No verdicts on open questions. Close by inviting listeners to try chapter 3, Many players.
