# Laplace's Demon

## Episode facts

- **Game:** Laplace's Demon, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/7LndjpDUyRuLNk3c92KUd6
- **One-line idea:** Know everything about now, and you know what comes next. Test that with a clockwork table, a slightly blurry eye and a machine that guesses your choices.
- **Chapters:** 0 Origins, 1 Clockwork, 2 The squint, 3 Predict yourself, 4 Free will, 5 What it means.

## Where the idea came from

Pierre-Simon Laplace spent decades on the motions of the planets. Using Newton's gravity, he showed that puzzling drifts in the orbits of Jupiter and Saturn came from the two planets tugging on each other. The solar system looked like a vast clockwork that ran itself.

In 1814 he opened his Essai philosophique sur les probabilités with a thought experiment. Treat the present as the effect of the past and the cause of the future. Picture an intellect that knew every force and every position at one instant, and could do the sums. For it, he wrote, in the game's translation: "Nothing would be uncertain for it, and the future, like the past, would be present before its eyes."

His point was about probability: you need it because you are not that intellect. Later writers called it a demon. The idea was old. The Stoics spoke of fate as a chain of causes, and Spinoza and Leibniz held that nothing happens without a reason that fixes it. Laplace turned it into a calculation you could almost imagine doing.

Three questions followed. Can the sums really be done? Could the demon predict you? And if it could, would you still be free?

The timeline the game shows:

- **3rd century BC:** The Stoic Chrysippus describes fate as an unbroken chain of causes.
- **1677:** Spinoza's Ethics: in nature nothing is contingent.
- **1814:** Laplace imagines an intellect for whom the future is as present as the past.
- **1890:** Poincaré finds the three-body problem can blow up tiny differences.
- **1927:** Heisenberg's uncertainty principle: position and momentum cannot both be pinned down.
- **1983:** Libet times a brain signal that starts before the felt urge to move.

## The idea, simply

Long ago, a scientist imagined a super-mind that knew where every tiny bit of the world was and how it was moving. If it could do all the sums, it could tell the whole future, like reading ahead in a book.

On a pretend pool table where balls follow one exact rule, with no wobble and no rounding, you really can write down where the balls will be later and be exactly right. But if the demon measures where a ball starts just a tiny bit wrong, every bounce off a round post makes that mistake bigger. Measuring far more carefully only lets you see a little further ahead.

People have habits, so a little program can often guess your next button press better than a coin would. But if it tells you its guess first, you can just do the opposite.

To see the future perfectly, the demon would need to know exactly how everything works, measure everything with endless care, and keep its guesses secret. Whether our world even works like clockwork is still an open question, and whether that would leave us free is a different question again.

## The idea, properly

**Clockwork.** In chapter 1 you are the demon. The table follows one exact rule. Each tick, every ball moves one square. A ball at the rail turns round. Two balls meeting head-on in a square both turn a quarter turn. All positions are whole numbers, so nothing is ever rounded. Knowing the whole state, you can work out any tick ahead: the game lets you seal a forecast 120 ticks ahead and watch it match. The rule can also be undone step by step, so the demon sees the past as clearly as the future.

**The squint.** In chapter 2 the table has round posts and the ball's position is a real number. The demon still knows the laws perfectly; it only measures the starting position slightly wrong. Each bounce off a curved post multiplies the error. The gap grows by a roughly constant factor per unit of time. So each extra digit of precision buys about the same extra stretch of foresight. Going from 6 digits to 12 is a millionfold sharper measurement, and it only about doubles how far ahead you can see. Foresight grows with the logarithm of precision. This is chaos.

**Predict yourself.** In chapter 3 you press Left or Right as randomly as you can. Before each press a small program seals a guess. It remembers what you did after each run of your last one to five choices and bets on your usual next move. That is an n-gram predictor, in the spirit of a demo the computer scientist Scott Aaronson has described. Most people switch sides too often, or fall into rhythms, so the machine often reads them better than chance. The twist comes with an announced guess. When the machine shows its forecast before you choose, a defier who always flips the announced guess beats every predictor, every time. This is a diagonal argument. It applies to forecasts the chooser gets to see. A sealed forecast can, in principle, be right every time.

**Free will.** Chapter 4 takes one scene: round 12 of the guessing game, where you weighed it up and pressed Right. Roll the world back to the instant before and replay it 20 times. Each view answers differently:

- **Hard determinism**, in a classic statement by Baron d'Holbach in 1770: every event is fixed by earlier events and the laws, so you press Right every time, and nobody has free will. Its main objection is that it may use the wrong sense of "could have done otherwise", and physics may not be deterministic at all.
- **Libertarian free will**, held by Thomas Reid, Roderick Chisholm and Robert Kane: some choices leave more than one outcome possible, and you settle which. Replays may differ. Its main objection is the luck objection.
- **Compatibilism**, from Hobbes and Hume to Harry Frankfurt and Daniel Dennett: free will is acting from your own reasons without coercion, and determinism does not threaten that. Its main objection is van Inwagen's consequence argument of 1983.
- **Hard incompatibilism**, defended by Derk Pereboom: deserved blame and praise fit neither determinism nor chance, though forward-looking responsibility can remain.
- **Quantum dice** is a question about physics, not a view: on the standard reading quantum mechanics makes some events irreducibly random, but some interpretations are deterministic, and randomness is not control.
- **Libet's lab:** in 1983 a slow build-up of brain activity began about half a second before a wrist flick, while the reported urge came about a fifth of a second before it. Critics question the timing reports and the arbitrary task, and Schurger, Sitt and Dehaene in 2012 showed that random noise averaged backwards can look like the same ramp.

The game does not pick a winner. Each view has serious defenders and serious objections.

### Key numbers

- **1814:** Laplace's thought experiment.
- **120 ticks:** how far ahead you seal a forecast on the clockwork table.
- **6 digits to 12:** a millionfold sharper measurement that only about doubles foresight.
- **1 to 5:** how many of your last choices the guessing machine remembers.
- **200:** the presses each test player makes: a coin, a habit-bound script and a defier.
- **20:** replays of the rewound choice in chapter 4.
- **About half a second and about a fifth of a second:** the readiness potential and the reported urge before movement in Libet's study.
- **About 16 significant digits:** the precision of the ordinary 64-bit numbers the squinting table uses.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Chrysippus to Libet and Laplace's own words.

**Chapter 1, Clockwork.** Seal a forecast 120 ticks ahead and let the table catch up. Tap squares to add or remove balls, run the table backwards, or rewind to tick 0.

**Chapter 2, The squint.** Choose the measurement error and watch the real ball and the demon's forecast part ways, then read the charts of the growing gap and the cost of foresight.

**Chapter 3, Predict yourself.** Press Left and Right with the F and J keys, with a sealed guess and then an announced guess. Let a coin, a habit-bound script and a defier each play 200.

**Chapter 4, Free will.** Pick a view, from hard determinism to Libet's lab, and roll back and replay the choice 20 times.

**Chapter 5, What it means.** See the four things the demon would need: exact laws and the whole present, infinite precision, silence, and a deterministic world.

## Common mistakes

- **"Determinism means predictability."** Prediction in principle and in practice are different things. Predictability also needs measurement, computing power and silence.
- **"Measuring a bit better fixes chaos."** Each extra digit buys only a fixed bit more foresight; a millionfold sharper measurement only about doubles it.
- **"If a machine can guess my choices, I am not free."** Being guessed shows your choices have patterns. It says nothing either way about whether they are free.
- **"The defier proves people are unpredictable."** The argument covers announced forecasts only. It does not show people are unpredictable or that determinism is false.
- **"Quantum randomness gives us free will."** A random jolt is not you choosing. Randomness is not control.
- **"Libet proved the brain decides before you do."** That is the popular reading. The timing reports, the task and the meaning of the ramp are all disputed.

## What we don't know or simplified

- The clockwork table is a lattice gas: balls hop between squares under a rule chosen so that it can be undone exactly. Real billiard balls are not so tidy.
- The squinting table uses ordinary 64-bit numbers, about 16 significant digits, so even the "real" ball is a computer approximation. The pattern, foresight growing with the number of digits, is typical of chaotic systems; the rate depends on the table.
- The guessing machine is a simple 5-gram predictor.
- Chapter 4 squeezes big literatures into a few lines. There are more positions, such as semicompatibilism, illusionism and revisionism, and each view comes in many versions.
- Whether the world is deterministic, and whether that leaves room for free will, are open questions.

## Sources

- Laplace, P.-S. (1814). Essai philosophique sur les probabilités. Paris: Courcier.
- Spinoza, B. (1677). Ethica, Part I, Proposition 29.
- Hume, D. (1748). An Enquiry Concerning Human Understanding, Section VIII, "Of Liberty and Necessity".
- Poincaré, H. (1890). Sur le problème des trois corps et les équations de la dynamique. Acta Mathematica 13, 1–270.
- Heisenberg, W. (1927). Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik. Zeitschrift für Physik 43, 172–198.
- Frankfurt, H. G. (1969). Alternate possibilities and moral responsibility. Journal of Philosophy 66, 829–839.
- Frankfurt, H. G. (1971). Freedom of the will and the concept of a person. Journal of Philosophy 68, 5–20.
- Libet, B., Gleason, C. A., Wright, E. W. & Pearl, D. K. (1983). Time of conscious intention to act in relation to onset of cerebral activity (readiness-potential). Brain 106, 623–642.
- van Inwagen, P. (1983). An Essay on Free Will. Oxford: Clarendon Press.
- Dennett, D. C. (1984). Elbow Room: The Varieties of Free Will Worth Wanting. Cambridge, MA: MIT Press.
- Kane, R. (1996). The Significance of Free Will. Oxford University Press.
- Pereboom, D. (2001). Living Without Free Will. Cambridge University Press.
- Schurger, A., Sitt, J. D. & Dehaene, S. (2012). An accumulator model for spontaneous neural activity prior to self-initiated movement. PNAS 109(42), E2904–E2913.
- Stanford Encyclopedia of Philosophy: Free Will; Causal Determinism.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Laplace's 1814 intellect and his planetary clockwork. Explain the simple version (know now, know next) before the advanced one (chaos, announced forecasts and the free will views). Use the key numbers: 120 ticks, 6 to 12 digits, 5-gram, half a second. Correct the mistakes, especially that determinism means predictability. Give no verdicts on free will or other open questions. Close by inviting listeners to open the game and try chapter 3, Predict yourself.
