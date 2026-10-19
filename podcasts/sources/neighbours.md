# Neighbours

## Episode facts

- **Game:** Neighbours, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/6Y3U7x3dZrSvVa5CG6wK9J
- **One-line idea:** Schelling's segregation model: mild preferences, strong patterns.
- **Chapters:** 0 Origins, 1 Coins on a board, 2 The town, 3 The tipping curve, 4 Wanting mixing, 5 What it means.

## Where the idea came from

In the late 1960s the economist Thomas Schelling, then at Harvard, wanted to understand how American neighbourhoods came to be so sharply divided by race. A divided map seemed to point to strong dislike between groups. Schelling asked a narrower question: what could mild preferences do on their own?

He worked it out by hand, with pennies and dimes on a checkerboard. Each coin had a simple rule about how many of its neighbours should be its own kind. He moved the discontented coins one at a time and watched. Even with tolerant rules, the board drifted into solid patches.

He published the idea in 1969, in full in 1971, and for a wide audience in his 1978 book Micromotives and Macrobehavior. The sociologist James Sakoda had built a similar checkerboard model independently, first in his 1949 thesis, and published it in 1971.

The change was a way of thinking: a pattern can be much stronger than any single wish behind it.

The timeline the game shows:

- **1949:** James Sakoda's doctoral thesis includes an early checkerboard model of group interaction.
- **1969:** Thomas Schelling, "Models of Segregation", American Economic Review 59.
- **1971:** Schelling's "Dynamic Models of Segregation" and Sakoda's "The Checkerboard Model of Social Interaction", both in Journal of Mathematical Sociology 1.
- **1978:** Schelling's book Micromotives and Macrobehavior.
- **2005:** Schelling shares the Nobel memorial prize in economics with Robert Aumann, for game theory.

## The idea, simply

Years ago, a thinker moved coins around a checkerboard to ask why towns end up split into separate groups. Each coin wanted only a few neighbours like itself. Even so, the board slowly sorted itself into big patches of one kind.

Each piece looks at the squares around it. If too few of its neighbours are its own kind, it is unhappy and wants to move. Move the unhappy ones to spots where they would be content, and one move can upset someone else. Let a computer move thousands of people around a whole town with the same simple rule, and even when everyone is fine with most of their neighbours being different, the town still drifts into big clumps of one kind.

Small wishes, added up, can make a big pattern that no single person asked for. So a split-up map cannot tell you what each person wants, or what caused it. And this is only a toy: real neighbourhoods were also shaped by money, laws and unfair rules, which it leaves out.

## The idea, properly

**The rule.** Each piece looks at the squares around it, up to eight. It is content if at least a chosen share of its neighbours are its own kind. Empty squares do not count. On the hand-played board, the edges are hard, so a corner piece has only three neighbours. The game measures clustering with "like neighbours": the average, over all pieces, of the share of their neighbours who are their own kind.

**The town.** The town has 3,600 houses, 60 by 60, and the computer does the moving. Each round, every unhappy resident, in an order fixed by the seed, moves to a randomly chosen empty house where it would be content. If there is none, it moves to any empty house. The town wraps at its edges. The town has settled when a round starts with nobody unhappy.

Set the threshold to 30%. Each resident would be content as a minority of one in three. The town clusters anyway. Residents who would accept being a minority of one in three still end up in a town where about three quarters of their neighbours match them. The pattern is much stronger than any one person's wish.

**The tipping curve.** The game runs many towns, each 40 by 40 with 10% empty, until nobody wants to move or for 200 rounds, with two towns from two seeds at each threshold. A dashed diagonal marks where the town would give each resident exactly the share they ask for. Below about 25%, little happens. Between 25% and 35%, the town tips into large clusters, far above the diagonal. At the far right, a resident needs nearly every neighbour alike. Few houses can offer that, so people keep moving and the town never settles. It stays restless and fairly mixed.

**Wanting mixing.** Give the residents a second wish. They still want at least some like neighbours, and now they also leave if too few of their neighbours are unlike them. With both towns starting from the same houses and the same seed, that second wish can keep the town much more mixed. If the two wishes are hard to meet together, some residents keep moving and the town never fully settles. With fewer empty houses this happens more often.

**What the model leaves out.** The model shows that mild preferences can produce strong patterns. It does not show that they did in any real city. Real places have prices, incomes and housing markets: moving costs money, and not every house is open to everyone. They have laws and policy. In the United States in the 1930s, government-backed maps graded many Black and immigrant neighbourhoods as poor lending risks, and loans there were restricted. This is known as redlining. Deeds with racial covenants and unequal treatment by agents and lenders also limited where people could live. The Fair Housing Act of 1968 outlawed much of this. And they have history: today's map carries the effects of past rules long after they end. A model like this shows what is possible under stated assumptions. It is not proof of what caused a real pattern. That takes historical and statistical evidence.

**Two lessons.** First, you cannot read individual attitudes off a group pattern: a strongly divided map is consistent with mild preferences, strong ones, or rules imposed from outside. Second, small changes in what people want, near a tipping point, can swing the whole outcome.

### Key numbers

- **8:** the neighbours each square looks at; a corner piece on the hard-edged board has only 3.
- **3,600 houses, 60 by 60:** the town in chapter 2, with 10% empty by default.
- **30%:** the threshold to try first, content as a minority of one in three.
- **About three quarters:** the share of like neighbours residents end up with at that threshold.
- **25% to 35%:** where the tipping curve jumps.
- **40 by 40 and 200 rounds:** each town on the tipping curve, and the most rounds it runs.

## What you can try in the game

**Chapter 0, Origins.** Schelling's question, and his pennies and dimes on a checkerboard.

**Chapter 1, Coins on a board.** Choose how many like neighbours make a piece content: 1 in 4, 1 in 3, 1 in 2 or 2 in 3. Drag an unhappy piece, marked by a dashed ring, to a lit square where it would be content, and watch new rings appear. Or press "Move one for me".

**Chapter 2, The town.** Set the share of like neighbours wanted, the empty houses and the mix of circles and squares. Run the town, step one round, or try the next seed.

**Chapter 3, The tipping curve.** Watch the dots for towns at each threshold, find the jump, and press "Show the town at 30%".

**Chapter 4, Wanting mixing.** Compare two towns from the same start: one with only the first wish, one that also wants at least some unlike neighbours. Change the empty houses and see when a town never settles.

**Chapter 5, What it means.** Four towns from the same start with four rules, and the two lessons that travel beyond housing.

## Common mistakes

- **"A divided map proves people want strong division."** A strongly divided map is consistent with mild preferences, strong ones, or rules imposed from outside.
- **"The model shows why real cities are segregated."** It shows what is possible under stated assumptions. It is not proof of what caused a real pattern; that takes historical and statistical evidence.
- **"Mild preferences give mild patterns."** At a 30% threshold, residents end up with about three quarters of their neighbours matching them.
- **"Pickier always means more clustered."** At extreme thresholds, people keep moving and the town never settles, staying restless and fairly mixed.
- **"Real moves are as free as in the model."** Real moves cost money and were limited by income, prices, laws such as redlining-era lending rules, and covenants.
- **"Schelling was alone."** James Sakoda built a similar checkerboard model independently, first in 1949.

## What we don't know or simplified

- Two kinds of resident, a square grid, the eight surrounding houses, and a single fixed threshold for everyone.
- Moving is free and every empty house is open to everyone. Real moves cost money and are limited by income, prices and rules.
- Residents move to a random empty house where they would be content. Schelling and later authors tried other choices, such as the nearest suitable house, which change the details but usually not the main effect.
- The like-neighbour share is one simple measure of clustering. Researchers use several others.
- Every run is fixed by its seed, so the same seed always gives the same town.

## Sources

- Thomas C. Schelling, "Models of Segregation", American Economic Review 59(2) (1969).
- Thomas C. Schelling, "Dynamic Models of Segregation", Journal of Mathematical Sociology 1(2) (1971).
- Thomas C. Schelling, Micromotives and Macrobehavior, W. W. Norton (1978).
- James M. Sakoda, "The Checkerboard Model of Social Interaction", Journal of Mathematical Sociology 1(1) (1971).
- W. A. V. Clark, "Residential Preferences and Neighborhood Racial Segregation: A Test of the Schelling Segregation Model", Demography 28(1) (1991).
- Erez Hatna and Itzhak Benenson, "The Schelling Model of Ethnic Residential Dynamics: Beyond the Integrated-Segregated Dichotomy of Patterns", Journal of Artificial Societies and Social Simulation 15(1) (2012).
- Richard Rothstein, The Color of Law, Liveright (2017). On US housing policy and segregation.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Schelling's pennies and dimes on a checkerboard in the late 1960s. Explain the simple version (mild wishes, strong patterns) before the advanced one (the tipping curve and what the model leaves out). Use the key numbers: 30%, about three quarters, 25% to 35%. Correct the mistakes, especially reading attitudes off a map. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, The town.
