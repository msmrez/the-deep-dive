# The Trust Tournament

## Episode facts

- **Game:** The Trust Tournament, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/CmYVUNPZmJPdErwnQNDwk5
- **One-line idea:** Selfish players, repeated games, and how cooperation can win anyway.
- **Chapters:** 0 Origins, 1 One table, 2 The tournament, 3 Evolution, 4 Shadow of the future, 5 What it means.

## Where the idea came from

In January 1950, at the RAND Corporation in Santa Monica, the mathematicians Merrill Flood and Melvin Dresher were studying game theory for Cold War strategy and nuclear deterrence, where rivals must decide whether to trust each other. Their question: would real people play the way the new theory said they should?

John Nash's equilibrium, from the same year, predicted that both players defect. In Flood and Dresher's experiment, two players played the game 100 times and often cooperated instead. Nash replied that 100 rounds with the same partner is one long game, not 100 separate ones. That difference is what the game is about.

Later in 1950 Albert Tucker, at Stanford, gave the game its prison story and its name: the prisoner's dilemma. The worry is older. Thomas Hobbes, writing through the English Civil War, argued in Leviathan (1651) that without a common power to keep everyone in awe, the life of man is "solitary, poor, nasty, brutish, and short". His fix was a sovereign strong enough to punish cheats.

In 1980 the political scientist Robert Axelrod ran tournaments of computer programs playing the game against each other, and in 1984 he set out what they showed in The Evolution of Cooperation. In a repeated game the other player can punish you next round, so part of the sovereign's job is done by the future.

The timeline the game shows:

- **1651:** Hobbes, Leviathan. Without a common power, life is a war of everyone against everyone.
- **January 1950:** Flood and Dresher, RAND. Two players play the game 100 times and cooperate far more than predicted.
- **1950:** Tucker, Stanford. A talk tells it as a story about two prisoners, and the name sticks.
- **1980:** Axelrod's tournaments. Computer programs play each other, round after round.
- **1984:** The Evolution of Cooperation. Axelrod's book on what the tournaments showed.

## The idea, simply

Two players each choose at the same time: help the other, or grab more for yourself. In a single round, grabbing always gets you more, whatever the other does. But if both are selfish, both end up worse off than if both had helped.

Now play again and again with the same person, who remembers what you did. In a famous contest between computer programs, a tiny rule did best: be nice first, then copy whatever the other player did last time.

Being nice pays when you might meet the same player again. If everyone knows which round is the last, there is no reason to be nice then, and trust falls apart from the end backwards. When nobody knows when the game will end, cooperating can keep paying.

If you only meet once, being selfish pays. If you may meet again and again, being kind but standing up for yourself can do better, and a little forgiveness helps when mistakes happen. This is a simple model, not a full picture of how people behave.

## The idea, properly

**The payoffs.** Throughout the game: both cooperate, 3 points each. Both defect, 1 each. A defector against a cooperator gets 5 and the cooperator 0. Whatever the other player does, defecting earns you more this round. If both reason that way, each gets 1 where they could have had 3. That is the prisoner's dilemma. In the usual letters, T is the temptation (5), R the reward (3), P the punishment (1), and the sucker's payoff is 0.

**Axelrod's tournaments.** Axelrod invited experts to submit programs. Every program met every other one, and a copy of itself. The first tournament had 14 entries and 200 rounds a match; the second had 62, and each match had an uncertain length. The winner both times was the shortest program: Tit for Tat, sent in by Anatol Rapoport. Cooperate first, then copy what the other player did last. Tit for Tat won without beating anyone. Against Always Defect it loses 9 to 14 over 10 rounds, and it loses or ties every match it plays, yet it tops the tournament because it piles up points with everyone who cooperates.

**The game's field.** The game's tournament uses a small field of 9 classic strategies, not Axelrod's actual entries: Always Cooperate, Always Defect, Tit for Tat, Grudger (cooperates until you defect once, then defects forever), Random, Tit for Two Tats (defects only after two defections in a row), Win-Stay Lose-Shift (repeats its last move after scoring 3 or 5, switches after 0 or 1), Generous Tit for Tat (forgives 10% of defections) and Prober (opens cooperate, defect, cooperate, cooperate, and exploits you if you never hit back). Change the field and the winner can change.

**Evolution.** In a population of 100 players, each generation everyone plays everyone else once, and the 5 lowest scorers are replaced by copies of the 5 highest. Good strategies spread; bad ones die out. You can add a mistake rate, where each move flips by chance. When mistakes happen, plain reciprocity turns into feuds. A little forgiveness, like Generous Tit for Tat, or a rule like Win-Stay Lose-Shift, recovers.

**The shadow of the future.** If two perfect reasoners know the match lasts exactly 10 rounds, both defect in round 10, since there is no future to protect. Then round 9 is effectively last, and cooperation unravels from the end backwards. Real matches rarely have a known end. Suppose that after each round there is a chance w of another. In a crowd of Tit for Tat players, a single Always Defect player cannot invade when w ≥ (T − R)/(T − P) = (5 − 3)/(5 − 1) = 0.5. That checks only Always Defect; a player who alternates defect and cooperate can still invade, scoring more against Tit for Tat than Tit for Tat scores against itself, until w reaches (T − R)/(R − S) = 2/3. If the future matters too little, w below 0.5 here, defectors take over. Axelrod's first tournament used a fixed 200 rounds; for the second, he made the length uncertain, so no program could plan for a last round.

**Axelrod's four suggestions.** From The Evolution of Cooperation, each shown with a match in the game: don't be envious; don't be the first to defect; reciprocate both cooperation and defection; and don't be too clever. Most of the top scorers in Axelrod's tournaments were nice, never defecting first, and a strategy whose moves look random gives others nothing to cooperate with.

### Key numbers

- **3, 1, 5 and 0:** both cooperate, both defect, temptation and sucker's payoff.
- **100 rounds:** Flood and Dresher's 1950 experiment.
- **14 and 62:** entries in Axelrod's first and second tournaments; 200 rounds a match in the first.
- **9 to 14:** Tit for Tat's loss to Always Defect over 10 rounds, though it wins the tournament.
- **9 strategies, 100 players, 5 replaced each generation:** the game's tournament and evolution.
- **w ≥ 0.5:** the chance of another round needed so Always Defect cannot invade Tit for Tat.
- **10%:** how often Generous Tit for Tat forgives.

## What you can try in the game

**Chapter 0, Origins.** Read how a RAND experiment surprised Nash, and the timeline from Hobbes to Axelrod.

**Chapter 1, One table.** Play 10 rounds against a hidden strategy, using the buttons or the C and D keys. Finish a game to reveal who you played.

**Chapter 2, The tournament.** Choose who enters from the 9 strategies and run a round robin of 200 rounds a match. Read the score matrix and the leaderboard, and select a cell to see the match.

**Chapter 3, Evolution.** Set rounds per match, a mistake rate and the starting mix for 100 players, then press Play and watch strategies spread or die out over generations.

**Chapter 4, Shadow of the future.** Press "Reason back one round" to watch cooperation unravel when the end is known. Then move w, the chance of another round, and see when Always Defect can invade.

**Chapter 5, What it means.** See Axelrod's four suggestions, each with a match, and compare Hobbes's sovereign with Axelrod's future.

## Common mistakes

- **"Rational players always defect, so cooperation is irrational."** In a single round defecting pays. When the game repeats with an uncertain end, rewarding and punishing make cooperating pay.
- **"Tit for Tat wins by beating its opponents."** It never wins a single match. It tops the tournament because it gets others to cooperate with it.
- **"Tit for Tat is the best strategy, full stop."** No strategy is best against every population. With mistakes, plain Tit for Tat falls into feuds, and forgiving rules recover better.
- **"Knowing the last round makes no difference."** With a known end, perfect reasoners defect at the end, and cooperation unravels backwards.
- **"Cooperation always wins in the long run."** If the chance of another round is below 0.5 here, defectors take over.
- **"This proves how people behave."** It is a model. Real people care about fairness, reputation and much else.

## What we don't know or simplified

- The game is a model. It does not prove anything about how people behave.
- Results depend on the payoffs, the match length, the mistake rate and who else is in the population. Change any of them and a different strategy can win.
- No strategy is best against every population. Tit for Tat is not evolutionarily stable in the strict sense: Always Cooperate can drift in alongside it, and then defectors can exploit them.
- The evolution is a simple copy-the-best rule with a small population, so chance and the seed matter. Every player of one strategy gets that strategy's average score each generation.
- The tournament field is 9 classic strategies, not Axelrod's actual entries. Same seed, same results.

## Sources

- R. Axelrod, The Evolution of Cooperation. Basic Books, 1984.
- R. Axelrod and W. D. Hamilton, "The Evolution of Cooperation". Science 211 (1981).
- M. Nowak and K. Sigmund, "A strategy of win-stay, lose-shift that outperforms tit-for-tat in the Prisoner's Dilemma game". Nature 364 (1993).
- T. Hobbes, Leviathan, 1651.
- J. F. Nash, "Equilibrium points in n-person games". Proceedings of the National Academy of Sciences 36 (1950).
- M. M. Flood, "Some Experimental Games". RAND Corporation Research Memorandum RM-789, 1952.
- W. Poundstone, Prisoner's Dilemma. Doubleday, 1992. A history of the game, RAND and the Cold War.
- N. Case, The Evolution of Trust, 2017. An interactive guide to the same ideas, and an inspiration for the game.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Flood and Dresher's 1950 RAND experiment. Explain the simple version (help or grab, once versus again and again) before the advanced one (Axelrod's tournaments and the chance w). Use the key numbers: 3, 1, 5, 0; 14 and 62 entries; w ≥ 0.5. Correct mistakes, especially that Tit for Tat beats its rivals. Give no verdicts on human nature. Close by inviting listeners to open the game and try chapter 2, The tournament.
