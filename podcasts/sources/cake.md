# Fair Shares

## Episode facts

- **Game:** Fair Shares, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/45kze5thn7WiWaBubceira
- **One-line idea:** One cake, several people who like different parts of it. How do you cut so that everyone is satisfied?
- **Chapters:** 0 Origins, 1 Cut and choose, 2 Many people, 3 Envy, 4 Beyond, 5 What it means.

## Where the idea came from

Splitting things fairly is far older than mathematics. In Genesis 13, Abram and his nephew Lot have too many flocks to graze the same land. Abram proposes they part ways and lets Lot pick his direction first; Lot takes the well-watered plain of the Jordan.

In Hesiod's Theogony, from around 700 BC, Prometheus divides an ox into two portions and lets Zeus choose. He hides the meat inside the ox's stomach and dresses the bare bones in shining fat. Zeus takes the fat. One side divides, the other chooses, and the divider tries to use what he knows about the chooser.

The Polish mathematician Hugo Steinhaus asked how this could work for more than two people. He found a method for three, and credited Stefan Banach and Bronisław Knaster with one for any number. He set it out in "The problem of fair division" in the journal Econometrica in 1948. His key step was to let each person judge the cake by their own taste, with no shared price. Later work asked for something stronger than a fair share: that nobody envies anyone else. That proved much harder.

The timeline the game shows:

- **c. 700 BC:** Hesiod's Theogony: Prometheus divides an ox and Zeus chooses a portion.
- **1948:** Steinhaus publishes "The problem of fair division" in Econometrica.
- **c. 1960:** John Selfridge and John Conway each find an envy-free method for three people.
- **1961:** Lester Dubins and Edwin Spanier, "How to cut a cake fairly": the moving knife.
- **1995:** Steven Brams and Alan Taylor: envy-free for any number of people.
- **2016:** Haris Aziz and Simon Mackenzie: envy-free for any number, with a fixed bound.

## The idea, simply

When two children share a cake, a parent may say: one of you cuts, the other picks first. You can't know what the other person likes, so you cut where both pieces look equally good to you. Then whichever piece they take, you still have half of the cake as you see it.

Someone cuts a slice they think is a fair share. Anyone who thinks it is too big may shave it smaller. The last person to shave it takes it, and the rest start again with what is left. That way everyone gets enough.

But everyone getting enough is not the same as nobody being jealous. Someone may still think another person's piece is bigger than theirs. For three people there is a clever five-cut recipe where nobody wants to swap. For many people, making sure nobody envies anyone takes far more cuts than you might guess.

"Fair" can mean different things: everyone gets enough, nobody wants to swap, or everyone is equally happy. A sharing method can promise some of these but rarely all at once. Which one matters most is for the people sharing to decide.

## The idea, properly

**The cake and the tastes.** In the game the cake has stripes of chocolate, strawberry and vanilla. Each person has a taste curve: taller means they value that part more. To each person, the whole cake is worth 100%, but they value the parts differently. Nobody has to reveal their tastes.

**Cut and choose.** You cut, Bo takes the piece worth more to him, and you get the other. If you cut where the pieces read 50 : 50 to you, you get half by your own measure whatever Bo does. Any other cut gambles. Bo gets at least half by his own measure too, because he chooses. Neither would swap, so the result is also envy-free. If you knew Bo's tastes you could cut so he only just prefers one piece and keep more for yourself; the rule protects you without needing to know.

**Four meanings of fair.** The game sets out four definitions:

- **Proportional:** with n people, everyone gets at least 1/n of the cake by their own taste.
- **Envy-free:** nobody would swap their piece for anyone else's.
- **Equitable:** everyone gets the same fraction by their own taste, so nobody is happier than another. None of the methods in the game aims for this.
- **Efficient:** no other way of cutting would leave someone better off and nobody worse off. None of the methods in the game promises this.

**Last diminisher.** Steinhaus credited this method to Banach and Knaster. The first person cuts a slice worth exactly 1/n to them. Each other person in turn may trim it to their own 1/n mark. The last to trim gets it; if nobody trims, the cutter does. The slice goes to someone who thinks it is worth 1/n, and everyone else thinks it is worth 1/n or less, so the cake left over is worth at least its fair share to each of them. Repeat until one person is left, who takes the rest. It takes about n²/2 cuts. Shimon Even and Azaria Paz showed in 1984 that a divide-in-halves method needs only about n log n cuts.

**The moving knife.** Dubins and Spanier's 1961 version slides a knife along the cake, and the first person to call "stop" takes the slice. It gives the same slices with no trimming, but needs someone to move a knife smoothly while everyone watches.

**Envy.** Run last diminisher for three, and the first person to take a piece got exactly 1/3 by their taste. The other two then split the rest without asking them, and almost always one of those pieces looks bigger to the first. Selfridge–Conway fixes this for three people. Selfridge and Conway each found it around 1960; neither published it, and it spread by word of mouth. Ana cuts three pieces equal to her. Bo trims his favourite so it ties with his second favourite, and the trimmings are set aside. Cy chooses, then Bo, who must take the trimmed piece if it is left, then Ana. Of Bo and Cy, the one without the trimmed piece cuts the trimmings into three equal parts by their taste. The one with the trimmed piece picks first, then Ana, then the cutter. That is at most five cuts, and every step leaves each person with no reason to swap.

**Beyond three.** In 1995 Brams and Taylor gave an envy-free method for any number of people. It always ends, but how long it takes depends on the tastes, with no limit fixed in advance. In 2016 Aziz and Mackenzie found one with a fixed limit: a tower of six n's. For just 4 people that number has far more digits than there are atoms in the observable universe. Whether a far smaller limit is possible is still open.

**Chores and rent.** When the thing being shared is bad, like housework, each person wants less. Cut and choose still works if the chooser takes the part that looks like less work, though several cake methods need more changes than that. For rent, housemates share a fixed total for rooms that differ. In "Rental harmony" (1999), Francis Su used a result from geometry called Sperner's lemma to show that, under mild conditions, some split of the rent lets everyone take a different room with nobody preferring another room at its price.

### Key numbers

- **50 : 50:** where to cut, by your own taste, to be sure of half in cut and choose.
- **1/n:** a proportional share for n people.
- **1 cut:** cut and choose, for 2 people.
- **At most 5 cuts:** Selfridge–Conway, envy-free for 3 people.
- **About n²/2 cuts:** last diminisher; about n log n for the Even–Paz method.
- **A tower of six n's:** the Aziz–Mackenzie bound; for 4 people it has more digits than there are atoms in the observable universe.
- **1948, 1961, 1995, 2016:** Steinhaus, Dubins–Spanier, Brams–Taylor, Aziz–Mackenzie.

## What you can try in the game

**Chapter 0, Origins.** Read the stories of Abram and Lot and of Prometheus and Zeus, and the timeline from Hesiod to 2016.

**Chapter 1, Cut and choose.** Drag the knife and press "Cut here", then see which piece Bo takes. Cut at 50 : 50 by your taste and you are safe; cut anywhere else and you gamble. Switch to "Bo cuts" to be the chooser, and press "Show Bo's tastes" to see what he wanted.

**Chapter 2, Many people.** Choose 2 to 5 people and step through last diminisher, watching the ticks where each person would cut. Switch to "Moving knife" for the Dubins–Spanier version.

**Chapter 3, Envy.** Run last diminisher for three and watch the table mark envy in red. Then switch to Selfridge–Conway and step through its five cuts until nobody wants to swap.

**Chapter 4, Beyond.** Compare how many cuts each method needs, from cut and choose to the Aziz–Mackenzie tower. Try "Chores" to split housework, and "Rent" to set room prices and find a split where three housemates each pick a different room.

**Chapter 5, What it means.** Run four methods on the same tastes and see how proportional, envy-free, equitable and efficient rank them differently.

## Common mistakes

- **"Cut and choose is unfair to the cutter."** If the cutter cuts at 50 : 50 by their own taste, they get exactly half by their own measure whatever the chooser does.
- **"Fair means everyone gets the same amount of cake."** People value parts differently. The methods give fair shares by each person's own taste, not equal sizes.
- **"If everyone gets a fair share, nobody will be jealous."** A proportional share can still leave envy. Last diminisher for three almost always does.
- **"Envy-free is easy for any number of people."** Selfridge–Conway handles three. For more, envy-free methods exist, but Brams–Taylor has no fixed limit and the Aziz–Mackenzie limit is astronomically large.
- **"You need to know everyone's tastes to be fair."** None of the methods needs anyone to reveal their tastes up front. Each person protects themselves by acting on their own measure.
- **"There is one right meaning of fair."** Proportional, envy-free, equitable and efficient can rank results differently, and people disagree about which matters most. The game does not choose.

## What we don't know or simplified

- The cake is a line with six flavour stripes. Each person's taste is constant across a stripe and drawn from a seeded generator, so the same seed always gives the same people.
- Real tastes can depend on how pieces fit together (a slice with a cherry on top), on icing, on crumbs, and on not wanting many small bits.
- The methods assume everyone follows the rules and acts on their real tastes; the guarantees protect honest players even when others are not.
- Selfridge–Conway's pieces come in bits, which real cakes may not allow.
- The rent model gives each room a fixed money value to each person, which is simpler than the conditions Su needs.
- Last diminisher in the game uses 1/n of the whole cake each round; other versions use a share of what is left.
- Whether envy-free cutting for many people can be done with a far smaller fixed limit is still open.

## Sources

- Genesis 13:1–12 (Abram and Lot part ways).
- Hesiod, Theogony, the sacrifice at Mecone (around lines 535–560).
- H. Steinhaus, "The problem of fair division", Econometrica 16 (1948), 101–104.
- L. E. Dubins and E. H. Spanier, "How to cut a cake fairly", American Mathematical Monthly 68 (1961), 1–17.
- S. Even and A. Paz, "A note on cake cutting", Discrete Applied Mathematics 7 (1984), 285–296.
- S. J. Brams and A. D. Taylor, "An envy-free cake division protocol", American Mathematical Monthly 102 (1995), 9–18.
- S. J. Brams and A. D. Taylor, Fair Division: From Cake-Cutting to Dispute Resolution, Cambridge University Press, 1996 (includes Selfridge–Conway).
- F. E. Su, "Rental harmony: Sperner's lemma in fair division", American Mathematical Monthly 106 (1999), 930–942.
- H. Aziz and S. Mackenzie, "A discrete and bounded envy-free cake cutting protocol for any number of agents", FOCS 2016.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Prometheus and Zeus and Steinhaus's 1948 paper. Explain the simple version (one cuts, the other chooses) before the advanced one (envy-free cutting for three and more). Use the key numbers: 50 : 50, 1/n, 5 cuts, the tower of six n's. Correct the mistakes, especially that a fair share means no envy. Give no verdicts on which fairness matters most. Close by inviting listeners to open the game and try chapter 3, Envy.
