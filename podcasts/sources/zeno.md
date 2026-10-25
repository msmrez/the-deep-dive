# Zeno's Race

## Episode facts

- **Game:** Zeno's Race, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/GDezsriuczMB2FtAqARmY4
- **One-line idea:** Chase a tortoise through infinitely many steps and see how they add up to a finish line.
- **Chapters:** 0 Origins, 1 Achilles and the tortoise, 2 Stacking the halves, 3 Not every sum is finite, 4 The arrow, 5 What it means.

## Where the idea came from

In the fifth century BCE, in Elea, a Greek city on the coast of southern Italy, a philosopher named Zeno wrote a book of puzzles.

His teacher Parmenides argued that change and motion are illusions, and people mocked him for it. Zeno hit back by showing that ordinary beliefs about motion lead to absurdities too. If a distance can be split in half forever, how does anyone ever cross it?

Zeno's book is lost. We know it through Plato and Aristotle. Aristotle took the puzzles seriously. He replied that time divides just as finely as distance, and that the endless halves exist only as possible divisions, never as a finished infinite collection. Whether that answer works has been argued ever since.

Much later, mathematicians built tools that speak to the puzzles. Around 1350 Nicole Oresme showed that a certain endless sum of shrinking pieces grows without limit. In 1821 Augustin-Louis Cauchy built calculus on limits. And in 1954 the philosopher J. F. Thomson described a lamp that reopened the debate about endless tasks.

The timeline the game shows:

- **5th century BCE:** Zeno poses his paradoxes in Elea.
- **4th century BCE:** Aristotle's Physics records them and replies.
- **Around 1350:** Nicole Oresme shows that 1 + 1/2 + 1/3 + … grows without limit.
- **1821:** Cauchy's Cours d'analyse builds calculus on limits.
- **1954:** J. F. Thomson's lamp reopens the debate about endless tasks.

## The idea, simply

Long ago, a Greek thinker named Zeno made up puzzles about moving. To cross a room you must first go halfway, then half of what is left, and so on forever, so how does anyone ever get across?

A fast runner chases a slow tortoise that started ahead. Each time he reaches the spot where the tortoise was, it has crept a little further, so there is always another step. But the steps shrink so quickly that he still catches it, at a definite place and time.

Fill a square with half of it, then a quarter, then an eighth, and so on. You never quite fill it, but you can get as close as you like. That is what it means to say all those pieces add up to exactly one whole.

Pieces that keep getting smaller do not always add up to a fixed amount, though. One, plus a half, a quarter, an eighth and so on, stops at two. But one, plus a half, a third, a quarter and so on, keeps growing past any number you pick, just very slowly.

Frozen in a single moment, a flying arrow looks just like a still one, so when does it move? Compare where it is at two moments closer and closer together, and its speed settles on one exact value. Thinkers still argue about whether this answers everything Zeno was asking.

## The idea, properly

**Achilles and the tortoise.** In the game, Achilles runs 10 m a second and the tortoise 1 m a second, with a 100 m head start. Zeno's argument: first Achilles must reach the spot where the tortoise started, and by then it has crept ahead. Then he must reach that new spot, and it has crept ahead again. There is always another stage. But each stage is a tenth of the one before: 100 m, then 10 m, then 1 m, and so on, taking 10 s, 1 s, 0.1 s. Infinitely many stages add up to a finite distance and a finite time. Achilles draws level at 111.11… m, after 11.11… s.

**The limit.** Fill a square with 1/2 + 1/4 + 1/8 + … With 6 pieces the total is 63/64, leaving a gap of 1/64. No finite stack reaches 1. But pick any gap, however tiny, call it ε (epsilon), and there is a number of pieces N that leaves a smaller gap, and every piece after keeps it smaller still. For ε = 0.001, N is 10. That is what mathematicians mean when they say the sum equals 1: the number 1 is the limit.

**Not every sum is finite.** Pieces shrinking toward zero is not enough. The doubling-down sum, 1 + 1/2 + 1/4 + 1/8 + …, settles at 2. The harmonic sum, 1 + 1/2 + 1/3 + 1/4 + …, grows past any number, given enough terms. It is very slow: it takes 12,367 terms to pass 10. Oresme showed why around 1350 with a grouping argument.

**The arrow.** Zeno's third puzzle: at any single instant, an arrow in flight fills one place, just like an arrow at rest. Time is made of instants, so when does it move? In the game the arrow speeds up: after t seconds it has flown 5t² metres. Take snapshots at 1 second and a moment h later and divide distance by time. With h = 1 s that gives 15 m/s. As h shrinks, distance ÷ time closes in on 10 m/s. Calculus defines the speed at the instant as that limit. One snapshot alone gives 0 m in 0 s, which says nothing: speed belongs to how position changes around an instant.

Cauchy in 1821 put limits at the centre of calculus, and Weierstrass later made them fully precise with the ε idea. Since then the mathematics of Zeno's puzzles has been settled: endless sums can be finite, and motion has a well-defined speed at each instant.

**Thomson's lamp.** Does the mathematics also settle what really happens? Some philosophers say yes; others are not sure. In 1954 Thomson described a lamp. Switch it on at 0, off at half a minute, on at three quarters, off at seven eighths, halving the wait each time. All the switching fits inside one minute. At exactly one minute, is the lamp on or off? The game gives three replies. Thomson argued the lamp can't be on, since every switch on is followed by a switch off, and can't be off, for the same reason. Yet it must be one or the other. That is a contradiction, so such a "super-task" cannot be done at all. Some reply that the story only fixes the lamp before one minute; its state at one minute is left open, and an open question is not a contradiction. Others doubt any real switch could flip infinitely often, so the puzzle may say more about physics than about logic. The same questions touch Achilles: is his run one task, or infinitely many? People still argue, and the game does not pick a side.

### Key numbers

- **10 m/s, 1 m/s, 100 m head start:** the race in chapter 1.
- **111.11… m after 11.11… s:** where and when Achilles draws level.
- **63/64 with 6 pieces; N = 10 for ε = 0.001:** stacking the halves.
- **2:** where 1 + 1/2 + 1/4 + … settles.
- **12,367:** terms the harmonic sum needs to pass 10.
- **5t² and 10 m/s:** the arrow's flight and its speed at 1 second.

## What you can try in the game

**Chapter 0, Origins.** Zeno in Elea, Aristotle's reply, and the timeline from Oresme to Thomson.

**Chapter 1, Achilles and the tortoise.** Press "Next stage" to step through Zeno's stages, watching the lens magnify each one 10 times, then press "Run the race" and watch where Achilles draws level.

**Chapter 2, Stacking the halves.** Change the number of pieces and read the running total and the gap. Then pick your own ε and press "Use N pieces".

**Chapter 3, Not every sum is finite.** Predict where the harmonic sum ends up and how many terms it needs to pass 10, then add terms and compare it with the doubling-down sum, with even or ×10 spacing.

**Chapter 4, The arrow.** Shrink the time h between snapshots and watch distance ÷ h close in on 10 m/s, or try "One snapshot only". Then switch to Thomson's lamp and run the minute.

**Chapter 5, What it means.** Five takeaways and the small print.

## Common mistakes

- **"Infinitely many steps must take forever."** Steps that shrink fast enough add up to a finite distance and time. Achilles draws level at 111.11… m after 11.11… s.
- **"The sum of the halves never really equals 1."** No finite stack reaches 1, but "equals 1" means the limit: for any gap, a finite stack gets closer.
- **"If the pieces shrink to zero, the sum must be finite."** The harmonic sum's pieces shrink to zero, yet it grows past any number.
- **"An arrow has no speed at an instant."** Calculus defines speed at an instant as a limit of distance over time.
- **"Mathematics has closed every question Zeno raised."** The mathematics is settled. Whether limits answer the deeper question about infinitely many acts is still debated.

## What we don't know or simplified

- The speeds and head start are made up to keep the numbers round. Any faster runner catches up the same way.
- Zeno's own book is lost. We know his arguments mostly through Aristotle, who also offered his own reply.
- The game uses ordinary computer numbers, which round past about 15 significant digits, so the stage and ε sliders stop where they do.
- The harmonic plot uses exact sums up to 1,000 terms and the standard formula ln n + 0.5772… after that.
- A screen redraws about 60 times a second, so near the end it cannot show every switch of the lamp.
- The ×10 race lens and the speeding arrow are teaching pictures, not measurements.

## Sources

- Plato, Parmenides. Presents Zeno's book as a defence of Parmenides.
- Aristotle, Physics, Book VI. The main ancient source for Zeno's arguments about motion.
- Nicole Oresme, Quaestiones super geometriam Euclidis (around 1350). The grouping argument for the harmonic sum.
- A.-L. Cauchy, Cours d'analyse (1821). Limits and convergent series as the basis of analysis.
- J. F. Thomson, "Tasks and Super-Tasks", Analysis (1954). The lamp.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Zeno of Elea defending Parmenides, and Aristotle's reply. Explain the simple version (shrinking steps add up) before the advanced one (limits, the harmonic sum, the arrow). Use the key numbers: 111.11 m, 11.11 s, 1/2 + 1/4 + … = 1, 12,367 terms. Correct the mistakes. Present the Thomson's lamp replies fairly, with no verdict. Close by inviting listeners to open the game and try chapter 1, Achilles and the tortoise.
