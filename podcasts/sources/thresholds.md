# Tipping Points

## Episode facts

- **Game:** Tipping Points, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/T5oiDzFZphGWF94JaxNYdg
- **One-line idea:** A hundred people, one rule each: join once enough others have. Set the thresholds and watch a crowd tip, or not.
- **Chapters:** 0 Origins, 1 The square, 2 The staircase, 3 Networks, 4 Same average, 5 What it means.

## Where the idea came from

In the 1970s the sociologist Mark Granovetter was working on collective behaviour: riots, strikes, the spread of new ideas, even people deciding when to leave a party. A common way to explain what a crowd did was to look at the attitudes of the people in it. If a crowd rioted, people assumed it held rioting attitudes.

His 1978 paper, "Threshold Models of Collective Behavior" in the American Journal of Sociology, started somewhere else. Give each person a threshold: how many others must act before they will. Some will act with nobody else; some need a few; some need most of the crowd. What the crowd does then depends on the whole spread of thresholds, and two crowds that look almost the same can end very differently.

The same year Thomas Schelling published Micromotives and Macrobehavior, a book about how individual choices add up to group patterns nobody intended. In 1971 he had shown how mild preferences about neighbours can produce strong segregation. In 2002 Duncan Watts carried thresholds onto networks of friends and asked when a single spark spreads across a whole population.

The timeline the game shows:

- **1971:** Thomas Schelling's "Dynamic Models of Segregation": mild preferences, stark patterns.
- **1973:** Mark Granovetter's "The Strength of Weak Ties" on how acquaintances link groups.
- **1978:** Granovetter's "Threshold Models of Collective Behavior" in the American Journal of Sociology.
- **1978:** Schelling's book Micromotives and Macrobehavior.
- **1998:** Duncan Watts and Steven Strogatz describe "small-world" networks.
- **2002:** Watts publishes "A simple model of global cascades on random networks".

## The idea, simply

Some people will do something alone. Others only join when they see a few people doing it, and some wait until almost everyone is. Line those people up the right way and one brave person sets off a chain; change a single person and the chain can break.

Think of it like dominoes. Each person has a number: how many others must join before they will. The person with 0 starts. If someone has 1, they follow, then someone with 2, and so on. Take out one domino and the rest stay standing.

That makes crowds jumpy: the same kind of people can do nothing one day and everything the next. Knowing what people want "on average" does not tell you what the crowd will do, so be careful when you guess what a crowd wanted from what it did.

## The idea, properly

**Granovetter's square.** A hundred people each have a threshold T: they join once at least T others have joined. Each round, everyone whose threshold is met joins at once. Give the hundred thresholds 0, 1, 2, … 99, one each. The person with 0 acts alone. That is one, which is enough for the person with 1. Two is enough for the person with 2, and so on until all 100 have joined. Now change the person with threshold 1 to threshold 2. The instigator acts, and then nobody else does: one person has joined and the lowest remaining threshold is 2. The two crowds differ by one person moving one step, and the average threshold rises by just 0.01. An observer would describe the first crowd as a riot and the second as one troublemaker among bystanders, and might conclude the crowds had very different attitudes. They are almost identical. You cannot read a crowd's preferences off what it did.

**The staircase.** Write F(x) for the number of people whose threshold is at most x. It is a cumulative count, so it only ever rises. If x people have joined, then F(x) are willing to be in. Start with nobody: r₀ = 0, then r₁ = F(0), r₂ = F(r₁), and so on. On a chart each step goes up to the curve and across to the diagonal y = x. The steps stop when F(r) = r, an equilibrium where the curve meets the diagonal. Because F only rises, the crowd always stops at the first such meeting point. Granovetter analysed his model with the same kind of graph.

In the game, the 100 thresholds sit at evenly spaced points of a bell curve with an average and spread you choose; there is no randomness. With an average of 25, a narrow spread leaves almost nobody low enough to start. Widen it and a handful start, but the curve still meets the diagonal early. Near a spread of 12.6 that early meeting vanishes, and the crowd runs to everyone. A change of 0.1 takes the outcome from 5 people to 100. That sudden cliff is what is called a tipping point.

**Networks.** In 2002 Watts put thresholds on a network. Each person looks only at their own contacts and joins once the share of their contacts who have joined reaches their threshold. In the game, 100 people sit on a ring tied to their nearest neighbours, with some ties rewired into shortcuts, and everyone shares one threshold. On the plain ring with 4 contacts each, one lit contact is 25%; set the threshold above that and every spark dies at once. With 8 contacts each, one lit contact is only 12.5%, so a threshold of 18% stops every spark. More connections can make a network harder to tip from one starting point, and people with many contacts are the hardest to move. With 2 contacts each and every tie random, the network falls into pieces, and a spark can only take the piece it starts in. Watts found a "cascade window": global cascades happen only when the network is connected enough to carry them and sparse enough that single contacts still count. Near the edges of that window they are rare but very large. He described such systems as robust yet fragile.

**Same average.** Four crowds of 100 each have an average threshold of about 49.5. A is spread evenly from 0 to 99. B is A with one person moved from 1 to 2. C has everyone at 49 or 50, so nobody starts. D has 40 people spread from 0 to 39 and 60 who need about 70. They end at 100, 1, 0 and 40. Lowering everyone by a single step turns B into a full riot; raising everyone by one step stops A cold.

**Fads, fashions and protests.** Threshold thinking is often used to make sense of fashions, new products, rumours and protests. The model does not predict any of these. What it shows is why they are hard to predict: thresholds are invisible, surveys of average opinion miss the shape that decides the outcome, small unseen differences can decide between nothing and everything, and after the fact a big turnout looks inevitable and a small one looks like apathy.

### Key numbers

- **100:** the people in each crowd.
- **0, 1, 2 … 99:** Granovetter's crowd, which runs to all 100.
- **100 → 1:** what happens when one threshold moves from 1 to 2; the average rises by 0.01.
- **F(r) = r:** where the crowd stops, the first meeting of curve and diagonal.
- **12.6 and 0.1:** the spread where the cliff falls, and the change that takes 5 people to 100.
- **25% and 12.5%:** the share one lit contact makes with 4 and with 8 contacts.
- **About 49.5:** the shared average of four crowds that end at 100, 1, 0 and 40.

## What you can try in the game

**Chapter 1, The square.** Start from 0, 1, 2 … 99 and press Run. Then press "Change one: 1 → 2" and run again. Tap any person, or use the Person arrows, to change their threshold, or try All 50 and the seeded mix.

**Chapter 2, The staircase.** Set the average and spread and watch the staircase climb to the first crossing. Try spread 12.5 and spread 12.6, and replay the staircase. The right chart shows the final size for every spread or every average.

**Chapter 3, Networks.** Set the threshold as a share of contacts, choose 2, 4, 6 or 8 contacts each, and add shortcuts from none to all random. Light one person and see if the spark spreads. A small chart tests every starting person.

**Chapter 4, Same average.** Guess which of crowds A, B, C and D goes furthest, then run all four. Slide "Move every threshold" by a step either way.

**Chapter 5, What it means.** The four lessons, with links to Schelling's segregation model and to contagion.

## Common mistakes

- **"A riot means the crowd held rioting attitudes."** Two almost identical crowds can end as a riot or as one person alone. You cannot read preferences off outcomes.
- **"The average threshold tells you what a crowd will do."** Four crowds with the same average end at 100, 1, 0 and 40. The spread decides.
- **"Big changes need big causes."** A change of 0.1 in spread took the game's crowd from 5 people to 100.
- **"More connections always help things spread."** With many contacts, one friend is too small a share to move anyone. More connections can make a network harder to tip.
- **"Threshold models predict protests and fads."** They do not. They show why such events are hard to predict.
- **"A big turnout was always going to happen."** After the fact it looks inevitable, even when the people were almost the same as in a crowd that did nothing.

## What we don't know or simplified

- Everything in the game is deterministic. Each person has one fixed threshold, joins for good and counts others equally, or on networks counts their own contacts equally.
- Everyone sees how many have joined, and rounds happen in lock step. Thresholds below zero count as zero.
- Real collective behaviour involves leaders, information, costs, timing, organisation, and people leaving. Real thresholds are hard to measure. The model is a way to think, not a forecast.
- The network chapter is a small ring with one shared threshold, a qualitative illustration of Watts's ideas, not his model's full results.
- Numbers such as the cliff at a spread of 12.6 belong to these exact crowds of 100. With random thresholds the cliff would vary.

## Sources

- M. Granovetter, "Threshold Models of Collective Behavior", American Journal of Sociology 83(6), 1420–1443 (1978).
- T. C. Schelling, Micromotives and Macrobehavior, W. W. Norton (1978).
- T. C. Schelling, "Dynamic Models of Segregation", Journal of Mathematical Sociology 1, 143–186 (1971).
- M. Granovetter, "The Strength of Weak Ties", American Journal of Sociology 78(6), 1360–1380 (1973).
- D. J. Watts and S. H. Strogatz, "Collective dynamics of 'small-world' networks", Nature 393, 440–442 (1998).
- D. J. Watts, "A simple model of global cascades on random networks", PNAS 99(9), 5766–5771 (2002).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Granovetter's 1978 threshold paper and his crowd of 100. Explain the simple version (thresholds as dominoes) before the advanced one (the staircase, Watts's cascade window). Use the key numbers: 0 to 99, 100 → 1, spread 12.6, average 49.5. Correct the mistakes, especially reading attitudes off outcomes. Give no verdicts on open questions or real protests. Close by inviting listeners to open the game and try chapter 4, Same average.
