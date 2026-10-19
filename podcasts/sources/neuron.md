# One Neuron

## Episode facts

- **Game:** One Neuron, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/PGroirWTwUzmndeQhALQnx
- **One-line idea:** Weighted votes, a threshold and one simple rule: watch a perceptron learn to draw a line, and find the puzzle it can never solve.
- **Chapters:** 0 Origins, 1 Weighted votes, 2 The learning rule, 3 Convergence, 4 XOR, 5 Two layers, 6 What it means.

## Where the idea came from

In 1943 the neurophysiologist Warren McCulloch and the logician Walter Pitts described an idealised nerve cell: it adds up signals from its inputs and fires if the total passes a threshold. Networks of such units could compute logic, but a person had to set every connection by hand.

In 1949 the psychologist Donald Hebb proposed that learning happens when the connection between two cells that are active together grows stronger. That was a theory about brains, not a machine.

Frank Rosenblatt, a psychologist at the Cornell Aeronautical Laboratory in Buffalo, New York, brought the threads together. His 1957 report and 1958 paper described the perceptron, a unit whose connection strengths change by themselves whenever it answers wrongly. In July 1958 the US Navy, which funded the work, showed it to reporters, running as a program on an IBM 704 computer. The New York Times wrote that the Navy expected it to be "the embryo of an electronic computer" that would "walk, talk, see, write, reproduce itself and be conscious of its existence".

Rosenblatt's group then built the Mark I Perceptron in hardware. Its eye was a 20 × 20 grid of photocells, and its adjustable weights were dials turned by electric motors.

The timeline the game shows:

- **1943:** McCulloch and Pitts describe a nerve cell as a threshold unit.
- **1949:** Hebb proposes that connections strengthen with use.
- **1958:** Rosenblatt publishes the perceptron; the Navy demonstrates it to the press.
- **1962:** Albert Novikoff proves the learning rule always finishes when a line exists.
- **1969:** Marvin Minsky and Seymour Papert publish Perceptrons, mapping what one layer cannot do.
- **1986:** David Rumelhart, Geoffrey Hinton and Ronald Williams popularise backpropagation for many layers.

## The idea, simply

Your brain is made of tiny cells that pass signals to each other. Scientists built a very simple copy of one such cell as a machine. It could learn from its mistakes, a bit like a child who gets better at sorting toys each time someone says "not that box".

Picture a judge who listens to two voters. Each voter's opinion counts for a little or a lot, for or against, and the judge adds it all up and says "yes" if the total is above zero. The machine starts with no opinion at all. It looks at the dots one by one. When it gets one wrong, it shifts its line a little toward fixing that dot and moves on. When it gets one right, it changes nothing.

If some straight line can split the two colours, the machine is sure to find one. But put amber dots in two opposite corners and blue dots in the other two, and no single straight line can split them. The machine keeps moving its line round and round and never finishes. Use two judges who each draw their own line, plus a third who says yes if either of them does, and together they solve the corners puzzle.

## The idea, properly

**Weighted votes.** Each dot has two inputs, its position x and y. The neuron multiplies each by a weight and adds a bias: score = w₁·x + w₂·y + b. If the score is above zero the neuron answers amber (+1); otherwise blue (−1). The dots where the score is exactly zero form a straight line, the decision boundary. The two weights set its tilt and the bias slides it. Doubling all three numbers leaves the line where it is.

**Rosenblatt's rule.** Write the correct answer for a dot as t = +1 or −1. The neuron starts with every weight at zero and visits the dots in a fixed order. If t·score > 0, the answer is right: do nothing. Otherwise it is a mistake: w₁ += t·x, w₂ += t·y, b += t. That update raises the dot's own t·score by x² + y² + 1, which is always positive. So the line always moves toward the dot it just got wrong, though one jump may not be enough, and it can push another dot to the wrong side. One full pass through the dots is an epoch; training stops after an epoch with no mistakes. This is the textbook form. Rosenblatt's machines put a layer of fixed, randomly wired units between the photocells and the learning unit, and he studied several variants of the update.

**Convergence.** Treat each dot as the arrow (x, y, 1), and let R be the longest such arrow. Suppose some weight vector of length 1 puts every dot on its correct side with a score of at least γ, the margin. Novikoff proved in 1962 that the perceptron then makes at most (R/γ)² updates, in any order. The idea: each update adds at least γ along the good direction, so after k updates that is at least kγ, while the length of the weights grows at most to R√k. Since kγ ≤ R√k, k ≤ (R/γ)². The wider the gap, the lower the ceiling. The bound counts updates, not passes, and real runs usually land far below it. The perceptron stops at the first line that works, which is often close to some dots; later methods look for the line with the widest gap.

**XOR.** Exclusive or is amber when exactly one of "x is positive" and "y is positive" is true. With corners at ±½, the two amber corners have scores that add up to 2b, and so do the two blue corners. Amber needs both above zero, so 2b > 0; blue needs both at or below zero, so 2b ≤ 0. Both cannot hold. The best any line can do is 3 of 4. Starting from zero, the four updates in each pass cancel out exactly, so the same four lines repeat for ever.

**The book and the winter.** In 1969 Minsky and Papert published Perceptrons, a careful mathematical study of what single-layer perceptrons can compute. They showed that some properties of a picture, such as parity and whether a shape is connected, cannot be computed by perceptrons whose units each see only a small part of the picture. XOR is the smallest case of parity. They doubted that adding layers would help much, while noting it was an open question. Funding and interest in neural-network research fell during the 1970s, and the book is often blamed. Historians disagree about how much it caused. Other factors included early overpromising, the lack of a training method for several layers, Rosenblatt's death in 1971, and wider pressure on research budgets.

**Two layers.** Three neurons of the same kind, with weights set by hand: Unit A fires when x − y − t > 0, Unit B fires when y − x − t > 0, and the output fires when A + B − 0.5 > 0, that is, when A or B fires. Every threshold t between 0 and 1 gets all four corners right. Rosenblatt's rule says how to fix the output unit, but not how much blame each hidden unit deserves. Backpropagation replaces the step with a smooth curve and uses the chain rule of calculus to pass the error back through the layers. Rumelhart, Hinton and Williams made it widely known in 1986; its roots include Seppo Linnainmaa's 1970 method for computing derivatives and Paul Werbos's 1974 thesis. Multi-layer networks removed the one-layer limit, at the cost of a guarantee: gradient training has no simple promise like Novikoff's.

### Key numbers

- **score = w₁·x + w₂·y + b:** the whole neuron; the lamp lights above zero.
- **w ← w + t·(x, y, 1):** the learning rule, applied only on mistakes.
- **(R/γ)²:** Novikoff's ceiling on updates when a line with a gap exists.
- **3 of 4:** the best any single line does on XOR; two layers get 4 of 4.
- **20 × 20:** the Mark I Perceptron's grid of photocells.
- **1,000 passes:** where the game gives up training.
- **1943, 1958, 1962, 1969, 1986:** McCulloch–Pitts, Rosenblatt, Novikoff, Minsky–Papert, backpropagation.

## What you can try in the game

**Chapter 0, Origins.** Read how the perceptron joined McCulloch and Pitts with Hebb, and the timeline to 1986.

**Chapter 1, Weighted votes.** Move the sliders for the weight on x, the weight on y, and the bias until every amber dot gets a yes and every blue dot a no. Tap to add dots of either colour; a red ring marks a dot on the wrong side.

**Chapter 2, The learning rule.** Press "Check next point" to step through the rule one dot at a time, or "Run" and "Finish" to watch the line settle.

**Chapter 3, Convergence.** Set the number of points and the empty gap around the hidden line, and compare the real number of updates with the (R/γ)² ceiling. Shrink the gap and watch the ceiling climb.

**Chapter 4, XOR.** Run the rule on the four corners, even for 1,000 passes, and watch it cycle for ever.

**Chapter 5, Two layers.** Move the hidden threshold and show Unit A or Unit B to see two lines fence off a stripe.

**Chapter 6, What it means.** Revisit the five ledgers, from weighted votes to two layers.

## Common mistakes

- **"An artificial neuron works like a real neuron."** Real neurons spike, adapt and interact chemically. A weighted sum is a cartoon of them.
- **"The perceptron changes its weights all the time."** Right answers change nothing. It updates only after a mistake.
- **"One update always fixes the mistake."** The line moves toward the wrong dot, but one jump may not be enough, and it can push another dot to the wrong side.
- **"The perceptron might never finish even when a line exists."** Novikoff proved it finishes in at most (R/γ)² updates when a line with a gap exists.
- **"Minsky and Papert alone caused the AI winter."** The book is often blamed, but historians disagree. Overpromising, no training method for several layers, Rosenblatt's death and budget pressure also played parts.
- **"Adding layers fixes everything for free."** Two layers solve XOR, but training them needed backpropagation, and gradient training has no simple guarantee like Novikoff's.

## What we don't know or simplified

- Inputs are two numbers, answers are ±1, the step size is 1, and training starts from zero and visits the dots in the order you placed them.
- The margin γ in chapter 3 comes from a search, so the ceiling shown is valid but may be looser than the best possible.
- Rosenblatt's perceptrons had a fixed random layer before the learning unit; the game shows the learning unit alone.
- The two-layer network is set by hand, not trained.
- Real neurons spike, adapt and interact chemically.
- The game shows nothing about how today's very large networks behave at their scale.

## Sources

- McCulloch, W. S. & Pitts, W. (1943). A logical calculus of the ideas immanent in nervous activity. Bulletin of Mathematical Biophysics 5, 115–133.
- Hebb, D. O. (1949). The Organization of Behavior. Wiley.
- Rosenblatt, F. (1957). The Perceptron: a perceiving and recognizing automaton. Report 85-460-1, Cornell Aeronautical Laboratory.
- Rosenblatt, F. (1958). The perceptron: a probabilistic model for information storage and organization in the brain. Psychological Review 65(6), 386–408.
- "New Navy device learns by doing." The New York Times, July 1958.
- Rosenblatt, F. (1962). Principles of Neurodynamics. Spartan Books.
- Novikoff, A. B. J. (1962). On convergence proofs on perceptrons. Symposium on the Mathematical Theory of Automata, Polytechnic Institute of Brooklyn.
- Minsky, M. & Papert, S. (1969). Perceptrons: An Introduction to Computational Geometry. MIT Press.
- Linnainmaa, S. (1970). Master's thesis, University of Helsinki, on the rounding error of algorithms (reverse-mode differentiation).
- Werbos, P. (1974). Beyond Regression. PhD thesis, Harvard University.
- Rumelhart, D. E., Hinton, G. E. & Williams, R. J. (1986). Learning representations by back-propagating errors. Nature 323, 533–536.
- Olazaran, M. (1996). A sociological study of the official history of the perceptrons controversy. Social Studies of Science 26(3), 611–659.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with McCulloch and Pitts in 1943 and the Navy's 1958 perceptron demonstration. Explain the simple version (a judge weighing votes, learning from mistakes) before the advanced one (Novikoff's bound and XOR). Use the key numbers: (R/γ)², 3 of 4, 4 of 4, 20 × 20. Correct the mistakes. Give no verdicts on what caused the AI winter. Close by inviting listeners to open the game and try chapter 4, XOR.
