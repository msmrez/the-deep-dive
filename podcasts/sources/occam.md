# Occam's Razor

## Episode facts

- **Game:** Occam's Razor, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/9Q3bTxoCUZxfVLGJVyS2e4
- **One-line idea:** Fit curves to noisy points, then meet new data, and see why the simpler curve often guesses better.
- **Chapters:** 0 Origins, 1 Fit by hand, 2 New data, 3 Cross-validation, 4 The razor, 5 What it means.

## Where the idea came from

William of Ockham (c. 1287–1347) was an English Franciscan friar. Around 1320, lecturing at Oxford on Peter Lombard's Sentences, the standard theology textbook, he was arguing about what really exists. Many scholars of his day filled the world with extra things, such as universals as real things outside the mind. Ockham cut most of them away. He wrote that plurality should not be posited without necessity, and that nothing should be assumed without a reason unless it is self-evident, known by experience or proved by the authority of Scripture.

The idea was older. Aristotle preferred a proof that needs fewer assumptions, other things being equal, and Ptolemy called it a good principle to explain the heavens by the simplest hypothesis possible.

The famous wording, "entities must not be multiplied beyond necessity", is not found in Ockham's surviving works. It appears in 1639, in John Punch's commentary on Duns Scotus. Newton put a version in the Principia in 1687, and in 1713 it became his first Rule of Reasoning. In the twentieth century statisticians turned the rule into arithmetic, and that is what the game lets you play with.

The timeline the game shows:

- **4th century BC:** Aristotle prefers the proof with fewer assumptions, other things being equal.
- **c. 150:** Ptolemy's Almagest favours the simplest hypothesis that saves the appearances.
- **c. 1320:** Ockham, at Oxford: plurality should not be posited without necessity.
- **1639:** John Punch prints "entities are not to be multiplied without necessity".
- **1713:** The second edition of Newton's Principia names his Rules of Reasoning. The first had appeared in 1687 as a hypothesis.
- **1973:** Hirotugu Akaike publishes an information criterion that charges for every parameter.

## The idea, simply

About seven hundred years ago a friar called William liked to say: don't add extra things to an explanation unless you need them. If a short story explains what you see, skip the long one. People later called this his razor, because it shaves the extras off.

In the game, blue dots are measurements with a little wobble from small mistakes. You choose how bendy your curve may be. A stiff curve misses the dots, and a very bendy one can almost touch every dot. Then red dots arrive, measured the same way. The very bendy curve that chased every blue dot often misses the red ones badly, because it copied the random wobbles as if they were part of the shape.

In real life nobody hands you fresh red dots. So you hide a few of your own, draw the curve through the rest, and see how well it guesses the hidden ones. Choosing the simpler story is a good habit when you only have a few clues. It is still a bet, and the world never promised to be simple.

## The idea, properly

**The hidden curve.** Behind the dots is a polynomial of degree 2, 3 or 4. Each of the 20 measurements is that curve plus random noise with a spread of 0.25. A curve of degree d has d + 1 numbers you can tune: degree 0 is a flat line, 1 a sloped line, 2 a parabola. For each degree the computer picks the numbers by least squares, making the sum of the squared vertical misses as small as possible.

**Training error never rises.** The training error is the average squared miss on the 20 dots. Raise the degree and it never goes up, because every stiffer curve is still available to the bendier family. At degree 12 the curve has 13 numbers for 20 dots and starts to thread between them.

**Test error makes a U.** The red points are 100 fresh measurements from the same hidden curve with the same noise. Test error falls while extra bends capture real shape, then rises as they start to chase noise. Left of the dip the curve is too stiff: bias, or underfitting. Right of the dip it follows the noise in this particular sample: variance, or overfitting. The noise floor is 0.0625, the squared spread of the noise; on average no curve can beat it on new data. In the game the lowest test error falls at the hidden degree or one above it for 89% of seeds 1 to 200, and never below it.

**Cross-validation.** k-fold cross-validation splits the 20 training points at random into k groups, called folds. For each fold in turn it fits every degree to the other points and measures the misses on the held-out fold. Averaging gives an estimate of test error from the data you have. Leave one out is the extreme case: 20 folds of one point each. High degrees do badly because when a held-out point sits at the edge, a wiggly curve fitted without it flies off. With 5 folds the pick is within one degree of the hidden degree for about 88% of seeds 1 to 200, but it can still be wrong. The method was set out by Mervyn Stone in 1974 and Seymour Geisser in 1975. Akaike's criterion, AIC, reaches a similar goal another way: it adds a penalty of 2 for each fitted parameter to a measure of misfit.

**Bias, variance, noise.** Expected test error splits into squared bias, variance and noise. Averaged over 200 training sets from the default hidden cubic, bias falls with degree and drops to almost nothing at the true degree. Its small rise after that is sampling noise from using only 200 sets: past degree 3 the true bias is zero. Variance rises, and the sum is lowest at the true degree.

**Readings of the razor.** Newton's first Rule of Reasoning, in Andrew Motte's 1729 translation, reads: "We are to admit no more causes of natural things than such as are both true and sufficient to explain their appearances." Some take the razor as a claim about nature, that the world is simple. Some take it as a rule of method: simple theories are easier to test and to reject. Some point to statistics, where a model with fewer knobs is less able to fit noise. Philosophers still argue about which reading, if any, is right.

**The epicycles story.** Seen from Earth, Mars sometimes seems to move backwards for about two months. Ptolemy made that loop with an epicycle, a small circle riding on a larger one called the deferent. Copernicus' De revolutionibus (1543) put the Sun near the centre, and the loop became a side effect of Earth overtaking Mars. With plain circles the two pictures give exactly the same direction to Mars. Copernicus still needed small epicycles of his own, because real orbits are not circles. Historians who have counted the circles find his system was not much simpler than the Ptolemaic models of his day, and not more accurate. Its gain was in explanation: the loops, and the order and relative sizes of the orbits, all followed from one arrangement. Kepler's ellipses (1609) made the Sun-centred picture both simpler and far more accurate.

**Where it runs out.** When the true curve is two sine waves, with 20 points cross-validation picks a gentle curve that misses the small ripples; with a few hundred it picks degree 10 or more. "Simple" also depends on your language: two sine waves are short to write with sines and long as a polynomial. And some very large machine-learning models keep improving on test data after they can fit the training data exactly, a pattern called "double descent" (Belkin and colleagues, 2019). It suggests counting parameters is a crude measure of complexity, without settling what simplicity is.

### Key numbers

- **20 points, noise spread 0.25:** the training data.
- **d + 1:** numbers to tune in a curve of degree d; degree 12 has 13.
- **100:** fresh test points.
- **0.0625:** the noise floor.
- **89% and about 88%:** how often the best test degree, and the 5-fold pick, land near the hidden degree over seeds 1 to 200.
- **2 per parameter:** Akaike's penalty.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Aristotle to Akaike.

**Chapter 1, Fit by hand.** Raise and lower the degree of the curve, and show the hidden curve if you like. Pick the degree you would bet on and remember it.

**Chapter 2, New data.** Draw fresh red test points and watch the chart of training and test error by degree, on a log scale. Find the U and the dashed noise floor.

**Chapter 3, Cross-validation.** Choose 5 folds, 10 folds or Leave one out. Run cross-validation or step one fold at a time and watch the held-out fold move.

**Chapter 4, The razor.** Open Two pictures of Mars to see Ptolemy's and Copernicus' pictures give the same direction. Then open When the world is complex, change the number of points and watch the pick change.

**Chapter 5, What it means.** See bias, variance and noise averaged over 200 training sets.

## Common mistakes

- **"Ockham wrote 'entities must not be multiplied beyond necessity'."** That wording is not in his surviving works; it appears in 1639, in John Punch.
- **"The curve that fits the data best is the best curve."** More flexible curves always fit the data you have at least as well. That alone says little about new data.
- **"The razor proves the simpler story is true."** It is a good bet when data are few and noisy, not a proof.
- **"Copernicus won because his system was much simpler and more accurate."** Counted circle by circle, it was not much simpler and not more accurate. Its gain was in explanation. Kepler's ellipses brought the accuracy.
- **"Cross-validation always finds the right answer."** A different random split or an unlucky sample can shift the pick.

## What we don't know or simplified

- One input variable on [−1, 1], polynomial curves only, Gaussian noise with a fixed spread, and squared error as the only score.
- Except in the "complex" tab, the hidden curve is itself a low-degree polynomial, so the right answer is always in the family on offer; real data rarely is so kind.
- Degree is the only measure of complexity used.
- The Mars model uses circular, coplanar orbits.

## Sources

- P. V. Spade and C. Panaccio, "William of Ockham", Stanford Encyclopedia of Philosophy.
- W. M. Thorburn, "The Myth of Occam's Razor", Mind 27 (1918) 345–353.
- A. Baker, "Simplicity", Stanford Encyclopedia of Philosophy.
- I. Newton, Philosophiae Naturalis Principia Mathematica, 1687; 2nd ed. 1713, 3rd ed. 1726; trans. A. Motte, 1729.
- T. S. Kuhn, The Copernican Revolution (1957); O. Gingerich, The Book Nobody Read (2004).
- H. Akaike, "Information theory and an extension of the maximum likelihood principle", 2nd International Symposium on Information Theory (1973).
- M. Stone, "Cross-validatory choice and assessment of statistical predictions", J. Royal Statistical Society B 36 (1974) 111–147.
- S. Geman, E. Bienenstock and R. Doursat, "Neural networks and the bias/variance dilemma", Neural Computation 4 (1992) 1–58.
- M. Belkin, D. Hsu, S. Ma and S. Mandal, "Reconciling modern machine-learning practice and the classical bias–variance trade-off", PNAS 116 (2019) 15849–15854.
- T. Hastie, R. Tibshirani and J. Friedman, The Elements of Statistical Learning, 2nd ed. (2009), chapter 7.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Ockham at Oxford around 1320 and the famous wording he never wrote. Explain the simple version (a bendy curve copies the wobbles) before the advanced one (the U of test error, cross-validation). Use the key numbers: 20 points, degree 12, noise floor 0.0625. Correct the mistakes. Present the readings of the razor with no verdict. Close by inviting listeners to open the game and try chapter 2, New data.
