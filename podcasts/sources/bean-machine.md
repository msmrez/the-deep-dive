# The Bean Machine

## Episode facts

- **Game:** The Bean Machine, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/NyAfvSWmU4eBTHdtro4VtC
- **One-line idea:** Add up enough small random nudges and the same bell-shaped pile appears, almost whatever the nudges are. This is the central limit theorem.
- **Chapters:** 0 Origins, 1 The board, 2 Tilt, 3 Strange dice, 4 When it fails, 5 What it means.

## Where the idea came from

In 1733 Abraham de Moivre, a French Protestant living in London by tutoring mathematics and advising on games of chance, faced sums nobody could finish by hand. One example: the chance of getting between 450 and 550 heads in 1,000 coin tosses. Each term in that sum involves numbers hundreds of digits long. De Moivre found that the terms trace a smooth bell-shaped curve, and that the area under the curve gives the answer. He wrote it first as a Latin note, and the 1738 edition of his book The Doctrine of Chances printed it in English.

For decades it stayed a trick for coins. Around 1810 Pierre-Simon Laplace showed that the same curve describes the sum of many small independent errors of any kind. Astronomers came to call it the law of error.

Francis Galton, who studied how traits like height vary and pass down through families, wanted people to see why the curve appears. In the 1870s he had a board built where lead shot falls through rows of pins into slots. He named it the quincunx, after the pattern of the pins. Today it is often called a bean machine. He described it in his 1889 book Natural Inheritance. In 1901 Lyapunov proved the theorem under general conditions, and in 1920 George Pólya gave it the name it still has: the central limit theorem.

The timeline the game shows:

- **1733:** De Moivre's Latin note approximates coin-toss sums with a bell curve.
- **1810:** Laplace extends it to sums of many independent errors.
- **1870s:** Galton has a board of pins built: the quincunx.
- **1889:** Galton describes it in Natural Inheritance.
- **1901:** Lyapunov proves the theorem under general conditions.
- **1920:** Pólya calls it the central limit theorem.

## The idea, simply

Drop lots of beans through rows of pins and they pile up in a bell shape: tall in the middle, low at the edges. Each bean bounces left or right at every pin, like flipping a coin. Only a few paths end at the far edges, but lots of paths end near the middle, so the middle slots fill up fastest.

Mathematicians found this same bell whenever many small chance bumps are added together. Tip the board so beans go right more often and the pile slides to one side, but it is still a bell. Swap the coin for a strange, loaded die and add up many rolls, and the totals still pile up into a smooth bell once you add enough rolls.

There is a catch. The bell only appears if no single piece can be wildly huge. Some random things now and then throw out a giant value that swamps everything else, and then averaging more of them does not calm things down at all. And if the small bits multiply instead of add, the pile leans to one side with a long tail.

## The idea, properly

**The board.** Each bean hits one pin in every row and goes left or right, like a coin toss. To land in bin k after n rows, it must go right exactly k times. There are C(n, k) routes that do that, out of 2ⁿ routes in all. The middle bins have the most routes, so they fill fastest. In the game, brass marks show N·C(n,k)/2ⁿ, the count you should expect after N beans. With a few beans the pile is ragged. Pour a few thousand and the bars close in on the brass marks; by about 10,000 beans the largest miss is usually under one percentage point. The game also reports a chi-square statistic for the fit, which should come out near its number of degrees of freedom when the fit is good.

**The tilted board.** Now each bounce goes right with chance p. The pile slides sideways but keeps its bell shape. The game draws the normal curve with mean np and variance np(1−p), fitted by formula before any bean falls. With p pushed to 0.1 and only a few rows, the pile is squashed against the wall and lopsided. Add rows and the bell comes back. The curve is an approximation that improves as n grows, and it needs more rows the further p is from 1/2.

**Strange dice.** Replace the coin with a 12-sided die with faces 0 to 11, loaded however you like, roll it n times and add up the faces. The game shows 20,000 sums for each of n = 1, 2, 5 and 30. The fitted curves use only two numbers from the die: its mean and its variance, each multiplied by n. Everything else about the die's shape, the humps, the gaps, the lean, fades. By 30 rolls even a die with gaps gives a smooth bell.

**When it fails.** The theorem has a condition: each draw must have a finite variance. Divide one normal draw by another and you get the Cauchy distribution. Most of its draws are small, but the denominator sometimes lands near zero and throws out a huge value. The running average of normal draws settles on 0. The running average of Cauchy draws keeps getting knocked off course by single wild draws, however long you wait. The average of 100 Cauchy draws is exactly as spread out as a single draw. The game notes that real data with heavy tails, such as some insurance losses or market crashes, can behave like this: one event can outweigh thousands of ordinary ones.

**The theorem.** Add up many independent random pieces, none of which dominates, each with a finite variance, and the total is close to a normal curve. Only the mean and the variance of the pieces survive. That is why bells turn up wherever a quantity is a sum of many small causes: measurement errors (many small disturbances in the instrument, the air, the reader), heights (many genes and many years of food and health, each adding a little) and test scores (many questions, each a small win or loss). Multiply effects instead of adding them and the pile leans right with a long tail. Incomes and city sizes grow by percentages, so they look more like that.

### Key numbers

- **1733 and 1738:** de Moivre's bell-curve approximation and the English edition of The Doctrine of Chances.
- **450 to 550 heads in 1,000 tosses:** the kind of sum de Moivre could not finish by hand.
- **C(n, k) out of 2ⁿ:** the routes to bin k after n rows.
- **Mean np, variance np(1−p):** the bell for a tilted board.
- **20,000 sums at n = 1, 2, 5 and 30:** the strange-dice panels; by 30 rolls the bell is smooth.
- **100 Cauchy draws:** their average is as spread out as one draw.
- **20,000 draws and 4,000 averages:** the sizes of the runs in chapter 4.

## What you can try in the game

**Chapter 0, Origins.** Watch a wooden quincunx cabinet pour beans while the timeline runs from de Moivre to Pólya.

**Chapter 1, The board.** Set the rows of pins from 2 to 16 and the beans per second, or press "Pour 1,000". Watch the ragged early pile close in on the brass marks as thousands of beans land.

**Chapter 2, Tilt.** Move the chance of going right, p, from 0.05 to 0.95 and change the rows. Try p near 0.1 with few rows to see the squashed pile, then add rows to bring the bell back.

**Chapter 3, Strange dice.** Pick a die: Flat, Two humps, Lopsided, or draw your own by dragging its bars. Watch the four panels for 1, 2, 5 and 30 rolls wash the die's shape out.

**Chapter 4, When it fails.** Compare running averages of normal and Cauchy draws, then set the draws per average to 1, 10 or 100 and see the normal pile narrow while the Cauchy pile does not.

**Chapter 5, What it means.** Switch between Adding and Multiplying, and change the number of small effects from 1 to 40, to see a bell turn into a lopsided pile with a long tail.

## Common mistakes

- **"The bell needs coin tosses."** It does not. Laplace showed it describes sums of many small independent errors of any kind, and the strange dice in chapter 3 give a bell by 30 rolls whatever their shape.
- **"Averaging always calms things down."** Only when each piece has a finite variance. For the Cauchy distribution, the average of 100 draws is as spread out as a single draw.
- **"The normal curve is exact."** The theorem is about a limit. With finite n the curve is an approximation, best near the middle and worst far out in the tails, and it needs more rows when p is far from 1/2.
- **"Errors always average away."** Only independent ones do. Errors that share a cause, such as a miscalibrated scale, do not.
- **"Everything in nature is bell-shaped."** Things that grow by multiplying, like incomes and city sizes, lean to one side with a long tail. Mixed groups can break the bell too.
- **"Test scores are naturally normal."** Test scores are often scaled to look normal on purpose, so their shape is partly a design choice.

## What we don't know or simplified

- The theorem is about a limit. With finite n the curve is an approximation, best near the middle and worst far out in the tails.
- It assumes independent pieces. Errors that share a cause do not average away.
- Mixed groups can break the bell. Heights of adults look closest to normal within one sex and one population.
- Test scores are often scaled to look normal on purpose.
- The board in the game is idealised: every bounce is an exact coin toss, independent of the last. Galton's real pins and pellets were not so tidy.

The game closes with a line from Galton's Natural Inheritance (1889): "I know of scarcely anything so apt to impress the imagination as the wonderful form of cosmic order expressed by the 'Law of Frequency of Error.'"

## Sources

- Francis Galton, Natural Inheritance, Macmillan, London, 1889.
- Abraham de Moivre, The Doctrine of Chances, 2nd edition, London, 1738 (includes the 1733 approximation).
- Hans Fischer, A History of the Central Limit Theorem: From Classical to Modern Probability Theory, Springer, 2011.
- George Pólya, "Über den zentralen Grenzwertsatz der Wahrscheinlichkeitsrechnung und das Momentenproblem", Mathematische Zeitschrift, 1920.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with de Moivre's 1733 coin sums and Galton's quincunx. Explain the simple version (beans pile into a bell) before the advanced one (only mean and variance survive). Use the key numbers: C(n,k) out of 2ⁿ, 30 rolls, 100 Cauchy draws. Correct the mistakes, especially that averaging always calms things. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Strange dice.
