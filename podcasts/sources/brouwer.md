# The Crumpled Map

## Episode facts

- **Game:** The Crumpled Map, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/1uvc21GDhbrTs7eJPeCeqS
- **One-line idea:** Lay a map on the land it shows, any way you like, and some point never moves. Brouwer's fixed-point theorem.
- **Chapters:** 0 Origins, 1 One dimension, 2 The map on the table, 3 Sperner's triangle, 4 The hairy ball, 5 What it means.

## Where the idea came from

Around 1910 L. E. J. Brouwer, in Amsterdam, was building tools for topology, the study of shape that survives bending and stretching. His question: move every point of a solid disc or ball to some point of the same disc or ball, smoothly and without tearing. Must some point land where it started?

On a line the answer was already known from the intermediate value theorem. In 1904 Piers Bohl proved a three-dimensional case while studying the stability of mechanical systems; few people noticed. In 1910 Jacques Hadamard published a general proof in a note added to a textbook by Jules Tannery. Brouwer's paper in Mathematische Annalen gave the general proof with a new idea, the degree of a map: a count of how often one shape wraps around another. In 1912 he also proved that you cannot comb a hairy ball flat in any even dimension, extending Poincaré's 1885 result for the ordinary sphere.

What changed was the kind of statement. It holds for every continuous map at once, whatever its formula. The proof shows a fixed point exists without saying where it is. Brouwer later led intuitionism, a school of mathematics wary of exactly that kind of proof.

The timeline the game shows:

- **1904:** Piers Bohl proves a three-dimensional case, inside a paper on mechanics.
- **1910:** Jacques Hadamard gives a general proof in a note to Jules Tannery's textbook.
- **1911–12:** Brouwer's "Über Abbildung von Mannigfaltigkeiten" in Mathematische Annalen 71.
- **1912:** Brouwer proves the hairy ball theorem in every even dimension.
- **1928:** Emanuel Sperner publishes his counting lemma about coloured triangles.
- **1950:** John Nash uses a fixed-point theorem to show every finite game has an equilibrium.

## The idea, simply

Put a small map of your town on a table in that town. However you turn it or crumple it, one dot on the map sits exactly over the real place it shows. That dot is your "you are here". About a hundred years ago a Dutch mathematician proved this always works.

There are two catches. You must not tear the map, and the shape must have no holes. A map with a hole in the middle can be turned so that nothing lines up.

The theorem promises the point is there. It does not tell you a quick way to find it. People use the same idea to prove that games and markets have a resting point, where nobody wants to change what they do.

## The idea, properly

**One dimension.** Draw a curve across a square from the left side to the right without lifting the pen. It is the graph of a function f sending each number between 0 and 1 to another number between 0 and 1. The diagonal is where f(x) = x, so every crossing is a fixed point. It starts on or above the diagonal and ends on or below it, so a curve drawn without lifting the pen must cross. That is the intermediate value theorem, Brouwer's theorem in one dimension. It also gives a search: check the middle, and each check halves the gap, so 30 checks pin a crossing to about a billionth. If you lift the pen, a curve can jump over the diagonal and miss it completely. Continuity matters.

**Two dimensions.** In chapter 2 the big map covers a square kilometre of a made-up town, and a smaller copy lies on top, turned and crumpled by a smooth warp. Brouwer's theorem says at least one place lies under its own picture. If the copy is a plain shrink, repeatedly jumping to where the copy draws a place closes in on the fixed point: Banach's contraction principle (1922). With a strong crumple the jumps can wander. A ring turned about its centre moves every one of its points; the only spot left alone is the centre, which is in the hole. The theorem needs a shape with no holes, like a disc, a square or a ball.

**Sperner's lemma.** Colour the dots of a triangle grid. Each corner of the big triangle gets its own colour, A, B or C. A dot on an edge may only use the colours of that edge's two corners. Inside dots may use any colour. Sperner's lemma (1928) says the number of small triangles showing all three colours is always odd, so never zero. The proof is a walk through "doors", edges with one A end and one B end, which always ends in a three-coloured room. Colouring each dot by a corner a continuous map pulls it away from obeys the rules, so three-coloured rooms home in on a fixed point. In 1929 Knaster, Kuratowski and Mazurkiewicz used this to prove Brouwer's theorem.

**The hairy ball.** A smooth way of combing a sphere always has at least one calm spot, where the hair has no direction to lie in. A donut combed the long way round has none. Each calm spot has a turning number: a swirl or a parting counts +1, a saddle counts −1. On a ball they always add up to 2; on a donut to 0. This is the Poincaré–Hopf theorem, and the count is the Euler characteristic. Brouwer's degree shows why: a calm-free combing would let every point slide smoothly to its opposite, which the degree rules out. Treat the horizontal wind as hair on the Earth: if it changes smoothly, somewhere it is not blowing sideways at all, often the eye of a storm or a calm in a high-pressure area.

**Games and markets.** In a two-player game, a square shows every mix of moves. Nash's 1951 map nudges each player towards any move that would do better against the other's mix. A point it leaves alone is an equilibrium: neither player gains by changing alone. Nash's 1950 note used Kakutani's fixed-point theorem, a cousin of Brouwer's; his 1951 paper used Brouwer's own. Arrow and Debreu (1954) used the same kind of argument to show that a competitive economy, under their assumptions, has prices at which supply meets demand in every market at once.

**Existence is not a recipe.** In matching pennies, Nash's map circles the equilibrium and never settles. Hirsch, Papadimitriou and Vavasis (1989) showed that any method which only asks "where does this point go?" can need exponentially many questions as the dimension grows. Computing a Nash equilibrium is PPAD-complete (Daskalakis, Goldberg and Papadimitriou, 2006), a class widely believed to have no fast general method. Scarf (1967) turned Sperner-style door walks into practical algorithms.

### Key numbers

- **30 checks:** enough halving to pin a crossing in one dimension to about a billionth.
- **Odd:** the number of three-coloured triangles in any legal Sperner colouring.
- **+1 and −1:** the turning numbers of a swirl or parting, and of a saddle.
- **2 and 0:** what the turning numbers add up to on a ball and on a donut.
- **1911–12:** Brouwer's paper in Mathematische Annalen 71.

## What you can try in the game

**Chapter 0, Origins.** A crumpled town map drifts over the full map, with pins on the spots that stay put.

**Chapter 1, One dimension.** Drag to draw a curve, then try "Halve to find it" to watch the search close in. Use "Lift the pen" to see a jumping curve miss the diagonal. "Random curve" gives a new one.

**Chapter 2, The map on the table.** Set the size, turn and crumple of the copy. Tap to drop a pin and try to make its arrow vanish. "Follow the map" repeats the jump; "Find it for me" searches a grid. Switch to "Ring map" to see every point move.

**Chapter 3, Sperner's triangle.** Colour it yourself or colour from a map, change the number of cuts, and press "Walk through doors" to follow the path to a three-coloured room.

**Chapter 4, The hairy ball.** Choose Ball or Donut and patterns such as Swirl, Comb down, One calm spot and Wind. Pick Comb and drag across the ball: calm spots move, split and merge, but never all disappear.

**Chapter 5, What it means.** Try matching pennies, meet up and the prisoner's dilemma. Tap the square to follow Nash's map from any starting mix.

## Common mistakes

- **"Some point stays put however you move things."** Only for continuous maps, with no tearing. A curve that jumps can miss the diagonal completely.
- **"It works on any shape."** The shape needs no holes. A ring turned about its centre moves every point.
- **"The theorem tells you where the point is."** It shows the point exists without saying where. Finding it can be slow in the worst case.
- **"Following the map always leads to the fixed point."** That works for a plain shrink. With a strong crumple the jumps can wander, and in matching pennies Nash's map circles forever.
- **"The hairy ball theorem means the wind stops somewhere."** It concerns only horizontal wind. Real air also moves up and down, which the theorem says nothing about.

## What we don't know or simplified

- The maps are drawn on screens with finite precision. Fixed points are found numerically, to many decimal places but not exactly.
- Chapter 2 keeps the crumpled copy inside the table by pressing any stray edge onto the border, which keeps the map continuous.
- Calm spots in chapter 4 are found by checking how the hair turns around each of 5,120 small triangles, then refining. Two spots closer than the triangles may show as one.
- The wind pattern is made up from a few smooth waves. Real weather data is only measured at points, and real air is not a perfect sphere of horizontal flow.
- The three games are tiny. Real economies have many goods and many traders.

## Sources

- L. E. J. Brouwer, "Über Abbildung von Mannigfaltigkeiten", Mathematische Annalen 71 (1911/12), 97–115.
- P. Bohl, "Über die Bewegung eines mechanischen Systems in der Nähe einer Gleichgewichtslage", Journal für die reine und angewandte Mathematik 127 (1904).
- J. Hadamard, "Sur quelques applications de l'indice de Kronecker", in J. Tannery, Introduction à la théorie des fonctions d'une variable, 2nd ed., vol. 2 (Hermann, 1910).
- E. Sperner, "Neuer Beweis für die Invarianz der Dimensionszahl und des Gebietes", Abh. Math. Sem. Univ. Hamburg 6 (1928), 265–272.
- J. F. Nash, "Equilibrium points in n-person games", PNAS 36 (1950), 48–49; "Non-cooperative games", Annals of Mathematics 54 (1951), 286–295.
- K. J. Arrow and G. Debreu, "Existence of an equilibrium for a competitive economy", Econometrica 22 (1954), 265–290.
- H. Scarf, "The approximation of fixed points of a continuous mapping", SIAM Journal on Applied Mathematics 15 (1967), 1328–1343.
- M. D. Hirsch, C. H. Papadimitriou and S. A. Vavasis, "Exponential lower bounds for finding Brouwer fixed points", Journal of Complexity 5 (1989), 379–416.
- C. Daskalakis, P. W. Goldberg and C. H. Papadimitriou, "The complexity of computing a Nash equilibrium", SIAM Journal on Computing 39 (2009), 195–259.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Brouwer in Amsterdam around 1910, after Bohl and Hadamard. Explain the simple version (a map on its own town) before the advanced one (Sperner, hairy ball, Nash). Use the key numbers: 30 checks, an odd count, turning numbers adding to 2 and 0. Correct the mistakes, especially that the theorem says where the point is. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, The map on the table.
