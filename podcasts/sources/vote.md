# No Perfect Vote

## Episode facts

- **Game:** No Perfect Vote, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/DsfRwMMrJevwTTEsE4kzD5
- **One-line idea:** The same ballots, counted five fair-sounding ways, can crown five different winners. Two centuries of mathematics explain why.
- **Chapters:** 0 Origins, 1 Five winners, 2 The cycle, 3 The spoiler, 4 Arrow's switches, 5 What it means.

## Where the idea came from

In 1770 Jean-Charles de Borda, a mathematician and naval engineer, put a worry to the Academy of Sciences in Paris. In the usual election each elector names one candidate and the most names wins. Borda showed this can elect someone most electors rank last. He proposed that electors rank every candidate and give points by position. His paper was printed in 1784.

In 1785 the Marquis de Condorcet, the Academy's secretary, tried another approach: compare candidates two at a time and elect the one who beats every rival by majority. In the same Essai he found the snag. Majorities can go round in a circle, so there may be no such candidate.

Charles Dodgson, better known as Lewis Carroll, returned to these puzzles in pamphlets on elections at Christ Church, Oxford, in the 1870s.

People assumed a careful enough count would reveal what a group wants. In 1951 Kenneth Arrow proved that, with three or more options, no rule that uses only rankings can meet a short list of fair-sounding conditions all at once. He received the Nobel prize in 1972. In 1973 Gibbard, and in 1975 Satterthwaite, showed that any such rule can sometimes reward a tactical vote.

The timeline the game shows:

- **1770:** Borda proposes a ranked count to the Academy of Sciences in Paris.
- **1784:** His Mémoire sur les élections au scrutin is printed.
- **1785:** Condorcet's Essai finds that majorities can run in a circle.
- **1876:** Dodgson's A Method of Taking Votes on More than Two Issues.
- **1951:** Arrow's Social Choice and Individual Values. Nobel prize, 1972.
- **1973:** Gibbard, then Satterthwaite in 1975: any such rule can reward a tactical vote.

## The idea, simply

Long ago, some clever people noticed that the way you count votes can change who wins. They tried different ways of counting, and each one had a catch. Much later, a mathematician proved that no way of counting ranked votes can pass every one of a short list of fairness tests at once.

A town must choose one of five plans for an empty plot. Everyone lists the plans from favourite to least favourite. Count those same lists in five different sensible ways, and you can get five different winners.

Three friends can each have a sensible ranking, yet when the group votes two choices at a time, A beats B, B beats C, and C beats A, like rock, paper, scissors. And adding an option that cannot win can still change which of the others wins. Every way of counting gives something up, so choosing one means choosing what to give up.

## The idea, properly

**Five winners.** In the game, a town has one plot of land and five proposals: Garden, Library, Market, Pool and Theatre. Fifty-five residents hand in ranked ballots, in six groups of 18, 12, 10, 9, 4 and 2. The ballots stay fixed; only the counting rule changes.

- **Plurality:** the most first choices wins. Here, the Pool.
- **Two-round runoff:** unless someone has a majority, the top two on first choices go head to head. Here, the Library.
- **Instant runoff:** drop the option with the fewest first choices, move its ballots to their next choice, repeat until one has a majority. Here, the Garden.
- **Borda:** 4 points for a first choice, 3 for second, down to 0 for last. Here, the Theatre.
- **Pairwise:** the option that beats every other one head to head, if there is one. Here, the Market.

Ties go to the option earlier in the alphabet.

**The cycle.** Condorcet's example needs only three voters. One ranks Garden, then Library, then Pool. One ranks Library, Pool, Garden. One ranks Pool, Garden, Library. Head to head, Garden beats Library 2 to 1, Library beats Pool 2 to 1, and Pool beats Garden 2 to 1. Every voter is consistent, yet the majority is not: the arrows run in a loop. A chair who holds one vote and then pits its winner against the last option can steer the result by choosing which pair votes first.

**The spoiler.** Nine voters choose between a Garden and a Library. Head to head, the Garden wins 5 to 4. Then a Pool joins the ballot. The Pool cannot win: it loses head to head to both of the others. Nobody changes their mind about the Garden versus the Library, and every ballot keeps those two in the same order. Yet under plurality the Pool splits the Garden's support and the Library wins; under Borda the Pool changes the points gap, and again the Library wins. The fair-sounding rule this breaks is called independence of irrelevant alternatives: whether the group prefers the Garden or the Library should depend only on how people rank those two.

**Arrow's switches.** The game lists five conditions that each sound like plain fairness, for a choice among three options:

- **Unanimity:** if every voter prefers X to Y, Y does not win.
- **No spoilers:** who wins between X and Y depends only on how voters rank X against Y, so dropping a losing option never changes the winner.
- **No dictator:** no single voter always gets their way.
- **Any ballots:** every voter may rank the options in any order.
- **No cycles:** there is always a clear winner; the group's preferences never go in a circle.

Each counting rule is checked against all 216 ways that three voters can rank three options, and confirmed with five voters. Besides the five rules from chapter 1, the game tests pairwise voting limited to single-peaked ballots, a rule where voter 1 decides, and a fixed order that ignores the ballots. Every rule breaks at least one condition. Arrow's theorem says that with three or more options, no rule that uses only ranked ballots keeps all five. Turn any one switch off and some rule gets through.

Rated ballots, such as giving each option marks out of five, use more than rankings, so they sit outside Arrow's setting. They have their own trade-offs. Gibbard proved in 1973 that any rule with three or more possible outcomes, other than a dictatorship, sometimes rewards a voter for not voting sincerely.

### Key numbers

- **Five:** proposals, counting rules and different winners from one set of ballots.
- **55 voters in six groups:** the town's electorate in chapter 1.
- **4, 3, 2, 1, 0:** Borda points for each position with five options.
- **Three voters, 2 to 1 three times:** Condorcet's cycle.
- **Nine voters, 5 to 4:** the Garden's head-to-head win that the Pool can overturn.
- **216:** the ways three voters can rank three options, all checked.
- **1951 and 1972:** Arrow's book and his Nobel prize.

## What you can try in the game

**Chapter 0, Origins.** Follow the story from Borda's 1770 worry through Condorcet, Dodgson and Arrow.

**Chapter 1, Five winners.** Tap each rule to see its count. Use plus and minus to change a group's size, and restore the original ballots when you are done.

**Chapter 2, The cycle.** Try to name a winner among three options. Then act as the chair and choose which pair votes first, and watch the agenda decide the result.

**Chapter 3, The spoiler.** Switch the Pool on and off the ballot and see the Garden-versus-Library result flip under plurality and Borda.

**Chapter 4, Arrow's switches.** Switch on the conditions you want. A rule survives only if it keeps every condition that is on. Tap a cross to see an example of a rule failing.

**Chapter 5, What it means.** Review why the counting rule can matter as much as the voters.

## Common mistakes

- **"A careful count reveals what the group really wants."** The same ballots can give five different winners under five reasonable rules.
- **"If every voter is consistent, the group is too."** Condorcet's three voters are each consistent, yet the majority runs in a circle.
- **"A candidate who cannot win cannot affect the result."** The Pool loses to both others, yet adding it changes whether the Garden or the Library wins.
- **"Some ranked rule passes every fairness test."** Arrow proved none can keep all five conditions with three or more options.
- **"Arrow shows elections are meaningless."** Many elections have one clear favourite, and then most rules agree. The trouble shows up when opinion is split.
- **"Rated ballots escape all the problems."** They sit outside Arrow's setting but have their own trade-offs. The game does not rank rules.

## What we don't know or simplified

- The examples use small, hand-built electorates chosen to show each effect clearly. They say nothing about how often these effects happen in real elections.
- Arrow stated his theorem about a group ranking. The switches use a simpler version about choosing a winner, checked by computer for three options and three or five voters. "No spoilers" is tested two ways: by dropping one losing option, and by checking that a two-way vote depends only on how voters rank that pair.
- Ties are broken by alphabetical order. Real rules break ties in other ways, such as lots.
- Every voter votes sincerely. Tactical voting, the subject of Gibbard and Satterthwaite, is mentioned but not modelled.

## Sources

- J.-C. de Borda, "Mémoire sur les élections au scrutin", Histoire de l'Académie Royale des Sciences (1781, printed 1784).
- Marquis de Condorcet, Essai sur l'application de l'analyse à la probabilité des décisions rendues à la pluralité des voix (1785).
- C. L. Dodgson, A Method of Taking Votes on More than Two Issues (1876).
- D. Black, The Theory of Committees and Elections, Cambridge University Press (1958). Reprints Dodgson's pamphlets.
- K. J. Arrow, "A Difficulty in the Concept of Social Welfare", Journal of Political Economy 58 (1950); Social Choice and Individual Values, Wiley (1951).
- A. Gibbard, "Manipulation of Voting Schemes: A General Result", Econometrica 41 (1973).
- M. A. Satterthwaite, "Strategy-proofness and Arrow's Conditions", Journal of Economic Theory 10 (1975).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Borda's 1770 worry and Condorcet's 1785 circle. Explain the simple version (the counting rule can change the winner) before the advanced one (spoilers and Arrow's theorem). Use the key numbers: five rules, five winners, three voters in a cycle, 216 rankings. Correct the mistakes. Give no verdict on which voting rule is best. Close by inviting listeners to open the game and try chapter 1, Five winners.
