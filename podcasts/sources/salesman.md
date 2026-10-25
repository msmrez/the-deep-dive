# The Travelling Salesman

## Episode facts

- **Game:** The Travelling Salesman, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/RMqw1m4XD7VXo51TNouNob
- **One-line idea:** Find the shortest round trip through a set of cities, and see why nobody can simply try them all.
- **Chapters:** 0 Origins, 1 Plan a round trip, 2 The explosion, 3 Greedy, then fix, 4 Too big to check, 5 What it means.

## Where the idea came from

In 1857 the Irish mathematician William Rowan Hamilton made a puzzle from a twelve-faced solid, the dodecahedron: 20 corners as stops, 30 edges as roads. The challenge was to visit every corner exactly once and return to the start. It was sold as a board game, the Icosian game. It asked only whether such a loop exists, with no thought of distance.

In 1930 Karl Menger, in Vienna, asked about distance. His "messenger problem": given some points, find the shortest route through them all. He noted that trying every order works in principle, and that always going to the nearest unvisited point does not in general give the shortest route.

In the 1940s Merrill Flood, first at Princeton and then at the RAND Corporation, spread the puzzle among mathematicians as the travelling salesman problem. A 1949 RAND report by Julia Robinson used the name. In 1954 George Dantzig, Ray Fulkerson and Selmer Johnson found a shortest tour through 49 US cities, one in each of the 48 states plus Washington DC, and proved no shorter tour exists. Their "cutting planes" still drive the record solver, Concorde.

The timeline the game shows:

- **1857:** Hamilton invents the Icosian game: a round trip through all 20 corners of a dodecahedron.
- **1930:** Karl Menger poses the "messenger problem" at a colloquium in Vienna.
- **1949:** A RAND report by Julia Robinson uses the name "traveling salesman problem".
- **1954:** Dantzig, Fulkerson and Johnson prove a shortest tour through 49 US cities.
- **2004:** The Concorde team solves a tour of all 24,978 towns in Sweden.
- **2006:** Concorde solves an 85,900-city instance taken from a chip layout.

## The idea, simply

Imagine you have to visit every town on a list once and then come home, driving as little as possible. People have played with this puzzle for over 150 years, and it is still hard for computers when there are lots of towns.

With 4 towns there are only 3 different round trips. Every new town can be slotted into any gap of every old trip, so the count multiplies each time. By 25 towns, checking every trip at a billion a second would take about ten million years.

A simple habit helps: always drive to the closest town you have not visited yet. It is quick, but it often leaves a long drive home at the end. Then fix it bit by bit: take out two roads and join the pieces the other way, whenever that makes the trip shorter. With hundreds of towns, you find a good trip and also prove that no trip can be shorter than some number. If the two numbers are close, you know your trip is nearly the best. Nobody knows whether a truly fast method exists for every map.

## The idea, properly

**Exact answers for small maps.** In the game, distances are straight lines on a map 1,000 km across. The true shortest round trip is found with the Held–Karp method (1962). It remembers the shortest way to reach each city after visiting each set of cities, and builds bigger answers from smaller ones. For 10 cities that takes tens of thousands of steps instead of checking all 181,440 round trips. Held–Karp was checked against plain brute force on hundreds of random maps, and the two always agree. On a flat map a shortest round trip never crosses itself: if two roads cross, swapping them shortens the trip.

**The explosion.** A round trip is a loop, so where you start does not matter: fix the first city. The other n−1 can come in (n−1)! orders. Each loop can be driven either way round, which halves the count: (n−1)!/2. Add a city and every old loop with n−1 roads gives n−1 new loops, one for each road you could break to fit the new city in. Faster computers barely help: a machine a thousand times faster can handle only about two more cities by brute force. Held–Karp needs roughly n²·2ⁿ steps. That still grows exponentially, so it is no fast method. For a handful of cities it is actually more work than trying every trip, but beyond about ten cities it is far less than the full count.

**Greedy, then fix.** Nearest neighbour starts at one city and keeps going to the closest unvisited city. Its typical flaw is a long road back at the end. 2-opt, published by G. A. Croes in 1958, removes two roads, reverses the stretch between them and reconnects. It keeps a swap only if the trip gets shorter, so the length can only fall, and every crossing gets untangled. 2-opt stops when no single swap helps. That is a local best, which can still be longer than the true shortest route.

**Bounds.** The route from nearest neighbour plus 2-opt gives an upper bound: the best trip is at most this long. For a lower bound, take the cheapest network of roads that links all the cities, a minimum spanning tree. Delete one road from any round trip and you get such a network, so no round trip can be shorter than the cheapest one. Held and Karp (1970) sharpened this: each city gets a toll that is raised if the tree gives it too many roads and lowered if too few, pushing the tree towards a loop, and the result is still a valid lower bound. Record solvers such as Concorde find much better tours and add extra rules every round trip must obey, called cutting planes, until the two numbers meet. That is how they prove a tour is the shortest without checking every order.

**How hard is it?** The yes-or-no version asks: is there a round trip shorter than L? Checking a proposed trip is easy; finding one is the hard part. This question is NP-complete, following from Richard Karp's 1972 list, which includes the Hamiltonian cycle problem, Hamilton's puzzle in general form. A method fast on every map would settle the open question explored in another Deep Dive game, Easy to Check, Hard to Solve. Nobody has found such a method or proved that none exists. Hard in the worst case does not mean hopeless in practice: real instances with tens of thousands of cities have been solved and proved optimal. By contrast, Euler's problem from Seven Bridges, crossing every road once, has a quick test; visiting every city once has none known.

### Key numbers

- **(n−1)!/2:** the number of round trips through n cities.
- **3:** the round trips through 4 towns.
- **181,440:** the round trips through 10 cities.
- **About ten million years:** checking every trip through 25 cities at a billion a second.
- **About two more cities:** what a machine a thousand times faster buys brute force.
- **n²·2ⁿ:** the rough step count of Held–Karp.
- **49 cities (1954), 24,978 towns in Sweden (2004), 85,900 cities (2006):** record tours proved shortest.

## What you can try in the game

**Chapter 0, Origins.** Follow the timeline from Hamilton's Icosian game to Concorde's 85,900-city tour.

**Chapter 1, Plan a round trip.** Choose 6, 8, 10 or 12 cities, tap them in order, then press "Show the shortest" to see how close you came.

**Chapter 2, The explosion.** Change the number of cities from 3 to 30 and watch the count of round trips, and the brute-force time, explode next to Held–Karp.

**Chapter 3, Greedy, then fix.** Play or step through nearest neighbour followed by 2-opt on 8, 10 or 12 cities, watching removed roads flash red and new ones blue. Try New map a few times to see 2-opt end at the shortest trip and sometimes not.

**Chapter 4, Too big to check.** Choose 100, 250, 500 or 1,000 cities and compare the tour found with the lower-bound tree.

**Chapter 5, What it means.** A summary, including how hard the problem really is.

## Common mistakes

- **"A fast computer can just try every route."** The count grows like a factorial. A machine a thousand times faster handles only about two more cities.
- **"Always go to the nearest town."** Menger noted in 1930 that this need not give the shortest route; it often leaves a long road home.
- **"When 2-opt stops, the trip is the shortest."** It stops at a local best, which can still be longer than the true shortest.
- **"Hard means unsolvable."** Hard in the worst case does not mean hopeless in practice. Tours through tens of thousands of cities have been proved optimal.
- **"It's proven that no fast method exists."** Nobody has found one or proved that none exists. It is an open question.

## What we don't know or simplified

- Cities are random points in a square and distances are straight lines, the same both ways. Real routing has roads, one-way streets, traffic and time windows.
- The bound in chapter 4 uses Held–Karp 1-trees with a simple step rule and stops after a fixed number of rounds; Concorde's bounds are far stronger.
- Route counts are exact. Brute-force times assume an ideal machine checking a billion routes per second, one after another, and take the age of the universe as 13.8 billion years.
- All maps come from a seeded generator, so the same map number always gives the same cities.
- Whether a fast method exists for every map is unknown.

## Sources

- K. Menger, "Das Botenproblem", Ergebnisse eines Mathematischen Kolloquiums 2 (1932), from the colloquium of 1930.
- J. Robinson, "On the Hamiltonian game (a traveling salesman problem)", RAND Research Memorandum RM-303, 1949.
- G. Dantzig, R. Fulkerson, S. Johnson, "Solution of a large-scale traveling-salesman problem", Journal of the Operations Research Society of America 2 (1954).
- G. A. Croes, "A method for solving traveling-salesman problems", Operations Research 6 (1958).
- M. Held, R. M. Karp, "A dynamic programming approach to sequencing problems", J. SIAM 10 (1962).
- M. Held, R. M. Karp, "The traveling-salesman problem and minimum spanning trees", Operations Research 18 (1970).
- R. M. Karp, "Reducibility among combinatorial problems", in Complexity of Computer Computations, 1972.
- D. Applegate, R. Bixby, V. Chvátal, W. Cook, The Traveling Salesman Problem: A Computational Study, Princeton University Press, 2006.
- W. Cook, In Pursuit of the Traveling Salesman, Princeton University Press, 2012.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Hamilton's 1857 Icosian game and Menger's 1930 messenger problem. Explain the simple version (visit every town, drive least) before the advanced one (Held–Karp, 2-opt, lower bounds). Use the key numbers: (n−1)!/2, 181,440 trips for 10 cities, ten million years for 25. Correct the mistakes. Treat whether a fast method exists as open. Close by inviting listeners to open the game and try chapter 1, Plan a round trip.
