# Two-Thirds of the Average

## Episode facts

- **Game:** Two-Thirds of the Average, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Bens2GDbLyPiyP9eqsq5Rh
- **One-line idea:** The Keynesian beauty contest. Guess what everyone else will guess, then go one step further.
- **Chapters:** 0 Origins, 1 Play, 2 Levels of thinking, 3 Real crowds, 4 Markets, 5 What it means.

## Where the idea came from

In 1936 the economist John Maynard Keynes was trying to explain why share prices swing so far from what companies are worth. In chapter 12 of The General Theory of Employment, Interest and Money he used a picture his readers knew: newspaper competitions where you pick the six prettiest faces out of a hundred photographs, and the prize goes to whoever picks the faces closest to the most popular choices.

To win, your own taste does not matter much. You should pick the faces you expect other readers to pick, and they are trying to do the same thing. Keynes called this reaching "the third degree", where we spend our intelligence anticipating what average opinion expects average opinion to be. He added that some people practise a fourth and fifth degree.

Before this, economists mostly treated expectations as a simple forecast of the future. Keynes made expectations about other people's expectations the thing to study. Later, the picture became a number game you can test in a lab: everyone guesses a number from 0 to 100, and the winner is closest to two-thirds of the average.

The timeline the game shows:

- **1936:** Keynes publishes The General Theory. Chapter 12 compares professional investment to a newspaper beauty contest.
- **1981:** Alain Ledoux runs a number-guessing contest for readers of the French games magazine Jeux & Stratégie.
- **1995:** Rosemarie Nagel publishes lab experiments with "guess ⅔ of the average" in the American Economic Review.
- **1997:** Richard Thaler runs the game in the Financial Times. The winning number is 13.
- **2002:** Bosch-Domènech, Montalvo, Nagel and Satorra compare newspaper contests with lab results.
- **2005:** The Danish paper Politiken runs it with about 19,000 entrants. The target comes out near 21.6.

## The idea, simply

Long ago, a famous thinker compared investing to a newspaper contest where you pick the faces you think everyone else will pick. Later, newspapers and scientists ran a number game built on the same idea: guess what other people will guess.

Everyone picks a number from 0 to 100. Find the average of all the picks and take two-thirds of it. Whoever is closest to that number wins.

If people pick at random, the average is about 50, so a smart guess is about 33. But if everyone thinks that, you should go lower, to about 22. Keep thinking like this and the numbers shrink all the way to 0. When real people play, though, many stop after one or two steps of thinking, so lots of guesses land near 33 and 22. Play again and again, and the guesses creep lower each round.

Buying shares can work a bit like this game. Some people pay what a share really earns, but others pay what they think other buyers will pay. When lots of people do that, the price can drift far from what the share earns.

## The idea, properly

**The rules.** In the game, 50 entries are averaged, and the target is two-thirds of that average. The entry closest to the target wins; if several are equally close, they share the prize. You are one player, and the other 49 readers are bots, each reasoning to a different depth. The seed fixes the crowd, so the same seed always gives the same entries.

**Levels of thinking.** Level 0 ignores everyone and picks at random: on average, 50. Level 1 assumes everyone else is level 0, so aims at ⅔ of 50: about 33. Level 2 assumes everyone else is level 1, so aims at ⅔ of 33: about 22. Every step multiplies by ⅔. Keep going and the numbers shrink toward 0. If everyone picks 0, the target is 0 and nobody gains by moving. That makes 0 the game's only Nash equilibrium: the one point where no single player can do better by changing their pick while the rest stay put.

But to win a real contest you need to be one step deeper than the crowd, not as deep as possible. Going all the way to 0 wins only if everyone else does too.

**Real crowds.** In Nagel's 1995 experiments, students played in small groups for four rounds. First-round guesses spread widely, with visible spikes near 33 and 22: many people took one or two steps of reasoning, and few took more. Newspaper contests showed the same spikes, plus a pile of entries at 0 and 1 from readers who worked out the equilibrium. Those readers did not win. In the Financial Times in 1997 the winning number was 13. In Politiken in 2005, with about 19,000 entrants, the target came out near 21.6.

**Learning.** When the game is played again and again, groups move toward the equilibrium round by round. In the game's replay, after each round every bot moves part of the way toward the last target, and the average falls round by round, as it did in Nagel's repeated rounds. Step-by-step reasoning and round-by-round learning head to the same place.

**Markets.** Keynes's real subject was the stock market. He argued that professional investors spend much of their effort guessing how the crowd will value a share a few months from now, instead of what the business will earn over many years. The game's toy share pays a steady dividend worth 100. Some traders price it at 100. The rest price it at what they expect others to pay tomorrow: yesterday's price, plus some of the recent trend, plus a daily rumour. With few second-guessers the price hugs 100. As their share grows, rumours feed on themselves and the price wanders far from the dividend. This is a teaching toy with made-up rules, not a model of any real market and not investment advice.

### Key numbers

- **0 to 100:** the range of guesses.
- **⅔:** the multiplier for the target, and for each step of reasoning.
- **50, 33, 22:** level 0, level 1 and level 2.
- **0:** the only Nash equilibrium.
- **50 entries:** you plus 49 bots in chapter 1.
- **13 and 21.6:** the Financial Times winner in 1997, and Politiken's target in 2005 with about 19,000 entrants.
- **100 and 75%:** the toy share's dividend value and the starting share of traders who price off others.

## What you can try in the game

**Chapter 0, Origins.** Read Keynes's 1936 beauty contest and the timeline of newspaper and lab contests.

**Chapter 1, Play.** Choose a whole number from 0 to 100 and send your entry. The other 49 entries stay sealed until you do. Then see the average, the target and the winner, or try a new crowd.

**Chapter 2, Levels of thinking.** Climb the staircase, each step multiplying by ⅔. Use the slider to ask whether anyone is tempted to move when all 50 players pick the same number, starting from everyone picking 40.

**Chapter 3, Real crowds.** Compare the schematic shape of a lab's first round with a newspaper contest. Then play again and again against learning bots, sit a round out, or let the bots play to round 10.

**Chapter 4, Markets.** Change the share of traders who price off others, and draw new rumours. Watch the average gap from the dividend value and the price range.

**Chapter 5, What it means.** See two roads down the staircase: the number a level-k thinker picks, and the learning bots' average in each round.

## Common mistakes

- **"The logical answer, 0, is the winning answer."** It is the only Nash equilibrium, but it wins only if everyone else picks 0 too. Readers who entered 0 and 1 in newspaper contests did not win.
- **"Your own opinion is what matters."** In Keynes's contest your own taste does not matter much. What matters is what you expect others to pick.
- **"People reason as deep as they can."** Many real players stop after one or two steps, which is why guesses spike near 33 and 22.
- **"The crowd never learns."** With practice, groups move toward the equilibrium round by round.
- **"The toy market shows how real markets work."** It is a teaching toy with made-up rules, not a model of any real market and not investment advice.

## What we don't know or simplified

- The bots use a fixed mix of five reasoning types. Real crowds vary, and level 0 being uniform at random is a modelling assumption.
- The histograms in chapter 3 show the shape of published results. They are drawn, not real data.
- The learning rule, moving part of the way toward the last target, is one simple choice among many studied.
- With whole numbers only and a large crowd, everyone picking 1 is also stable. The Nash check uses any number from 0 to 100.
- The market in chapter 4 is a toy with made-up rules.

## Sources

- J. M. Keynes (1936). The General Theory of Employment, Interest and Money, chapter 12.
- R. Nagel (1995). Unraveling in guessing games: an experimental study. American Economic Review 85(5).
- A. Bosch-Domènech, J. G. Montalvo, R. Nagel, A. Satorra (2002). One, two, (three), infinity, …: newspaper and lab beauty-contest experiments. American Economic Review 92(5).
- C. F. Camerer, T.-H. Ho, J.-K. Chong (2004). A cognitive hierarchy model of games. Quarterly Journal of Economics 119(3).
- R. H. Thaler (1997). The beauty contest run in the Financial Times.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Keynes's 1936 newspaper beauty contest. Explain the simple version (guess ⅔ of the average) before the advanced one (levels of thinking, Nash equilibrium, learning). Use the key numbers: 50, 33, 22, 0, 13 in the FT, 21.6 in Politiken. Correct the mistakes, especially that 0 is the winning answer. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, Play.
