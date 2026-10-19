# Newcomb's Boxes

## Episode facts

- **Game:** Newcomb's Boxes, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/3BCPuxKSbBhPgqprQF8Esf
- **One-line idea:** Newcomb's problem. A predictor has already filled two boxes. Take one, or take both? Decision theory's great split.
- **Chapters:** 0 Origins, 1 Play, 2 The one-boxer's case, 3 The two-boxer's case, 4 Where the split comes from, 5 What it means.

## Where the idea came from

Around 1960, William Newcomb, a theoretical physicist at the Livermore laboratory in California (now Lawrence Livermore National Laboratory), made up a puzzle about prediction and choice. He did not publish it. The philosopher Robert Nozick did, in 1969, in an essay called "Newcomb's Problem and Two Principles of Choice", written for a volume in honour of the philosopher of science Carl G. Hempel.

Decision theory then rested on two rules that seemed to work together. Pick the act with the best expected payoff. And if one act gives you more however the world turns out, take that one. Newcomb's boxes set the two rules against each other.

Nozick observed that almost everyone finds the right choice clear and obvious, yet people divide almost evenly over which choice that is. In July 1973 Martin Gardner put the puzzle in his Scientific American column, and readers sent in many letters. The debate has carried on ever since, and a 2020 survey of professional philosophers found them still divided.

The timeline the game shows:

- **c. 1960:** William Newcomb, a physicist at Livermore, devises the puzzle.
- **1969:** Robert Nozick publishes it in the volume of essays for Carl G. Hempel.
- **1973:** Martin Gardner's July column in Scientific American. Many letters follow.
- **1979:** David Lewis: "Prisoners' Dilemma is a Newcomb Problem".
- **1999:** James Joyce, The Foundations of Causal Decision Theory.
- **2020:** The PhilPapers survey finds philosophers still divided.

## The idea, simply

Imagine a mind-reader who guesses what you will pick before you pick it. Box A is see-through and holds a little money. Box B is closed, and holds a fortune only if this very good guesser predicted you would take just box B. The money is already inside before you choose: take only box B, or take both?

One side says: look at what happens to people. The guesser is almost always right, so people who take only box B nearly always walk away rich. The other side says: the money is already in the boxes, and choosing now cannot change that. Whatever box B holds, taking both gets you a little extra on top.

The two sides are asking different questions. One asks which choice would be the best news to hear about yourself; the other asks which choice actually makes things turn out better. Each side has strong reasons, and each has versions of the puzzle that are awkward for it. The question is still open.

## The idea, properly

**The setup.** Box A is glass and holds $1,000. Box B is sealed. Before you arrived, the Predictor put $1,000,000 in B if it predicted you would take only B, and nothing if it predicted you would take both. Its record is excellent, and the money is already in place.

**The one-boxer's case.** Take the Predictor's record seriously. If it is right with chance p, then the expected value of taking only B is p × $1,000,000, and of taking both is (1 − p) × $1,000,000 + $1,000. The lines cross at p = 50.05%. Above that, people who take only B expect more. At 99% it is $990,000 against $11,000. Two-boxers reply that the one-boxers are rich because the Predictor chose to reward people like them; each faced boxes already filled, and each would have walked away with $1,000 more by taking both.

**The two-boxer's case.** Box B is full or it is empty, and nothing you do now changes which. If B is full, both boxes pay $1,001,000 against $1,000,000. If B is empty, both pay $1,000 against nothing. Whichever is true, taking both pays $1,000 more. Taking both dominates. Imagine a friend across the table who can see into B and wants the best for you: they would say "take both". One-boxers reply that the friend would say that to everyone, and the people who follow the advice almost always find B empty. This is sometimes called the "why ain'cha rich?" argument.

**Where the split comes from.** Evidential decision theory weighs each act by what it tells you about the world: which choice is good news? Causal decision theory weighs each act only by what it brings about: which choice causes better outcomes? In the standard case, good news says only B, by $990,000 to $11,000; causes say both, by exactly $1,000, whatever your guess about B. Functional decision theory (Eliezer Yudkowsky and Nate Soares, 2017) asks which output of your decision procedure would be best, given that the Predictor models that same procedure. It takes only B, even with glass boxes, and smokes in the lesion case. It has critics too, and evidential and causal views both still have defenders.

**Variants.** With glass boxes you see what is in B before you choose, so your choice tells you nothing new and both questions say take both; some one-boxers still take only B. With a 60% predictor, expected value still favours only B, $600,000 to $401,000, but some people who one-box against a near-perfect predictor take both. With an exact copy of you as the Predictor, your choice still cannot reach the copy's; David Lewis argued in 1979 that a prisoner's dilemma against someone just like you has this shape. In the smoking lesion, a gene causes both a liking for smoking and cancer, and smoking itself does no harm. Smoking is bad news but not a cause, and many people side with the causal answer; evidential theorists reply with the "tickle defence".

### Key numbers

- **$1,000 and $1,000,000:** what box A holds, and what box B may hold.
- **50.05%:** the accuracy at which the two expected values cross.
- **$990,000 against $11,000:** expected values at 99% accuracy.
- **$600,000 against $401,000:** expected values with a 60% predictor.
- **$1,000:** how much more taking both pays, whatever B holds.
- **About 39%, 31% and 30%:** two boxes, one box and other answers among professional philosophers in the 2020 PhilPapers survey, rounded and approximate.

## What you can try in the game

**Chapter 0, Origins.** A dim office, a glass box and a sealed steel box, and the story from Newcomb around 1960 to the 2020 survey.

**Chapter 1, Play.** Set the Predictor's accuracy, then take only box B or take both, round after round. The record shows how each choice did on average.

**Chapter 2, The one-boxer's case.** Slide the accuracy and watch the two expected-value lines cross at 50.05%. Run 1,000 of each and see how the one-boxers fare.

**Chapter 3, The two-boxer's case.** Suppose B is full, then suppose B is empty, and see that taking both pays $1,000 more either way. Let a friend look inside B.

**Chapter 4, Where the split comes from.** Switch between Standard, Glass boxes, 60% predictor, Exact copy and Smoking lesion, set your guess that B is already full, and compare what good news and causes advise.

**Chapter 5, What it means.** A balance hangs level between expected value and dominance, beside the approximate survey split and your own record.

## Common mistakes

- **"The answer is obvious."** Nozick observed that almost everyone finds it obvious, yet people divide almost evenly over which answer that is.
- **"Your choice changes what is in box B."** In the puzzle the money is already in place. The dispute is over whether that settles what you should do.
- **"One-boxers are just ignoring logic."** They point to expected value and to results: people who take one box end up rich.
- **"Two-boxers are just being greedy."** They point to dominance: whatever B holds, both boxes hold $1,000 more.
- **"Experts have settled it."** The 2020 survey found philosophers still divided, with many choosing other answers.

## What we don't know or simplified

- No real predictor is used. The game draws whether the Predictor was right from a seeded generator after you choose, with chance equal to the accuracy you set. A real predictor would have to read you in advance.
- Payoffs are in dollars and treated as value. Real people do not value a million dollars as a thousand times a thousand.
- The causal diagrams and the smoking-lesion numbers are simplified illustrations, made up for the purpose.
- Survey figures are rounded and approximate. Many respondents chose other answers, such as "the question is unclear" or "agnostic".
- The game takes no side. Which choice is right remains an open question.

## Sources

- R. Nozick, "Newcomb's Problem and Two Principles of Choice", in N. Rescher (ed.), Essays in Honor of Carl G. Hempel, Reidel (1969).
- M. Gardner, "Mathematical Games", Scientific American (July 1973).
- D. Lewis, "Prisoners' Dilemma is a Newcomb Problem", Philosophy & Public Affairs 8 (1979).
- J. M. Joyce, The Foundations of Causal Decision Theory, Cambridge University Press (1999).
- E. Yudkowsky and N. Soares, "Functional Decision Theory: A New Theory of Instrumental Rationality", arXiv (2017).
- D. Bourget and D. J. Chalmers, "Philosophers on Philosophy: The 2020 PhilPapers Survey", Philosophers' Imprint 23 (2023).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Newcomb's puzzle around 1960 and Nozick's 1969 essay. Explain the simple version (one box or both) before the advanced one (evidence against causes). Use the key numbers: $1,000, $1,000,000, 50.05%, the 2020 survey split. Correct the mistakes, especially that the answer is obvious. Present both sides fairly, with no verdict. Close by inviting listeners to open the game and try chapter 4, Where the split comes from.
