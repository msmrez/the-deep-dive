# The Gambler's Ruin

## Episode facts

- **Game:** The Gambler's Ruin, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/4Eo1Zf86anNirM9uBbvpAV
- **One-line idea:** Why a fair game still ends with the smaller player broke.
- **Chapters:** 0 Origins, 1 A fair coin, 2 Who goes broke, 3 A small edge, 4 The infinite bank, 5 What it means.

## Where the idea came from

In 1654 Blaise Pascal and Pierre de Fermat solved the problem of points: how to split the pot of a game cut short. In 1656 Pascal sent Fermat a harder puzzle. Two players, A and B, each take 12 counters and throw three dice. A throw of 11 makes A give B a counter; a throw of 14 makes B give A one. They play until one of them has all the counters. What are their chances?

The old puzzle had a fixed number of rounds left, so you could list every ending. This one has no set length: it could in principle run for ever. It needs a new idea, which is to treat each pile size as a state and link each state to its neighbours.

Christiaan Huygens printed the puzzle as the last of five exercises in his 1657 book De ratiociniis in ludo aleae, with the answer that A's chance is to B's as 244,140,625 to 282,429,536,481. Those are 5^12 and 9^12. Jakob Bernoulli worked through it in Ars Conjectandi (1713), and Abraham de Moivre treated ruin and the length of play in The Doctrine of Chances (1718). Today it is called the gambler's ruin. In 1903 Filip Lundberg's thesis applied ruin to an insurer's reserves.

The timeline the game shows:

- **1654:** Pascal and Fermat exchange letters on the problem of points.
- **1656:** Pascal sets Fermat a new puzzle: play on until one side has every counter.
- **1657:** Huygens prints it as the fifth exercise in De ratiociniis in ludo aleae.
- **1713:** Jakob Bernoulli's Ars Conjectandi appears, working through the problem.
- **1718:** De Moivre's The Doctrine of Chances treats ruin and the duration of play.
- **1903:** Filip Lundberg's thesis applies ruin to an insurer's reserves.

## The idea, simply

Two players each start with a pile of counters. Every throw moves one counter from one pile to the other, and they keep going until one pile is gone.

In the game, you and the bank flip a coin. Heads, the bank gives you a coin; tails, you give the bank one. Your coins go up and down like a ball bouncing in a hallway, and the game stops the moment it touches the floor or the ceiling.

In a fair game, your chance of winning everything is the same as your share of the money. If you bring 10 coins and the bank brings 90, you win the lot about 1 time in 10, and the other 9 times you leave with nothing. When you play against someone much richer, even a fair game usually ends with you broke, because they can wait out your bad luck and you cannot wait out theirs. If the game is also tilted against you, many small bets almost guarantee you lose.

## The idea, properly

**A random walk between two walls.** You start with a coins and the bank has N − a, so N coins are in play. Each flip moves one coin, up or down, each with chance 1/2. The two walls are absorbing: at 0 you are broke, at N the bank is broke, and once the walk touches a wall it stays there. Every game ends, and quite quickly: with 10 coins each, the average game lasts 100 flips. A fair coin does not keep you level. It makes you drift, and drift eventually reaches a wall.

**Who goes broke.** Let P(x) be your chance of reaching N from x coins. One flip later you are at x + 1 or x − 1, so P(x) = ½P(x+1) + ½P(x−1), with P(0) = 0 and P(N) = 1. Each value is the average of its neighbours, so the points lie on a straight line: P(a) = a/N. Another way to see it: a fair game keeps your expected bankroll at a, and at the end you hold N with chance P or 0 otherwise, so N × P = a. The same neighbour trick gives the expected number of flips, a(N − a). With 10 coins against 90 that is 900 flips. The game is fair in expectation, but your chance of being the one left standing is not 50%.

**A small edge.** If you win each bet with chance p and lose with q = 1 − p, let r = q/p. Then P(a) = (1 − r^a) ÷ (1 − r^N). A US roulette wheel has 38 pockets, 18 of them red, so a bet on red wins with p = 18/38, about 0.474. Start with $100, aim for $200, bet $1 a spin: your chance is about 0.0027%, about 1 in 37,650. The house edge is only about 5 cents per dollar, yet over many bets it flattens your chance almost to zero.

**Bold play against timid play.** Each bet is a fresh chance for the edge to work on you. Stake $100 on one spin and you double up with chance 18/38, about 47.4%. Among fixed stakes that divide 100, bigger is always better when p is below 1/2. Lester Dubins and Leonard Savage proved in 1965 that bold play, staking everything you need or everything you have, is an optimal strategy in this kind of game. Every bet still loses about 5 cents per dollar on average. Bold play gives a better chance of reaching a target; it does not make the game worth playing.

**The infinite bank.** Keep your 10 coins and give the bank more. Your chance of breaking the bank is 10/N, which shrinks to zero, and the expected length 10(N − 10) grows without limit. Against a bank with no limit, a fair game ruins you with certainty, and the expected wait is infinite. Half of all players starting with 10 coins are broke within 220 flips, while a few last long enough to make the average infinite. The chance of still playing after t flips shrinks like 1/√t, from the reflection principle.

**The casino and the insurer.** A casino is the other player, with a huge bankroll and the edge; on red, US wheel, it wins each $1 bet with chance 20/38. With an edge in your favour, ruin against an unlimited opponent is no longer certain: it is (q/p)^u for a reserve of u bets, which falls fast as reserves grow. Filip Lundberg (1903) and Harald Cramér (1930) modelled an insurer that collects premiums steadily and pays random claims. If premiums exceed expected claims, the chance of ever going broke falls roughly exponentially with the starting reserve. This is the Cramér–Lundberg model.

### Key numbers

- **a/N:** your chance of taking everything in a fair game. With 10 of 100 coins, 10%.
- **a(N − a):** the expected number of flips. 100 with 10 coins each; 900 with 10 against 90.
- **18/38, about 47.4%:** the chance of winning one bet on red on a US wheel.
- **About 0.0027%, 1 in 37,650:** turning $100 into $200 with $1 bets on red.
- **About 5 cents per dollar:** the house edge on that bet.
- **220 flips:** when half of players with 10 coins are broke against an endless bank.
- **5^12 to 9^12:** Huygens's answer to Pascal's puzzle.

## What you can try in the game

**Chapter 0, Origins.** Read Pascal's 1656 puzzle for Fermat and Huygens's answer.

**Chapter 1, A fair coin.** Set your coins and the coins in play, then flip once or press Play. Faint lines show earlier games, and each one ends at a wall.

**Chapter 2, Who goes broke.** Choose 10, 20, 50 or 100 coins in play, highlight your start, and add 500 games for each start. The dots close in on the straight line a/N.

**Chapter 3, A small edge.** Switch the odds between Fair, Red with one zero (18/37) and Red on a US wheel (18/38). Change the stake and play 1,000 nights to compare bold and timid play.

**Chapter 4, The infinite bank.** Give the bank more coins and replay 400 players against an endless bank to see how long they last.

**Chapter 5, What it means.** A summary of fairness, edges, unlimited banks and insurers.

## Common mistakes

- **"A fair game gives both players an even chance."** Fair means your average bankroll stays put. Your chance of taking everything equals your share of the money, a/N.
- **"A fair coin keeps you roughly level."** It makes you drift, and drift eventually reaches a wall. Every game ends.
- **"A tiny house edge hardly matters."** Over many small bets it flattens your chance: 0.0027% to double $100 with $1 bets on a US wheel.
- **"Bold play beats the casino."** It gives a better chance of reaching a target, but every bet still loses about 5 cents per dollar on average.
- **"If ruin is certain, it must come soon."** Against an unlimited bank ruin is certain, yet the expected wait is infinite.
- **"A clever staking plan can turn the odds."** No staking plan turns a game with negative expected value into one with positive value.

## What we don't know or simplified

- The game is maths, not gambling advice. Casino games have a house edge.
- The model uses fixed even-money bets, independent rounds and whole coins, and ignores table limits, minimum bets, betting systems that change stakes mid-game, and the pleasure people take in playing.
- Simulations use a seeded pseudo-random generator, so a given game number always plays out the same way.
- The insurance model is mentioned only in outline.

## Sources

- C. Huygens, De ratiociniis in ludo aleae, 1657 (Problem 5 at the end).
- J. Bernoulli, Ars Conjectandi, Basel, 1713.
- A. de Moivre, The Doctrine of Chances, London, 1718.
- A. W. F. Edwards, "Pascal's problem: the 'gambler's ruin'", International Statistical Review 51 (1983), 73–79.
- W. Feller, An Introduction to Probability Theory and Its Applications, Vol. 1, chapter XIV, "Random walk and ruin problems".
- L. E. Dubins and L. J. Savage, How to Gamble If You Must, McGraw-Hill, 1965.
- H. Cramér, On the Mathematical Theory of Risk, Skandia Jubilee Volume, Stockholm, 1930.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Pascal's 1656 puzzle for Fermat and Huygens's 1657 answer. Explain the simple version (your chance equals your share of the money) before the advanced one (edges, bold play, the infinite bank). Use the key numbers: a/N, 900 flips, 18/38, 0.0027%, 220 flips. Correct the mistakes, especially that fair means even chances. Keep it maths, not gambling advice. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Who goes broke.
