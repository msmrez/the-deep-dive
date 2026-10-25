# The Infinite Coin Game

## Episode facts

- **Game:** The Infinite Coin Game, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/BzSbHxkBH3e2KdQfqkoLy9
- **One-line idea:** The St Petersburg paradox: an infinite expected prize nobody would pay much for.
- **Chapters:** 0 Origins, 1 Play, 2 Infinite on paper, 3 Bernoulli's answer, 4 Real banks are finite, 5 What it means.

## Where the idea came from

In 1713 Nicolaus Bernoulli of Basel wrote to Pierre Rémond de Montmort, a French nobleman who had written a book on games of chance. Among his puzzles was a game where the prize doubles each time a die fails to show a six. Montmort printed the letter in the second edition of his book.

At the time, a gamble's fair price was its expected value: each prize weighed by its chance. For this game that sum never stops growing, yet no sensible person would pay a fortune to play. Something in the rule had to give.

In 1728 Gabriel Cramer of Geneva wrote to Nicolaus with the coin version and an answer: people value money by what it does for them, and extra money does less and less. Nicolaus's cousin Daniel Bernoulli reached the same idea on his own. He published it in 1738 in the Commentarii of the Imperial Academy of Sciences in St Petersburg, where he had worked, and quoted Cramer's letter. The puzzle took the city's name, and the idea became the root of utility theory.

The timeline the game shows:

- **1713:** Nicolaus Bernoulli poses the problem in a letter to Montmort, using a die.
- **1728:** Gabriel Cramer writes to Nicolaus with the coin version and a fix: value money by its use.
- **1738:** Daniel Bernoulli's Specimen theoriae novae de mensura sortis appears in the St Petersburg Academy's Commentarii.
- **1934:** Karl Menger shows that an unbounded utility can be beaten by a bigger game.
- **1954:** Bernoulli's paper appears in English in Econometrica.
- **2009:** Hayden and Platt measure what people bid for one real play.

## The idea, simply

Flip a coin until it lands heads. Heads first time wins $2, and every tails before it doubles the prize. On paper this game is worth endless money, yet nobody would pay much to play it. Three hundred years ago, three letter-writers worked out why.

Each bigger prize is twice as large but half as likely, so each one adds the same $1 to the average. There are endless prizes, so the average is endless. But a typical game pays only $2 or $4.

Your first $100 changes your life more than your millionth $100. If you count money that way, the giant prizes stop counting for much, and the game is worth about $4 to someone with nothing. And no casino has endless money: even a billion-dollar casino can only offer a game worth about $31.

## The idea, properly

**The rules.** If the first heads comes on flip k, you win $2 to the power k: $2, $4, $8, $16 and so on. The game ends on flip k with chance 1/2^k and pays $2^k. So each rung adds (1/2^k) × 2^k = $1 to the expected value: E = 1 + 1 + 1 + …, which has no limit. Counting only 10 rungs gives $10, and the chance of reaching rung 10 is 1 in 512.

**The median.** Half of all games pay $2 and a quarter pay $4, so any value from $2 to $4 splits the games in half. Three games in four pay $4 or less.

**An average that never settles.** With most coin games the running average settles down as you play more. Here it does not. Long stretches of $2 and $4 pull it down, then a rare run of tails pays thousands and kicks it up. The sample mean does grow without limit, but slowly: over n games the typical average sits a little above log₂ n dollars, gaining about $1 each time you double the number of games. A thousand games typically average around $12; a million games, around $22. William Feller proved the precise version: the total of n games divided by n log₂ n is very likely to be close to 1 when n is large. Even so, a single long run keeps jumping well above it now and then. Over enough games you come out ahead at any entry price, but "enough" can be far more games than you could ever play.

**Bernoulli's answer.** Daniel Bernoulli proposed that the value of a gain is the logarithm of your wealth after it. Rung k pays 2^k, whose base-2 log is k, so starting from nothing the expected log prize is the sum of k/2^k, which is 2. A sure $4 has the same log value, so $4 is the game's certainty equivalent. With more wealth it rises, but very slowly. Bernoulli also asked the highest price you can pay out of your wealth and still be no worse off. Cramer suggested a square root instead, which gives about $5.83 from nothing.

**Menger's objection.** In 1934 Karl Menger pointed out that the fix only moves the problem. If prizes grow fast enough, say 2 to the power 2^k on rung k, the expected log prize is again infinite. Any utility with no upper limit can be beaten by such a "super St Petersburg" game. Menger concluded that utility must be bounded. That conclusion is still discussed.

**Real banks are finite.** Say the casino pays the smaller of 2^k and B, where B is all it has. If K is the last rung with 2^K no more than B, each rung up to K adds $1 and everything beyond pays B, so E = K + B/2^K. For B = 2^30, about $1.07 billion, that is exactly 30 + 1 = $31. For $1 billion it is about $30.86, with 29 rungs paid in full and a 1 in 536,870,912 chance the limit ever matters. Each doubling of the bank adds only about $1.

That is far closer to what people say they would pay than an endless sum is. Ian Hacking wrote in 1980 that few people would pay even $25 to play. When Benjamin Hayden and Michael Platt asked people in 2009 to bid on one real play, the bids were typically lower than twice the smallest prize. A finite bank explains why no one offers the game. It does not by itself explain why people bid so little: even $31 is far above most bids.

### Key numbers

- **$2, $4, $8…:** the prizes, doubling with each tails.
- **$1 per rung:** each rung's contribution to the expected value, so the sum is infinite.
- **$2 to $4:** the median prize; three games in four pay $4 or less.
- **About $12 and $22:** typical averages over a thousand and a million games.
- **$4:** the game's value under log utility from zero wealth; about $5.83 with Cramer's square root.
- **About $31:** the expected prize when the casino holds about $1 billion.
- **1 in 512:** the chance of reaching rung 10.

## What you can try in the game

**Chapter 0, Origins.** Read how a letter from Basel in 1713 led to Cramer, Daniel Bernoulli and the city's name.

**Chapter 1, Play.** Set an entry price, then play 1, 100 or 10,000 games. Watch your average hop up after a lucky streak and sink again. Try a $10 price and see whether you end up ahead after a few hundred games.

**Chapter 2, Infinite on paper.** Change how many rungs of the ladder are counted, and compare the expected value with the median of 10,001 seeded games. A chart shows 101 runs of up to 65,536 games each.

**Chapter 3, Bernoulli's answer.** Set your wealth and switch between log and square-root utility to see the sure sum worth the same as a ticket, and the most you should pay.

**Chapter 4, Real banks are finite.** Set the casino's bank at $1 thousand, $1 million, $1 billion or $1 trillion and watch the expected prize barely move.

**Chapter 5, What it means.** Review the four cards: play jumps, 1 + 1 + 1 + …, Bernoulli's $4, and a real bank's $31.

## Common mistakes

- **"An infinite expected value means you should pay any price."** A typical game pays only $2 or $4, and the average climbs only about $1 per doubling of games played.
- **"The average will settle if you play long enough."** It never settles. Rare long runs of tails keep dragging it up.
- **"Bernoulli's logarithm solves the paradox for good."** Menger showed that any unbounded utility meets a bigger version of the paradox. Whether utility must be bounded is still discussed.
- **"A finite bank explains why people bid so little."** It explains why no one offers the game. Even $31 is far above most bids.
- **"Utility curves measure what is in people's heads."** They are models, not measurements of anyone's mind.

## What we don't know or simplified

- The coin is fair and every flip independent.
- Prizes start at $2 in the game; some books start at $1, which halves every expected value.
- The simulations use a seeded pseudo-random generator, so a seed always gives the same games, and play stops at 200,000 games.
- Stated prices from surveys depend on how the question is asked.
- The game is maths, not gambling advice.

## Sources

- N. Bernoulli, letter to P. R. de Montmort, 9 September 1713, printed in Montmort, Essay d'analyse sur les jeux de hazard, 2nd ed., 1713.
- G. Cramer, letter to N. Bernoulli, 1728; excerpt printed in D. Bernoulli (1738).
- D. Bernoulli, "Specimen theoriae novae de mensura sortis", Commentarii Academiae Scientiarum Imperialis Petropolitanae 5, 1738. English: "Exposition of a New Theory on the Measurement of Risk", trans. L. Sommer, Econometrica 22 (1954) 23–36.
- K. Menger, "Das Unsicherheitsmoment in der Wertlehre", Zeitschrift für Nationalökonomie 5 (1934).
- W. Feller, An Introduction to Probability Theory and Its Applications, vol. 1, Wiley.
- I. Hacking, "Strange Expectations", Philosophy of Science 47 (1980).
- B. Y. Hayden and M. L. Platt, "The mean, the median, and the St. Petersburg paradox", Judgment and Decision Making 4 (2009) 256–272.
- M. Peterson, "The St. Petersburg Paradox", Stanford Encyclopedia of Philosophy.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Nicolaus Bernoulli's 1713 letter, Cramer's reply and Daniel Bernoulli's 1738 paper. Explain the simple version (each rung adds $1, yet most games pay $2 or $4) before the advanced one (log utility, Menger, finite banks). Use the key numbers: $1 per rung, $4, about $31. Correct the mistakes. Give no verdict on whether utility must be bounded. Close by inviting listeners to open the game and try chapter 1, Play.
