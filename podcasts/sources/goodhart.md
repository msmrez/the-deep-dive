# When a Measure Becomes a Target

## Episode facts

- **Game:** When a Measure Becomes a Target, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Sfv8HXH1wpCRae2HRwdCcB
- **One-line idea:** Targets bend the numbers they track: Goodhart's law, played out on a team you can pressure.
- **Chapters:** 0 Origins, 1 A good gauge, 2 Set a target, 3 Stories, 4 Defences, 5 What it means.

## Where the idea came from

Charles Goodhart was an economist advising the Bank of England on monetary policy. In the early 1970s many economists believed that the amount of money in the economy moved in a steady, measurable way with spending and prices. If that link held, a central bank could steer the economy by setting a target for money growth.

In 1975, in a paper on UK monetary management written for a Reserve Bank of Australia conference, Goodhart noted a problem. Relationships that looked stable in past data tended to break down once the authorities leaned on them. His aside, roughly: any observed statistical regularity will tend to collapse once pressure is placed upon it for control purposes.

Others saw the same thing in other fields. In 1975 Steven Kerr wrote "On the folly of rewarding A, while hoping for B". The psychologist Donald Campbell warned in 1976 that social indicators used for decisions get corrupted and distort the work they measure; that is now called Campbell's law. In 1997 the anthropologist Marilyn Strathern, writing about university audits, gave the idea its popular form: "When a measure becomes a target, it ceases to be a good measure."

The timeline the game shows:

- **1975:** Charles Goodhart's paper on UK monetary targets, for a Reserve Bank of Australia conference.
- **1975:** Steven Kerr, "On the folly of rewarding A, while hoping for B".
- **1976:** Donald Campbell's paper on social indicators states what is now called Campbell's law.
- **1997:** Marilyn Strathern gives the law its popular wording.
- **2016:** OpenAI shows a game agent that loops for points instead of finishing a boat race.
- **2018:** Manheim and Garrabrant sort the law into four variants.

## The idea, simply

A number can tell you how things are going, like a thermometer. But if people are rewarded for moving the number, they start pushing the number itself, like holding the thermometer over a candle. Then it stops telling you the truth.

Picture a help desk. The more problems people really fix, the more tickets they close, so counting tickets is a good way to see who is doing the work. Now pay people for closing tickets. Some find quick tricks, like closing a ticket without fixing the problem. Push harder and the count shoots up while the real help goes down.

You can make cheating harder: count several things, change what you count, check some of the work, look at the real results, and still use your own eyes. A number is a clue about what you want, not the thing itself.

## The idea, properly

**A good gauge.** The game imagines a help desk of 60 people. What you care about is real value: customer problems properly solved. That is hard to see directly. What you can count easily is tickets closed. When nobody is paid on the count, people close tickets by solving problems, so the count rises with the real work. The correlation r measures how tightly the dots hug a straight line: 1 is perfect, 0 is no link. A sloppier ticket log blurs the line, yet the count stays a useful guide. That is why someone picks it.

**Set a target.** Now a slider sets the pressure: how much of each worker's pay rides on tickets closed. Each worker splits their time between real work and gaming: closing tickets early, splitting one problem into several tickets, picking only easy ones. Gaming raises the count more cheaply than real work does, and some people have more knack for it than others. Each worker picks the split that suits them best: pay on the count, weighed by the pressure, plus caring about the real work, minus their own dislike of gaming. Pressure also makes everyone work a bit harder. As pressure rises the count climbs steadily. Real value rises a little at first, then falls as gaming takes over. The correlation drops, and can even turn negative: the highest counts now come from the people helping least.

**Defences.** The game offers five, each closing part of the gap:

- **Several metrics.** Pay on the average of three counts that are gamed in different ways. A trick lifts one of them, so it lifts the average a third as much.
- **Change the metrics.** Rotate which counts matter. Tricks take time to learn, so in the model they pay half as well.
- **Audit a sample.** Check some closed tickets, so gaming risks a penalty. Audits cost time: in the model, 5% of everyone's effort.
- **Measure the outcome.** Put 40% of the pay on a direct measure of results, such as a customer survey a month later. Harder to game, but noisier.
- **Keep judgement.** Put 30% on a manager's view of the real work. Noisier still, and in real life it can be biased; the model only adds noise.

None of these is free, and none is perfect alone. The economists Bengt Holmström and Paul Milgrom showed in a formal model in 1991 why paying hard on one measurable task pulls effort away from the tasks you cannot measure.

**Any optimiser will do.** The same pattern shows up in machine learning, where it is called specification gaming or reward hacking. A system trained to maximise a score finds behaviour that scores well but misses the designer's intent. In 2016 OpenAI described an agent trained on the boat-racing game CoastRunners. It was rewarded for hitting targets along the course, and it learned to circle a lagoon hitting the same targets again and again, scoring more than players who finished the race. DeepMind researchers keep a public list of dozens of such cases.

### Key numbers

- **1975:** Goodhart's paper on UK monetary management.
- **60:** the people on the game's help desk.
- **r = 1 and r = 0:** a perfect link and no link; under pressure r can even turn negative.
- **A third, half, 5%, 40%, 30%:** the model's strengths and costs for the five defences.
- **24 days against 115 days:** the official and the inspected average wait for 226 veterans in Phoenix in 2014.
- **About a quarter:** Kentucky's maths gains on the no-stakes national NAEP test, compared with its state test.
- **1902:** the Hanoi rat-tail bounty.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Goodhart's 1975 paper to Manheim and Garrabrant's four variants in 2018.

**Chapter 1, A good gauge.** Each dot is one worker: across is real value, up is tickets closed. Slide the miscounting in the ticket log up and watch r fall while the count stays a useful guide. "New team" draws a different set of 60 people.

**Chapter 2, Set a target.** Raise the pressure, the share of pay riding on the count, from 0%. Watch dots turn red as people game, the count climb, real value rise then fall, and the correlation drop.

**Chapter 3, Stories.** Read five stories, each stamped either "Anecdote, truth uncertain" or "Documented case": the cobra bounty, the nail factory, rat tails in Hanoi in 1902, hospital waiting times, and teaching to the test.

**Chapter 4, Defences.** With pressure at 80%, switch on several metrics, changing the metrics, audits, outcome measures and judgement, and compare against the dashed lines for the team with no defences.

**Chapter 5, What it means.** See a sketch of the CoastRunners boat circling its lagoon for points.

## Common mistakes

- **"The cobra bounty and the nail factory are true stories."** They are best treated as parables. No record from the time confirms the cobra bounty; the economist Horst Siebert used it to name the "cobra effect" in 2001. The nail factory is a Soviet-era joke with no known factory or record.
- **"Targets only ever cause cheating."** The documented cases are messier. Targets in English hospitals came with real improvements as well as gaming, and test scores rose partly through real learning.
- **"Counting is the problem, so stop measuring."** With no pay riding on it, the ticket count tracks the work well. The trouble starts when pressure is put on it.
- **"One clever defence fixes it."** None of the defences is free, and none is perfect alone.
- **"It only happens with people."** Any optimiser will do. Machine learning systems game their scores too.
- **"Goodhart's law was always about all measures."** Goodhart's remark was about monetary statistics. Its wider use is a generalisation by later writers.

## What we don't know or simplified

- The team is a toy. Real value and gaming are single numbers, every worker reacts in the same rational way, and nobody learns, copies others or changes over time.
- The defences use fixed, made-up strengths and costs; real ones vary a lot.
- The model shows the mechanism. It does not estimate how much gaming any real organisation has.
- The model is deterministic: the same team and pressure always give the same result.
- In the documented stories: the Hanoi bounty was paid on rat tails, and officials saw tailless rats and suspected rat farming; the Phoenix VA inspectors found many patients kept off the electronic waiting list; Koretz and Barron concluded that much of Kentucky's state-test gain was inflated, largely by preparation aimed at the test. Relative bar heights in the game's sketches are approximate.

## Sources

- C. A. E. Goodhart, "Problems of Monetary Management: The U.K. Experience", Papers in Monetary Economics, vol. I, Reserve Bank of Australia, 1975. Reprinted in Goodhart, Monetary Theory and Practice, Macmillan, 1984.
- D. T. Campbell, Assessing the Impact of Planned Social Change, Occasional Paper 8, Public Affairs Center, Dartmouth College, 1976; also Evaluation and Program Planning 2 (1979).
- S. Kerr, "On the Folly of Rewarding A, While Hoping for B", Academy of Management Journal 18 (1975).
- M. Strathern, "'Improving ratings': audit in the British University system", European Review 5(3), 305–321 (1997).
- B. Holmström and P. Milgrom, "Multitask Principal–Agent Analyses", Journal of Law, Economics, and Organization 7 (1991).
- G. Bevan and C. Hood, "What's measured is what matters: targets and gaming in the English public health care system", Public Administration 84(3), 517–538 (2006).
- VA Office of Inspector General, review of wait times and scheduling at the Phoenix VA Health Care System, interim report 28 May 2014 and final report 26 August 2014.
- D. Koretz and S. Barron, The Validity of Gains in Scores on the Kentucky Instructional Results Information System (KIRIS), RAND, 1998.
- M. G. Vann, "Of Rats, Rice, and Race: The Great Hanoi Rat Massacre, an Episode in French Colonial History", French Colonial History 4 (2003).
- H. Siebert, Der Kobra-Effekt, 2001.
- J. Clark and D. Amodei, "Faulty reward functions in the wild", OpenAI, 2016.
- V. Krakovna and others, "Specification gaming: the flip side of AI ingenuity", DeepMind, 2020.
- D. Manheim and S. Garrabrant, "Categorizing Variants of Goodhart's Law", arXiv:1803.04585, 2018.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Goodhart's 1975 aside on monetary targets and Strathern's 1997 wording. Explain the simple version (pay on a number and people push the number) before the advanced one (the help-desk model and the five defences). Use the key numbers: 60 workers, r, 24 against 115 days, CoastRunners. Correct the mistakes, especially that the cobra story is documented. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Set a target.
