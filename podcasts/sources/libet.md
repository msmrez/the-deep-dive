# Libet's Clock

## Episode facts

- **Game:** Libet's Clock, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/P4zfnA3aqaGRmDoVdedddt
- **One-line idea:** Does the brain decide before you do? Time your own urge, then look at what the brain signal can and cannot tell you.
- **Chapters:** 0 Origins, 1 The clock, 2 The signal, 3 Readings, 4 Accumulator, 5 What it means.

## Where the idea came from

In 1965 Hans Helmut Kornhuber and Lüder Deecke, in Freiburg, recorded scalp EEG while people made self-paced finger movements. They stored the recordings and averaged them backwards from each movement. A slow negative shift appeared up to a second or more before the act. They called it the Bereitschaftspotential, the readiness potential, or RP.

Many people had assumed a voluntary act starts with a conscious decision. Benjamin Libet, a physiologist in San Francisco, asked when that decision is felt. In a 1983 paper in the journal Brain, with Curtis Gleason, Elwood Wright and Dennis Pearl, subjects flexed their wrist whenever they wished while watching a spot circle an oscilloscope face every 2.56 seconds. Afterwards they reported where the spot was when they first felt the urge, which Libet called W.

For spontaneous acts the RP began about 550 milliseconds before the movement, and W about 200 milliseconds before it. The brain's build-up came first by roughly 350 milliseconds. What that shows has been argued over ever since.

The timeline the game shows:

- **1965:** Kornhuber and Deecke report the readiness potential (Bereitschaftspotential).
- **1983:** Libet, Gleason, Wright and Pearl time the urge with a clock, in Brain.
- **1985:** Libet sets out the result and his veto idea in Behavioral and Brain Sciences.
- **1999:** Haggard and Eimer find the side-specific signal tracks the urge better.
- **2008:** Soon and colleagues decode a left or right choice from fMRI seconds early.
- **2012:** Schurger, Sitt and Dehaene propose the accumulator model.

## The idea, simply

Scientists put sensors on people's heads and asked them to move a hand whenever they liked. A slow wave in the brain started to build up before the person said they felt like moving. People still argue about what that wave means.

In the game you watch a dot go round a clock, press a key whenever you feel like it, and then show where the dot was at the very moment you first felt like pressing.

People have read the same result in very different ways. Some say you can still stop at the last moment. Some say the early wave is just background buzz that looks like a plan once you average it. Others ask whether anyone can time a feeling that precisely. The game does not pick a side.

## The idea, properly

**The clock.** The spot goes round once every 2.56 seconds, as in Libet's setup. Each of the 60 marks is about 43 milliseconds. Your W is the angle between where you place the spot and where it really was at the press, turned into time: W = Δangle ÷ 360° × 2.56 s. Earlier than the press is negative. Because the clock repeats, an answer can only be read within half a turn, ±1.28 seconds. Practice mode asks for the spot at the press itself, which shows your reading error. Libet ran similar checks to correct his W values.

**The signal.** A real RP comes from averaging dozens of EEG trials aligned to the start of muscle activity. Libet split his series in two. When subjects reported no pre-planning (type II), the main rise began about 550 milliseconds before the movement. When some pre-planning crept in (type I), it began around a second or more before. W sat near −200 milliseconds in both. These are rounded summaries; Libet's series varied, and his W values move by tens of milliseconds depending on how they are corrected.

**The veto.** Libet did not read his result as the end of conscious control. He argued that once you become aware of the urge, about 200 milliseconds before the act, there is still time for the conscious mind to block it. Subjects in his lab sometimes reported vetoing an urge. In a 2016 study, people playing a duel against a computer that read their brain signals could still cancel a movement until about 200 milliseconds before it began.

**Seconds early, a little better than a coin.** In 2008 Soon, Brass, Heinze and Haynes had people choose freely to press with the left or right hand. Pattern analysis of fMRI carried information about the hand about 7 seconds before the reported decision; because the blood-flow signal lags the brain activity behind it, the authors put the true lead at up to about 10 seconds. Accuracy was modest, about 60% where guessing gives 50%. The signal may reflect a leaning, not a fixed outcome, and the task was a binary choice with no stakes.

**A ramp made by lining up.** Schurger, Sitt and Dehaene modelled a self-paced move as a leaky accumulator: a weak steady push plus ongoing noise, with the movement made when the sum crosses a threshold. Average many runs backwards from each crossing and you get a slow ramp that looks like a readiness potential, yet in the model no early decision exists. The crossing is set by whichever noise happened to arrive. They also found that when people were interrupted with a random cue, quick responses were preceded by a small RP-like drift.

**Timing worries.** You split your attention between a moving spot and a feeling. Libet checked reports with skin stimuli at known times, and they were off by tens of milliseconds. The report is made after the act: Banks and Isham (2009) delayed a beep after the press and reported W moved later with it. Paying attention to the urge changes brain activity (Lau and colleagues, 2004). RP and W are both averages, never compared on a single act. Haggard and Eimer (1999) found the general RP did not track W across trials, while the lateralised RP did.

The readings answer different questions. None of them settles whether you have free will, which depends also on what you mean by the term, a philosophical question as much as a lab one.

### Key numbers

- **2.56 seconds, 60 marks, about 43 ms:** one turn of Libet's clock, and one mark on it.
- **About −550 ms:** onset of the averaged RP for spontaneous acts.
- **About −200 ms:** the reported urge, W.
- **About 350 ms:** how far the build-up led the reported urge.
- **About 200 ms:** how late a movement could still be cancelled in the 2016 duel study.
- **Up to about 10 s, about 60% against 50%:** the fMRI prediction lead and accuracy in Soon et al. 2008.

## What you can try in the game

**Chapter 0, Origins.** Read how a slow wave in averaged EEG became a question about when a decision is felt.

**Chapter 1, The clock.** Start with "Practice: report the press" to see your own reading error, then switch to "Urge trials: report W". Let the spot circle once, press Space when you like, and drag the spot to where it was when you felt the urge.

**Chapter 2, The signal.** Switch between Type II: spontaneous and Type I: some pre-planning, and replay the sweep. If you ran urge trials, your own average W is marked.

**Chapter 3, Readings.** Use the tabs for Libet's veto, Soon et al. 2008, Schurger et al. 2012 and Timing worries, each with its source.

**Chapter 4, Accumulator.** Press "Watch one run" or add 100 runs. Change the steady push, leak, noise and threshold. Compare runs lined up at the crossing, which ramp up, with runs lined up at random moments, which stay flat.

**Chapter 5, What it means.** A summary of what the clock can and cannot show.

## Common mistakes

- **"Science has proved free will is an illusion."** The game takes no side. The finding is that averaged activity builds before the reported urge; what that means is still argued, and depends on what you mean by free will.
- **"The brain signal predicts the choice with certainty."** In Soon et al. 2008, accuracy was about 60% where guessing gives 50%.
- **"W is a precise measurement of a feeling."** Clock reports can be shifted by attention and by events after the act, and each mark is about 43 ms.
- **"The RP must be a decision forming."** It may reflect preparation, or partly the averaging of background fluctuations, as the accumulator shows. The model shows a ramp can arise without an early decision; it does not show that this is what happens in your brain.
- **"Libet thought conscious control was impossible."** He argued awareness might still veto an act.
- **"RP and W were compared on each press."** Both are averages over many trials.

## What we don't know or simplified

- Your W in the game comes from a browser and your own judgement. It is not a lab measurement and records no brain signal. Key timing adds a few milliseconds of jitter, and screens refresh every 8 to 17 ms.
- The RP curve is drawn from rounded published numbers. It is not data, and it is drawn with negative voltage upwards, a common EEG convention.
- The accumulator has a single unit, white noise and hand-picked parameters. Real models fit EEG and waiting times.
- Flexing a wrist at a random moment is very unlike a choice that matters to you. Results may not carry over.
- An "urge" is hard to define, and people may differ in what they report.

## Sources

- Kornhuber HH, Deecke L (1965). Hirnpotentialänderungen bei Willkürbewegungen und passiven Bewegungen des Menschen: Bereitschaftspotential und reafferente Potentiale. Pflügers Archiv 284: 1–17.
- Libet B, Gleason CA, Wright EW, Pearl DK (1983). Time of conscious intention to act in relation to onset of cerebral activity (readiness-potential). Brain 106: 623–642.
- Libet B (1985). Unconscious cerebral initiative and the role of conscious will in voluntary action. Behavioral and Brain Sciences 8: 529–566.
- Haggard P, Eimer M (1999). On the relation between brain potentials and the awareness of voluntary movements. Experimental Brain Research 126: 128–133.
- Lau HC, Rogers RD, Haggard P, Passingham RE (2004). Attention to intention. Science 303: 1208–1210.
- Soon CS, Brass M, Heinze HJ, Haynes JD (2008). Unconscious determinants of free decisions in the human brain. Nature Neuroscience 11: 543–545.
- Banks WP, Isham EA (2009). We infer rather than perceive the moment we decided to act. Psychological Science 20: 17–21.
- Schurger A, Sitt JD, Dehaene S (2012). An accumulator model for spontaneous neural activity prior to self-initiated movement. PNAS 109(42): E2904–E2913.
- Schultze-Kraft M et al. (2016). The point of no return in vetoing self-initiated movements. PNAS 113(4): 1080–1085.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with the 1965 readiness potential and Libet's 1983 clock. Explain the simple version (a wave builds before the felt urge) before the advanced one (veto, fMRI, accumulator, timing worries). Use the key numbers: 2.56 s, −550 ms, −200 ms, 350 ms, 60% vs 50%. Correct the mistakes. Give no verdict on free will; present each reading fairly. Close by inviting listeners to open the game and try chapter 1, The clock.
