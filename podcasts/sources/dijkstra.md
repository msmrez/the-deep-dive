# The Shortest Way

## Episode facts

- **Game:** The Shortest Way, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/V2T7TvbhFbAdVcC4QUaKLa
- **One-line idea:** How a computer finds the quickest route: Dijkstra's algorithm, one settled town at a time.
- **Chapters:** 0 Origins, 1 A map, 2 The ripple, 3 Build your own, 4 When it breaks, 5 What it means.

## Where the idea came from

In 1956 Edsger Dijkstra was a programmer at the Mathematical Centre in Amsterdam. Its new computer, the ARMAC, was to be demonstrated, and he wanted a problem that people who were not mathematicians could follow: what is the shortest way to travel from one city to another?

One morning he was shopping in Amsterdam with his fiancée. Tired, they sat down on a café terrace for a coffee, and there he designed the method in about twenty minutes, without pencil and paper. He later said that working without paper forced him to avoid every avoidable complication. He told this story in a 2001 interview with Philip Frana.

For the demonstration he used a reduced road map of the Netherlands with 64 cities, so that six bits were enough to name each one. The method was published three years later, in 1959, as "A note on two problems in connexion with graphs". The second problem in that short paper was joining every point with the least total length of road.

Lester Ford and Richard Bellman published other shortest-route methods in the same years. Dijkstra's idea was to grow outwards from the start, and each time make final the nearest place not yet settled.

The timeline the game shows:

- **1956:** Dijkstra designs the method and shows it on the ARMAC in Amsterdam.
- **1958:** Richard Bellman publishes "On a routing problem", a method that also allows negative lengths.
- **1959:** "A note on two problems in connexion with graphs" appears in Numerische Mathematik.
- **1968:** Hart, Nilsson and Raphael describe A*, a search that aims at the goal.
- **1972:** Dijkstra receives the ACM Turing Award.
- **1989:** OSPF, a routing protocol built on shortest-path trees, is published as RFC 1131.

## The idea, simply

Towns are dots and roads are lines. The number on a road says how long it is. The straightest-looking way is not always the shortest, because a road can wind round a lake or climb a hill.

Imagine pouring water on the start town. It flows along the roads and reaches the nearest towns first. When the water reaches a town, you know for sure how far away it is, because nothing could have got there sooner. That is Dijkstra's idea: settle the closest town, every time.

A cousin called A* spreads out too, but it leans towards the goal, the way you would walk towards a tower you can see. Both find the same shortest route, and A* usually checks fewer places.

The trick only works if every road adds distance. If one road takes distance away, a town Dijkstra already called finished could still get closer, and Dijkstra never looks at it again. A slower method, Bellman–Ford, keeps re-checking every road and gets it right.

## The idea, properly

**Labels.** Every town carries a label: the length of the best route to it found so far. The start gets 0 and every other town gets ∞. Then repeat one step. Among the towns not yet settled, pick the one with the smallest label and settle it: its label is now final. For each road out of it to an unsettled town, add the road length to the label. If that beats the neighbour's label, lower the label and remember where you came from.

**Why it is safe.** Any other route to the smallest-label town has to leave the settled area through some frontier town, and that town already has a label at least as large. Since no road has negative length, the detour can only add more. The remembered steps form a tree of best routes from the start; follow it back from the goal to read off the route.

**Speed.** On a small map you could list every route that does not repeat a town and pick the shortest, but the number of such routes grows very fast with the size of the map. Dijkstra gets the same answer without listing them. Real programs keep the frontier in a priority queue (a heap); with a binary heap the work grows roughly like (towns + roads) × log(towns).

**A*.** Published in 1968 by Peter Hart, Nils Nilsson and Bertram Raphael, A* is Dijkstra with one change: settle the town with the smallest distance so far plus a guess of the distance left. In the game the guess is the straight-line distance to the goal. Every road is at least as long as the gap it spans, so the guess never overestimates. That keeps A*'s answer exactly right, and with this guess it never settles more towns than Dijkstra.

**When it breaks.** In chapter 4 all roads are one-way and the road from B to A has length −4. Costs can be negative: an electric car can gain charge running downhill, and in money terms a leg of a trip can pay you. Dijkstra settles S, then A at 2, then T at 3, and only then B at 5. The road B → A would bring A down to 1, but A is already settled. Dijkstra reports 3 for T, but S → B → A → T has length 5 − 4 + 1 = 2.

**Bellman–Ford.** From work by Richard Bellman (1958) and Lester Ford (1956), it never settles anything early. It goes over every road once per round. After round k, each label is at most the best route using k roads, so after one round fewer than the number of towns, every label is right, as long as no loop has negative total length. If a later round still lowers a label, there is such a loop and "shortest" has no meaning. The price is speed: Bellman–Ford looks at every road in every round, while Dijkstra looks at each road once.

### Key numbers

- **About twenty minutes:** how long Dijkstra took to design the method on a café terrace in 1956.
- **64 cities and six bits:** the reduced map of the Netherlands for the ARMAC demonstration.
- **0 and ∞:** the starting labels for the start town and every other town.
- **−4:** the one-way road B → A in chapter 4; Dijkstra says 3 for T, the true answer is 2.
- **−3:** slide the road up to −3 or above and the two methods agree again.
- **1 to 9:** the road lengths you can set in chapter 3.

## What you can try in the game

**Chapter 0, Origins.** The café-terrace story and the timeline from 1956 to 1989.

**Chapter 1, A map.** Choose a start and a goal, then drive one town at a time. Use Undo to back up, and press Reveal the shortest route to see how you did.

**Chapter 2, The ripple.** Step or play Dijkstra's method. Settled towns have final distances, the yellow frontier holds the best so far, and blue lines grow the tree of best routes.

**Chapter 3, Build your own.** Two panels run Dijkstra and A* on the same grid. Cut or mend roads, make them longer or shorter, move the start or the goal, and compare how many towns each search settles. Switch the map between open, wall and swamp.

**Chapter 4, When it breaks.** Press Dijkstra step and watch it settle A too early. Then slide the length of the road B → A and see when the answers agree.

**Chapter 5, What it means.** Where the idea turns up: sat-nav, network routing with OSPF, and A* in games and robots.

## Common mistakes

- **"The shortest route is the one that looks straightest."** Road lengths are not the distances between the dots. You have to add up the roads.
- **"To find the shortest route, a computer tries every route."** The number of routes grows very fast. Dijkstra gets the same answer without listing them.
- **"A* finds a different, rougher route than Dijkstra."** With a guess that never overestimates, A* gives exactly the right answer, usually after checking fewer places.
- **"Dijkstra works on any map."** It needs roads that never take distance away. With negative lengths, use Bellman–Ford.
- **"There is only one shortest route."** Ties are broken by the order of the towns, so the drawn route is one shortest route; there can be others of the same length.

## What we don't know or simplified

- The maps in the game are tiny and made up. Road lengths are whole numbers and, except in chapter 4, roads run both ways.
- The searches in the game scan the whole frontier at each step. Real programs use a priority queue.
- The A* guess is the straight-line distance, a safe underestimate because every road is at least as long as the gap it crosses.
- The café story comes from Dijkstra's own memory, told 45 years later.
- Real sat-nav uses precomputed shortcuts such as contraction hierarchies, and road lengths become travel times, which change with traffic.

## Sources

- E. W. Dijkstra, "A note on two problems in connexion with graphs", Numerische Mathematik 1 (1959), 269–271.
- P. L. Frana and T. J. Misa, "An interview with Edsger W. Dijkstra", Communications of the ACM 53(8) (2010), 41–47. From Charles Babbage Institute oral history OH 330, recorded in Austin, Texas, August 2001.
- P. E. Hart, N. J. Nilsson and B. Raphael, "A formal basis for the heuristic determination of minimum cost paths", IEEE Transactions on Systems Science and Cybernetics 4(2) (1968), 100–107.
- R. Bellman, "On a routing problem", Quarterly of Applied Mathematics 16 (1958), 87–90.
- L. R. Ford Jr., Network Flow Theory, RAND Corporation paper P-923 (1956).
- J. Moy, OSPF Version 2, RFC 2328, IETF (1998), section 16.1. The first version is RFC 1131 (1989).
- R. Geisberger, P. Sanders, D. Schultes and D. Delling, "Contraction hierarchies: faster and simpler hierarchical routing in road networks", WEA 2008, LNCS 5038, 319–333.
- T. H. Cormen, C. E. Leiserson, R. L. Rivest and C. Stein, Introduction to Algorithms, MIT Press, chapters on single-source shortest paths.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Dijkstra's twenty minutes on an Amsterdam café terrace in 1956. Explain the simple version (water reaches near towns first) before the advanced one (labels, A*, negative roads). Use the key numbers: 64 cities, 0 and ∞, the −4 road. Correct the mistakes, especially that computers try every route. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, When it breaks.
