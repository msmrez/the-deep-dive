# Foxes and Rabbits

## Episode facts

- **Game:** Foxes and Rabbits, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/7PQXFVR5cVEgtwChuTJNWs
- **One-line idea:** Why hunters and hunted rise and fall in turn, from two short equations to a century of fur-trade ledgers.
- **Chapters:** 0 Origins, 1 Two equations, 2 The loop, 3 A meadow, 4 Real cycles, 5 What it means.

## Where the idea came from

In the 1920s two scientists, working apart, wrote down the same pair of equations for animals that eat other animals.

Alfred Lotka, a chemist and statistician in the United States, had shown in 1910 that a chain of chemical reactions could oscillate, though those swings slowly died away. By 1920 he had found reactions whose swings never die down. In his 1925 book Elements of Physical Biology he used the same mathematics for a species and its predator.

In Italy, the marine biologist Umberto D'Ancona studied fish sold in Adriatic ports. During the First World War, when fishing dropped, the share of predatory fish in the catch went up. He asked his father-in-law, the mathematician Vito Volterra, why. Volterra's answer, published in 1926, was a model in which prey and predators rise and fall in turn.

The old idea of a balance of nature pictured numbers as roughly steady. These equations showed that two species alone can keep swinging, with no push from outside. Fur-trade ledgers already showed swings like that: lynx pelts bought by the Hudson's Bay Company peaked about every ten years.

The timeline the game shows:

- **1910:** Alfred Lotka shows that a simple chain of chemical reactions can oscillate.
- **1921:** Gordon Hewitt's The Conservation of the Wild Life of Canada discusses the swings in lynx and hare fur returns.
- **1925:** Lotka's Elements of Physical Biology applies his equations to a species and the animals that eat it.
- **1926:** Vito Volterra publishes the same model in Nature and in a long memoir to the Lincei academy.
- **1934:** Georgii Gause's The Struggle for Existence tests predators and prey in test tubes of protozoa.
- **1942:** Charles Elton and Mary Nicholson publish the ten-year cycle of the lynx in Canada.

## The idea, simply

About a hundred years ago, two scientists asked why the number of hunting animals and the animals they hunt goes up and down. Each wrote the same simple rules for it. The rules showed that the two groups can keep rising and falling in turn all by themselves, with nothing from outside pushing them.

When there are lots of rabbits, the foxes have plenty to eat and their numbers grow. Then the many foxes eat most of the rabbits, so the foxes go hungry and their numbers drop. With fewer foxes about, the rabbits bounce back, and it all starts again.

Draw a dot for how many rabbits and foxes there are right now. As time goes on, the dot travels round and round the same loop, like a toy train on a round track. A dot that starts near the middle makes a small, gentle loop; one that starts far out makes a big, wild one.

If every rabbit and fox is its own little animal hopping about a field, the numbers still go up and down in turn, but never twice the same way, because luck plays a part. In a small field, a run of bad luck can wipe out all the foxes for good.

## The idea, properly

**The two equations.** Write R for rabbits and F for foxes. Each equation says how fast one number changes:

- dR/dt = aR − bRF
- dF/dt = c·bRF − dF

Rabbits breed at rate a. Foxes catch them at a rate b times the number of meetings, RF. Each rabbit caught makes c new foxes, and foxes die at rate d. The fox peak always comes after the rabbit peak. The game computes its curves with the fourth-order Runge–Kutta method in steps of 0.01 years, starting from 80 rabbits and 30 foxes, with default settings a = 1.0, b = 0.02, c = 0.25 and d = 0.8.

**The loop.** Plot rabbits across and foxes up, and time disappears. The state moves round and round the same closed loop, anticlockwise. At the centre is the balance point, where neither number changes: R* = d/(cb) rabbits and F* = a/b foxes. With the default settings that is 160 rabbits and 50 foxes. Start exactly there and nothing ever happens; start anywhere else and you circle it forever.

The reason the path closes is a quantity that stays the same: V = cb·R − d·ln R + b·F − a·ln F. Along any one loop, V never changes, so the path is trapped on one level of V. Each loop has its own value, and the balance point has the lowest. This holds only for these exact equations. Add crowding, chance or a third species and V drifts.

**Individuals and chance.** In the meadow, each rabbit and fox is an individual on a grid of grass with its own store of energy. Each step every animal hops to a random neighbouring cell and uses up energy. Rabbits eat grass, which takes 10 steps to regrow; foxes eat a rabbit sharing their cell; animals with no energy die, and now and then one gives birth and shares its energy with the young. The numbers still rise and fall in turn, but no two cycles match. In a small meadow, foxes are few, and a run of bad luck at the bottom of a cycle can wipe them out for good. Georgii Gause saw this in 1934: in a plain tube, the predator Didinium ate every Paramecium and then starved. In 1958 Carl Huffaker kept predatory mites and their prey going for several cycles on a spread of oranges, but only after he made the world patchy and slowed the predators down.

**Real cycles.** The classic record counts lynx trapped each year in Canada from 1821 to 1934, from Hudson's Bay Company fur returns compiled by Elton and Nicholson in 1942. MacLulich had gathered the matching hare records in 1937. It looks like the equations, but it is not proof of them. These are pelts sold, which also depend on trappers, prices and record keeping. Snowshoe hares rise and fall even where lynx are scarce, and their food and many other predators matter. Large experiments in the Yukon, summed up by Krebs and colleagues in 2001, found the cycle depends on food and predators together.

**Volterra's principle.** Harvest both species at the same rate e, as a fishing fleet does. The balance moves to R* = (d + e)/(cb) and F* = (a − e)/b. Harvesting both raises the average number of prey and lowers the average number of predators. Run it backwards and you get D'Ancona's wartime puzzle: less fishing, so a bigger share of predatory fish.

### Key numbers

- **About every ten years:** the peaks in Hudson's Bay Company lynx returns, 1821 to 1934.
- **80 rabbits and 30 foxes:** the starting point in chapter 1.
- **R* = d/(cb), F* = a/b:** the balance point; 160 rabbits and 50 foxes with the default settings.
- **V:** the quantity that stays fixed along each loop, only in the exact equations.
- **10 steps, 20 meadows, 1,000 steps:** grass regrowth, and the batch run comparing small and large meadows.
- **(d + e)/(cb) and (a − e)/b:** the balance under harvesting at rate e.

## What you can try in the game

**Chapter 0, Origins.** Lotka, Volterra, D'Ancona's fish markets and the timeline, over snowshoe hare tracks and a lynx at a forest edge.

**Chapter 1, Two equations.** Move the sliders for a, b, c and d and watch the rabbit and fox curves. The readout gives the balance point, how long one cycle takes, and how many years the fox peak lags the rabbit peak.

**Chapter 2, The loop.** Tap the plot to start a new loop, or use "Smaller loop" and "Bigger loop". Watch the digits of V stay put as the dot circles.

**Chapter 3, A meadow.** Run a large or small meadow, pick a new seed or replay one, and press "Run 20 of each size" to count how often the foxes die out in each.

**Chapter 4, Real cycles.** Read the lynx record, then raise the harvest rate e and compare the average rabbits and foxes with the no-harvest case.

**Chapter 5, What it means.** Compare the smooth loop of the equations with the wandering path of the meadow.

## Common mistakes

- **"Nature settles into a steady balance."** In these equations two species alone keep swinging, with no push from outside.
- **"Foxes and rabbits peak together."** The fox peak always comes after the rabbit peak.
- **"The lynx record proves the equations."** It looks like them, but it counts pelts sold, and hares cycle even where lynx are scarce. Food and predators matter together.
- **"Fishing both kinds equally keeps the same mix."** Harvesting both raises the average prey and lowers the average predators.
- **"Real populations repeat the same loop forever."** Chance makes each cycle different, and in small populations it can end the cycle for good.

## What we don't know or simplified

- The equations let rabbits grow without limit when foxes are gone, and let a fox eat any number of rabbits. Adding limits changes the behaviour: loops can spiral in to a steady state or settle into one fixed cycle.
- The closed loops are fragile. Almost any change to the equations breaks the conserved quantity V.
- The meadow model is a toy in the style of Uri Wilensky's NetLogo "Wolf Sheep Predation" model. Its numbers are not fitted to any real species. Every bit of chance comes from a numbered seed.
- The lynx series counts pelts, not animals.

## Sources

- Lotka, A. J. (1925). Elements of Physical Biology. Williams & Wilkins.
- Lotka, A. J. (1910). Contribution to the theory of periodic reactions. Journal of Physical Chemistry 14.
- Lotka, A. J. (1920). Undamped oscillations derived from the law of mass action. Journal of the American Chemical Society 42.
- Volterra, V. (1926). Fluctuations in the abundance of a species considered mathematically. Nature 118, 558–560.
- Volterra, V. (1926). Variazioni e fluttuazioni del numero d'individui in specie animali conviventi. Memorie della R. Accademia Nazionale dei Lincei, ser. 6, vol. 2.
- Hewitt, C. G. (1921). The Conservation of the Wild Life of Canada. Scribner.
- MacLulich, D. A. (1937). Fluctuations in the numbers of the varying hare (Lepus americanus). University of Toronto Studies, Biological Series 43.
- Gause, G. F. (1934). The Struggle for Existence. Williams & Wilkins.
- Elton, C. & Nicholson, M. (1942). The ten-year cycle in numbers of the lynx in Canada. Journal of Animal Ecology 11, 215–244.
- Huffaker, C. B. (1958). Experimental studies on predation: dispersion factors and predator–prey oscillations. Hilgardia 27, 343–383.
- Krebs, C. J., Boonstra, R., Boutin, S. & Sinclair, A. R. E. (2001). What drives the 10-year cycle of snowshoe hares? BioScience 51, 25–35.
- Wilensky, U. (1997). NetLogo Wolf Sheep Predation model. Northwestern University.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with D'Ancona's wartime fish puzzle and Lotka and Volterra. Explain the simple version (more rabbits feed more foxes, then foxes starve) before the advanced one (the loop, chance, harvesting). Use the key numbers: ten-year lynx cycle, R* = d/(cb), F* = a/b. Correct the mistakes, especially that the lynx record proves the model. Give no verdicts. Close by inviting listeners to open the game and try chapter 3, A meadow.
