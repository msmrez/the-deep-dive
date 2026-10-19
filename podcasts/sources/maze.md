# Lost in the Maze

## Episode facts

- **Game:** Lost in the Maze, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/9NYLNnKeDKAMCUxnQqvx6q
- **One-line idea:** How to build a maze and how to escape one: a thread, a hand on the hedge, chalk on the floor, and the trees hidden inside every perfect maze.
- **Chapters:** 0 Origins, 1 Walk it, 2 Wall follower, 3 Trémaux and search, 4 Building mazes, 5 What it means.

## Where the idea came from

For most of history a labyrinth was a story. In the Greek myth, Daedalus built one at Knossos on Crete for King Minos, to hold the Minotaur. Theseus went in, killed it, and found his way out by following a thread that Ariadne had given him. The thread is a memory of the path: wherever you have been, it leads you back.

Mazes with real choices became garden puzzles. The hedge maze at Hampton Court, planted in the 1690s for William III, is still walked today. Getting out was a matter of luck and patience.

In 1882 the French mathematician Édouard Lucas published, in his Récréations mathématiques, a method he credited to an engineer named Trémaux: mark each passage as you use it, and never use one more than twice. Anyone who follows it will escape any maze without a map.

In 1950 Claude Shannon at Bell Labs built Theseus, a mechanical mouse that searched a maze of 25 squares. Relays under the board remembered what it had learned, so on its next run it went straight to the goal. Finding a way through a maze had become a job a machine could do.

The timeline the game shows:

- **1690s:** The hedge maze at Hampton Court is planted for William III.
- **1882:** Édouard Lucas publishes Trémaux's rule for escaping any maze.
- **1900:** Arthur Evans begins excavating the palace at Knossos, on Crete.
- **1950:** Claude Shannon builds Theseus, a maze-learning mechanical mouse.
- **1959:** Edward Moore publishes breadth-first search for the shortest way through a maze.
- **1996:** David Wilson finds a fast way to draw a perfect maze fully at random.

## The idea, simply

In an old Greek story, a hero walks into a maze holding a ball of string, so he can follow it back out. People later built mazes in gardens for fun. Then a few clever people found rules that get you out of any maze, and later still, machines learned to do it too.

Put one hand on a hedge and never let go. In a maze where all the hedges join up with the outside, you will pass every path and find the goal. If the goal sits inside a ring of hedges that does not touch the rest, your hand slides round and round and you never get there.

Or carry a stick of chalk. Mark each path as you walk it, and never walk a path that already has two marks. Then you cannot go round in circles, and you always get out.

To build a maze, start with a grid of little rooms with every wall up. Knock walls down one at a time, never making a loop, until every room is joined. You always knock down one fewer wall than there are rooms, and then there is exactly one way between any two rooms. To escape a maze you need some memory: a thread, chalk marks, or a list in a computer.

## The idea, properly

**Perfect mazes and the thread.** A perfect maze is one where every cell can be reached and there are no loops. So there is exactly one route between any two cells. Ariadne's thread pays out as you walk forward and winds up as you step back along it, so it always holds the route from the gate to where you stand, with every dead end removed. In a perfect maze that route is unique, so the thread is also the shortest way back.

**The wall follower.** The rule: turn towards your hand if you can; if not, go straight; if not, turn the other way; if all else fails, go back. It needs no memory at all. In a perfect maze all the walls hang together as one piece, joined to the outer wall; mathematicians call such a maze simply connected. Walking with your hand on that piece traces round all of it, and passes through every cell. So you reach the goal, at worst after walking every passage twice, once in each direction. But if a few walls are removed on a ring around the centre, the walls near the centre form a separate island. A hand on the outer piece never comes near it. Soon the walker is back in a cell it has visited, facing the same way, and from then on it repeats itself exactly. A rule with no memory cannot notice that it is going round.

**Trémaux's rule,** as usually stated today. Every passage carries 0, 1 or 2 chalk marks and gains one each time you walk it. At a junction you have never seen, take any unmarked passage. If you arrive somewhere you have been before along a passage with one mark, turn round and go back. Otherwise take the passage with the fewest marks, and never enter one with two. No passage is walked more than twice, so the walk must end, and it ends at the goal if the goal can be reached. At the goal, the passages with exactly one mark form a route back to the start. This works where the wall follower fails, in mazes with loops and islands, because the marks are memory.

**Computer search.** Depth-first search is the same idea for a computer: go as deep as you can, back up at dead ends, and keep a list of places already visited instead of chalk. It finds a way, often a long one. Breadth-first search looks at every cell one step from the start, then every cell two steps away, and so on. The first time it reaches the goal, it has found a shortest route. Edward Moore published it in 1959 for exactly this problem. A walker cannot do this: the wave jumps between many places at once.

**A maze is a tree.** Think of each cell as a dot and each gap as a line between two dots. A perfect maze forms a tree that spans the whole grid: a spanning tree. Start with n cells, all walled in: n separate pieces. Each wall you knock down joins two pieces into one; if both sides were already joined, you would have made a loop. You stop at one piece, so you knocked down exactly n − 1 walls. And there is exactly one path, because two different routes between two cells would together make a loop.

**Three growers.** The recursive backtracker wanders to a random unvisited neighbour and backs up when stuck, making long winding corridors, few dead ends and long solutions. Prim's algorithm (R. C. Prim, 1957, for cheapest networks) gives every wall a random weight and grows outward, always knocking through the lightest wall on the edge, making many short dead ends and short routes. Wilson's algorithm (1996) sends out random walks that erase their own loops until they hit the tree, and picks every possible perfect maze with equal chance.

### Key numbers

- **1 way:** in a perfect maze there is exactly one route between any two places.
- **At most 2 marks:** Trémaux never walks a passage a third time.
- **Twice:** the wall follower walks each passage at most twice in a perfect maze.
- **n − 1:** the gaps in a perfect maze of n cells.
- **25 squares:** the maze Shannon's mouse Theseus searched in 1950.
- **1959 and 1996:** Moore's breadth-first search and Wilson's algorithm.

## What you can try in the game

**Chapter 1, Walk it.** Walk a hedge maze with the arrow keys or W A S D, or swipe on a phone, from the top-left gate to the lamp at the bottom right. You see straight down open corridors only. A red thread winds up as you retreat. Compare it with the steps you walked: the difference is what the dead ends cost you.

**Chapter 2, Wall follower.** Choose the left or right hand and watch the walker on a perfect maze. Then press "With an island" and watch it circle for ever.

**Chapter 3, Trémaux and search.** Compare Trémaux, depth-first and breadth-first, with no loops, some or many. Tap any cell to move the goal, and read the cells explored and the route found.

**Chapter 4, Building mazes.** Watch the recursive backtracker, Prim's algorithm and Wilson's algorithm grow mazes side by side. Switch the view between Walls, Tree and Distance. All three finish at the same moment, because each knocks down n − 1 walls.

**Chapter 5, What it means.** A summary: thread, hand, chalk and tree.

## Common mistakes

- **"Keeping a hand on the wall gets you out of any maze."** It works only when every wall joins the outer wall. An island defeats it.
- **"You need a map to escape a maze."** Trémaux's chalk marks get you out of any maze, loops and all, without a map.
- **"Depth-first search finds the shortest way."** It finds a way, often a long one. Breadth-first search finds a shortest route, at the price of exploring more.
- **"Different maze makers knock down different numbers of walls."** A perfect maze of n cells always has n − 1 gaps, whichever grower made it. They differ in texture.

## What we don't know or simplified

- All mazes are square grids of equal cells. Real hedge mazes have curves, open spaces and paths of different widths.
- Your view in chapter 1 is simplified to straight lines of sight.
- In chapter 2 the gate shuts behind the walker, so a miss shows as endless circling. With the gate open, a follower that misses the goal simply walks back out.
- Trémaux's rule is given in its usual modern form, with ties broken by a seeded random choice; Lucas's wording differs in detail.
- "Cells explored" counts each cell once, however often it is walked.
- Prim's algorithm uses random weights on walls; many maze programs use a simpler version with a similar texture.
- Every maze comes from a seeded generator, so the same seed always gives the same maze.

## Sources

- É. Lucas, Récréations mathématiques, vol. 1, Gauthier-Villars, Paris, 1882 (the chapter on mazes, describing Trémaux's method).
- W. H. Matthews, Mazes and Labyrinths: A General Account of Their History and Developments, Longmans, Green and Co., 1922.
- C. E. Shannon, "Presentation of a maze-solving machine", in Cybernetics: Transactions of the Eighth Conference, Josiah Macy Jr. Foundation, 1952.
- E. F. Moore, "The shortest path through a maze", Proceedings of an International Symposium on the Theory of Switching, Harvard University Press, 1959.
- R. C. Prim, "Shortest connection networks and some generalizations", Bell System Technical Journal 36 (1957).
- D. B. Wilson, "Generating random spanning trees more quickly than the cover time", Proceedings of the 28th ACM Symposium on Theory of Computing, 1996.
- J. Buck, Mazes for Programmers, Pragmatic Bookshelf, 2015.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Ariadne's thread, Hampton Court and Lucas's 1882 chalk rule. Explain the simple version (a hand on the hedge, chalk marks) before the advanced one (search and spanning trees). Use the key numbers: one route, at most 2 marks, n − 1 gaps, 1959. Correct the mistakes, especially that the wall follower always works. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Wall follower.
