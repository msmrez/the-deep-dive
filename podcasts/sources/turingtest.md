# The Imitation Game

## Episode facts

- **Game:** The Imitation Game, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Pfo2VYXCnqcSaFJBaK8EuT
- **One-line idea:** Turing's test: can a machine pass for a person? Judge a conversation and learn what the test does and doesn't show.
- **Chapters:** 0 Origins, 1 The game, 2 ELIZA, 3 What it measures, 4 Today, 5 What it means.
- **Stance:** the game gives no verdict on whether machines think, and neither should the episode.

## Where the idea came from

In 1950 Alan Turing, then at the University of Manchester, published "Computing Machinery and Intelligence" in the philosophy journal Mind. It begins: "I propose to consider the question, 'Can machines think?'"

He thought that defining "machine" and "think" by everyday use would turn the question into an opinion poll, so he replaced it with a game. In the original imitation game, an interrogator in a separate room exchanges typed messages with a man and a woman and tries to tell which is which. The man tries to mislead. Turing then asked: what happens when a machine takes the man's part? Will the interrogator be wrong as often?

Turing listed nine objections to machine thinking and answered each one. He also made a forecast: in about fifty years, a computer with a store of about 10^9 bits could play so well that an average interrogator would have no more than a 70% chance of a correct identification after five minutes of questioning. He added that by the end of the century people would speak of machines thinking without expecting to be contradicted.

His earlier abstract computing machine, from his 1936 paper On Computable Numbers, is the subject of another Deep Dive game, The Endless Tape.

## The idea, simply

Nobody could agree what "thinking" means, so Alan Turing suggested a game instead. You chat by typed notes with two hidden players, one a person and one a machine, and try to guess which is which. If the machine fools you as often as a person would, he asked, what is left to argue about?

ELIZA was an old chat program that understood nothing. It spotted a key word in what you typed, swapped "I" for "you", and handed your own words back as a question, like a parrot with good manners. People still felt it was listening.

Turing knew people would object, so he listed their reasons and answered them himself. Later, others said the game only checks whether a machine can pretend well, which might be a different skill from thinking. Today's chat programs learned from huge amounts of human writing, so in a short chat many people can't tell them from a person. Whether that means a machine thinks is still argued, and the game leaves it to the player.

## The idea, properly

**The procedure.** Turing's game has three parties: one interrogator and two hidden witnesses, with typed messages only, so voices and faces give nothing away. He turned a debate about words into a procedure: hidden witnesses, typed messages, a judge, a time limit, a score. That made the question testable, and it also made every result depend on the details of the procedure.

**ELIZA.** Joseph Weizenbaum wrote ELIZA at MIT and described it in 1966, naming it after Eliza Doolittle in Shaw's Pygmalion. Its best-known script, DOCTOR, imitates a Rogerian psychotherapist, who mostly reflects what the client says, so the program could say almost nothing about the world without seeming odd. It finds the highest-ranked keyword in your sentence, matches a pattern, reflects your words ("I" becomes "you", "my" becomes "your", "am" becomes "are") and drops them into a reply template. "I am sad" comes back as "you are sad". A few dozen rules like these were enough to make people confide in a program.

Weizenbaum wrote that his secretary, who had watched him build it, asked him to leave the room so she could talk to it in private. The "ELIZA effect" now names any case where people credit a simple program with understanding. In Computer Power and Human Reason (1976) he argued that some tasks need human judgment and care and should not be handed to computers.

**Turing's nine objections.** Section 6 of his paper takes nine "contrary views" one by one: the theological objection; the "heads in the sand" objection; the mathematical objection, from Gödel's theorem; the argument from consciousness; arguments from various disabilities, such as the claim that a machine could never enjoy strawberries and cream; Lady Lovelace's objection, that a machine can only do what we order it to; continuity in the nervous system; the informality of behaviour; and extra-sensory perception. He took the telepathy one more seriously than most readers expect, suggesting a "telepathy-proof room".

**Later criticism.** Critics ask whether the game measures the right thing. It rewards imitation, so honesty counts against the machine: an honest program that admits it is a machine loses at once. In Turing's own sample dialogue, the witness pauses about 30 seconds and gets a sum wrong (105621 for 105721), as a person might. A verdict depends on time, topic and how suspicious the judge is. In 1980 John Searle argued that behaviour alone cannot show understanding, using a person who follows a rulebook to answer Chinese messages. In 1981 Ned Block imagined a machine storing a sensible reply for every possible conversation up to some length; it could pass, yet few would call a giant lookup table intelligent.

**Contests.** From 1991 Hugh Loebner funded a yearly contest. A bronze medal went to the most humanlike program each year; the gold and silver prizes, for a program judges could not tell from a person, were never awarded. Winners often leaned on tricks: typos, jokes, changing the subject.

On 7 June 2014, 60 years after Turing's death, the University of Reading ran a test at the Royal Society in London. The next day it announced that Eugene Goostman had convinced 33% of judges in five-minute chats, reported as 10 of 30, and called this a pass. Eugene presented as a 13-year-old boy from Odessa, Ukraine, writing in his second language, so gaps and odd grammar looked natural. The 30% threshold came from Turing's forecast, which he gave as a prediction, never a pass mark. The same bot had reportedly scored 29% at a 2012 event.

**Today.** Modern chatbots are trained on vast amounts of human text, and the cues that gave ELIZA away are mostly gone. In a 2025 preprint, Cameron Jones and Benjamin Bergen ran three-party, five-minute tests as Turing described them. GPT-4.5, told to adopt a humanlike persona, was picked as the human 73% of the time; LLaMa-3.1 with a persona, 56%; ELIZA, as a baseline, 23%; GPT-4o without a persona, 21%. Results depended strongly on the prompt. It is one study, with short chats and specific judges: a data point.

**Other tests.** CAPTCHA, named in a 2003 paper by Luis von Ahn, Manuel Blum, Nicholas Hopper and John Langford, is a reverse Turing test: a computer gives it and a human passes, originally by reading distorted text. Software later learned to read most of it. In 2011 Hector Levesque proposed the Winograd Schema Challenge: sentences with an ambiguous pronoun where one word flips the answer, as in "The trophy doesn't fit in the brown suitcase because it is too big", or "too small". Large language models later scored above 90%; a 2023 paper argued the challenge was defeated without settling what it was meant to answer.

### Key numbers

- **1950:** Turing's paper. **Nine** objections answered.
- **About 10^9 bits, about fifty years, no more than 70%, five minutes:** Turing's forecast.
- **33%, 10 of 30 judges:** the 2014 Eugene Goostman claim.
- **73%, 56%, 23%, 21%:** the 2025 preprint's results.
- **Above 90%:** language models on Winograd schemas.

## What you can try in the game

**Chapter 1, The game.** Be the interrogator. Ask questions from the menu or type your own, compare A and B, then say which is the machine. Questions needing facts, memory or common sense expose the bot fast. Then try ones it handles well, such as "I'm feeling a bit sad today".

**Chapter 2, ELIZA.** Chat with the bot and watch the trace show the keyword, the pattern and the reflected words.

**Chapter 3, What it measures.** Tap the cards for the nine objections, the criticisms and the Eugene Goostman story.

**Chapter 4, Today.** See the 2025 chart, try a CAPTCHA where a machine is the judge, and solve some Winograd sentences.

## Common mistakes

- **"Turing set a 30% pass mark."** He forecast that by about 2000 judges would be right no more than 70% of the time after five minutes. He never set it as a pass mark.
- **"Eugene Goostman passed the Turing test in 2014."** The organisers claimed a pass; many disagree. It rested on a child persona, five-minute chats and a threshold read out of a forecast.
- **"ELIZA understood people."** It matched keywords and reflected your words back. The feeling of being understood is the ELIZA effect.
- **"The game was always a machine against a person."** The original game was between a man and a woman; Turing then put a machine in the man's part.
- **"Passing settles whether machines think" or "failing proves they don't."** The game gives no verdict. Supporters see a fair, behaviour-only standard, the same one we use for each other; critics see a test of imitation that leaves understanding, consciousness and honesty untouched. Both views are alive.
- **"The 2025 study is the final word."** It is one preprint, with short chats and specific judges, and results depended strongly on the prompt.

## What we don't know or simplified

- The bot is a small ELIZA-style program written for the game, in the spirit of DOCTOR; its keywords, ranks and wording are simplified and partly invented.
- The "person" is scripted: three made-up characters with fixed answers. A real test uses live people and open conversation.
- Direct quotations are limited to Turing's opening line, his sample dialogue, the phrase "telepathy-proof room" and the Lovelace sentence he quotes. Everything else from him is paraphrase.
- The modern figures come from one preprint study and are shown as reported.

## Sources

- A. M. Turing, "Computing Machinery and Intelligence", Mind 59 (236), 433–460, 1950.
- A. M. Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem", Proceedings of the London Mathematical Society, 1936.
- J. Weizenbaum, "ELIZA: A Computer Program for the Study of Natural Language Communication between Man and Machine", Communications of the ACM 9 (1), 36–45, 1966.
- J. Weizenbaum, Computer Power and Human Reason: From Judgment to Calculation, W. H. Freeman, 1976.
- J. R. Searle, "Minds, Brains, and Programs", Behavioral and Brain Sciences 3 (3), 1980.
- N. Block, "Psychologism and Behaviorism", The Philosophical Review 90 (1), 1981.
- L. von Ahn, M. Blum, N. J. Hopper, J. Langford, "CAPTCHA: Using Hard AI Problems for Security", EUROCRYPT 2003.
- H. J. Levesque, "The Winograd Schema Challenge", AAAI Spring Symposium, 2011; H. J. Levesque, E. Davis, L. Morgenstern, KR 2012.
- V. Kocijan, E. Davis, T. Lukasiewicz, G. Marcus, L. Morgenstern, "The Defeat of the Winograd Schema Challenge", Artificial Intelligence, 2023.
- C. R. Jones, B. K. Bergen, "Large Language Models Pass the Turing Test", arXiv:2503.23674, 2025.
- University of Reading, announcement of the Royal Society Turing test event, June 2014.
- G. Oppy, D. Dowe, "The Turing Test", Stanford Encyclopedia of Philosophy.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Turing's 1950 paper swapping "Can machines think?" for a game. Explain the simple version (spot the hidden machine) before the critiques and modern results. Use the key numbers: 70% and five minutes, 33% in 2014, 73% in 2025. Correct the common mistakes, especially the 30% pass mark. Give no verdict on whether machines think. Close by inviting listeners to open the game and try chapter 1, The game.
