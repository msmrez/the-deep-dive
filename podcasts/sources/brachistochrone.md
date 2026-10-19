# The Fastest Slide

## Episode facts

- **Game:** The Fastest Slide, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/UpZ7HvEzowAvNMQg3JCd4a
- **One-line idea:** The quickest way down is not the straight line. It is a curve called the brachistochrone.
- **Chapters:** 0 Origins, 1 Race, 2 Draw your own, 3 The tautochrone, 4 Why it works, 5 What it means.

## Where the idea came from

In 1638, in Two New Sciences, Galileo Galilei studied balls running down straight and curved paths. He argued that a body slides from one point to another faster along a circular arc than along the straight chord, and he suggested the arc might be the quickest path of all.

In June 1696 Johann Bernoulli printed a challenge in the Leipzig journal Acta Eruditorum. Take two points, one lower than the other and not straight below it. Along which curve does a body, sliding under its own weight, get from the first to the second in the least time? He called that curve the brachistochrone, Greek for "shortest time".

Answers came from his brother Jakob, from Leibniz, from the Marquis de L'Hôpital and from Isaac Newton. Newton's answer was printed in London without his name, and Bernoulli is said to have recognised the author as one knows a lion by its claw. The solutions appeared in the Acta in May 1697. The answer was a cycloid, the same curve Christiaan Huygens had shown in 1673 gives equal swing times. The contest helped start a new branch of mathematics, the calculus of variations, which Euler and Lagrange turned into a general method.

The timeline the game shows:

- **1638:** Galileo's Two New Sciences: a circular arc beats the straight chord.
- **1673:** Huygens' Horologium Oscillatorium: the cycloid keeps equal time.
- **1696:** June: Johann Bernoulli sets the challenge in Acta Eruditorum.
- **1697:** May: the Acta prints the solutions. The answer is a cycloid.
- **1744:** Euler's Methodus inveniendi turns such problems into a general method.
- **1755:** Lagrange writes to Euler with the method we now call Euler–Lagrange.

## The idea, simply

Put a marble at the top of a slide and ask which shape gets it to the bottom fastest. A straight slide is the shortest, but a slide that drops steeply first lets the marble get fast early, and that wins.

Picture three slides from the same top to the same bottom: a straight one, a round one and a special curve called a cycloid. The cycloid drops steeply at the start, so its ball gets fast early and stays fast. It arrives first even though its path is the longest. However clever a shape you build yourself, the cycloid's ball arrives first or at the same moment, because no faster shape exists.

The cycloid has a second trick. Turn it into a bowl and let balls go from different heights. A high ball has farther to go but moves faster, and in this exact shape the two cancel out, so they all reach the bottom together.

## The idea, properly

**Speed comes from the drop.** The balls in the game slide without friction, so a ball's speed depends only on how far it has dropped: v = √(2g·drop), with g = 9.81 m/s². Every ball reaches the finish at the same speed. What differs is how soon each one gets fast. The straight line is the shortest path but starts gently, so its ball spends a long time moving slowly. The cycloid plunges almost vertically, builds speed at once and uses it over a longer path. The circular arc, Galileo's candidate, sits in between.

**The race in numbers.** On the Playground size, with a 2 m drop over 3.14 m, the times are about 1.19 s straight, 1.03 s on the arc and 1.00 s on the cycloid. Times grow with the square root of size, so the Toy race is √10 times quicker and the Ski slope √100 times slower. A cycloid is the path of a point on the rim of a rolling wheel. If the finish is far away and shallow, the fastest track dips below the finish and climbs back up to it.

**Your own ramp.** In chapter 2 the ramp is made of 48 straight pieces. On each straight piece the ball speeds up evenly, so that piece takes 2L / (v in + v out), where L is its length. Adding the pieces gives the total time. A ramp may dip below the finish, but it can never rise to the height of the start, because a ball that climbs back to its starting height has no speed left and stops.

**The tautochrone.** Flip a cycloid arch upside down and you get a bowl. Release balls from any heights and they reach the bottom at the same moment: π√(r/g), where r is the radius of the wheel that draws the curve. In the game r = 1 m, so about 1.003 s. That property is called the tautochrone, "same time". The reason is that on a cycloid the pull along the curve is exactly proportional to the distance left to the bottom, which is the rule for a perfect spring. In a circular bowl, high balls arrive late.

Huygens proved this in Horologium Oscillatorium in 1673. An ordinary pendulum swings along a circle, so a wide swing takes a little longer than a narrow one and the clock drifts. Huygens hung the string between two curved metal cheeks, themselves cycloids, so the bob was forced onto a cycloid. In practice the cheeks added friction of their own, and later clockmakers mostly kept swings small instead.

**Bernoulli's ray of light.** Light crossing from one material into another bends so that sinθ / v is the same on both sides, where θ is the angle from the vertical and v the speed. That is Snell's law, and Fermat showed it is exactly what a ray must do to take the least time. Bernoulli sliced the drop into thin horizontal layers. In the layer at depth y the ball moves at √(2gy), so deeper layers are faster. A fastest path must obey Snell's law at every boundary, so sinθ / √y stays constant all the way down. The ray starts straight down and tilts towards horizontal as it speeds up. In the limit of thin layers this becomes y(1 + y′²) = 2r, whose solution is a cycloid.

**The general method.** The travel time is a sum over the whole curve: T = ∫ √(1 + y′²) / √(2g·y) dx. Euler in 1744 and Lagrange in 1755 found the general rule for the curve that makes such a sum smallest, the Euler–Lagrange equation. For the slide it reduces to y(1 + y′²) = constant, the cycloid again. Bend the cycloid a little either way and the time rises. This calculus of variations now runs through mechanics, optics, relativity and control engineering.

### Key numbers

- **9.81 m/s²:** g, the strength of gravity used in the game.
- **1.19 s, 1.03 s, 1.00 s:** straight line, circular arc and cycloid on the Playground size, a 2 m drop over 3.14 m.
- **√10 and √100:** how much quicker the Toy race and how much slower the Ski slope run.
- **48:** the straight pieces in a hand-drawn ramp. A difference under 0.5% counts as a tie.
- **About 1.003 s:** the time to the bottom of the cycloid bowl from any height, with r = 1 m.
- **About 18%:** how much longer every time is for a real ball rolling without slipping.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Galileo in 1638 to Lagrange in 1755, and the story of Bernoulli's challenge.

**Chapter 1, Race.** Press Release and watch the straight line, arc and cycloid race. Use slow motion, turn on Show the rolling wheel, switch the finish to Far and shallow, and change the size from Toy to Ski slope.

**Chapter 2, Draw your own.** Drag across the board to shape a ramp, or start from Straight, Deep dip, Cliff then flat or Trace the cycloid, and try to beat the cycloid.

**Chapter 3, The tautochrone.** Release balls from different heights in the Cycloid bowl, then switch to the Circle bowl and watch the high balls arrive late.

**Chapter 4, Why it works.** Send the ray through the layers and slide the number of layers up. The bent ray closes in on the cycloid.

**Chapter 5, What it means.** Bend the cycloid a little either way and watch the time rise, with a flat point at zero bend.

## Common mistakes

- **"The straight line is the fastest because it is the shortest."** Shortest is not quickest. The straight line starts gently, so its ball spends a long time moving slowly.
- **"The fastest ball is going faster at the finish."** Every ball reaches the finish at the same speed. What differs is how soon each one gets fast.
- **"Galileo's circle was the answer."** The arc beats the straight chord, but the cycloid beats the arc.
- **"The fastest slide never goes below the finish."** On a far, shallow finish the fastest track dips below the finish and climbs back up.
- **"Pendulum clocks used cycloid cheeks for good."** The cheeks added friction of their own, and later clockmakers mostly kept swings small instead.
- **"A real marble behaves exactly like the game."** The game uses a frictionless sliding point. A real rolling ball is about 18% slower everywhere.

## What we don't know or simplified

- Everything in the game is a frictionless point sliding under uniform gravity with no air.
- A real ball rolls. If it rolls without slipping and is small next to the track, it moves at √(10/7 · g·drop), slower by the same factor everywhere, so the cycloid still wins but every time is about 18% longer. Friction, drag and the ball's size change the best shape.
- A drawn ramp is 48 straight pieces, and each piece's time is computed exactly. The cycloid's time is the exact formula, checked against a fine numerical sum. The circle bowl is integrated in small fixed steps.
- The light layers each have one speed, taken at the layer's middle; the times shown are for a ball sliding on the bent ray.

## Sources

- G. Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze, Leiden, 1638 (Third Day).
- C. Huygens, Horologium Oscillatorium, Paris, 1673.
- Johann Bernoulli, "Problema novum ad cujus solutionem Mathematici invitantur", Acta Eruditorum, June 1696; solutions in Acta Eruditorum, May 1697.
- L. Euler, Methodus inveniendi lineas curvas maximi minimive proprietate gaudentes, Lausanne and Geneva, 1744.
- H. J. Sussmann and J. C. Willems, "300 years of optimal control: from the brachistochrone to the maximum principle", IEEE Control Systems Magazine 17 (1997).
- J. J. O'Connor and E. F. Robertson, "The brachistochrone problem", MacTutor History of Mathematics, University of St Andrews.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Bernoulli's 1696 challenge and the answers from Newton, Leibniz and others. Explain the simple version (a steep start wins) before the advanced one (Bernoulli's light ray and the calculus of variations). Use the key numbers: 1.19, 1.03 and 1.00 s, 1.003 s, 18%. Correct the mistakes, especially that the shortest path is fastest. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Draw your own.
