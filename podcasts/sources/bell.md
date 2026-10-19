# Spooky Dice

## Episode facts

- **Game:** Spooky Dice, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/AaAYf3sazE9rVxREdABPfE
- **One-line idea:** Two players who can't talk, a game they can win at most 75% of the time, and a pair of particles that does better.
- **Chapters:** 0 Origins, 1 The game, 2 A shared secret, 3 Entangled pairs, 4 What it doesn't do, 5 What it means.

## Where the idea came from

In 1935 Albert Einstein, Boris Podolsky and Nathan Rosen asked in the journal Physical Review whether quantum mechanics describes reality completely. Their example was two particles that interact and then fly far apart. Measure one, and you can predict the matching result on the other with certainty, without touching it. So, they argued, that result must have existed all along, and a theory that leaves it out is incomplete.

The same year Erwin Schrödinger named the link Verschränkung: entanglement. In a 1947 letter to Max Born, Einstein called it spukhafte Fernwirkung, "spooky action at a distance".

David Bohm recast the puzzle with spins in 1951. For years many physicists treated it as philosophy. Then in 1964 John Bell showed it could be tested. If results are written in advance and no influence travels faster than light, the correlations between the two sides obey a limit, and quantum mechanics predicts they break it. In 1969 John Clauser, Michael Horne, Abner Shimony and Richard Holt wrote a version that labs could run. That version, known as CHSH, is the one the game turns into a game.

Labs checked, from Freedman and Clauser in 1972 to the loophole-free tests of 2015. The limit breaks.

The timeline the game shows:

- **1935:** Einstein, Podolsky and Rosen ask if quantum mechanics is complete, in Physical Review.
- **1964:** John Bell, "On the Einstein Podolsky Rosen Paradox", in Physics.
- **1969:** Clauser, Horne, Shimony and Holt propose a test labs can run.
- **1982:** Aspect, Dalibard and Roger switch the settings while the photons fly.
- **2015:** Delft, Vienna and NIST close the main loopholes together.
- **2022:** Nobel Prize in Physics to Alain Aspect, John Clauser and Anton Zeilinger.

## The idea, simply

Two friends sit in separate rooms and can't talk. Each is asked 0 or 1 and answers 0 or 1. They win if their answers match, except when both are asked 1, when the answers must differ. Whatever plan they agree on, they can win at most 3 rounds out of 4.

Even if they write a big book of plans together and carry matching dice so they always open the same page, it doesn't help. Each page is just one plan, and mixing plans can't beat the best single plan.

Now give each friend one of a pair of linked particles of light, and let it pick the answer. With the right dial settings, they win about 85 rounds out of 100, more than any plan could. So the particles' answers can't all have been decided ahead of time and carried along. Even so, the link can't be used to send a message: each friend's own results look like plain coin flips.

## The idea, properly

**The CHSH game.** Alice and Bob sit in rooms that can't talk to each other. Each round a referee flips two coins and asks Alice a bit x and Bob a bit y. Each answers 0 or 1, called a and b. They win if their answers match, unless both were asked 1; then they win if their answers differ. In symbols: a XOR b = x AND y.

**Why 75% is the ceiling.** Without talking, each player can only follow a table: what to say if asked 0, and what to say if asked 1. Each player has 4 possible tables, so there are 16 strategy pairs. To win all four question pairs, the answers must match for (0,0), (0,1) and (1,0), and differ for (1,1). The first three chain together: Alice-if-1 matches Bob-if-0, which matches Alice-if-0, which matches Bob-if-1. So for (1,1) they match too, and lose. At least one of the four is always lost. Every strategy pair wins either 75% or 25% of the time.

**Shared randomness doesn't help.** A book of instructions with matched dice is what physicists call a local hidden variable: answers written in advance, carried by each side, read off without any message passing. Einstein's "the result was there all along" is exactly this. The dice only choose a page. Every page wins 75% or 25%, so the whole book wins a weighted average of those, and an average can't beat its best entry. Private coin flips are the same: a coin just picks one table at random. That limit, at most 75% for any plan agreed in advance, is Bell's inequality in the CHSH form.

**Entangled pairs.** Now a source sends one photon of an entangled pair to each player. Each has a polariser dial with a setting for each question. The photon either passes (answer 0) or is blocked (answer 1). Alone, each photon is a fair coin. Together, quantum mechanics predicts the two results agree with probability cos² of the difference between the two dial angles. At the best angles, Alice at 0° and 45° and Bob at 22.5° and −22.5°, every question pair wins with probability cos²(22.5°), so the game is won 85.4% of the time. Boris Tsirelson proved in 1980 that no quantum strategy at all can do better. That is Tsirelson's bound.

**No signals.** Whatever Bob does with his dial, half of Alice's photons pass and half are blocked. The agreement only shows up when the two result tapes are brought together, by ordinary means no faster than light. Entanglement gives correlations, not signals.

**Loopholes.** Two gaps could let a pre-agreed plan fake the result. The locality loophole: if a slow signal could carry Alice's setting to Bob's side in time, a plan could cheat. Tests choose settings late and far apart, and Aspect's team switched settings while the photons were in flight in 1982. The detection loophole: if many particles go undetected, a plan could hide by "not showing up" on rounds it would lose, so tests need to catch most pairs. In 2015 a Delft team, using electron spins 1.3 km apart, and photon experiments in Vienna and at NIST closed both at once. Every test still assumes the setting choices aren't secretly linked to the source. That can be made less plausible but never tested away completely.

**The ruler.** The game ends on a ruler of win rates: 50% for guessing, 75% for any plan, 85.4% for quantum pairs, and 100% for an imaginary "PR box" that Sandu Popescu and Daniel Rohrlich described in 1994. Such a box would also send no messages. Nature, as far as anyone has measured, stops at 85.4%.

### Key numbers

- **75%:** the most any plan written in advance can win, with or without shared dice. Bell's limit in CHSH form.
- **25%:** the other possible win rate for a single strategy pair.
- **16:** the number of strategy pairs, 4 tables for each player.
- **85.4%:** the quantum win rate at the best angles, cos²(22.5°). Tsirelson's bound.
- **0°, 45°, 22.5° and −22.5°:** the best dial angles for Alice and Bob.
- **50%:** how often each player's photon passes, whatever the other does.
- **S = 8p − 4:** how a win rate p converts to the usual CHSH number S; classical S ≤ 2, quantum S ≤ 2√2.
- **1.3 km:** the distance between the electron spins in the 2015 Delft test.

## What you can try in the game

**Chapter 0, Origins.** Watch two labs receive photon pairs from a central source, with settings chosen afresh while each pair is in flight, and read the timeline from 1935 to the 2022 Nobel Prize.

**Chapter 1, The game.** Set Alice's and Bob's answer tables and play a round, or 100. Press "Try all 16" to fill the grid of strategy pairs. The best reach exactly 75%, and none beat it.

**Chapter 2, A shared secret.** Build a book of instruction pages, from "Best 8 pages", "All 16 pages", a random book or a blank one, and tap pages to use them more often. Play 1,000 rounds and watch the win rate settle on the book's average, never above 75%.

**Chapter 3, Entangled pairs.** Turn the four dials, try the best angles or all at 0°, or search 20,000 settings at random. Run 1,000 pairs or add 100,000 and watch the win rate approach 85.4%.

**Chapter 4, What it doesn't do.** Turn Bob's dial and send 2,000 pairs. Alice's tape stays half pass, half block. Press "Compare tapes" to see the agreement appear only when the two lists meet.

**Chapter 5, What it means.** See the ruler from 50% to 100%, with your own best tables, your book and your dials marked on it.

## Common mistakes

- **"A clever enough plan could beat 75%."** No plan agreed in advance can. Every single plan wins 75% or 25%, and any mix of plans is an average that can't beat its best entry.
- **"Shared dice or secret randomness change things."** They only pick a page from the book. That is exactly a local hidden variable, and it is still capped at 75%.
- **"Entanglement lets you send messages faster than light."** It does not. Each side alone sees fair coins, 50% pass whatever the other dial does. The pattern only shows when the tapes are compared by ordinary means.
- **"Quantum pairs can win every round."** They win about 85.4% at best. Tsirelson proved no quantum strategy does better; 100% belongs to the imaginary PR box.
- **"Bell's theorem tells us which interpretation of quantum mechanics is right."** It rules out local hidden variables but leaves open which assumption to give up. Views where results don't exist before measurement, Bohm's nonlocal pilot-wave theory, and many-worlds all predict the same numbers, and the game doesn't decide between them.
- **"The experiments have no assumptions left."** Every test still assumes the setting choices aren't secretly linked to the source. That can be made less plausible but never fully tested away.

## What we don't know or simplified

- The quantum rounds are a simulation of quantum predictions from a seeded pseudo-random generator, not a quantum device. The game holds no photons.
- The simulation itself is nonlocal: it reads both dial angles in one place, which two separated classical devices could not do. Real labs get these numbers from real particles.
- The model is ideal: a perfect entangled state, perfect polarisers and detectors, no lost pairs. Real experiments win less often and need careful statistics.
- CHSH is usually written with a number S rather than a win rate: classical S ≤ 2, quantum S ≤ 2√2, with S = 8p − 4.
- The search in chapter 3 only explores dial angles for one entangled state. Tsirelson's proof covers every quantum strategy.

## Sources

- A. Einstein, B. Podolsky, N. Rosen, "Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?", Physical Review 47, 777 (1935).
- E. Schrödinger, "Die gegenwärtige Situation in der Quantenmechanik", Die Naturwissenschaften 23 (1935).
- M. Born (ed.), The Born–Einstein Letters, Macmillan (1971): Einstein's 1947 letter.
- J. S. Bell, "On the Einstein Podolsky Rosen Paradox", Physics 1, 195 (1964).
- J. F. Clauser, M. A. Horne, A. Shimony, R. A. Holt, "Proposed Experiment to Test Local Hidden-Variable Theories", Physical Review Letters 23, 880 (1969).
- S. J. Freedman, J. F. Clauser, "Experimental Test of Local Hidden-Variable Theories", Physical Review Letters 28, 938 (1972).
- B. S. Cirel'son (Tsirelson), "Quantum generalizations of Bell's inequality", Letters in Mathematical Physics 4, 93 (1980).
- A. Aspect, J. Dalibard, G. Roger, "Experimental Test of Bell's Inequalities Using Time-Varying Analyzers", Physical Review Letters 49, 1804 (1982).
- S. Popescu, D. Rohrlich, "Quantum nonlocality as an axiom", Foundations of Physics 24, 379 (1994).
- B. Hensen et al., "Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres", Nature 526, 682 (2015); M. Giustina et al. and L. K. Shalm et al., Physical Review Letters 115 (2015).
- The Nobel Prize in Physics 2022, awarded to Alain Aspect, John F. Clauser and Anton Zeilinger, nobelprize.org.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with the 1935 EPR paper and Bell's 1964 test. Explain the simple version (two friends who can't talk win at most 3 rounds in 4) before the advanced one (entangled photons and cos²). Use the key numbers: 75%, 85.4%, 16 strategy pairs, 50%. Correct the mistakes, especially faster-than-light messages. Give no verdicts on interpretations. Close by inviting listeners to open the game and try chapter 4, What it doesn't do.
