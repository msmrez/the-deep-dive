# Downhill

## Episode facts

- **Game:** Downhill, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/MScJaDgPgwr9bHGVigtpKe
- **One-line idea:** How machines learn by feeling the slope and rolling downhill, one step at a time.
- **Chapters:** 0 Origins, 1 In the fog, 2 Step size, 3 Fitting a line, 4 Bumpy ground, 5 What it means.

## Where the idea came from

In 1847 the French mathematician Augustin-Louis Cauchy published a short note in the Comptes rendus of the Paris Academy of Sciences. He wanted a general way to solve systems of equations, like the ones that turn up in astronomy, which were too tangled to untie by rearranging.

His trick was to fold all the equations into one number, the sum of their squares, which is zero exactly when every equation holds. Start from a guess, then move a little in the direction that makes that number fall fastest, and repeat. Today this is called steepest descent, or gradient descent.

The number to shrink already had a history. Legendre in 1805 and Gauss in 1809 tamed messy measurements, of the Earth's shape and of planetary orbits, by choosing the answer with the smallest sum of squared errors.

In 1951 Robbins and Monro showed how to aim at a target when every measurement is noisy, the root of stochastic gradient descent. Backpropagation, a fast way to get the slope for every setting of a neural network, was popularised in 1986. Training today's large networks still uses Cauchy's step.

The timeline the game shows:

- **1805:** Legendre publishes least squares: pick the answer with the smallest total of squared errors.
- **1809:** Gauss publishes his own account of least squares, used to work out planetary orbits.
- **1847:** Cauchy describes stepping in the direction of steepest descent to solve equations.
- **1951:** Robbins and Monro show how to home in on a target using only noisy measurements.
- **1970 and 1974:** Linnainmaa describes fast slope computation; Werbos proposes it for training networks.
- **1986:** Rumelhart, Hinton and Williams popularise backpropagation for neural networks.

## The idea, simply

Picture yourself on a hill in thick fog, trying to reach the bottom. You cannot see the valley, but you can feel which way the ground tilts under your feet, so you step downhill, feel again, and repeat. A mathematician wrote this plan down in 1847, and computers still use it to learn.

How far you move each time matters. Tiny steps get there, but slowly. Giant steps jump right over the valley and can land you higher than where you started.

To draw the best line through some dots, give every line a score for how badly it misses them. The scores make a landscape, and the best line sits at its lowest point. Rolling downhill on that landscape finds the line.

Real landscapes have many dips. A ball rolling downhill stops in whichever dip it reaches first, which may not be the deepest. Giving it a run-up or a little shaking sometimes carries it out of a shallow dip, and sometimes does not.

For a machine, learning often means turning many small knobs so that a score for its mistakes gets smaller. It feels which way each knob makes the score go down, nudges them all a little, and repeats.

## The idea, properly

**The rule.** The slope tells you how much the height changes per step to the right. A negative slope means the ground falls to the right. The rule turns the slope straight into a step: step = −η × slope, or new = old − η × slope. The minus sign sends you downhill. The number η (eta) is the learning rate. Steep ground gives a big step, gentle ground a small one, and at the bottom the step shrinks to nothing, so the walker slows down by itself. In machine learning the height is the error, often called the loss: how wrong the machine's answers are.

**Step size in two directions.** With two settings, the hill becomes a contour map. The game's bowl is height = x² + 4y², four times steeper up and down than side to side. Each step multiplies the distance from the bottom by 1 − 2η side to side and by 1 − 8η up and down. When a factor is negative the walker overshoots and zigzags. When it is bigger than 1 in size, every step lands further out: above η = 0.25 the walk blows up. The steepest direction sets the limit, and the gentlest direction sets the pace. That tension is why choosing the learning rate is a real chore, and why people often shrink it as training goes on.

**Fitting a line.** A line y = m·x + c has two knobs, the slope m and the crossing point c. Every line gets a score, the mean squared error: the average of the squared vertical gaps between the line and the dots. That is Legendre's and Gauss's least squares. Descent works out the slope of the error with respect to each knob and steps both downhill at once. For a straight line there is a textbook formula, and descent lands on the same line to six decimal places. But descent needs no formula, only the slope, which is why the same recipe can tune a model with millions of knobs where no formula exists. The valley here is long and narrow: changing m matters much more than changing c, so the walk races down the steep sides and then creeps along the floor.

**Bumpy ground.** On a map with several valleys, descent only goes down, so it stops at the bottom of whichever valley it starts in. The bottom of a valley that is not the deepest is a local minimum. Momentum keeps part of the previous step, like a heavy ball that keeps rolling: v = β·v − η·slope, then position = position + v, with β = 0.85 in the game. It can coast over small bumps, and it can also overshoot into a worse valley. Noise imitates stochastic gradient descent: real training measures the slope on a small random batch of examples, so each step is a little off. Neither trick guarantees the deepest valley.

**The recipe.** Write down one number that measures how wrong you are, the loss. Find its slope with respect to every knob; for neural networks, backpropagation does this efficiently. Step every knob against its slope, scaled by the learning rate, and repeat.

### Key numbers

- **1847:** Cauchy's note on steepest descent.
- **step = −η × slope:** the whole rule.
- **x² + 4y²:** the chapter 2 bowl, four times steeper one way.
- **η = 0.25:** above this, the walk on that bowl blows up.
- **Six decimal places:** how closely descent matches the textbook line.
- **β = 0.85, 48 balls, five valleys:** the momentum setting, the drop grid and the valleys A to E in chapter 4.

## What you can try in the game

**Chapter 0, Origins.** A hill in the fog: Cauchy's 1847 idea and the timeline from least squares to backpropagation.

**Chapter 1, In the fog.** Read the slope under the ball and step left or right with your own step size, trying to reach the bottom in as few steps as you can. Then set η and press "Let the rule walk", or try a new hillside.

**Chapter 2, Step size.** Click the contour map to move the start, then try the presets crawl 0.02, steady 0.10, fast 0.20, zigzag 0.24 and blow-up 0.26. Watch the height-after-each-step chart on a log scale.

**Chapter 3, Fitting a line.** Drag the round handles on the line and watch its ball move on the error map, or click the map to pick a line. Press "Roll downhill", or "Start from a bad line". The learning rate is fixed at 0.08 and the 14 dots come from a fixed seed.

**Chapter 4, Bumpy ground.** Click to drop a ball, choose Plain, Momentum or Noisy, and press "Drop 48 balls" to count which valleys they end in.

**Chapter 5, What it means.** Learning as walking downhill: the five-step summary and the small print.

## Common mistakes

- **"Bigger steps always get there faster."** Above a limit set by the steepest direction, every step lands further out and the walk blows up. On the chapter 2 bowl that limit is η = 0.25.
- **"Descent always finds the lowest point."** It finds a low point, not always the lowest. It stops in the valley it starts in.
- **"Momentum or noise guarantees the best answer."** They change which valley the ball reaches. Neither guarantees the deepest.
- **"You need a formula for the answer."** Descent only needs the slope. That is why it works where no formula exists.
- **"A low training error means the model works."** A low error on the training examples does not by itself mean the model works well on new examples.
- **"A two-knob picture shows how big networks behave."** Real networks have millions or billions of knobs, and a two-knob picture can mislead.

## What we don't know or simplified

- Every landscape has one or two knobs and is smooth, with slopes written out by hand. Real models have far more knobs, and their slopes come from backpropagation.
- The noise is a stand-in for mini-batch noise, made from seeded random numbers that fade to zero, not the real thing.
- The learning rate is kept fixed. Practical tools also shrink it over time or adapt it per knob.
- Why descent works as well as it does in huge networks is an active research topic.
- Nothing in the game shows how machines "think".

## Sources

- A.-L. Cauchy, "Méthode générale pour la résolution des systèmes d'équations simultanées", Comptes rendus de l'Académie des sciences 25 (1847).
- A.-M. Legendre, Nouvelles méthodes pour la détermination des orbites des comètes (1805), appendix on least squares.
- C. F. Gauss, Theoria motus corporum coelestium (1809).
- H. Robbins and S. Monro, "A stochastic approximation method", Annals of Mathematical Statistics 22 (1951).
- D. E. Rumelhart, G. E. Hinton and R. J. Williams, "Learning representations by back-propagating errors", Nature 323 (1986).
- I. Goodfellow, Y. Bengio and A. Courville, Deep Learning, MIT Press (2016), chapters 4 and 8.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Cauchy's 1847 note and the hill in the fog. Explain the simple version (feel the slope, step downhill, repeat) before the advanced one (learning rate, fitting a line, local minima). Use the key numbers: step = −η × slope, x² + 4y², η = 0.25. Correct the mistakes, especially that bigger steps are faster. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Step size.
