# Pascal's Bets

## Episode facts

- **Game:** Pascal's Bets, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/J47FueCS89pZdCWdZ5T4an
- **One-line idea:** How to price a chance: split a pot, weigh a bet, and meet a game worth infinity that nobody will pay for.
- **Chapters:** 0 Origins, 1 Splitting the pot, 2 Expected value, 3 St Petersburg, 4 Pascal's Wager, 5 What it means.

## Where the idea came from

In 1654 the Chevalier de Méré, a writer who liked to gamble, brought Blaise Pascal some questions about dice. One was an old puzzle, the problem of points. Two players stake money on a game of several rounds and must stop early. How should they split the pot?

Earlier attempts split it by the points already won. Pascal wrote to Pierre de Fermat, a lawyer in Toulouse, and over that summer their letters took a new route: forget the past, list every way the game could still end, and weigh each by its chance. That habit is often called the birth of probability theory.

Christiaan Huygens learned of the problem on a visit to Paris, and in 1657 published a short book that made the value of a chance a working tool. Today we call it expected value. Pascal turned the same reasoning to faith in notes published after his death as the Pensées, in 1670.

In 1713 Nicolas Bernoulli posed a game whose expected value is infinite. Gabriel Cramer in 1728 and Daniel Bernoulli in 1738 answered that money is worth less to you the more you have. In 1979 Daniel Kahneman and Amos Tversky measured how people really choose under risk.

The timeline the game shows:

- **1654:** Pascal and Fermat exchange letters on the problem of points.
- **1657:** Huygens publishes De ratiociniis in ludo aleae, on the value of a chance.
- **1670:** Pascal's Pensées appear after his death, with the Wager.
- **1713:** Nicolas Bernoulli poses the St Petersburg problem.
- **1738:** Daniel Bernoulli proposes that money's worth shrinks as wealth grows.
- **1979:** Kahneman and Tversky publish prospect theory.

## The idea, simply

Two friends were playing for a pile of coins and had to stop before anyone won. How do you share the coins fairly? Instead of looking at the score, draw every way the rest of the game could go and see who wins in each. Each player gets the share of the coins that matches their chance of winning.

Put each possible result of a bet on a see-saw, with heavier weights for likelier results. The point where it balances is the bet's expected value. Play many times and your average win ends up near that point.

Now flip a coin until it lands heads. The prize starts at $2 and doubles every time you get tails. The maths says this game is worth endless money, yet almost nobody would pay even $20 to play, and when you try it the average win stays small. Pascal used the same weighing idea on a big question, whether to live as a believer in God. Many people have questioned his argument, and thinkers still disagree.

## The idea, properly

**Splitting the pot.** In the game two players each put in 32 coins. Each round is a fair coin toss and the first to win the target number of rounds takes all 64. An ending reached after d more rounds has chance 1/2^d, and a player's fair share is the total chance of their winning endings. Pascal's own case was first to 3, stopped at 2–1. A wins at once with chance 1/2, or B levels and then A wins the decider, 1/4 more. That gives 3/4, so 48 coins to 16. Splitting by points so far, 2 to 1, would give about 43 to 21. Fermat counted differently: imagine all the remaining rounds are played even after someone has won, and count the equally likely sequences. The tree and the formula always agree. Pascal also worked backwards from the end, which is how probability is still computed in many games.

**Expected value.** A bet is a list of outcomes, each an amount you gain or lose with a chance. Its expected value is the chance-weighted average, written EV = Σ p·x. EV is not what happens in one round; it is the long-run average per round. The law of large numbers says that as you play more independent rounds, your average gets closer to EV, and the typical stray narrows like 1/√n. A single-zero roulette wheel has 37 pockets. A $1 bet on one number pays $35 if it hits, so EV = 35/37 − 36/37 = −1/37, about −2.7 cents per dollar per spin. Casino games have built-in house edges like this, so players as a whole lose money over time.

**St Petersburg.** If the first heads comes on toss k, you win $2^k, with chance 1/2^k. Each rung adds $1 to the expected value, and there are infinitely many rungs, so the EV is infinite. Yet play many games and the average does not settle. It creeps up roughly like log₂ of the number of games, typically around $10 to $15 after a thousand games and $20 to $30 after a million, jumping whenever a rare long run of tails lands.

Daniel Bernoulli argued that an extra dollar means less the richer you are, and measured satisfaction by the logarithm of wealth. The game uses the certainty equivalent: the sure sum that leaves you as satisfied as holding the ticket. Starting from nothing it is exactly $4. It is about $11 at $1,000 of wealth and about $21 at $1,000,000. Any real banker also has a limit: if the house holds a billion dollars, the EV is about $31. Kahneman and Tversky later found that people judge gains and losses from a reference point and weigh small chances in ways log utility does not capture.

**Pascal's Wager.** In a fragment of the Pensées, Pascal writes to someone who finds that reason cannot settle whether God exists. You must still live one way or the other, he says, so you are already wagering. If you wager for God and God exists, you gain an infinitely happy life; if not, you lose something finite. With an infinite gain on one side, any real chance makes wagering for God the better bet. It is read as an argument about rational choice, claiming to show what is prudent, not what is true. Pascal himself framed it within his Christian faith. The standard objections are many gods, whether belief can be chosen, the strangeness of infinite values, and Pascal's mugging, a modern variant discussed by Eliezer Yudkowsky and Nick Bostrom that has no infinities at all. The game gives no verdict.

### Key numbers

- **48 : 16:** Pascal's fair split of 64 coins for first to 3, stopped at 2–1, against about 43 : 21 by points.
- **3/4:** player A's chance of winning from 2–1.
- **−1/37, about −2.7 cents:** the expected value per dollar of a single-number roulette bet.
- **1/√n:** how fast the band around the average narrows.
- **Infinity against $4:** the St Petersburg game's expected value, and its log-utility value for someone starting with nothing.
- **$11 and $21:** the certainty equivalent at $1,000 and at $1,000,000 of wealth.
- **About $31:** the expected value if the house holds a billion dollars.
- **p × ∞:** the Wager's engine: any chance above zero times an infinite stake swamps everything else.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Pascal and Fermat's letters in 1654 to prospect theory in 1979.

**Chapter 1, Splitting the pot.** Set the target and the score, slide your proposed split of 64 coins, then press Show the fair split and read the tree of possible endings.

**Chapter 2, Expected value.** Set a chance to win and the amounts won and lost, or try the roulette bet. Play 1, 100 or 10,000 rounds and watch the average close in on the balance point.

**Chapter 3, St Petersburg.** Play 1, 1,000 or 100,000 games and watch the average creep and jump. Change your wealth and the most the house can pay.

**Chapter 4, Pascal's Wager.** Step through the decision table as Pascal framed it, then through the objections: many gods, choosing belief, infinite values and Pascal's mugging.

**Chapter 5, What it means.** Revisit the four folios, each with its headline number.

## Common mistakes

- **"Split the pot by the score so far."** Pascal and Fermat counted the possible futures and ignored the past: 48 to 16, not about 43 to 21.
- **"Expected value is what you should expect to win this time."** It is the long-run average per round. The die bet in the game never pays $0.
- **"A losing streak means a win is due."** Rounds are independent. Only the long-run average settles near the expected value.
- **"An infinite expected value means the game is worth any price."** The St Petersburg game shows that expected value alone can recommend absurd choices. Diminishing value of money, limited bankrolls and attitudes to risk all matter.
- **"Pascal's Wager tries to prove God exists."** It is read as an argument about what is prudent, not what is true.
- **"Casino games can be beaten in the long run."** Real casino and lottery gambles have negative expected value for the player.

## What we don't know or simplified

- The game is maths, not gambling advice. Real gambles offered by casinos and lotteries have negative expected value for the player.
- All coins are fair and every round is independent. Pascal and Fermat also handled more than two players.
- The simulations use a seeded pseudo-random generator, so a given seed always gives the same results.
- Log utility is one model among several. Bernoulli's own paper asked a closely related question, the price a person with given wealth should pay.
- The Wager section summarises a long debate in a few lines and takes no side. Its objections remain debated.

## Sources

- Pascal and Fermat, correspondence on the problem of points, 1654.
- C. Huygens, De ratiociniis in ludo aleae, 1657.
- B. Pascal, Pensées, 1670 (posthumous).
- D. Bernoulli, "Specimen theoriae novae de mensura sortis", Commentarii Academiae Scientiarum Imperialis Petropolitanae, 1738. English translation: "Exposition of a New Theory on the Measurement of Risk", Econometrica 22 (1954).
- D. Kahneman and A. Tversky, "Prospect Theory: An Analysis of Decision under Risk", Econometrica 47 (1979).
- A. Hájek, "Pascal's Wager", Stanford Encyclopedia of Philosophy.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with the 1654 letters between Pascal and Fermat on splitting an unfinished game's pot. Explain the simple version (weigh each outcome by its chance) before the advanced one (St Petersburg, log utility, the Wager). Use the key numbers: 48 : 16, −1/37, infinity against $4. Correct the mistakes, especially that EV is what you win once. Give no verdict on the Wager or other open questions. Close by inviting listeners to open the game and try chapter 3, St Petersburg.
