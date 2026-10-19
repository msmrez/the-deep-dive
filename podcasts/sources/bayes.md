# The Positive Test

## Episode facts

- **Game:** The Positive Test, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/3CoyEVnAEBA21r8HSfP78S
- **One-line idea:** A good test, a rare condition, and what a positive result actually tells you. Bayes' theorem, worked out on a crowd of people.
- **Chapters:** 0 Origins, 1 You tested positive, 2 Turn the dials, 3 Test again, 4 Where it bites, 5 What it means.

## Where the idea came from

In the 1750s Thomas Bayes, a Presbyterian minister in Tunbridge Wells, England, worked on a question that ran backwards. Probability then ran forwards: from a known cause, how likely is each outcome? Bayes asked the reverse. Seeing only outcomes, what can you say about the cause?

He imagined a ball resting at an unknown spot on a level table, and asked what counting later balls that land to its left or right tells you about where the first ball lies. He died in 1761 without publishing. His friend Richard Price found the essay, edited it, and presented it to the Royal Society, which published it in 1763.

In 1774 Pierre-Simon Laplace reached the same idea independently, and his 1812 Théorie analytique des probabilités generalised it. In the 1940s Alan Turing and colleagues at Bletchley Park used it to weigh evidence about Enigma settings.

The method needs a starting belief before any evidence arrives. In the 20th century, statisticians such as Ronald Fisher and Jerzy Neyman rejected that as too subjective for science. It kept proving useful in practice.

Then came the question this game is built on. In 1978 Casscells, Schoenberger and Graboys put a base-rate question to staff and students at Harvard Medical School, and most got it wrong. In 1995 Gerd Gigerenzer and Ulrich Hoffrage showed that counting people, rather than juggling percentages, makes such questions far easier.

The timeline the game shows:

- **1763:** Richard Price presents Bayes's essay to the Royal Society, two years after Bayes's death.
- **1774:** Laplace reaches the same idea independently; his 1812 book generalises it.
- **1940s:** Turing and colleagues at Bletchley Park use it to weigh evidence about Enigma settings.
- **1978:** Casscells, Schoenberger and Graboys put a base-rate question to Harvard Medical School staff and students. Most get it wrong.
- **1995:** Gigerenzer and Hoffrage show that counting people, not percentages, makes such questions far easier.

## The idea, simply

Usually we know the cause and guess what will happen. Bayes asked the opposite: when you only see what happened, what can you say about the cause? His answer is a recipe for changing your mind as new clues arrive.

Say you take a test for a rare illness and it says yes. Before you worry, imagine a crowd of 1,000 people who all took the same test. Only a few of them have the illness. The test catches most of those, but it also gives false alarms to some of the many healthy people. Because the healthy people vastly outnumber the sick ones, the false alarms can outnumber the true ones.

So the real question is: of everyone who tested positive, what share really has it? That share is your chance. Working it out is all Bayes' rule does.

## The idea, properly

**The setup in chapter 1.** The condition affects 1 in 100 people. If you have it, the test says positive 90% of the time; this is the sensitivity. If you don't have it, the test still says positive 9% of the time; this is the false-positive rate.

**Counting the crowd.** Of 1,000 people, 10 have the condition. The test flags 9 of them. Of the 990 who don't have it, the test flags 89. That makes 98 positives, and only 9 of them really have it. So a positive means about 9 out of 98, roughly 9.2%. The test is good. The condition is rare, so 990 healthy people produce more false alarms (89) than the 10 sick people produce true ones (9). The positive still told you something: your chance went from 1% to about 9%.

**The base rate.** How common the condition is, before any test, is called the base rate. When the condition is rare, more of the positives are false alarms. When it is common, a positive is much more likely to be right. For any given test, there is a base rate at which a positive means a 50:50 chance. Below it, a positive is more likely a false alarm.

**Testing again, and odds.** A second test starts from where the first left you. It is easiest in odds. A positive multiplies the odds by the sensitivity divided by the false-positive rate: 90 ÷ 9 = 10. A negative multiplies them by 10 ÷ 91, about 0.11. Starting from odds of 1 to 99, two independent positives multiply the odds by 10 twice, which brings the chance to about one half. A positive then a negative brings it back down near the start. You can do this step by step, or all at once from the base rate. This only works if the two tests make their mistakes independently. Repeating a test that fails for a fixed reason tells you much less than the arithmetic says.

**The formula.** H is the hypothesis (you have it). E is the evidence (a positive test). The bar "|" reads "given". Bayes' theorem says P(H | E) = P(E | H) × P(H) ÷ P(E). With chapter 1's numbers: 0.9 × 0.01 ÷ 0.0981 ≈ 0.092. In odds form: odds after = odds before × P(E | H) ÷ P(E | not H).

**The square.** Chapter 5 draws everyone as a square of area 1, using round numbers so every slice is visible: P(H) = 25%, P(E | H) = 80%, P(E | not H) = 20%. The true positives have area 0.8 × 0.25 = 0.20. The false alarms have area 0.2 × 0.75 = 0.15. Everyone who tests positive is 0.20 + 0.15 = 0.35. Your chance is the true-positive piece's share: 0.20 ÷ 0.35 ≈ 0.571.

**Natural frequencies.** Counting people instead of juggling percentages is the "natural frequency" approach studied by Gigerenzer and Hoffrage. It is the same theorem with the arithmetic done on a crowd.

### Key numbers

- **1 in 100, 90%, 9%:** the base rate, sensitivity and false-positive rate in chapter 1.
- **10, 9, 89, 98:** of 1,000 people, those with it, true positives, false positives and all positives.
- **About 9.2%:** the chance you have it after one positive. It was 1% before.
- **10 and about 0.11:** how much a positive and a negative multiply the odds with this test.
- **0.20 ÷ 0.35 ≈ 0.571:** the answer read off the square in chapter 5.
- **10,000 and 1,000,000:** the payments and travellers checked in chapter 4's illustrations.

## What you can try in the game

**Chapter 0, Origins.** See Bayes's table: a first ball at an unknown spot, later balls landing to its left or right, and a curve showing where the first ball probably lies.

**Chapter 1, You tested positive.** Set your guess on the slider first, then press "Sort the 1,000 people" and watch the dots split into four groups. A high guess is the usual one. The 90% is vivid; the 990 people without the condition are easy to forget.

**Chapter 2, Turn the dials.** Move the base rate, sensitivity and false-positive rate. Presets jump to "Very rare: 0.1%" and "Common: 20%". The same split is drawn as areas, with a bar lining up the two positive slices.

**Chapter 3, Test again.** Follow the people who tested positive once into a second test, choose a positive or negative second result, and compare the step-by-step and all-at-once answers.

**Chapter 4, Where it bites.** Three tabs with made-up round numbers. Fraud alarm: 10,000 card payments a day, where an alarm that clears 99% of honest payments can still be wrong most of the times it rings. Airport: 1,000,000 travellers, where a tiny false-alarm rate still makes a crowd of innocent alerts. Courtroom: a lab says an innocent person matches by chance 1 time in 10,000, but with 500,000 people who could have left the trace, around 50 innocent people would match too.

**Chapter 5, What it means.** Step through the square slice by slice until you reach P(H | E).

## Common mistakes

- **"The test is 90% accurate, so a positive means a 90% chance."** The 90% is the chance of a positive if you have it. The chance you have it, given a positive, is about 9% in chapter 1. Mixing these up is the core mistake.
- **"A positive from a good test can't be wrong most of the time."** When the condition is rare, healthy people vastly outnumber sick ones, so false alarms can outnumber true ones even for a good test.
- **"The positive told me nothing."** It did. In chapter 1 the chance rose from 1% to about 9%.
- **"Two positives always settle it."** Combining tests only works when their errors are independent. A test that fails for a fixed reason adds much less when repeated.
- **"A 1 in 10,000 match means a 1 in 10,000 chance of innocence."** The first number is what the lab measures; the second is what a jury needs. Treating one as the other is the prosecutor's fallacy. The size of the pool of possible sources is the base rate.
- **"Only beginners get this wrong."** In 1978 most of the Harvard Medical School staff and students asked got a base-rate question wrong.

## What we don't know or simplified

- Every number in the game is an illustration. Real tests publish their own sensitivity and false-positive rates, and these vary by lab, population and how the test is used.
- The base rate has to fit you. If you were tested because of symptoms or a known exposure, your starting chance is higher than the population figure.
- Combining two tests assumes their errors are independent. Tests that share a weakness add less.
- A test result is one piece of evidence. A doctor weighs it with everything else. None of this is medical advice.
- Dots are rounded to whole people; the exact chance uses the unrounded numbers.

## Sources

- T. Bayes and R. Price, "An Essay towards solving a Problem in the Doctrine of Chances", Philosophical Transactions of the Royal Society of London (1763).
- G. Gigerenzer and U. Hoffrage, "How to improve Bayesian reasoning without instruction: Frequency formats", Psychological Review 102 (1995).
- P.-S. Laplace, "Mémoire sur la probabilité des causes par les événements" (1774), and Théorie analytique des probabilités (1812).
- W. Casscells, A. Schoenberger and T. B. Graboys, "Interpretation by physicians of clinical laboratory results", New England Journal of Medicine 299 (1978).
- D. Kahneman and A. Tversky, "On the psychology of prediction", Psychological Review 80 (1973), on neglecting base rates.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Bayes's unpublished essay, found by Price in 1763. Explain the simple version (count 1,000 people) before the advanced one (odds and the formula). Use the key numbers: 1 in 100, 90%, 9%, 9 of 98, about 9.2%. Correct the mistakes, especially reading 90% as your chance. Keep it educational, not medical advice. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, You tested positive.
