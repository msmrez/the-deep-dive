# Back to Average

## Episode facts

- **Game:** Back to Average, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Dbvy1RRMByJTbfJpYLqRSr
- **One-line idea:** Why the best get worse and the worst get better, with nobody doing anything.
- **Chapters:** 0 Origins, 1 Skill plus luck, 2 The flight instructor, 3 Galton's heights, 4 Real traps, 5 Control groups, 6 What it means.

## Where the idea came from

Francis Galton, a Victorian scientist and half-cousin of Charles Darwin, wanted to know how traits pass from parents to children. In the 1870s he sent packets of sweet pea seeds, sorted by size, to friends to grow. The offspring of big seeds were big, but less big than their parents, and the offspring of small seeds were less small. He described this in a lecture at the Royal Institution in 1877.

He then turned to people. In 1884 his Anthropometric Laboratory measured visitors to the International Health Exhibition in London, and he collected family records of height. His 1886 paper, "Regression towards mediocrity in hereditary stature", used 928 adult children of 205 sets of parents. By "mediocrity" he meant the average.

At first Galton read the pull as a law of heredity. He came to see that it follows from any two measurements that are related but not perfectly, and in 1888 he described "co-relation". Before that, a drift back to the average looked as if it needed a cause. It still fools people, because it looks exactly like one.

The timeline the game shows:

- **1877:** Galton lectures on sweet peas: seeds from big parents are big, but less so.
- **1886:** "Regression towards mediocrity in hereditary stature": 928 children, 205 sets of parents.
- **1888:** Galton describes "co-relation" between two measurements.
- **1896:** Karl Pearson publishes the formula for the correlation coefficient now in use.
- **1933:** Harold Hotelling shows a book's "triumph of mediocrity" in business is regression.
- **1973:** Kahneman and Tversky show people ignore regression when they predict.

## The idea, simply

Every test score is part what you know and part luck on the day. The top scorers were mostly good and also a bit lucky, so next time their luck is ordinary and they score a bit lower. The bottom scorers were a bit unlucky, so next time they score a bit higher. Nobody had to do anything.

This fools people all the time. A teacher praises a pilot after a great landing and tells off one after a bad landing. Next time the great one usually does worse and the bad one usually does better, just by luck, and the teacher wrongly decides that telling off works and praise spoils people.

Things usually get noticed when they are at an unusual high or low. Whatever you do at that moment will seem to cause the return to normal, even if it did nothing. To know if a pill works, pick people the same way, then toss a coin for each to decide who gets it. The pill only gets credit for the extra difference between the two groups.

## The idea, properly

**Skill plus luck.** In chapter 1 each simulated student has a fixed skill, and each test adds fresh, independent luck. Nobody studies, nobody slacks, nothing changes between tests. A slider sets how much of the spread in scores comes from skill, and that share is also the correlation r between the two tests. Pick the top group on test 1. Their test-1 average is above the class mean by some gap. Their best guess on test 2 is mean + r × gap: they keep the part of the gap that was skill and lose the part that was luck. At 100% skill nobody moves; at 0% both groups fall all the way back to the mean. Pick by test 2 instead and the best on test 2 were also worse on test 1. The pull runs backwards in time, which is a good sign that nothing caused it.

**The flight instructor.** Daniel Kahneman tells this story in Thinking, Fast and Slow. While teaching Israeli Air Force flight instructors that rewarding improvement works better than punishing mistakes, one instructor disagreed: cadets praised for a smooth manoeuvre usually did worse next time, and cadets shouted at for a poor one usually did better. Kahneman saw that the observation was right and the explanation was wrong. In the game, eight cadets each have a fixed skill and every landing adds luck. The feedback has no effect at all: the code that makes the next landing never reads it. Yet praising the best and scolding the worst makes scolding seem to work. Praise and scold at random and the effect disappears, because it came from who you picked, not what you said.

**Galton's heights.** Galton summarised both parents as one "mid-parent" height, multiplying mothers' and daughters' heights by 1.08 because women are shorter on average. He found that children's heights differ from the average by about two-thirds as much as their mid-parents' do. In standard units, with each height measured in standard deviations from its own average, the slope of the line is exactly the correlation r. A slope below 1 is regression to the mean. Predict parents from children and the pull flips: the parents of very tall children are also less tall than their children. Heredity cannot run backwards, so the pull is a property of imperfect correlation. It does not shrink the spread over generations, because fresh luck pushes new people out to the extremes.

**Real traps.** Three traps share one shape: many units wobble around their usual levels, something picks the ones at an extreme moment, an event happens to exactly those, and afterwards they drift back and the event gets the credit or blame. The "Sports Illustrated cover jinx" is the folk belief that an athlete on the magazine's cover then has a slump; covers go to people right after an exceptional run. People seek treatment when symptoms are at their worst, so any remedy started then looks effective in a before-and-after comparison. Speed cameras are often placed at sites that just had an unusually high number of crashes. None of this says a cover, treatment or camera never has an effect; it says the before-and-after comparison cannot tell you.

**Control groups.** In chapter 5, 400 simulated people have a long-run symptom level plus a daily wobble, and those who score high on screening day enrol in a trial. The treated group's symptoms fall a lot even when the pill does nothing. A control group, enrolled the same way and split at random, regresses by the same amount. The honest estimate is the difference between the groups' changes. Random assignment is the strongest guard because it also balances causes you did not think of.

### Key numbers

- **mean + r × gap:** the best guess for a picked group's next score.
- **928 and 205:** adult children and sets of parents in Galton's 1886 table.
- **1.08:** the factor Galton applied to women's heights.
- **About two-thirds:** how far children's heights differ from average compared with their mid-parents'.
- **Slope = r:** the line through the heights in standard units.
- **120:** the students in a simulated class.
- **8 cadets and 200 sorties:** the flight-instructor chapter.
- **400:** the simulated people screened in the control-group trial.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Galton's sweet peas in 1877 to Kahneman and Tversky in 1973.

**Chapter 1, Skill plus luck.** Slide the share of the score from skill between 0% and 100%, change the size of the top and bottom groups, pick by test 1 or test 2, and draw a new class.

**Chapter 2, The flight instructor.** Press a cadet to cycle through praise, scold or nothing, then fly the next sortie. Press Instructor's habit for 200 sorties, then try praising and scolding at random.

**Chapter 3, Galton's heights.** Switch between inches and standard units, show the column averages and the line of no regression, and press Predict parents from children.

**Chapter 4, Real traps.** Switch between the cover jinx, worst-day patients and speed cameras, and watch the spike sit only on the moment of picking.

**Chapter 5, Control groups.** Set the real effect of the pill, starting at none, press Show control group, and run several new trials.

**Chapter 6, What it means.** Revisit the four sheets with their headline formulas.

## Common mistakes

- **"Something must have caused the change."** Regression needs no cause. It happens whenever a score is part stable and part chance.
- **"Scolding works and praise backfires."** In the game feedback has no effect at all; the pattern comes from scolding unlucky landings, and luck evens out.
- **"Regression means everyone ends up average."** The spread stays the same, because new luck creates new extremes.
- **"It is a law of heredity."** Galton first thought so. It runs backwards in time too, so it is a property of imperfect correlation.
- **"A before-and-after drop proves the treatment worked."** If people were picked at their worst, they would likely improve anyway. Only the gap from a fair control group counts.
- **"Regression shows treatments and cameras never work."** It says only that the before-and-after comparison cannot tell you.

## What we don't know or simplified

- Every chart uses a seeded generator and simple bell-shaped luck that is independent from one measurement to the next.
- Real scores can have lasting streaks, ceilings, learning and genuine change, which the model leaves out.
- The heights are simulated in the shape of Galton's table, with similar averages and spreads; they are not his records.
- The three real-world traps are described in words only; their chart is an illustration and carries no real figures.
- A class of 120 and small trials wobble around the predictions.

## Sources

- F. Galton, "Typical laws of heredity", lecture at the Royal Institution, 1877; printed in Nature 15 (1877).
- F. Galton, "Regression towards mediocrity in hereditary stature", Journal of the Anthropological Institute of Great Britain and Ireland 15 (1886).
- F. Galton, "Co-relations and their measurement, chiefly from anthropometric data", Proceedings of the Royal Society of London 45 (1888).
- H. Hotelling, review of H. Secrist, The Triumph of Mediocrity in Business, Journal of the American Statistical Association 28 (1933).
- D. Kahneman and A. Tversky, "On the psychology of prediction", Psychological Review 80 (1973).
- D. Kahneman, Thinking, Fast and Slow, 2011.
- S. M. Stigler, "Regression towards the mean, historically considered", Statistical Methods in Medical Research 6 (1997).
- A. G. Barnett, J. C. van der Pols and A. J. Dobson, "Regression to the mean: what it is and how to deal with it", International Journal of Epidemiology 34 (2005).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Galton's sweet peas in 1877 and his 1886 heights paper. Explain the simple version (scores are skill plus luck) before the advanced one (mean + r × gap, slope = r, control groups). Use the key numbers: 928 children, two-thirds, 200 sorties. Correct the mistakes, especially that the bounce back needs a cause. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, The flight instructor.
