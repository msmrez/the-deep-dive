# The 2-4-6 Game

## Episode facts

- **Game:** The 2-4-6 Game, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/AVsMUwLXHCbMmwimwnqfSG
- **One-line idea:** A rule hides behind three numbers. Find it, and notice how you go looking.
- **Chapters:** Part 0 Origins, Part 1 Play, Part 2 What happened, Part 3 Popper's move, Part 4 When confirming is fine, Part 5 What it means.

## Where the idea came from

In 1960 Peter Wason, a psychologist at University College London, published a small puzzle with a large point.

He told each participant that the numbers 2, 4, 6 fit a simple rule. They could find the rule by proposing triples of their own, and he would say whether each one fit. When they felt sure, they announced it.

Most people quickly formed a guess, such as "numbers going up by two", and then tried triples like 8, 10, 12 or 20, 22, 24. Every one fit. Many announced their guess with confidence, and it was wrong. The rule was simply any three numbers in increasing order.

The idea behind the task was older. In 1934 the philosopher Karl Popper had argued that no number of agreeing cases can prove a general claim, while one clear counterexample can refute it. Science, he said, moves forward by trying to break its own theories. Wason asked whether people reason that way when left alone. Mostly they looked for cases that agreed.

Later work, notably by Joshua Klayman and Young-Won Ha in 1987, showed when that habit does little harm. The game shows both sides.

The timeline the game shows:

- **1934:** Karl Popper publishes Logik der Forschung in Vienna: theories are tested by trying to refute them.
- **1959:** Popper's English edition, The Logic of Scientific Discovery.
- **1960:** Peter Wason reports the 2-4-6 task in the Quarterly Journal of Experimental Psychology.
- **1966:** Wason's card-turning "selection task", the subject of another game in The Deep Dive, Four Cards.
- **1987:** Klayman and Ha argue that testing cases you expect to fit is often a sound strategy.
- **1998:** Raymond Nickerson reviews confirmation bias across many fields.

## The idea, simply

A scientist told people that 2, 4, 6 follows a secret rule and let them try other numbers to find it. Many guessed something like "go up by two" and only tried numbers that fit their guess, so they never found out they were wrong. The real rule was just "numbers that get bigger".

A test where both your guess and the rule say yes feels good but teaches you nothing new. Only a surprise, where the answer is not what your guess expected, can show your guess is wrong.

Seeing a thousand white swans cannot prove all swans are white, but one black swan proves they are not. So the smart move is to look for the case that would break your idea.

But trying numbers you expect to fit is not always a mistake. It catches a guess that is too wide, while trying numbers you expect to fail catches a guess that is too narrow. In the 2-4-6 game the natural guesses were all too narrow, so only the second kind could help. Since you usually do not know which mistake you are making, try both.

## The idea, properly

**Four places a test can land.** Compare your guess with the hidden rule.

- **In both.** Your guess says yes, and it fits. Pleasant, but it cannot tell your guess from the rule.
- **Guess only.** Your guess says yes, and it does not fit. Your guess is too broad here.
- **Rule only.** Your guess says no, and it fits. Your guess is too narrow here.
- **Neither.** Your guess says no, and it does not fit. Expected.

Only the two middle kinds surprise you, and only surprises can show a guess is wrong. When your guess sits inside the rule, as "up by two" sits inside "increasing", the guess-only part is empty. A yes-test then always fits. Only a no-test, landing in the rule-only band, can show you are too narrow.

**Popper's move.** A thousand agreeing cases cannot prove "all swans are white". For centuries Europeans had only seen white swans. In 1697 Willem de Vlamingh's Dutch expedition recorded black swans in Western Australia. No count of white swans could have shown the claim was safe; one sighting settled it. Popper turned this asymmetry into a method: state your idea so it could be wrong, then aim your tests where it would break. A rule that survives hard attempts to break it earns trust. One that only collects agreement has not been tested yet.

**The positive test strategy.** In 1987 Klayman and Ha gave the habit of testing expected yeses this name. A yes-test can expose a guess that is too broad. A no-test can expose a guess that is too narrow. Wason's rule made every natural guess too narrow, so yes-tests could never fail. When your guess is broader than the truth, or a similar size, yes-tests often find the mistake fast. And when the truth is rare, a no-test usually just comes back "doesn't fit" and teaches little. Wason's task punishes yes-tests because the rule was much broader than any natural guess. Many real problems are not built that way.

**The chances.** In chapter 4 the game estimates, for four replays, the chance that one random yes-test or one random no-test exposes the guess. It counts whole-number triples from 0 to 20 and uses 24,000 seeded random draws.

### Key numbers

- **2, 4, 6:** the starting triple. **8, 10, 12 and 20, 22, 24:** typical tests that fit.
- **1934 and 1960:** Popper's Logik der Forschung and Wason's task.
- **1697:** de Vlamingh's expedition records black swans in Western Australia.
- **4 places:** in both, guess only, rule only, neither.
- **1987:** Klayman and Ha's positive test strategy.
- **0 to 20 and 24,000:** the range of whole numbers and the number of seeded draws behind the chances.

## What you can try in the game

**Part 0, Origins.** See a card and a sealed envelope, the set-up of Wason's task, and the timeline from Popper to Nickerson.

**Part 1, Play.** Pick a guess, test any three numbers, and announce the rule when you are sure. There is no limit on tests. Press New hidden rule for a fresh one.

**Part 2, What happened.** Open the envelope and see where each of your tests landed among the four places. Compare with a made-up typical record in the style Wason described.

**Part 3, Popper's move.** Replay with a coach that suggests triples your guess says should not fit. If one fits anyway, you have learned something.

**Part 4, When confirming is fine.** Step through four replays and compare a random yes-test with a random no-test.

**Part 5, What it means.** Read the four kinds of test and what each can show.

## Common mistakes

- **"Every test that fits makes my guess more certain."** A yes-test that fits cannot tell your guess from the rule when your guess sits inside it.
- **"Testing cases you expect to fit is always a bias."** It catches guesses that are too broad. It failed in Wason's task because every natural guess was too narrow.
- **"Enough agreeing cases prove a rule."** Agreeing cases can never prove a general rule. One clear counterexample can sink it.
- **"No-tests are always better."** When the truth is rare, a no-test usually comes back "doesn't fit" and teaches little. Use both.
- **"People who failed were careless."** Many announced their guess with confidence after every test fit. The task was built so that natural tests could not fail.

## What we don't know or simplified

- The game simplifies Wason's study. His participants wrote down a reason with each triple and could state any rule in their own words; in the game you choose from a list or a small builder.
- Rules are checked by comparing them on many triples, including some with halves and negatives, which is a check, not a proof.
- Region sizes and chances count whole numbers 0 to 20 only, estimated from seeded random draws, and the diagrams are not to scale.
- The typical record in part 2 is made up, in the style Wason described.
- Real hypothesis testing has noisy evidence and costs; the game has neither.

## Sources

- Wason, P. C. (1960). On the failure to eliminate hypotheses in a conceptual task. Quarterly Journal of Experimental Psychology, 12, 129–140.
- Popper, K. (1934). Logik der Forschung. Vienna: Springer. English edition: The Logic of Scientific Discovery (1959). London: Hutchinson.
- Klayman, J., & Ha, Y.-W. (1987). Confirmation, disconfirmation, and information in hypothesis testing. Psychological Review, 94, 211–228.
- Nickerson, R. S. (1998). Confirmation bias: A ubiquitous phenomenon in many guises. Review of General Psychology, 2, 175–220.
- Wason, P. C. (1966). Reasoning. In B. M. Foss (Ed.), New Horizons in Psychology. Harmondsworth: Penguin.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Wason's 1960 task and Popper's 1934 idea of refuting theories. Explain the simple version (only surprises show a guess is wrong) before the advanced one (yes-tests catch too-broad guesses, no-tests catch too-narrow ones). Use the key numbers: 2, 4, 6, 1697 black swans, 4 places, 1987. Correct the mistakes, especially that confirming is always a bias. No verdicts on open questions. Close by inviting listeners to try Part 3, Popper's move.
