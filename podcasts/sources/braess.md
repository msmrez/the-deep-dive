# The Road That Slowed Everyone

## Episode facts

- **Game:** The Road That Slowed Everyone, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/3Pimai5G3FqGrzh6iTv4gU
- **One-line idea:** Build a new road, and every driver can end up arriving later. This is Braess's paradox.
- **Chapters:** 0 Origins, 1 Two roads, 2 Add the shortcut, 3 Selfish vs planned, 4 Beyond roads, 5 What it means.

## Where the idea came from

In 1920 the economist Arthur Cecil Pigou, in The Economics of Welfare, pictured two roads between the same towns. Each driver picks whatever is best for them, so traffic piles onto the better road until the two feel equally bad. Shifting a few drivers back, he argued, could help everyone left behind.

In 1952 the road engineer John Glen Wardrop put this as a rule: when drivers have settled, every route in use takes the same time, and no unused route is quicker. It is the traffic form of John Nash's 1950 equilibrium, where nobody can gain by changing plan alone.

Planners still took it for granted that a new road could only help. In 1968 the German mathematician Dietrich Braess published "Über ein Paradoxon aus der Verkehrsplanung", showing a network where adding a road makes every single driver slower. His paper appeared in English in 2005.

Cities later reported cases that fit: Stuttgart around 1969, New York's 42nd Street on Earth Day 1990, and Seoul's Cheonggyecheon highway, taken down between 2003 and 2005. Real traffic is messier than any model, so the game treats these as reports.

The timeline the game shows:

- **1920:** Pigou's The Economics of Welfare uses two roads to show selfish choices can crowd the wrong one.
- **1950:** John Nash defines an equilibrium: nobody gains by changing plan alone.
- **1952:** John Glen Wardrop states his traffic principles: used routes end up equally slow.
- **1968:** Dietrich Braess publishes "Über ein Paradoxon aus der Verkehrsplanung".
- **1990:** New York closes 42nd Street for Earth Day. The New York Times reports traffic did not get worse.
- **2005:** Seoul reopens the Cheonggyecheon stream where an elevated highway stood. Braess's paper appears in English.

## The idea, simply

Imagine every driver picking whichever road gets them to work fastest. You would think building an extra road could only help. But a mathematician showed that sometimes a new road makes every single driver's trip longer.

In the game, 4,000 drivers can take one of two routes to work. Each route has one road that gets slower the more cars use it, and one long road that always takes the same time. Drivers keep switching to whichever route is quicker until both take the same time: 65 minutes.

Then the city builds a super-fast shortcut joining the two routes. Each driver takes it because it looks quicker for them, but then everyone piles onto the roads that clog. In the end every trip takes 80 minutes instead of 65.

When everyone picks the best path just for themselves, the result can be bad for all of them. Sometimes taking a link away helps everyone.

## The idea, properly

**The network.** 4,000 drivers go from S to E each morning, via A or via B. Each route has one road that clogs, taking the number of drivers divided by 100 minutes, and one long road that always takes 45 minutes. On route S→A→E the clogging road comes first; on S→B→E it comes last. If the drivers split evenly, 2,000 each way, each route takes 2,000 ÷ 100 = 20 minutes plus 45, so 65 minutes. Neither route is quicker, so nobody switches. This is Wardrop's settled state and a Nash equilibrium.

**The shortcut.** The city builds a road from A to B so fast it takes no time at all. That opens a third route, S→A→B→E, which uses both clogging roads and skips both 45-minute roads. For any one driver it looks better: the clogging roads can never take more than 40 minutes each, which is less than the fixed 45. So drivers switch, one at a time, each moving only if the switch is strictly quicker for them. They end with all 4,000 on the shortcut route. Each clogging road now carries 4,000 drivers and takes 40 minutes, so every trip is 40 + 0 + 40 = 80 minutes. Nobody can do better by switching alone, because either outer route would also take 40 + 45 = 85. Close the shortcut and 65 comes back.

**Selfish versus planned.** A planner who tells each driver which route to take can do better. In Braess's network the best plan sends 500 drivers through the shortcut, where they take 45 minutes, and 1,750 down each outer route at 67.5 minutes. The average is 64.69, a little under 65. Selfish drivers get 80.

The price of anarchy is the selfish average divided by the best average. Tim Roughgarden and Éva Tardos proved in 2002 that when travel times grow in a straight line with traffic, and each driver is a tiny share of it, it can never exceed 4/3. Pigou's two roads reach that limit. In the game's version, a broad road always takes 60 minutes, and a narrow road takes 60 minutes if all 4,000 use it and less when fewer do. Selfish drivers all take the narrow road, because it is never slower: 60 minutes each. Send half of them the broad way and the narrow road drops to 30 minutes, so the average falls to 45. That ratio, 60 ÷ 45, is 4/3.

**Beyond roads.** In 1991 Joel Cohen and Paul Horowitz showed the same paradox in springs and string. A weight hangs from a spring, a short string, and a second spring, with two longer safety strings hanging slack beside them. Each spring stretches 10 cm under the full weight. The springs play the clogging roads, the safety strings play the fixed 45-minute roads, and the short middle string plays the shortcut. With the middle string, the springs hang in a chain and each carries the whole weight. Cut it, and they hang side by side, each carrying half, so each stretches only half as far, and the weight rises. In the game's numbers it goes from 25 cm below the beam to 21 cm. Cohen and Horowitz described an electrical circuit that behaves the same way.

### Key numbers

- **4,000:** drivers going from S to E.
- **Drivers ÷ 100 and 45:** minutes on a clogging road and on a fixed road.
- **65 minutes:** every trip before the shortcut, with 2,000 on each route.
- **80 minutes:** every trip after the shortcut, with all 4,000 on S→A→B→E.
- **64.69 minutes:** the planner's best average in Braess's network, with 500 on the shortcut and 1,750 on each outer route.
- **4/3:** the most the price of anarchy can reach with straight-line delays and many small drivers; Pigou's 60 ÷ 45.
- **10 cm:** how far each spring stretches under the full weight.

## What you can try in the game

**Chapter 0, Origins.** Follow the timeline from Pigou's two roads through Nash and Wardrop to Braess's 1968 paper and the reported city cases.

**Chapter 1, Two roads.** Drag the split of drivers and let go. Drivers on the slower route switch one at a time until neither route is quicker. Each dot is 50 drivers, and dots bunch up where traffic is heavy.

**Chapter 2, Add the shortcut.** Open the shortcut, then run it or step one driver at a time and watch the table of routes and the average trip climb from 65 to 80. Try starting from another split.

**Chapter 3, Selfish vs planned.** Be the planner. In Braess's network, choose how many drivers go through the shortcut and how the rest split. Switch to Pigou's two roads and set how many use the narrow road. Compare your plan with the selfish result and the best plan.

**Chapter 4, Beyond roads.** Cut the middle string and watch the weight rise instead of drop.

**Chapter 5, What it means.** Review the pattern: settling points need not be good for anyone, and removing a link can help.

## Common mistakes

- **"An extra road can only help."** That was planners' assumption. In Braess's network every driver goes from 65 to 80 minutes when the shortcut opens.
- **"Drivers are being foolish."** Each one is choosing the quickest route given where everyone else is. The trouble is the settling point, where nobody can gain by switching alone, need not be good for anyone.
- **"Selfish routing can be made arbitrarily bad by any network."** With travel times that grow in a straight line with traffic, and many small drivers, the selfish average is at most 4/3 of the best plan's.
- **"It's only about traffic."** The same pattern appears in springs and circuits, wherever flow picks its own path.
- **"The city stories prove the paradox."** Stuttgart, 42nd Street and Cheonggyecheon involved many other changes. They are reports that fit the idea, not proofs of it.

## What we don't know or simplified

- The drivers in the game are identical, know every travel time exactly, and react instantly. Real drivers are none of these.
- The numbers (4,000 drivers, 45 minutes, drivers ÷ 100) are a common teaching version, not Braess's own example.
- Real cases such as Stuttgart, 42nd Street and Cheonggyecheon involve many other changes, and drivers also change when and whether they travel.
- On the map, the zero-minute shortcut is given a short crossing time so you can see dots on it.
- The 4/3 limit treats traffic as many tiny drivers. Suppose instead there are a few drivers of equal size, each a sizeable share of the traffic. If each sends all of its traffic down one route, the limit with straight-line delays is 5/2. If the drivers differ in size, it rises to about 2.62.
- The springs are an ideal set-up: weightless string, springs that stretch in proportion to load, and the small sideways offsets ignored.

## Sources

- D. Braess, "Über ein Paradoxon aus der Verkehrsplanung", Unternehmensforschung 12 (1968).
- D. Braess, A. Nagurney, T. Wakolbinger, "On a paradox of traffic planning" (English translation), Transportation Science 39 (2005).
- A. C. Pigou, The Economics of Welfare, Macmillan (1920).
- J. G. Wardrop, "Some theoretical aspects of road traffic research", Proceedings of the Institution of Civil Engineers, Part II, 1 (1952).
- J. F. Nash, "Equilibrium points in n-person games", Proceedings of the National Academy of Sciences 36 (1950).
- T. Roughgarden, É. Tardos, "How bad is selfish routing?", Journal of the ACM 49 (2002).
- B. Awerbuch, Y. Azar, A. Epstein, "The price of routing unsplittable flow", Proceedings of the 37th ACM STOC (2005).
- G. Christodoulou, E. Koutsoupias, "The price of anarchy of finite congestion games", Proceedings of the 37th ACM STOC (2005).
- J. E. Cohen, P. Horowitz, "Paradoxical behaviour of mechanical and electrical networks", Nature 352 (1991).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Pigou's two roads, Wardrop's rule and Braess's 1968 paper. Explain the simple version (a new road can slow every driver) before the advanced one (equilibrium and the price of anarchy). Use the key numbers: 4,000 drivers, 65 and 80 minutes, 4/3. Correct the mistakes, especially that a road can only help. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Add the shortcut.
