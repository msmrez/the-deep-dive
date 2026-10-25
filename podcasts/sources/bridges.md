# Seven Bridges

## Episode facts

- **Game:** Seven Bridges, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/8zsCS6zvpJes71RGVXdejs
- **One-line idea:** One city, seven bridges, one stubborn walk. How Euler turned a stroll into graph theory.
- **Chapters:** 0 Origins, 1 Take a walk, 2 Dots and lines, 3 Build your own, 4 Graphs everywhere, 5 What it means.

## Where the idea came from

Königsberg, a Prussian port, sat on the river Pregel. The river wrapped around two islands, the Kneiphof and the Lomse, and seven bridges joined the four pieces of land. A puzzle went around: can you take a walk that crosses every bridge exactly once?

Leonhard Euler, working at the Academy in St Petersburg, presented an answer in 1735. In a 1736 letter to Carl Ehler, the mayor of Danzig, he said the solution had little to do with mathematics and rested on reasoning alone.

Euler saw that distances, angles and street plans did not matter. Only which land touches which bridge counts. His paper, printed in 1741 in the Academy's Commentarii, called this the geometry of position. He proved the Königsberg walk impossible and stated when such a walk exists. The proof of that second part came from Carl Hierholzer, published in 1873 after his death.

People had tried routes. Euler counted. His idea of dots and lines is now called a graph. The city was bombed in 1944, renamed Kaliningrad in 1946, and today five bridges join the same four pieces of land.

The timeline the game shows:

- **1735:** Euler presents his solution to the Academy in St Petersburg.
- **1736:** He writes to Carl Ehler, mayor of Danzig, about the bridges.
- **1741:** The paper is printed in the Academy's Commentarii, volume 8.
- **1873:** Carl Hierholzer's proof of the converse appears, after his death.
- **1936:** Dénes Kőnig publishes the first textbook on graph theory.
- **1944:** Bombing wrecks old Königsberg. It is renamed Kaliningrad in 1946.

## The idea, simply

An old city had a river with two islands and seven bridges. People wondered whether you could take a walk that crosses every bridge exactly once. Euler showed it can't be done, just by counting, and started a whole new kind of maths.

Turn each piece of land into a dot and each bridge into a line. Each time you pass through a place you use one line in and one line out, so its lines get used in pairs. Only the start and the end can have an odd number of lines. In Königsberg all four dots have an odd number, so the walk is impossible.

The same rule works on any drawing that is all one piece. Count the dots with an odd number of lines. Zero or two odd dots means you can trace every line once without lifting your finger. More than two means you can't.

## The idea, properly

**Throwing away the map.** Shrink each piece of land to a dot and each bridge to a line. Shapes and distances vanish. What is left is which land touches which bridge. Euler's paper used letters for this: capitals for land, small letters for bridges. The game's routes use his own lettering.

**The counting argument.** Follow a walk through any land where you neither start nor finish. Each visit uses one line in and one line out, so its lines get used in pairs, and that land needs an even number of lines. Only the start and the finish can be odd. In Königsberg the Kneiphof (A) touches 5 bridges, and the North bank (B), South bank (C) and Lomse (D) touch 3 each. That is four odd dots, and a walk has only two ends. No route can work.

**The full rule.** Count the odd dots in a connected graph. Zero means an Euler circuit: a round trip, where you can start anywhere and finish where you began. Two means an Euler path: start at one odd dot and finish at the other. More than two means no walk. Euler proved the "impossible" half and stated the converse; Hierholzer's paper gave the proof.

**Hierholzer's method.** To find a walk when one exists, walk until you get stuck, then splice in detours from points you passed. The game's "Walk it" button uses this method.

**Why the odd dots come in pairs.** Add up every dot's lines and you get twice the number of lines, because each line has two ends. So any graph has an even number of odd dots.

**The Chinese postman.** A sweeper must clean every street and come back to the depot. Odd corners force it to drive some streets twice. In 1960 the Chinese mathematician Kwan Mei-Ko asked how to keep the repeats as short as possible: pair up the odd corners so the extra driving is least. It is now called the Chinese postman problem.

**Molecules.** Atoms are dots and bonds are lines. A double bond is two lines between the same pair, like Königsberg's twin bridges. The number of lines at an atom is its valence: carbon 4, nitrogen 3, oxygen 2, hydrogen 1. The chemist's diagrams gave the subject its name: J. J. Sylvester used the word graph in 1878.

**Networks.** Computers and routers are dots, cables are lines, and data hops from dot to dot along a path.

**Every dot once.** Change the question: visit every dot exactly once. This is a Hamiltonian path, after William Rowan Hamilton, whose 1857 Icosian game asked for a round trip around the corners of a dodecahedron. Euler's question has a quick test. On the dodecahedron all 20 dots are odd, so there is no Euler path. For Hamilton's question no quick test is known. In 1972 Richard Karp listed it among the NP-complete problems: a fast general method would settle the P versus NP question. Nobody knows if one exists.

### Key numbers

- **7:** the bridges of Königsberg; **4:** the pieces of land.
- **5, 3, 3, 3:** the lines at the Kneiphof, North bank, South bank and Lomse. All four are odd.
- **0, 2, more:** odd dots for a round trip, a one-way walk, and no walk.
- **2:** the ends of every line, which is why odd dots always come in pairs.
- **5:** the bridges that join the same four pieces of land today.
- **4, 3, 2, 1:** the valences of carbon, nitrogen, oxygen and hydrogen.
- **20:** the corners of Hamilton's dodecahedron, every one of them odd.

## What you can try in the game

**Chapter 0, Origins.** The river, the two islands and the seven bridges, with a timeline from Euler's 1735 talk to the bombing of 1944.

**Chapter 1, Take a walk.** Choose where to start: Kneiphof, North bank, South bank or Lomse. Then tap bridges one after another; bridges you can take next glow. The game counts how many walks you have tried and the most bridges you crossed. However you try, at least one bridge always gets left over.

**Chapter 2, Dots and lines.** Watch the map shrink to four dots and seven lines, see the count of lines at each dot, and tap a dot to pair up its lines. The odd one out at each dot is plain to see: four odd dots, two ends.

**Chapter 3, Build your own.** Tap to add dots, join them with lines, and drag them around. The game counts the odd dots and tells you whether a round trip, a one-way walk or neither is possible. "Walk it" traces a route with Hierholzer's method. Two puzzles: draw the envelope in one stroke, and build one more bridge so that a walk becomes possible in Königsberg.

**Chapter 4, Graphs everywhere.** Four views. In Street sweeper, close and open streets and watch which ones the sweeper must drive twice. In Molecules, see valence as the number of lines at an atom. In The internet, pick the ends of a trip and cut cables to watch the route go around. In Every dot once, try to visit all 20 corners of the flattened dodecahedron exactly once, or let the computer search.

**Chapter 5, What it means.** A set of graphs on one stage, each labelled by its count of odd dots. Press "Draw six more" to see new ones obey the same rule.

## Common mistakes

- **"Someone just never found the right route."** No route can exist. Four odd dots and a walk with two ends settles it by counting, not by searching.
- **"The shape of the river and the length of the bridges matter."** Euler's point is that they do not. Only which land touches which bridge counts.
- **"Euler drew the famous dots-and-lines picture."** His paper argued with letters and a map. The dots-and-lines picture came later.
- **"Euler proved the whole rule."** He proved that more than two odd areas make the walk impossible and stated the converse. Hierholzer's paper gave the proof, published in 1873 after his death.
- **"A graph could have just one odd dot."** It cannot. The line counts add up to twice the number of lines, so odd dots come in pairs.
- **"Visiting every dot once is just as easy to check."** For that question no quick test is known. It is NP-complete, and whether a fast general method exists is an open question.

## What we don't know or simplified

- The maps in the game are simplified drawings. The real river, islands and bridge positions differed.
- The rule assumes the lines form one connected piece. Loose dots with no lines are ignored.
- The sweeper treats every street as two-way and one pass as enough.
- Real networks weigh speed, load and cost. The game's network counts hops only.
- "Walk it" shows one route. Most graphs have many.
- Whether there is a fast general method for Hamilton's question is the P versus NP question, which nobody has settled.

## Sources

- L. Euler, "Solutio problematis ad geometriam situs pertinentis", Commentarii academiae scientiarum Petropolitanae 8 (1741).
- C. Hierholzer and C. Wiener, "Über die Möglichkeit, einen Linienzug ohne Wiederholung und ohne Unterbrechung zu umfahren", Mathematische Annalen 6 (1873).
- N. L. Biggs, E. K. Lloyd and R. J. Wilson, Graph Theory 1736–1936, Oxford University Press (1976).
- B. Hopkins and R. J. Wilson, "The Truth about Königsberg", The College Mathematics Journal (2004).
- Kwan Mei-Ko, Acta Mathematica Sinica 10 (1960), 263–266.
- Kwan Mei-Ko, "Graphic programming using odd or even points", Chinese Mathematics 1 (1962).
- R. M. Karp, "Reducibility among combinatorial problems", in Complexity of Computer Computations, Plenum (1972).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Königsberg's seven bridges and Euler's 1735 answer. Explain the simple version (lines get used in pairs) before the advanced one (zero or two odd dots, Hamilton's harder question). Use the key numbers: 7 bridges, 4 odd dots, 5-3-3-3, 2 ends. Correct the mistakes, especially that nobody found the right route. Give no verdicts on P versus NP. Close by inviting listeners to open the game and try chapter 3, Build your own.
