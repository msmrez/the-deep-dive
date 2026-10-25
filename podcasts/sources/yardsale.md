# The Yard Sale

## Episode facts

- **Game:** The Yard Sale, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/HrVKoucyR2J98o9GqMz72q
- **One-line idea:** The yard sale model of wealth. A thousand neighbours, a fair coin, and how wealth piles up on one table.
- **Chapters:** 0 Origins, 1 A fair trade, 2 The town, 3 Why fair isn't equal, 4 Changing the rules, 5 What it means.

## Where the idea came from

In the 1890s the economist Vilfredo Pareto studied income records from several countries. He found the same lopsided shape again and again: a few people with a great deal, and many with little. A natural guess is that the shape comes from differences between people: talent, effort, inheritance.

Around 2000, physicists tried another approach. They treated a market like a gas, with people as molecules and money as energy passed on in random collisions. Adrian Drăgulescu and Victor Yakovenko showed that random trades alone spread money unequally.

In 2002 Anirban Chakraborti studied a version where each trade risks a share of the poorer trader's money. Money slowly gathered in one trader's hands. Brian Hayes described these models for general readers the same year, and this one became known as the yard sale model.

The mathematician Bruce Boghosian, at Tufts University, and his colleagues later analysed it in depth. The surprise: nobody cheats, nobody is more skilled, and every trade is fair.

The timeline the game shows:

- **1896:** Vilfredo Pareto publishes his Cours d'économie politique in Lausanne (1896–97). In the second volume, from income records of several countries, he finds the same lopsided pattern.
- **2000:** Adrian Drăgulescu and Victor Yakovenko, physicists, publish "Statistical mechanics of money". Random trades that conserve money spread it unequally, like energy among molecules of a gas.
- **2002:** Anirban Chakraborti studies trades that risk a share of the poorer trader's money, and finds the money gathers in one trader's hands.
- **2002:** Brian Hayes writes about these money-trading models for general readers in "Follow the Money", American Scientist.
- **2017:** Bruce Boghosian and colleagues add redistribution and an advantage for the wealthy, in Physica A.
- **2019:** Boghosian explains the work in Scientific American: "Is Inequality Inevitable?"

## The idea, simply

Long ago, people noticed that in many countries a few people have a lot of money and many have little. Most guessed that was because people differ in talent, effort or what they inherit. Later, scientists found that money can pile up like that even when everyone is the same and every trade is fair.

You and your neighbour trade, and a fair coin decides who comes out ahead each time. The amount at stake is always a slice of what the poorer one owns. Nobody cheats, and no money appears or disappears.

Now a whole town plays the same fair coin game. Day after day, most people slide toward having almost nothing, and a few end up with nearly everything. That is because losing a fifth of your money and then winning a fifth back leaves you with less than you started with. Averaged over every possible life, a player keeps what they started with, but that average is held up by a few very lucky lives. Most lives slowly shrink, like a balloon with a tiny leak.

Change the rules, and the outcome changes. Nudging everyone a little toward the middle each day stops all the money piling up in one place. Tilting the coin toward richer people pushes money back toward the top. It is a simple toy, so it cannot say how much real-world wealth works this way.

## The idea, properly

**A fair trade.** Each trade between two neighbours is a coin flip. The stake is 20% of the poorer player's wealth. Heads, you win that much from your neighbour. Tails, you pay it. The coin is fair, the expected change for both players is zero, nobody can lose more than they have, and no money is created or lost.

**The town.** A thousand people start with $100 each. Each trade picks two people at random and uses the same fair coin and the same rule. A day is 500 trades, so on average everyone trades once. Within a few hundred days, most of the town is nearly broke. Leave it running and the richest person's share keeps growing. Physicists call this wealth condensation.

**Why.** Lose 20%, then win 20%: $100 becomes $80, then $96. Win first and it is $120, then $96 again. Gains and losses of the same percentage do not cancel; each pair of them shrinks you by 4%. The poorer player always stakes 20% of everything they own. The richer player stakes the same dollars, which is a smaller part of their wealth. So the poorer side always faces the shrinking gamble at full size, and that pushes money upward, one fair flip at a time.

**Measuring inequality.** The Lorenz curve is Max Lorenz's 1905 picture of inequality: line people up from poorest to richest and plot the share of wealth they hold. The further the curve sags below the diagonal, the less equal the town. The Gini coefficient, from Corrado Gini in 1912, is twice the area between that curve and the diagonal. A Gini of 0 means everyone has the same; 1 means one person has everything.

**Why fair isn't equal.** Take one person who is always the poorer of the pair. Every flip, heads multiplies their wealth by 1.2 and tails by 0.8. The expected wealth stays at $100: averaged over every possible future, the gains of the lucky few exactly balance the losses of the rest. But the typical future shrinks. With half heads and half tails, 100 flips leave you with $100 × 0.96⁵⁰, about $13. The average of the lines on screen jumps around, held up by a handful of very lucky paths, while the median sinks steadily. In the town, those few lucky paths are the people at the top, and the money they gain comes from everyone else.

**Changing the rules.** Boghosian and colleagues added two things. Redistribution moves everyone a set fraction of the way toward the average each day. A wealth advantage leans the coin toward the richer player. In the model, redistribution stops the collapse and the Gini settles at a level set by the rules. A wealth advantage pushes it up again. When the advantage is strong enough compared with redistribution, a small group pulls away and holds a large share; Boghosian and colleagues found a sharp change like this and called it oligarchy. They report that a version with both features closely fits measured wealth data from the United States. That is their claim about their model. What any country should do depends on much the model leaves out.

### Key numbers

- **20%:** the stake, always a share of the poorer player's wealth.
- **1,000 people, $100 each:** the starting town.
- **500 trades:** one day, so on average everyone trades once.
- **$100 → $80 → $96:** lose 20% then win 20%, a 4% shrink.
- **About $13:** the typical result of 100 flips, $100 × 0.96⁵⁰, while the expected wealth stays $100.
- **0 and 1:** the ends of the Gini scale.
- **1,500 days:** the length of each run in chapter 4.

## What you can try in the game

**Chapter 0, Origins.** A street of yard sales: six tables and one fair coin, with the timeline from Pareto in 1896 to Boghosian in 2019.

**Chapter 1, A fair trade.** Choose how much your neighbour starts with, then flip the coin once or ten times. Check the next flip, check the expected change, and read the ledger to see that no money appears or disappears.

**Chapter 2, The town.** Run a thousand people a day at a time. Watch the Gini coefficient climb, the Lorenz curve sag and the bar chart of who holds how much.

**Chapter 3, Why fair isn't equal.** Follow one player through many possible futures of 100 flips. Draw new futures and compare the jumpy average with the sinking median.

**Chapter 4, Changing the rules.** Set redistribution and wealth advantage and run 1,500 days. Earlier runs stay as faint lines so you can compare.

**Chapter 5, What it means.** Three towns, the same thousand people and the same coin, after 1,500 days under three sets of rules, with their Lorenz curves side by side.

## Common mistakes

- **"If every trade is fair, wealth stays equal."** In the model, fair trades still push money to the top, because equal-percentage losses hurt more than equal gains help.
- **"Lose 20% and win 20% and you are back where you started."** $100 becomes $80, then $96. Each pair shrinks you by 4%.
- **"The average future is the typical future."** The expected wealth stays at $100, but the median path sinks to about $13 after 100 flips.
- **"Inequality in the model comes from talent or cheating."** Every person is identical and every coin is fair.
- **"The model proves what real economies must do."** It is a toy. It shows that fair exchange alone can concentrate wealth, not how much of real inequality comes from this, and gives no policy verdict.

## What we don't know or simplified

- It is a toy. Nobody produces, works, saves, spends, inherits, is born or dies. Total wealth never grows.
- Every person is identical and every trade is a coin flip. Real trades have prices, skills, information and choice.
- The stake is always exactly 20% of the poorer player's wealth, rounded down to a whole cent in chapter 1 and to a hundredth of a cent in the town.
- Redistribution is one costless rule applied once a day. The wealth advantage is a simple version of Boghosian and colleagues' idea.
- The model shows that fair exchange alone can concentrate wealth. It does not show how much of real inequality comes from this.
- The flips come from a seed, so the same seed gives the same flips.

## Sources

- V. Pareto, Cours d'économie politique, Lausanne (1896–97).
- A. Drăgulescu and V. M. Yakovenko, "Statistical mechanics of money", European Physical Journal B 17 (2000).
- A. Chakraborti, "Distributions of money in model markets of economy", International Journal of Modern Physics C 13 (2002).
- B. Hayes, "Follow the Money", American Scientist 90 (2002).
- B. M. Boghosian and others, "Oligarchy as a phase transition: The effect of wealth-attained advantage in a Fokker–Planck description of asset exchange", Physica A 476 (2017).
- B. M. Boghosian, "Is Inequality Inevitable?", Scientific American (November 2019).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Pareto's lopsided income records in 1896. Explain the simple version (a fair coin, a fifth at stake) before the advanced one (median against average, redistribution). Use the key numbers: 20%, $100 to $80 to $96, about $13. Correct the mistakes, especially that fair means equal. Give no policy verdicts. Close by inviting listeners to open the game and try chapter 2, The town.
