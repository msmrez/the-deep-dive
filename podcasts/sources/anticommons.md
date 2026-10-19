# Too Many Owners

## Episode facts

- **Game:** Too Many Owners, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/HxULiGcbbA5NFJ9ZaUPZ9Y
- **One-line idea:** The tragedy of the anticommons. When everyone holds a veto, useful things go unbuilt. Assemble a road, stack the prices, and weigh the fixes.
- **Chapters:** 0 Origins, 1 The road, 2 The maths, 3 Real cases, 4 Fixes, 5 What it means.

## Where the idea came from

In 1982 the legal scholar Frank Michelman, writing about kinds of property, described the opposite of a commons. In a commons nobody can keep anyone out. In his imagined "anticommons", everyone has a right to keep others out and nobody has a right to use the thing. For years it stayed a theorist's curiosity.

In the 1990s Michael Heller, a law professor studying Russia's move from a planned economy to markets, noticed a puzzle in Moscow. Storefronts on main streets stood empty while flimsy metal kiosks did brisk trade on the pavements in front. The rights over each shop had been split among several holders, and any of them could block its use. His 1998 paper in the Harvard Law Review called this the tragedy of the anticommons.

Most worry about property had been about overuse, after Garrett Hardin's 1968 essay "The Tragedy of the Commons". Heller showed that too many owners can cause underuse. The economics was older. In 1838 Augustin Cournot showed that when copper and zinc, both needed for brass, are sold by separate monopolists, brass costs more than if one firm sold both. In 2000 James Buchanan and Yong Yoon set out the two tragedies as mirror images.

The timeline the game shows:

- **1838:** Cournot shows that separate sellers of complements, like copper and zinc for brass, push the price up.
- **1968:** Garrett Hardin's essay "The Tragedy of the Commons" appears in Science.
- **1982:** Frank Michelman names the "anticommons" in an essay on property.
- **1998:** Michael Heller's Harvard Law Review paper on Moscow's empty storefronts.
- **1998:** Heller and Rebecca Eisenberg warn of an anticommons in biomedical patents.
- **2000:** James Buchanan and Yong Yoon show the commons and anticommons as mirror images.

## The idea, simply

Imagine a toy box with five locks, and five children each hold one key. Any one of them can keep it shut, so nobody plays with the toys. When too many people can say no, a useful thing can sit unused even though everyone would gain from using it.

Now picture a road across a row of gardens, where every garden's owner must say yes. Each owner names a price, and some ask for a big slice. The more owners there are, the more likely the prices add up to more than the road is worth, and then it never gets built.

Or picture a road with several toll booths, each run by a different person. Each adds their own fee, so the trip costs more than if one person ran the whole road. Fewer cars come, and even the booth keepers together earn less.

If nobody can say no, people can use something up. If everybody can say no, it can sit unused. Good rules look for a middle way, and people disagree about where that is.

## The idea, properly

**The road.** In the game the road is worth 100 to the town. Each plot is worth something to its owner: its market price plus some attachment. A family home is worth more to the family in it than to a buyer. When the plots are worth less than 100 in total, the road creates a gain, and in principle everyone could come out ahead.

Every owner knows the road needs their plot. So each asks what the plot is worth to them plus a slice of the gain. Most ask modestly and a few ask a lot. If the slices add up to more than the whole gain, the asks pass 100 and the road fails, although no single owner asked for much. You play the developer, and if you walk away halfway, you can resell the plots you bought only at market price, so a half-built assembly loses money. That risk is part of why assembly is hard.

**Cournot's complements.** A product needs n inputs, each sold by its own monopolist. Buyers pay the total price P, the sum of the n prices. Demand is a straight line, Q = a − P, with a = 100 in the game, and costs are zero. Each owner chooses its price to earn the most. Raising your price loses some sales, and those lost sales also hurt every other owner. Nobody counts that harm to the others, so each charges too much.

Setting the derivative to zero gives each owner's best price as half of what is left after the others' prices. With n identical owners each charges a/(n+1), so the total price is n·a/(n+1) and the quantity sold is a/(n+1). One owner charges a/2 = 50. Two charge 66.7 in total, ten charge 90.9. The price climbs toward a and sales shrink toward zero. The owners' combined profit, n·a²/(n+1)², falls too, so splitting the rights hurts buyers and sellers alike. This mirrors Cournot's better-known result for substitutes, where more sellers bring the price down.

**The mirror.** The commons is the mirror image: too few rights to exclude lead to overuse. Too many rights to exclude lead to underuse. Buchanan and Yoon showed the two as symmetric.

### Key numbers

- **100:** the road's value to the town in chapter 1, and the demand constant a in chapter 2.
- **400:** the seeded towns the game runs for each number of owners.
- **n·a/(n+1):** the total price with n complementary owners, against a/2 for one owner.
- **50, 66.7 and 90.9:** the total price with one, two and ten owners.
- **n·a²/(n+1)²:** the owners' combined profit, which falls as owners are added.
- **6 owners, 20% premium, 67% of votes:** the starting settings for comparing fixes in chapter 4.
- **1982, 1998, 2000:** Michelman names the anticommons, Heller describes Moscow, Buchanan and Yoon draw the mirror.

## What you can try in the game

**Chapter 0, Origins.** A schematic street in winter: shut shops with padlocked doors and lit kiosks on the pavement in front. Read the timeline from Cournot in 1838 to Buchanan and Yoon in 2000.

**Chapter 1, The road.** Set the number of owners, then knock on each door in turn and pay the ask or walk away. Each tag shows an owner's asking price, and a bar adds up the asks seen against the road's value. A chart runs 400 seeded towns for each number of owners. Red is a worthwhile road blocked by the asks; grey is a road that was not worth building. With one or two owners the worthwhile roads almost always get built. With ten or more they almost never do.

**Chapter 2, The maths.** Add or remove owners and press "Owners take turns" to watch each owner reset its price given the others' prices. They settle exactly at the formula's values. A second chart tracks total price, quantity sold and total value as owners are added.

**Chapter 3, Real cases.** Switch between Moscow shops, Patent thickets, Spectrum and Land assembly. The drawings are schematic, not maps or data.

**Chapter 4, Fixes.** The same 400 seeded towns are assembled four ways: separate deals, a pool, compulsory purchase and an assembly vote. Change the owners per town, the premium over market value and the share of yes votes needed. Bars show how much of the possible gain is realised, how many roads get built that are not worth building, and how many owners are paid less than their plot is worth to them.

**Chapter 5, What it means.** A grazed-bare commons sits beside a lush field locked by padlocks, with a mirror line between them: nobody can exclude, overuse; everyone can exclude, underuse.

## Common mistakes

- **"The road failed because one owner was greedy."** Often no single owner asked for much. The road fails when the slices together add up to more than the whole gain.
- **"More sellers always means lower prices."** That holds for substitutes. For complements, each separate owner adds a markup, and the total price climbs from 50 with one owner to 90.9 with ten.
- **"Splitting rights at least helps the owners."** It does not. In Cournot's model the owners' combined profit falls as owners are added, so buyers and sellers both lose.
- **"Property problems are always about overuse."** Hardin's commons is about overuse. The anticommons is the mirror image: too many vetoes cause underuse.
- **"Patent thickets have been shown to stop research everywhere."** Heller and Eisenberg warned it could happen. Later surveys, such as Walsh, Arora and Cohen in 2003, found that projects were rarely stopped outright, often because scientists worked around patents. How large the effect is remains debated.
- **"There is an obvious fix."** Pools, compulsory purchase and voting schemes each reduce holdouts at a cost to someone. No mechanism in the game wins on every measure.

## What we don't know or simplified

- The road towns are a toy model: fixed asks, a single round, no bargaining, and owners' values drawn from a seeded generator, so the same seed always gives the same towns. In real assembly an owner who knows they are the last one needed has extra leverage.
- The pricing model assumes straight-line demand, zero costs, identical owners and prices set once.
- The pool model assumes every owner joins. In practice forming a pool is itself a deal that holdouts can block, and competition authorities review pools because they can also be used to fix prices.
- Compulsory purchase in the game pays assessed market value plus a premium. The assessor sees only market value, not what a home means to the family in it.
- Real mechanisms add costs the model leaves out: negotiating time, legal fees, valuation disputes and trust in whoever runs the process.
- The real cases are summarised qualitatively. Empirical evidence on how often anticommons block real projects is mixed and still argued over. How to weigh the fixes is a question of values as well as economics, and the game takes no side.

## Sources

- A. A. Cournot, Recherches sur les principes mathématiques de la théorie des richesses, 1838, chapter 9.
- G. Hardin, "The Tragedy of the Commons", Science 162 (1968).
- F. I. Michelman, "Ethics, Economics, and the Law of Property", in Nomos XXIV: Ethics, Economics, and the Law, 1982.
- M. A. Heller, "The Tragedy of the Anticommons: Property in the Transition from Marx to Markets", Harvard Law Review 111 (1998).
- M. A. Heller and R. S. Eisenberg, "Can Patents Deter Innovation? The Anticommons in Biomedical Research", Science 280 (1998).
- J. M. Buchanan and Y. J. Yoon, "Symmetric Tragedies: Commons and Anticommons", Journal of Law and Economics 43 (2000).
- J. P. Walsh, A. Arora and W. M. Cohen, "Working Through the Patent Problem", Science 299 (2003).
- M. A. Heller and R. M. Hills, "Land Assembly Districts", Harvard Law Review 121 (2008).
- Kelo v. City of New London, 545 U.S. 469 (2005).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Heller's empty Moscow shops and busy kiosks. Explain the simple version (too many keys, nobody plays) before the advanced one (Cournot's stacked prices). Use the key numbers: n·a/(n+1), 50, 66.7, 90.9, 400 towns. Correct the mistakes, especially that one greedy owner is to blame. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, The road.
