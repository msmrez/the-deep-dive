# The Zoom

## Episode facts

- **Game:** The Zoom, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/SaZRVPLhFmfbeUPsYcdSkn
- **One-line idea:** Zoom in on a curve until it turns straight. The steepness of that line is the derivative.
- **Chapters:** 0 Origins, 1 Zoom until straight, 2 Secant to tangent, 3 Curves that never straighten, 4 The slope curve, 5 What it means.

## Where the idea came from

In the 1630s Pierre de Fermat, a lawyer in Toulouse, wanted the highest point of a curve and the line that just touches it. His trick, now called adequality, compared the curve at x and at x plus a small amount E, divided by E, and then dropped the terms that still held E. Before this, tangents were found one curve at a time with Greek geometry. Isaac Barrow at Cambridge found tangents with a similar small triangle, printed in his Lectiones Geometricae (1670).

In 1665–66 Isaac Newton worked out his method of fluxions, the rates at which quantities flow. His full account appeared only in 1736, after his death. Gottfried Wilhelm Leibniz published his own version, with the dx notation still used, in 1684. A bitter fight over who came first followed; historians now credit both as independent.

In 1734 the philosopher George Berkeley mocked the vanishing amounts as "ghosts of departed quantities". The repair came in the nineteenth century: Augustin-Louis Cauchy (1821) built calculus on limits, and Karl Weierstrass gave limits the epsilon-delta form used today. In 1872 Weierstrass showed a continuous curve with no tangent anywhere.

The timeline the game shows:

- **1630s:** Fermat's method for maxima and tangents circulates in letters.
- **1665–66:** Newton works out his method of fluxions.
- **1684:** Leibniz publishes "Nova Methodus" in Acta Eruditorum.
- **1734:** Berkeley's The Analyst attacks vanishing quantities.
- **1821:** Cauchy's Cours d'analyse builds on limits.
- **1872:** Weierstrass presents a curve with no tangent anywhere.

## The idea, simply

Almost 400 years ago, people wanted to know how steep a curve is at one single spot, like the slope of a hill right under your feet. They imagined taking a tiny step along it and then letting the step shrink to nothing. That idea became calculus, and it took about two hundred years to explain properly why it works.

Look at a bendy line through a magnifying glass and keep zooming. The bend gets smaller and smaller until you see a plain straight line. How steep that line is tells you how fast the curve is climbing at that spot. Or pick two points on the curve and join them with a ruler. Slide the second point closer and closer to the first. The ruler's tilt settles on one number, which is the steepness right at the first point.

Some curves never turn straight. A V shape keeps its sharp corner however close you look. Weierstrass's curve is stranger still: every time you zoom in, new wiggles appear, so there is no steepness to read at any point.

A derivative turns "how fast is this changing right now?" into a number. For a falling ball, the distance curve gets steeper and steeper, and its slope curve is the ball's speed.

## The idea, properly

**Zoom until straight.** Pick a curve and a point and zoom, with both axes always at the same scale so a slope of 1 really looks like 45°. Each time you zoom in ten times, the gap between the curve and a straight chord across the window shrinks about ten times more than the window does. For a smooth curve the gap is close to |f″(x)|·w²/8 for a window of width w, so measured against the window it goes like w and vanishes. A smooth curve never becomes an exact line. Zooming makes the gap smaller than anything you choose, which is what "in the limit" means.

The slopes you read off match the formulas (x²)′ = 2x, (sin x)′ = cos x and (eˣ)′ = eˣ, which is why eˣ's slope always equals its height.

**Secant to tangent.** A secant, or chord, through P = (a, f(a)) and Q = (a + h, f(a + h)) has slope (f(a + h) − f(a))/h. You cannot set h to zero, because the division would be 0/0. Instead shrink h, and the slope agrees with the tangent to more and more digits. The number it closes in on is the derivative f′(a). For x² the gap is exactly h, since ((a + h)² − a²)/h = 2a + h. That is Fermat's adequality written as a limit. The limit idea answered Berkeley's complaint: nothing has to be "infinitely small", only as small as you like.

**Rounding.** Computers round numbers. Below about h = 0.00000001 (10⁻⁸), rounding errors start to grow, and near 10⁻¹⁵ they swamp the answer. The game's table stops at 0.000001.

**Where it fails: the corner.** The graph of |x| at 0 looks the same at every zoom: a V. From the left the slope is −1, from the right +1. The two one-sided limits disagree, so there is no derivative at 0. Move away from 0 and the curve is straight at once.

**Where it fails: the monster.** In 1872 Weierstrass presented to the Berlin Academy a function that is continuous everywhere and has a derivative nowhere: W(x) = Σ aⁿ cos(bⁿπx). The game uses a = 1/2 and b = 13, which meets his condition that b is odd and ab > 1 + 3π/2. Each term adds wiggles 13 times narrower and half as tall. Zoom in and fresh wiggles keep appearing, so chord slopes jump about and grow instead of settling. Before this, many mathematicians assumed a continuous curve must be smooth at most points. Some called such functions monsters. Today rough curves like this are used to model coastlines and noisy signals. Continuity does not guarantee a derivative.

**The slope curve and rates.** Record the slope at every point and you draw a second curve. For x² it is the straight line 2x. For sin x it is cos x, the same wave shifted a quarter turn. For eˣ the slope curve is the curve itself. A ball dropped from rest falls about 4.9t² metres in t seconds. The slope of that curve is its speed, 9.8t m/s: a straight line, because gravity adds the same speed every second. Newton called a quantity's rate of change its fluxion; Leibniz wrote it ds/dt. The derivative of position is speed and the derivative of speed is acceleration. That is how Newton's laws of motion are written today.

### Key numbers

- **(f(a + h) − f(a))/h as h → 0:** the derivative as a limit of chord slopes.
- **2x, cos x, eˣ:** the slopes of x², sin x and eˣ.
- **2a + h:** the chord slope of x², exactly h away from the tangent.
- **−1 and +1:** the two sides of the corner in |x| at 0.
- **a = 1/2, b = 13, 12 terms, ×10⁸:** the game's Weierstrass curve and its deepest zoom.
- **9.8t m/s:** a falling ball's speed, the slope of 4.9t².

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Fermat in the 1630s to Weierstrass in 1872.

**Chapter 1, Zoom until straight.** Choose x², sin x or eˣ, set the point and zoom in ×10 at a time until the red gap bar falls under half a pixel. Try the challenges: make x² look straight at x = 1, find a flat spot on x², find where sin x has slope −1, and compare eˣ's slope with its height.

**Chapter 2, Secant to tangent.** Set the point a and shrink the gap h by ten each time, and watch the table of chord slopes close in on the tangent. Turn on Zoom with h to link it to chapter 1.

**Chapter 3, Curves that never straighten.** Zoom into |x| at 0 and see the V stay a V. Switch to Weierstrass's curve and watch new wiggles and jumping slopes at every zoom.

**Chapter 4, The slope curve.** Drag across, use the slider or press Sweep to trace the slope curve for x², sin x, eˣ or the falling ball, then show the true slope curve to check.

**Chapter 5, What it means.** A summary of the four lessons.

## Common mistakes

- **"You find the slope by setting h to zero."** That gives 0/0. The derivative is the number the slopes close in on as h shrinks.
- **"Calculus needs infinitely small quantities."** The limit idea needs nothing infinitely small, only as small as you like. This answered Berkeley.
- **"Zoom far enough and a curve becomes exactly straight."** It never does; the gap only becomes smaller than anything you choose.
- **"A continuous curve must have a slope."** A corner breaks it at a point; Weierstrass's function breaks it everywhere.
- **"Smaller h on a computer is always better."** Below about 10⁻⁸, rounding errors start to grow, and near 10⁻¹⁵ they swamp the answer.
- **"Newton alone invented calculus."** Historians credit Newton and Leibniz as independent, and many others worked on tangents.

## What we don't know or simplified

- "Looks straight" means the gap from a chord is under half a pixel; the maths needs the gap to shrink faster than the window, without end.
- Slopes are computed with floating-point numbers, using a tiny symmetric gap in chapter 4.
- The Weierstrass curve is a sum of 12 terms, and the zoom is capped at ×10⁸. The missing terms are thinner than a pixel but would add a few percent of extra jitter to the height. Its vertical scale is squeezed to fit.
- The falling ball has no air resistance and uses g = 9.8 m/s².
- The history is compressed: many others, including Descartes, Wallis and Huygens, worked on tangents in the same decades.

## Sources

- P. de Fermat, method of maxima and minima (circulated in the 1630s), in Œuvres de Fermat, ed. P. Tannery and C. Henry.
- I. Barrow, Lectiones Geometricae, 1670.
- G. W. Leibniz, "Nova methodus pro maximis et minimis…", Acta Eruditorum, 1684.
- I. Newton, The Method of Fluxions and Infinite Series, 1736 (written about 1671).
- G. Berkeley, The Analyst, 1734.
- A.-L. Cauchy, Cours d'analyse, 1821.
- K. Weierstrass, address to the Royal Prussian Academy of Sciences, 18 July 1872; first printed by P. du Bois-Reymond, 1875.
- C. B. Boyer, The History of the Calculus and Its Conceptual Development, Dover, 1959.
- J. V. Grabiner, The Origins of Cauchy's Rigorous Calculus, MIT Press, 1981.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Fermat, Newton, Leibniz and Berkeley's "ghosts of departed quantities". Explain the simple version (zoom until a curve looks straight) before the advanced one (limits of chord slopes). Use the key numbers: 2x, h shrinking, −1 and +1 at a corner, 9.8t. Correct the mistakes. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Curves that never straighten.
