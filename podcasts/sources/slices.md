# Slices of Area

## Episode facts

- **Game:** Slices of Area, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/JzX4ZNKdtgaKwK6U1trnaS
- **One-line idea:** Cut the space under a curve into thinner and thinner strips, add them up, and watch the answer settle on one number.
- **Chapters:** 0 Origins, 1 Archimedes' parabola, 2 Strips, 3 Distance from speed, 4 The fundamental theorem, 5 What it means.

## Where the idea came from

Greek geometers could measure any straight-sided shape by cutting it into triangles. Curved shapes were the trouble: how much space is under the arc of a parabola?

In the 4th century BC, Eudoxus of Cnidus found a way in. Fill the curved shape with straight-sided pieces, then keep adding smaller pieces in the gaps until what is left is smaller than any amount you care to name. Later named the method of exhaustion, it reached exact answers without ever speaking of infinitely many pieces, which Zeno's paradoxes had made suspect.

In the 3rd century BC, Archimedes used it on a parabola in Quadrature of the Parabola. Each layer of triangles adds a quarter of the layer before, and the total is exactly 4/3 of the first triangle. How he first guessed such answers, by balancing imagined slices on a lever, was in a work called The Method, lost for centuries. In 1906 J. L. Heiberg read it under a prayer book written over it, a palimpsest.

Cavalieri, in 1635, treated areas as stacks of lines. Newton and Leibniz, separately, found that adding slices undoes finding slopes; Leibniz wrote ∫, a long S for summa, in a 1675 manuscript. Riemann defined the integral by strip sums in 1854, printed in 1868, and Lebesgue widened it in 1902.

The timeline the game shows:

- **4th century BC:** Eudoxus of Cnidus proves results about curved shapes by filling them with ever smaller pieces.
- **3rd century BC:** Archimedes proves a parabolic segment is 4/3 of its inscribed triangle.
- **1635:** Cavalieri publishes Geometria indivisibilibus, treating areas as stacks of lines.
- **1675:** Leibniz writes the long S, ∫, for a sum, in a manuscript.
- **1854:** Riemann defines the integral as a limit of strip sums (printed in 1868).
- **1906:** Heiberg reads Archimedes' lost Method in a palimpsest.

## The idea, simply

Shapes with straight sides are easy to measure: cut them into triangles. Curvy shapes are hard. Long ago, people filled a curvy shape with smaller and smaller pieces until the gaps were too tiny to matter, and added the pieces up.

Today we cut the space under a curve into tall thin rectangles and add up their areas. Each rectangle sticks out a little or falls a little short. Use more, thinner rectangles and those little mistakes shrink, so the total gets closer to the true area.

If you drive at 10 metres a second for 3 seconds, you go 30 metres: a rectangle 3 wide and 10 tall. When your speed keeps changing, cut the trip into short moments, do that sum for each, and add. That is the area under the speed graph. Whenever something builds up at a changing rate, like water from a tap or distance from speed, the total is the area under the rate's graph.

## The idea, properly

**Archimedes' parabola.** The curved region is cut off from a parabola by a straight chord. The first triangle uses the chord as its base, with its top where the curve is farthest from the chord; in the game it has area 1. Each gap between the triangle and the curve is a smaller parabolic segment of the same kind, so it gets its own triangle. Archimedes proved the two new triangles together have one quarter of the area of the one they sit on. So the layers add up as 1 + 1/4 + 1/16 + …. He never added infinitely many terms. He showed the total can be neither more nor less than 4/3: if you assume it is less, enough layers would exceed it; if you assume more, the leftover gaps would eventually be too small to make up the difference. That double argument is the method of exhaustion. The game uses the curve y = 1 − x² and the chord from −1 to 1, so the exact area is 4/3.

**Strips.** Split the interval into n strips of equal width. Each strip's height is the curve's height at one point in it: the left edge, the right edge or the middle. Add width × height for every strip. This is a Riemann sum. With the left or right edge, doubling n roughly halves the error: it shrinks like 1/n. With the middle, doubling n cuts the error by about four: it shrinks like 1/n². In each strip the midpoint's overshoot on one side nearly cancels its shortfall on the other. The integral is the number all these sums approach as the strips get thinner, whichever point you use in each strip. Riemann made that the definition in 1854. The game's exact values: the integral of x² from 0 to 2 is 8/3; of sin x from 0 to π/2 is 1; of eˣ from 0 to 1 is e − 1.

**Distance from speed.** Over a short slice of time the speed hardly changes, so distance in that slice is close to speed × time, a thin rectangle. The shaded area under the speed graph up to any moment equals how far the car is from where it started. Speed below zero means driving backwards: that area counts as negative, and the car rolls back toward the start.

**The fundamental theorem.** Let A(x) be the area under a curve f from the left edge up to x, counting area below the axis as negative. Move x a tiny step h to the right and A grows by one thin strip, about f(x) × h. So the slope of A at x, the change divided by the step, is f(x). That is the fundamental theorem of calculus: the slope of the accumulated area is the original curve. Turned around, to find an area you can look for a function whose slope is f, and subtract its values at the two ends. Newton and Leibniz each found this link in the 17th century, and it joined the problem of areas to the problem of slopes. The game measures the slope of A with a strip of width 0.001 and compares it with f(x).

**Where it is used.** Distance from speed, and speed from acceleration. Water in a tank from the flow rate, energy used from power. In probability, the chance of a range of outcomes is the area under a density curve over that range. In medicine, the area under a drug's concentration curve, called AUC, measures how much of the drug the body was exposed to. Volumes, centres of mass and work come from adding slices of solids.

### Key numbers

- **4/3:** the parabolic segment's area as a multiple of its first triangle.
- **1/4 and 1 + 1/4 + 1/16 + …:** each new layer of triangles, and the series of layers.
- **1/n and 1/n²:** how the error shrinks for edge rules and for the midpoint rule.
- **8/3, 1 and e − 1:** the exact areas in chapter 2.
- **10 metres a second for 3 seconds:** 30 metres, a rectangle under the speed graph.
- **0.001:** the strip width the game uses to measure the slope of the running area.
- **1675, 1854 and 1902:** Leibniz's ∫, Riemann's definition and Lebesgue's integral.

## What you can try in the game

**Chapter 0, Origins.** Follow the timeline from Eudoxus and Archimedes to Riemann and the palimpsest.

**Chapter 1, Archimedes' parabola.** Add triangle layers one at a time, or press Play, and watch the total close in on 4/3 while the readout checks each layer against the quarter rule.

**Chapter 2, Strips.** Choose x², sin x or eˣ, take each strip's height from the left, middle or right, and change the number of strips. Tap a value of n in the table to draw it, and compare how fast the errors shrink.

**Chapter 3, Distance from speed.** Drag the points on the speed graph or try steady, speed up, or stop and reverse, then press Drive. Show the strips to see the thin rectangles.

**Chapter 4, The fundamental theorem.** Pick sin x, x − 2 or x(4 − x) and sweep x across. Watch the running area grow fastest where the curve is tallest and shrink where it dips below the line.

**Chapter 5, What it means.** Read where integrals turn up, from distance and water tanks to probability and drug exposure.

## Common mistakes

- **"Archimedes added up infinitely many triangles."** He never did. He showed the total could be neither more nor less than 4/3, the double argument of the method of exhaustion.
- **"Any strip rule is as good as any other."** For smooth curves, edge rules shrink the error like 1/n, but the midpoint rule like 1/n², because its overshoot and shortfall nearly cancel.
- **"Area is always positive."** In the game, area below the axis counts as negative, and backwards driving rolls the car back toward the start.
- **"Areas and slopes are separate problems."** The fundamental theorem joins them: the slope of the accumulated area is the original curve.
- **"Riemann's integral works for every function."** It fails for some very jagged functions; Lebesgue's 1902 integral handles more of them.

## What we don't know or simplified

- The game uses coordinates and algebra. Archimedes worked with pure geometry and proportions, without equations for curves.
- All curves are smooth, where every strip rule converges. Lebesgue's integral handles more jagged functions by slicing the range of values instead of the axis.
- The error rates 1/n and 1/n² hold for smooth curves. Some curves are luckier, for example when the errors at the two ends cancel.
- Computers add in floating point, so sums with millions of strips pick up tiny rounding errors.
- The speed graph joins your points with straight lines, so its area is computed exactly from trapezoids. Real cars change speed smoothly; the idea is the same.
- The curves in chapter 5 are made-up shapes to show the idea.

## Sources

- T. L. Heath (ed.), The Works of Archimedes (1897), with Quadrature of the Parabola; and The Method of Archimedes (1912).
- R. Netz and W. Noel, The Archimedes Codex (2007).
- B. Cavalieri, Geometria indivisibilibus continuorum (1635).
- B. Riemann, "Über die Darstellbarkeit einer Function durch eine trigonometrische Reihe" (1854, published 1868).
- H. Lebesgue, "Intégrale, longueur, aire" (thesis, 1902).
- F. Cajori, A History of Mathematical Notations (1928–29), on Leibniz's ∫.
- C. H. Edwards, The Historical Development of the Calculus (1979).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Eudoxus, Archimedes' parabola and the Method found in a palimpsest in 1906. Explain the simple version (add thin strips) before the advanced one (Riemann sums, error rates, the fundamental theorem). Use the key numbers: 4/3, 1/4 per layer, 1/n and 1/n². Correct the mistakes. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Strips.
