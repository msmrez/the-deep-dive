# Ant Roads

## Episode facts

- **Game:** Ant Roads, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/B3G9EiiESSgZGs9rNdoiox
- **One-line idea:** No ant knows the way. Together they lay a road, and it is usually the short one.
- **Chapters:** 0 Origins, 1 Follow the scent, 2 The double bridge, 3 Fading and wandering, 4 Ants as computers, 5 What it means.

## Where the idea came from

In 1959 the French zoologist Pierre-Paul Grassé was studying termites as they rebuilt a damaged nest. No termite had a plan of the nest, and none directed the others, yet the work stayed coordinated. Grassé's answer was that the work guides the workers. A pellet of earth left by one termite prompts the next termite to add another on top. He called this stigmergy, from the Greek words for "mark" and "work".

Ants do the same thing with scent. In 1962 E. O. Wilson showed that fire ants lay a chemical trail from a single gland, and that their nestmates follow it.

In 1989 Simon Goss, Serge Aron, Jean-Louis Deneubourg and Jacques Pasteels gave Argentine ants two bridges of different length to reach food. Most ants ended up on the shorter one, though no ant ever compared the two. In 1990 Deneubourg and colleagues showed that even with two equal branches, the colony still settles on one of them.

A few years later Marco Dorigo, a doctoral student in Milan, turned the trick into a way for computers to find short routes. His 1992 PhD thesis proposed ant algorithms for optimization, and in 1996 Dorigo, Vittorio Maniezzo and Alberto Colorni published Ant System.

The timeline the game shows:

- **1959:** Pierre-Paul Grassé names stigmergy while studying termites rebuilding their nest.
- **1962:** E. O. Wilson traces the fire ant's trail scent to a single gland.
- **1989:** Goss, Aron, Deneubourg and Pasteels: Argentine ants on a double bridge settle on the shorter branch.
- **1990:** Deneubourg and colleagues: with two equal branches, the colony still settles on one.
- **1992:** Marco Dorigo's PhD thesis in Milan proposes ant algorithms for optimization.
- **1996:** Dorigo, Maniezzo and Colorni publish Ant System.

## The idea, simply

Termites and ants build big things together, yet none of them is in charge and none has a plan. Each one just reacts to marks the others left behind, like a smell on the ground.

An ant that finds food walks home leaving a smell behind it. Other ants follow the smell to the food and add more smell on their way back. Soon a clear, smelly road joins the nest and the food.

Give ants two bridges to the same food, one short and one long. Ants on the short bridge get back sooner, so its smell builds up faster and more ants choose it. Soon most ants use the short one, though no ant ever compared the two.

The smell slowly fades, and that fading matters. It lets the colony forget and change its mind. People later copied this trick to help computers find short routes for deliveries and schedules.

## The idea, properly

**Three habits.** In the game each ant has three habits. While searching it wanders, and turns toward any scent it smells just ahead. When it finds food it picks up a crumb and walks home, laying scent as it goes. And every step, all scent on the ground fades a little. At first ants find the crumb by luck. Each finder leaves a faint line. Searchers that cross a line follow it to the food, then lay more scent on the way back. Soon a road joins nest and crumb.

**The double bridge.** Goss and colleagues joined an Argentine ant nest to food by a bridge that splits in two. In the game the ants lay scent both ways. At each fork an ant picks a branch, with odds that rise with the scent at the start of that branch. The weight for each branch is (20 + scent)², a rule Deneubourg's group fitted to their ants. Two effects favour the short branch. Ants on it get back sooner, so its end at the nest is marked first. And each trip lays the same amount of scent, so a short branch gets a thicker coat. Both effects feed themselves: this is positive feedback. In the game the short branch is 40 steps and the long one twice that, a ratio of 1 to 2, and 100 ants cross.

Order matters too. Goss and colleagues also tried putting the long bridge alone first and adding the short one later. Their colony mostly stayed on the long bridge, because its trail was already strong.

**Fading and wandering.** Chapter 3 gives the ants four roads, 40, 46, 52 and 60 steps long, and two dials: how fast scent fades, and how often an ant ignores the scent and picks a road at random. With little evaporation, whichever road gets busy first keeps winning, short or not. With a lot of evaporation, no road holds enough scent to stand out, and traffic spreads over all four roads. With four roads and no preference, each road would get 1 trip in 4. The shortest road wins most often somewhere in between.

**Ants as computers.** The travelling salesman must visit every city once and come back home. With 12 cities there are about 20 million different round trips. In Dorigo's method each artificial ant builds a whole round trip, picking the next city with odds that favour nearby cities and strong scent. After every round all scent fades by 10%, and each ant lays scent on the roads it used: more for a shorter trip. The ants usually beat the greedy trip, which always goes to the nearest unvisited city, within a few rounds, and they often reach the true shortest trip. Nothing guarantees it. On large maps ant colony optimization, or ACO, is used because it finds good trips fast, not perfect ones.

**What it means.** No ant knows the map. Each reacts to the scent under its feet, and by reacting it changes the scent the next ant meets. The road is a memory written on the ground. Positive feedback makes it strong. Evaporation lets the colony forget, so it can change its mind. The balance matters: too much memory locks in an early choice, and too little forgets everything.

### Key numbers

- **(20 + scent)²:** the weight for choosing a branch at a fork, the rule Deneubourg's group fitted to Argentine ants.
- **1 to 2:** the length ratio of the short and long branches in chapter 2.
- **40, 46, 52 and 60 steps:** the four roads in chapter 3.
- **1 in 4:** the share of trips each road would get with no preference.
- **12 colonies, 6,000 steps:** what one test in chapter 3 runs, scoring the share of trips on the shortest road over the second half.
- **About 20 million:** the number of different round trips through 12 cities.
- **10%:** how much all scent fades after every round in the salesman chapter.
- **8 ants per round, up to 14 cities:** the settings of chapter 4.

## What you can try in the game

**Chapter 0, Origins.** Watch ants walk a trail and read the timeline from Grassé's termites in 1959 to Ant System in 1996.

**Chapter 1, Follow the scent.** Tap the ground to drop food, or switch to erasing and drag across a road to wipe it, then watch the colony find the food again. Dropped food runs out, and its road fades once ants stop using it. Restart replays the same colony exactly; New colony changes the random seed.

**Chapter 2, The double bridge.** Choose short and long branches or equal ones, and watch the chart of the share of ants leaving on each branch. Early on, ants split about evenly. Within a couple of round trips the short branch pulls ahead. Try "Long one first", let the trail form, then add the short bridge, and see whether the colony switches.

**Chapter 3, Fading and wandering.** Set the evaporation and randomness dials, then press "Test 12 colonies". Try the far left, the middle and the far right, and compare the dots in the notebook. The game reports how many of the 12 colonies mostly used a longer road.

**Chapter 4, Ants as computers.** Let eight ants work each round on a small map. Compare their best trip with the dashed line, the shortest possible trip found by exact search, and with the greedy trip. Tap the map to add a city, or tap a city to remove it.

**Chapter 5, What it means.** Watch a colony with two food sources and think about the road as a memory that can fade.

## Common mistakes

- **"Some ant must know the way, or be in charge."** No ant knows the map, and none directs the others. Each reacts to the scent under its feet.
- **"The ants compare the bridges and pick the shorter one."** No ant ever compared the two. The short branch wins because its trips come back sooner and its coat of scent is thicker.
- **"Ants always find the shortest road."** Usually, not always. When the long bridge came first, Goss's colony mostly stayed on it. With very little evaporation, whichever road gets busy first keeps winning.
- **"Fading scent is a flaw."** Evaporation is what lets the colony forget and change its mind. Too much memory locks in an early choice; too little forgets everything.
- **"Ant algorithms are guaranteed to find the best route."** On large maps ACO finds good trips fast, with no proof that they are best.
- **"Real ants work exactly like the dots in the game."** Real ants use several pheromones and other cues, as the small print says.

## What we don't know or simplified

- The ants in the game are dots on a grid or on fixed roads. Real ants have bodies, crowd each other and respond to the terrain.
- Real ants use several pheromones and other cues: sight, landmarks, a sense of direction, and contact with nestmates. Many lay more scent for better food. The ants in chapter 1 walk home by a sense of direction, as some real ants can; scent only leads them to food.
- The bridge model uses Deneubourg's choice rule with simple bookkeeping. The rule that each trip lays the same amount of scent, so short roads get a thicker coat, is a modelling choice; ACO uses the same idea.
- The travelling salesman maps in the game are small enough to solve exactly. For big maps nobody can check every trip, and ACO gives good answers with no proof that they are best.
- Every run is seeded, so the same settings replay the same colony.

## Sources

- P.-P. Grassé, "La reconstruction du nid et les coordinations interindividuelles chez Bellicositermes natalensis et Cubitermes sp.", Insectes Sociaux 6, 41–80 (1959).
- E. O. Wilson, "Chemical communication among workers of the fire ant Solenopsis saevissima", Animal Behaviour 10, 134–164 (1962).
- S. Goss, S. Aron, J.-L. Deneubourg and J. M. Pasteels, "Self-organized shortcuts in the Argentine ant", Naturwissenschaften 76, 579–581 (1989).
- J.-L. Deneubourg, S. Aron, S. Goss and J. M. Pasteels, "The self-organizing exploratory pattern of the Argentine ant", Journal of Insect Behavior 3, 159–168 (1990).
- M. Dorigo, V. Maniezzo and A. Colorni, "Ant System: optimization by a colony of cooperating agents", IEEE Transactions on Systems, Man, and Cybernetics, Part B 26(1), 29–41 (1996).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Grassé's termites in 1959 and the 1989 double bridge. Explain the simple version (ants follow and add scent) before the advanced one (feedback, evaporation and Dorigo's ant algorithms). Use the key numbers: (20 + scent)², 1 to 2, 1 in 4, 20 million trips, 10%. Correct the mistakes, especially that ants compare roads. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Fading and wandering.
