# Fake Coin Flips

## Episode facts

- **Game:** Fake Coin Flips, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/CPq9HfKJbeL2rxa5Q7rgCR
- **One-line idea:** Try to invent 100 coin flips that pass for real. Streaks give you away.
- **Chapters:** 0 Origins, 1 Fake it, 2 The detector, 3 The classroom trick, 4 Streaks in life, 5 What it means.

## Where the idea came from

People have long felt that chance should even out. In 1814 Pierre-Simon Laplace, in his Philosophical Essay on Probabilities, already warned lottery players against backing numbers that had not come up for a while, as if they were "due".

In the twentieth century that feeling became something to test. The philosopher Hans Reichenbach remarked in The Theory of Probability, whose English edition appeared in 1949, that a person cannot produce a random series. Psychologists then asked volunteers to write "random" sequences. In 1972 Willem Wagenaar surveyed those experiments, and the pattern was the same: people switch too often and avoid long runs.

Statisticians had the tools to measure this. In 1940 Abraham Wald and Jacob Wolfowitz published a test based on counting runs. In the mid-1960s Andrey Kolmogorov, and independently Ray Solomonoff and Gregory Chaitin, proposed a new idea of randomness itself: a string is random when no description much shorter than the string can produce it.

In 1991 Maya Bar-Hillel and Willem Wagenaar pulled the evidence together in "The perception of randomness". The change was simple: randomness stopped being a feeling and became something you can count.

The timeline the game shows:

- **1814:** Laplace's Philosophical Essay on Probabilities warns against betting on lottery numbers that seem "due".
- **1940:** Wald and Wolfowitz publish a statistical test built on counting runs.
- **1949:** Reichenbach's The Theory of Probability appears in English. It notes that people cannot write a random series.
- **1965:** Kolmogorov defines the complexity of a string: the length of its shortest description.
- **1985:** Gilovich, Vallone and Tversky publish "The hot hand in basketball".
- **1991:** Bar-Hillel and Wagenaar publish "The perception of randomness".

## The idea, simply

Ask someone to pretend to flip a coin and write down what they "get". They swap between heads and tails too often and almost never write six heads in a row. A real coin does that all the time, so the fake is easy to spot.

Real chance is lumpier than it feels. Long streaks are normal, and a fair coin swaps sides only half the time. When we try to look random, we make things too even, and that evenness is the clue.

And after five heads, a coin is not "due" a tail. It has no memory.

## The idea, properly

**Three numbers.** The game compares your list with a real one using three measures. The longest run is the longest stretch of one side in a row. Runs counts how many blocks of the same side the list breaks into: HHTHH has 3. The switch rate is how often the next flip differs from the one before. A fair coin switches half the time.

**The longest run, exactly.** The game computes the chance of each longest run exactly, not by simulation. A list of n flips whose runs never pass length k splits into blocks of sizes 1 to k. Counting those splits one flip at a time, with a short recurrence, gives the number of such lists, and dividing by 2^n gives the chance. For 100 flips the most likely longest run is 6, and the average is 6.98. A longest run of 5 to 8 happens 80% of the time. A longest run of 4 or less happens under 3% of the time, so the detector flags it. The average creeps up by about 1 each time the number of flips doubles: it grows like log₂ n.

**Counting runs.** With h heads and t tails among n flips, a random order has on average 2ht/n + 1 runs, with a known spread. This is the Wald–Wolfowitz runs test. The detector turns your count into a z-score and flags anything beyond ±1.96, which a real coin does about 5% of the time. The switch rate is the same idea seen another way: runs minus one, divided by n − 1. Fakers often switch near 60% of the time; a fair coin switches 50%.

**The classroom trick.** A well-known classroom demonstration, credited to different teachers and authors, has half a class really flip a coin 100 times and the other half make it up. The teacher's rule: no run of 6 or more, so probably fake. The rule is good, not perfect. Computed exactly, a real sheet of 100 flips has a run of 6 or more 81% of the time, so about one honest student in five gets wrongly accused. In the game's model of a faker, only a few percent of fake sheets have such a run.

**The hot hand.** In 1985 Thomas Gilovich, Robert Vallone and Amos Tversky studied basketball shooting, including a controlled shooting experiment with college players. They found players did no better after hits than after misses, and called the belief in a hot hand a misperception of random streaks. In 2018 Joshua Miller and Adam Sanjurjo pointed out a subtle bias. Take a short record of shots, look at every shot that follows a hit, and work out the share that went in. For a shooter with no hot hand at all, that share averages below 50%. With 4 shots it averages 17/42, about 40.5%. So comparing to 50% can hide a real effect. Correcting for the bias, they re-analysed the 1985 shooting experiment and found evidence of a hot hand, which they describe as large and which reverses the original conclusion. Both papers are careful work, research on real games continues, and the game takes no side on how big the effect is in sport.

**The gambler's fallacy.** The opposite mistake is to think a streak must end because chance "owes" you the other side. In 200,000 seeded fair flips, after any run of heads, the next flip is heads about half the time, whatever the length of the run. Averages settle down because new flips swamp old ones, not because the coin corrects itself.

**Compression.** Kolmogorov's idea gives another view: a string is random when it cannot be compressed into a shorter description. HTHTHTHT repeated is easy to describe. A real coin's record usually is not. No test can prove a single string random. Tests can only catch patterns.

### Key numbers

- **6 and 6.98:** the most likely and the average longest run in 100 fair flips.
- **80%:** the chance the longest run in 100 flips is 5 to 8.
- **Under 3%:** the chance of a longest run of 4 or less.
- **81%:** the chance 100 real flips contain a run of 6 or more.
- **50% and about 60%:** the switch rate of a fair coin and a typical faker.
- **±1.96:** the z-score beyond which the runs test flags a list.
- **17/42, about 40.5%:** the average share of hits after a hit for a fair 50% shooter taking 4 shots.

## What you can try in the game

**Chapter 0, Origins.** Read why people cannot write down chance, from Laplace's lottery warning to Kolmogorov's shortest descriptions.

**Chapter 1, Fake it.** Tap H and T, or type or paste, to write 100 flips that feel random. A real coin flips 100 times underneath, with red underlines on runs of five or more. Compare the longest run, runs and switch rate. The detector gives its verdict after 20 flips. "Show a typical fake" fills the grid from a simple model of faking.

**Chapter 2, The detector.** See the exact bars for each longest run and slide the number of flips per sequence. "Simulate 10,000 sequences" drops seeded dots that land on the exact bars.

**Chapter 3, The classroom trick.** Mark the sheets you think were invented, use "Show runs of 6+" to circle long runs, then press Check. "New class" deals a fresh set.

**Chapter 4, Streaks in life.** In Hot hand, see all 16 equally likely records of 4 shots listed, and change the shots per player to see the average share move on a curve. In Gambler's fallacy, look at 200,000 flips and see what follows a run of heads.

**Chapter 5, What it means.** A summary: long runs are normal, counting turns tidiness into a number, and no test can prove one string random.

## Common mistakes

- **"Random means evenly mixed."** Real chance is lumpy. In 100 fair flips the longest run is usually 5 to 8, and a fair coin switches only half the time.
- **"After five heads a tail is due."** The coin has no memory. After any run of heads, the next flip is heads about half the time.
- **"Averages settle because the coin corrects itself."** They settle because new flips swamp old ones.
- **"No run of 6 proves a sheet is fake."** About one honest sheet in five has no such run, so the teacher's rule wrongly accuses some honest students.
- **"The hot hand has been proved a myth" or "proved real".** The 1985 study and the 2018 correction are both careful work, and research on real games continues. The game takes no side.
- **"Passing the tests proves a sequence is random."** A clever faker who knows the tests can pass them. Tests catch habits and patterns, not intent.

## What we don't know or simplified

- The real coin is a seeded pseudo-random generator, so a given seed always gives the same flips.
- The detector runs two tests, and each wrongly flags a few percent of honest sequences. Together they wrongly flag about one honest 100-flip sequence in thirteen.
- The fake sheets and the "typical fake" come from a simple switching model, not from data on real people: each made-up flip switches side 60% of the time, rising to 75% after three in a row and 90% after four.
- The 60% figure for human switching is a typical finding and varies between studies and people.
- The classroom demonstration is credited to different teachers and authors, so the game does not pin it on one.

## Sources

- P.-S. Laplace, Essai philosophique sur les probabilités, 1814.
- A. Wald and J. Wolfowitz, "On a test whether two samples are from the same population", Annals of Mathematical Statistics 11 (1940).
- H. Reichenbach, The Theory of Probability, University of California Press, 1949 (German original 1935).
- A. N. Kolmogorov, "Three approaches to the quantitative definition of information", Problems of Information Transmission 1 (1965).
- W. A. Wagenaar, "Generation of random sequences by human subjects: a critical survey of literature", Psychological Bulletin 77 (1972).
- T. Gilovich, R. Vallone and A. Tversky, "The hot hand in basketball: on the misperception of random sequences", Cognitive Psychology 17 (1985).
- M. F. Schilling, "The longest run of heads", The College Mathematics Journal 21 (1990).
- M. Bar-Hillel and W. A. Wagenaar, "The perception of randomness", Advances in Applied Mathematics 12 (1991).
- J. B. Miller and A. Sanjurjo, "Surprised by the hot hand fallacy? A truth in the law of small numbers", Econometrica 86 (2018).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Laplace's 1814 lottery warning and the finding that people cannot write a random series. Explain the simple version (fakers avoid streaks) before the advanced one (runs tests, the hot-hand bias). Use the key numbers: 6.98, 81%, 50% vs 60% switching, 17/42. Correct the mistakes, especially "a tail is due". Give no verdict on the hot hand. Close by inviting listeners to open the game and try chapter 1, Fake it.
