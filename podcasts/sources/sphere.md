# Triangles on a Ball

## Episode facts

- **Game:** Triangles on a Ball, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Bnb6hfyu4SCJMpkhR86eRH
- **One-line idea:** On a curved world, straight lines bend on maps, parallel lines meet, and a triangle's angles add up to more than 180°.
- **Chapters:** 0 Origins, 1 Straight lines on a ball, 2 A fat triangle, 3 No parallels, 4 Living on a curve, 5 What it means.

## Where the idea came from

Around 300 BC Euclid gathered the geometry of his day into the Elements, built on a few starting assumptions. Four were short. The fifth, the parallel postulate, was long and awkward. In its familiar modern form it says: through a point beside a line, exactly one line never meets it.

For centuries mathematicians tried to prove the fifth from the other four. In 1733 Girolamo Saccheri assumed it was false and hunted for a contradiction. He disposed of one alternative, then dismissed the other with an argument that did not hold up.

Carl Friedrich Gauss came to believe a consistent alternative existed, but he did not publish it. Nikolai Lobachevsky, in 1829, and János Bolyai, in 1832, did, independently: a geometry where many lines through a point miss a given line, and triangles have angles adding to less than 180°. In 1854 Bernhard Riemann went further, treating geometry as something you measure, with curvature that can vary from place to place. In 1868 Eugenio Beltrami gave concrete models of the new geometry. Einstein later used Riemann's geometry in general relativity.

Navigators had worked on a curved surface all along. Menelaus of Alexandria studied spherical triangles around 100 AD, and spherical trigonometry guided astronomers and sailors for centuries.

The timeline the game shows:

- **c. 300 BC:** Euclid's Elements states five postulates; the fifth is about parallels.
- **c. 100 AD:** Menelaus of Alexandria writes Sphaerica, on triangles drawn on a sphere.
- **1733:** Saccheri tries to prove the fifth postulate by assuming it is false.
- **1829:** Lobachevsky publishes a geometry with many parallels through a point.
- **1832:** János Bolyai publishes the same idea as an appendix to his father's book.
- **1854:** Riemann's lecture treats geometry as curvature you can measure.

## The idea, simply

Long ago, people wrote down rules for drawing shapes on a flat page. One rule, about lines that never meet, seemed less obvious than the others, and for two thousand years nobody could prove it. In the end people found that you can drop it, and you get new kinds of geometry, like the geometry of a ball.

On a ball, the shortest way between two places follows a giant circle that cuts the ball exactly in half, like a rubber band pulled tight around an orange. On a flat map that path looks curved. On the globe it is as straight as a path can be.

On a flat page, a triangle's three corners always add up to 180 degrees. On a ball they add up to more, and the bigger the triangle, the more extra you get. A tiny triangle on a big ball is almost flat. On a flat sheet, two lines can run side by side forever; on a ball, any two straight lines cross. On a saddle-shaped surface it goes the other way: many lines through one point never reach the other line.

An ant that can never leave the ball can still find out it is round, by adding up a big triangle's corners, or by walking a loop carrying a stick it never turns. When it gets back, the stick points a different way.

## The idea, properly

**Straight lines on a ball.** On a curved surface, "straight" means what it means for a walker: keep going forward and never turn left or right. On a sphere those paths are great circles, circles whose centre is the centre of the ball. The equator is one; every meridian through both poles is half of one. A short piece of a great circle is the shortest path between its ends. On a flat latitude-longitude map, the great-circle route between two cities arcs towards the pole, while a line that looks straight on the map bends on the globe and is longer. The distance comes from the angle between the two cities as seen from Earth's centre, times Earth's radius; navigators compute it with the haversine formula. Long-haul flights start from this route, then adjust for winds and airspace.

**A fat triangle.** Walk from the North Pole down a meridian to the equator, turn 90°, walk a quarter of the way round, turn 90° again and head back up. Every corner is a right angle, so the angles add to 270°. The extra is not random. Albert Girard published the rule in 1629: the excess over 180°, measured in radians, equals the triangle's area divided by the square of the radius. The pole-and-equator triangle covers one eighth of the ball, so its excess is π/2, which is 90°. The game computes the area separately, from the three side lengths alone, using L'Huilier's formula, and the two numbers agree. A triangle of one square kilometre on Earth has an excess of about 0.005 seconds of arc. That is why flat geometry works so well for gardens and buildings.

**No parallels.** Euclid's fifth postulate says that through a point P beside a line L, exactly one line never meets L. On a ball, every great circle meets every other one, twice, at opposite points: there are no parallels at all. Lines of latitude never meet the equator, but they are not straight: walk east along 40°N and you must keep turning left, towards the pole. On a flat sheet, any tilt at all and the lines meet somewhere; exactly one direction never meets. On the hyperbolic disc, the geometry of Lobachevsky and Bolyai, drawn in the picture usually named after Henri Poincaré, the rim is infinitely far away and straight lines are arcs meeting the rim at right angles. A whole fan of lines through P misses L. There, a triangle's angles add to less than 180°, and the shortfall, in radians, equals the area on a surface of curvature −1.

**Living on a curve.** In 1827 Gauss proved what he called a remarkable theorem, the Theorema Egregium: a surface's curvature can be found entirely from measurements made on the surface, lengths and angles, with no view from outside. A sheet of paper rolled into a tube has zero curvature in this sense, because you can unroll it flat without stretching. A ball does not, which is why every flat map of Earth stretches something. Another test is the arrow. The ant walks a loop of straight sides and keeps its arrow at the same angle to its own straight path. Back at the start, the arrow has rotated. For a ball of radius 1 the rotation, in radians, equals the area enclosed, the same as the triangle's excess. The pole-and-equator loop turns it by 90°. This carrying rule is called parallel transport, and the rotation is the loop's holonomy. Einstein's general relativity describes gravity as curvature of spacetime, also defined from inside, with no outer space for it to bend into. Spacetime includes time, so a ball is only a picture of the idea; The Deep Dive's game Bent Light explores what this curvature does to clocks and light.

### Key numbers

- **180°:** a flat triangle's angle sum, always.
- **270°:** the pole-and-equator triangle, three right angles.
- **A + B + C − π = area / R²:** Girard's rule from 1629.
- **One eighth of the ball and π/2:** the pole-and-equator triangle's area and its excess, 90°.
- **0.005 seconds of arc:** the excess of a one-square-kilometre triangle on Earth.
- **6,371 km:** Earth's radius as used in the game.
- **Twice:** how often any two great circles meet.

## What you can try in the game

**Chapter 0, Origins.** The postulate nobody could prove, from Euclid to Riemann.

**Chapter 1, Straight lines on a ball.** Pick two cities, compare the shortest route with the map-straight path, and read the extra distance and starting heading. Drag the globe to see the great circle edge on.

**Chapter 2, A fat triangle.** Drag the corners, try Pole and equator, Small, Big or Random, and press Shrink until the sum creeps down to 180°. Compare the excess with the area.

**Chapter 3, No parallels.** Switch between On a ball, On a flat sheet, Hyperbolic: parallels and Hyperbolic: triangle, and tilt the line through P.

**Chapter 4, Living on a curve.** Set the width and latitude of a loop and walk it, watching the arrow turn compared with the extra over 180°.

**Chapter 5, What it means.** Ball, flat sheet and saddle side by side: positive, zero and negative curvature.

## Common mistakes

- **"The shortest route is the straight line on the map."** On a flat map the shortest route arcs towards the pole; the map-straight line is longer.
- **"A triangle's angles always add to 180°."** Only on a flat surface. On a ball they add to more; on a saddle, to less.
- **"Lines of latitude are parallel straight lines."** They never meet the equator, but they are not straight. Only the equator is a great circle.
- **"Euclid's fifth postulate was eventually proved."** It cannot be proved from the other four. Each answer to "how many parallels?" gives a consistent geometry.
- **"You need to see a surface from outside to know it is curved."** Gauss showed curvature can be measured from inside.
- **"A good enough flat map could be perfect."** No flat map can show every great circle straight with true distances, because the ball's curvature is not zero.

## What we don't know or simplified

- Earth is treated as a perfect sphere of radius 6,371 km. Its real flattening changes the distances by well under 1%. Coastlines are rough sketches.
- The flat map is the simple latitude-longitude grid; other projections bend lines differently.
- The globe is drawn in orthographic projection, as seen from far away.
- The hyperbolic disc has curvature −1 and is drawn in the Poincaré disc picture, which shows angles truly and shrinks lengths near the rim.
- The ant's arrow is moved exactly along each straight side; the walk is an animation of that calculation.
- The game uses no randomness except a seeded generator for the Random button.

## Sources

- Euclid, Elements, Book I (c. 300 BC), postulate 5.
- A. Girard, Invention nouvelle en l'algèbre (1629): area of a spherical triangle.
- G. Saccheri, Euclides ab omni naevo vindicatus (1733).
- C. F. Gauss, Disquisitiones generales circa superficies curvas (1827).
- N. I. Lobachevsky, "On the principles of geometry", Kazan Messenger (1829).
- J. Bolyai, Appendix to F. Bolyai's Tentamen (1832).
- B. Riemann, "Über die Hypothesen, welche der Geometrie zu Grunde liegen", lecture 1854, published 1868.
- E. Beltrami, "Saggio di interpretazione della geometria non-euclidea" (1868).
- M. J. Greenberg, Euclidean and Non-Euclidean Geometries: Development and History, W. H. Freeman.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Euclid's awkward fifth postulate and the two thousand years of failed proofs. Explain the simple version (great circles and fat triangles) before the advanced one (Girard's rule and curvature measured from inside). Use the key numbers: 180°, 270°, π/2, 0.005 seconds of arc. Correct the mistakes, especially that angles always sum to 180°. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, A fat triangle.
