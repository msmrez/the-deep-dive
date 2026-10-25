# Surprise

## Episode facts

- **Game:** Surprise, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Nm75pF4WwnJTY8bP4NgnRk
- **One-line idea:** How much does a message tell you? Measure it in yes-or-no answers, and find out why some messages squeeze and noise never does.
- **Chapters:** 0 Origins, 1 Twenty questions, 2 Surprise, 3 Guess the next letter, 4 Squeezing messages, 5 What it means.

## Where the idea came from

In 1948 Claude Shannon, a mathematician at Bell Labs, the telephone company's research lab, published "A Mathematical Theory of Communication" in the Bell System Technical Journal. The problem was practical: how much can you send down a wire, and how do you beat the noise on the line?

Engineers already had pieces. Samuel Morse's code gave common letters such as E the shortest signals. Harry Nyquist, in 1924, studied how fast a telegraph line can send signals. Ralph Hartley, in 1928, proposed measuring information by the logarithm of the number of possible messages, treating every message as equally likely.

Shannon brought in probability. A message tells you more when it was harder to predict. He counted in binary digits, "bits", a word he credited to John Tukey, and called the average "entropy", a name John von Neumann reportedly suggested because the formula matched one in physics. He proved this number is the limit for compressing a message without loss. In 1951 David Huffman, then a graduate student at MIT, found the best way to build such codes in a term paper. He published it in 1952.

The timeline the game shows:

- **1844:** Morse's telegraph line from Washington to Baltimore opens; common letters get the shortest codes.
- **1924:** Harry Nyquist, "Certain Factors Affecting Telegraph Speed", Bell System Technical Journal.
- **1928:** Ralph Hartley, "Transmission of Information": measure information with a logarithm.
- **1948:** Claude Shannon, "A Mathematical Theory of Communication". The word "bit" appears, credited to John Tukey.
- **1951:** Shannon, "Prediction and Entropy of Printed English": the letter-guessing game.
- **1952:** David Huffman publishes his method for minimum-redundancy codes.

## The idea, simply

People once sent messages down wires one click at a time, so every saved click saved money. Claude Shannon found a way to measure how much a message really tells you. News you could have guessed tells you little; a real surprise tells you a lot.

Hide one item in a list of 16 and allow only yes-or-no questions. If every question splits what is left exactly in half, 16 items always take 4 questions, and each of those answers is one "bit".

If something almost always happens, hearing that it happened tells you very little. A rare result is a big surprise and tells you a lot. Average the surprise over many tries and you get a number called entropy.

Read a sentence one letter at a time and guess each next letter before you see it. You will often be right first time, because English follows patterns, so each letter carries much less news than it seems.

To shorten a message, give common letters short codes and rare letters long ones, as Morse code does. If every symbol is equally common, as in pure noise, there is nothing left to squeeze.

## The idea, properly

**Halving.** A yes-or-no answer can at best rule out half of what is left. From 16 items, a balanced question leaves 8, then 4, 2, 1: four questions, because 2 × 2 × 2 × 2 = 16. In general, questions needed = log₂ N, so 16 needs 4 and 64 needs 6. When N is not a power of two, the worst case rounds up. Shannon called the answer to one perfectly balanced yes-or-no question a bit. A lopsided question such as "Is it the owl?" is sometimes lucky, but on average it wastes your answer: a question whose answer is yes only 1 time in 16 gives about 0.34 bits on average.

**Surprise and entropy.** The surprise of an outcome with chance p is log₂(1/p) bits. A 1-in-2 outcome carries 1 bit, a 1-in-8 outcome 3 bits, and a certain one 0 bits. Entropy is the average surprise, each outcome weighted by how often it happens: H = Σ p · log₂(1/p). A fair coin gives exactly 1 bit. A 90/10 coin gives about 0.47 bits: heads is no news, and the rare tails, worth 3.3 bits, comes too seldom to make up for it. A fair die gives log₂ 6 ≈ 2.58 bits. Entropy is highest when every outcome is equally likely. Flip or roll many times and the running average of your surprise settles near H, which is the law of large numbers at work.

**English.** Shannon played the guessing game with real people in 1951. Text uses 27 symbols, the letters plus a space. If all were equally likely, each would carry log₂ 27 ≈ 4.75 bits. Letter frequencies alone bring that down to about 4 bits, since E is far more common than Z. With the whole sentence so far as a clue, people guess right first time most of the time. From the counts of guesses, Shannon estimated that long stretches of English carry roughly 0.6 to 1.3 bits per letter. The list of guess counts is itself a code: someone who guesses exactly as you do could rebuild the sentence from the counts alone, and they are mostly 1s, which compress well.

**Huffman codes.** Write each symbol with its count. Take the two smallest, join them under a new node whose count is their sum, and put it back. Repeat until one tree is left, and read each code from the root: left is 0, right is 1. No code is the start of another, so the code is "prefix-free" and a string of bits splits back into symbols without gaps. The average length per symbol, L, always lands in H ≤ L < H + 1. Shannon showed no lossless code can beat H on average; Huffman showed his tree is the best code that gives each symbol a whole number of bits. Morse code follows the same instinct, with E one dot, T one dash and Q four marks, but it was tuned by hand and needs pauses between letters, so its marks are not directly comparable with bits.

**Noise.** In the game's "Noise" message each of 16 symbols appears equally often, so H is exactly 4 bits per symbol, the same as a plain 4-bit code. There is a counting reason too: there are 2ⁿ different strings of n bits but fewer than 2ⁿ shorter strings, so no method can shorten every message.

**Two entropies.** Shannon's formula has the same shape as one in statistical physics, the subject of another game in The Deep Dive, The Arrow of Time. There, entropy counts how many microscopic arrangements fit what you can measure; here it measures uncertainty about a message. They are closely related, and physicists use the link, but they are not the same quantity: one is in joules per kelvin, the other in bits.

### Key numbers

- **log₂ N:** questions needed; 16 items take 4, 64 take 6.
- **log₂(1/p):** the surprise of an outcome; 1 bit for 1 in 2, 3 bits for 1 in 8.
- **1, 0.47 and 2.58 bits:** a fair coin, a 90/10 coin and a fair die.
- **4.75, about 4, and 0.6 to 1.3 bits per letter:** English with 27 equal symbols, by frequency, and with context.
- **H ≤ L < H + 1:** where a Huffman code's average length lands.
- **4 bits:** the "Noise" message, which no code can squeeze.

## What you can try in the game

**Chapter 0, Origins.** From Morse's 1844 telegraph line to Shannon and Huffman, with the timeline.

**Chapter 1, Twenty questions.** Choose 4 to 64 items, tap a group and ask "Is it one of these?", or press "Pick half" or "Let me halve it". The readout counts the bits each answer was worth.

**Chapter 2, Surprise.** Set a biased coin to fair, 90/10 or 99/1, or switch to a weighted die. Flip once or 100 times and watch the average surprise settle toward the entropy.

**Chapter 3, Guess the next letter.** Guess each letter of a sentence and see how many guesses each took, or press "Finish by letter frequency" to see how much the context was worth.

**Chapter 4, Squeezing messages.** Pick Abracadabra, To be, Mississippi or Noise, or type your own, and merge pairs into a Huffman tree. Compare a same-length code, the entropy limit, the Huffman code and Morse.

**Chapter 5, What it means.** One idea met four ways, and the two entropies.

## Common mistakes

- **"Each English letter carries almost five bits."** With context, long stretches of English carry roughly 0.6 to 1.3 bits per letter.
- **"A clever compressor can shorten anything."** No lossless code beats the entropy on average, and noise cannot be squeezed. There are fewer short strings than long ones.
- **"A lucky question is a good question."** A lopsided question sometimes wins, but on average it wastes your answer. The balanced one is worth a full bit.
- **"Rare events make a source high in entropy."** A 90/10 coin's rare tails is worth 3.3 bits, but it comes too seldom; the coin averages only about 0.47 bits.
- **"Information entropy and physical entropy are the same thing."** They are closely related but measure different things, in different units.

## What we don't know or simplified

- The coin and die chances are given to you; real sources must be estimated from data.
- The Huffman trees use counts taken from the message itself and ignore the cost of sending the code table along with it.
- When counts tie, the game breaks ties by first appearance. Other choices give different trees with the same average length.
- Your guessing score comes from one person and one short sentence, so it is only a rough illustration of Shannon's method, not a measurement of English.
- Morse counts use International Morse code, which differs from the code Morse and Vail first used in America.
- Shannon's other great result, the capacity of a noisy channel, is left out.

## Sources

- C. E. Shannon, "A Mathematical Theory of Communication", Bell System Technical Journal 27 (1948).
- C. E. Shannon, "Prediction and Entropy of Printed English", Bell System Technical Journal 30 (1951).
- R. V. L. Hartley, "Transmission of Information", Bell System Technical Journal 7 (1928).
- H. Nyquist, "Certain Factors Affecting Telegraph Speed", Bell System Technical Journal 3 (1924).
- D. A. Huffman, "A Method for the Construction of Minimum-Redundancy Codes", Proceedings of the IRE 40 (1952).
- T. M. Cover and J. A. Thomas, Elements of Information Theory, 2nd ed., Wiley (2006).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Morse's telegraph and Shannon's 1948 paper. Explain the simple version (a bit is one fair yes-or-no answer) before the advanced one (entropy, English, Huffman codes). Use the key numbers: 16 items in 4 questions, 0.47 bits, 0.6 to 1.3 bits per letter. Correct the mistakes, especially that anything compresses. Give no verdicts. Close by inviting listeners to open the game and try chapter 3, Guess the next letter.
