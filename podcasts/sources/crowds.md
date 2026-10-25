# Wisdom of Crowds

## Episode facts

- **Game:** Wisdom of Crowds, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/PN1apfiMSpEikXo1roB38U
- **One-line idea:** When many ordinary judges beat one expert, and when they don't.
- **Chapters:** 0 Origins, 1 The ox, 2 The jury, 3 Herding, 4 Diversity, 5 What it means.

## Where the idea came from

In 1785 the Marquis de Condorcet, a French mathematician, asked when the decision of a court or an assembly can be trusted. In his Essai sur l'application de l'analyse à la probabilité des décisions rendues à la pluralité des voix, he showed that if each voter is more likely right than wrong, and voters judge independently, a bigger majority vote is more likely to be right. If each voter is more likely wrong, a bigger group makes things worse.

Over a century later Francis Galton, a statistician, looked at a weight-judging competition at a fat stock show in Plymouth. Visitors bought tickets and wrote down their guess of the ox's weight once slaughtered and dressed. Galton obtained the tickets and kept 787 legible ones. In "Vox Populi", published in Nature in 1907, he reported that the middle guess, 1207 lb, was 9 lb above the dressed weight of 1198 lb: under 1% off. He wrote that this spoke better for democratic judgment than might have been expected.

James Surowiecki's 2004 book The Wisdom of Crowds made the idea famous. Scott Page later gave an exact rule for how much a crowd beats its members, and others showed how it breaks when people copy each other.

The timeline the game shows:

- **1785:** Condorcet's Essai sets out the jury theorem.
- **1907:** Galton's "Vox Populi" in Nature: 787 guesses at an ox's weight.
- **2004:** James Surowiecki publishes The Wisdom of Crowds.
- **2007:** Scott Page's The Difference states the diversity prediction theorem.
- **2011:** Lorenz and colleagues show social influence can undermine the crowd effect.
- **2014:** Kenneth Wallis re-examines Galton's ox competition.

## The idea, simply

Ask lots of people to guess the weight of a big ox. Most of them are a bit wrong, some too high and some too low. Put all the guesses in a line and take the middle one, and it can land almost exactly on the right answer. The too-high guesses and the too-low guesses cancel out.

Now imagine each juror is a coin that lands "right" a bit more often than "wrong". Toss lots of them and most will land right, nearly every time. But if each lands "wrong" more often, a big group will almost always get it wrong.

A crowd is clever because people make different mistakes that cancel out. If they copy each other, their mistakes become the same mistake, and then a big crowd is no better than a few people. Lots of people can be smarter together than alone, but only if each knows a little, they think for themselves, and they make different mistakes.

## The idea, properly

**Galton's ox.** In the game the guessers are simulated. Each one guesses the true weight, 1198 lb, plus their own random error with a spread of about 55 lb, roughly like Galton's crowd. The median is the middle guess once they are sorted, which is what Galton used. The mean is the ordinary average. Errors cancel better the more of them there are, roughly with the square root of the crowd size. But if everyone leans the same way, say because the ox looks fatter in its show coat, no amount of averaging removes that lean. Only errors that point different ways cancel. Beating the crowd median is hard unless you know something the others don't.

**Condorcet's jury theorem.** Each juror faces a yes-or-no question with one right answer. Each is right with chance p, independently of the others, and the jury follows the majority. Jury sizes are odd so there are no ties. The chance that a majority is right is an exact binomial sum, with no sampling involved. With p = 0.6, a jury of 101 is right about 97.9% of the time. With p = 0.51, barely better than a coin, the climb is slow, and you need hundreds of jurors to see it. With p = 0.45, the same maths runs backwards: a big jury is almost sure to be wrong.

**Herding.** In the first model, one juror votes on their own, right with chance 0.6. Every other juror copies that leader with chance one minus the independence setting, and otherwise judges alone, also right with chance 0.6. At full copying the whole jury is just the leader, right 60% of the time at any size.

In the second model, 100 people guess the ox in turn. Each has a private estimate with a 55 lb spread, but writes down a blend of the average so far and their own estimate. The first few guesses get copied again and again, so their errors never cancel. Something odd happens: with some copying, each person's miss shrinks, while the crowd's miss grows, slowly at first and then steeply as copying takes over, so the crowd's advantage shrinks from both ends. At full copying everyone just repeats the first guess, and the crowd is no better than one person.

**The diversity prediction theorem.** Take a set of guesses, their average, and the truth. Measure error as squared distance. Then, for any numbers at all, the crowd's error equals the average individual error minus the diversity, which is how spread out the guesses are around their own average. Scott Page named it the diversity prediction theorem. It is an algebraic identity, the same one that splits a mean squared error into bias and variance.

Two consequences follow. If every guess is pulled a third of the way to the average, the crowd's error does not change, diversity falls, and each person looks better. That is what herding does: people agree more, and the group learns nothing new. And diversity alone does not help: add a wild guess and diversity rises, but so does average error. The crowd only gains if diversity rises by more.

**What it means.** Condorcet's theorem is a reason to trust majorities, with conditions: voters must do better than chance on the question, and judge independently. Real juries deliberate, which makes votes correlated, and on hard or misleading questions individual accuracy may be below one half. A market price pools what many traders believe, and it can be a good estimate when traders hold different information and act on it. When they start watching each other instead, the price can drift together away from the facts. Averaging several independent forecasts is a standard way to cut error, and the diversity theorem shows why: the average forecast's squared error is never larger than the forecasters' average squared error. Crowds fail with shared bias, copying, a few loud voices setting the anchor, or a question nobody has real information about. Then a bigger crowd adds confidence, not accuracy.

### Key numbers

- **787:** the legible tickets Galton kept.
- **1207 lb against 1198 lb:** Galton's crowd median against the dressed weight he reported, under 1% apart.
- **About 55 lb:** the spread of each simulated guesser's error.
- **0.979:** the chance that a majority of 101 independent jurors is right when each is right 60% of the time.
- **0.51 and 0.45:** juror accuracies where the climb is slow, and where it runs backwards.
- **0.6:** how good a jury is, at any size, if every juror copies one leader who is right 60% of the time.
- **Crowd error = average error − diversity:** exact for squared errors, for any guesses and any truth.

## What you can try in the game

**Chapter 0, Origins.** The Plymouth fat stock show, Condorcet's question about courts, and Galton's tickets.

**Chapter 1, The ox.** Change the number of guessers, from 787 down to a handful. Push the shared bias so everyone leans the same way. Set your own guess and see how many of the crowd you beat. A new crowd seed gives a new crowd.

**Chapter 2, The jury.** Set how often each juror is right and how many jurors there are. Hold a vote, or hold 100, and watch the tally settle near the exact curve.

**Chapter 3, Herding.** Switch between "Jurors copy a leader" and "Guessers see earlier guesses", and turn the independence slider down from 100%.

**Chapter 4, Diversity.** Drag the seven guessers, or the truth marker, and watch the two bars always come out the same length. Press "Pull together", or switch to The ox crowd to check the identity on the simulated crowd from chapter 1.

**Chapter 5, What it means.** A summary of what each chapter found, and the conditions under which a crowd works.

## Common mistakes

- **"Bigger crowds are always wiser."** Only when each member does better than chance. With jurors right 45% of the time, a big jury is almost sure to be wrong.
- **"Averaging removes any error."** Only errors that point different ways cancel. A shared bias survives any amount of averaging.
- **"Copying good people makes the crowd better."** With some copying, each person's miss shrinks while the crowd's miss grows, so the crowd's edge narrows. At full copying the crowd is no better than one person, and a jury is only as good as its leader.
- **"Diversity is good on its own."** The theorem does not say that. Add a wild guess and diversity rises, but so does average error. The crowd only gains if diversity rises by more.
- **"The crowd beats every expert."** Beating the crowd median is hard unless you know something the crowd doesn't. Someone with real information can still do better.
- **"Galton's numbers are beyond question."** Kenneth Wallis re-examined Galton's papers in 2014 and argues the median guess was 1208 lb and the dressed weight 1197 lb.

## What we don't know or simplified

- The ox crowds are simulated with normal errors and a seeded generator. Real guesses are lumpier and skewed.
- Galton's figures are as he published them. Kenneth Wallis (2014) re-examined Galton's papers and argues the median guess was 1208 lb and the dressed weight 1197 lb. That would make the median 11 lb high and the mean of the guesses equal to the weight.
- The jury model assumes one right answer, equal competence and independence, or the simple leader-copying rule in chapter 3.
- The sequential herding rule is one model among many.
- The diversity identity is exact for squared error and the mean. It does not hold term for term for the median or absolute error.

## Sources

- Condorcet, Essai sur l'application de l'analyse à la probabilité des décisions rendues à la pluralité des voix, Paris (1785).
- F. Galton, "Vox Populi", Nature 75, 450–451 (1907).
- F. Galton, "The Ballot-Box", Nature 75, 509–510 (1907).
- K. K. Ladha, "The Condorcet jury theorem, free speech, and correlated votes", American Journal of Political Science 36 (1992).
- J. Surowiecki, The Wisdom of Crowds, Doubleday (2004).
- S. E. Page, The Difference, Princeton University Press (2007).
- J. Lorenz, H. Rauhut, F. Schweitzer and D. Helbing, "How social influence can undermine the wisdom of crowd effect", PNAS 108 (2011), 9020–9025.
- K. F. Wallis, "Revisiting Francis Galton's forecasting competition", Statistical Science 29 (2014), 420–424.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Condorcet in 1785 and Galton's 787 ox tickets in 1907. Explain the simple version (different mistakes cancel) before the advanced one (the jury theorem and crowd error = average error − diversity). Use the key numbers: 1207 vs 1198 lb, 0.979, 0.6. Correct the mistakes, especially that bigger is always wiser. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Herding.
