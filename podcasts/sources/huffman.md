# Squeezing Messages

## Episode facts

- **Game:** Squeezing Messages, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Gh9AoFZC5rDAtziSwUhjWt
- **One-line idea:** Short codes for common letters: build a Huffman code by hand and watch a message shrink.
- **Chapters:** 0 Origins, 1 Letters by frequency, 2 Build the tree, 3 Decode, 4 How close to the limit, 5 What it means.

## Where the idea came from

Every tap of a telegraph key took time, and time on the line cost money. Morse code, on the line that opened between Washington and Baltimore in 1844, gave E, the most common English letter, a single dot, and rarer letters longer patterns. It was a good guess made by hand.

In 1948 Claude Shannon at Bell Labs turned that guess into mathematics in "A Mathematical Theory of Communication". He showed that a source of messages has an entropy: a number of bits per letter below which no code can go on average. Shannon and Robert Fano at MIT each gave ways to build codes that come close. Fano's method, described in 1949, splits the letters into two groups of nearly equal frequency, then splits again, from the top down. Those methods were good, but nobody had a method that was always the best.

In 1951 Fano gave his information theory class at MIT a choice: a term paper or the final exam. The paper topic was to find the most efficient code. A student, David Huffman, worked on it for months, nearly gave up, and then saw the answer: build the tree from the bottom, joining the two rarest letters first. He proved it was optimal and published it in the Proceedings of the IRE in 1952.

The timeline the game shows:

- **1844:** Morse's telegraph line opens between Washington and Baltimore. His code gives E a single dot.
- **1948:** Claude Shannon publishes "A Mathematical Theory of Communication".
- **1949:** Robert Fano describes his top-down coding method at MIT.
- **1951:** David Huffman, a student in Fano's class, writes a term paper instead of sitting the final.
- **1952:** "A Method for the Construction of Minimum-Redundancy Codes", Proceedings of the IRE.
- **1996:** DEFLATE, the Huffman-based format inside zip and PNG, is published as RFC 1951.

## The idea, simply

When you send letters as beeps, you can save time by giving the most common letters the shortest beeps. A student named David Huffman found the best possible way to choose those short codes. His trick was to start with the rarest letters and join them together, two at a time.

Put each letter on a little card with its count. Pick the two cards with the smallest counts and tie them together into one bundle, adding their counts. Keep doing that until one bundle holds everything. The path from the top down to each letter, left as 0 and right as 1, is that letter's code.

To read the message, start at the top of the tree and follow each bit: 0 goes left, 1 goes right. When you reach a letter, write it down and jump back to the top. Because no letter's code is the start of another letter's code, you never need a space between letters.

There is a floor: a smallest possible number of bits per letter, set by how predictable the letters are. A Huffman code always lands less than one bit above that floor. It is still inside the zip files and photos people use every day.

## The idea, properly

**Fixed-length codes.** A fixed-length code gives each of your k different symbols its own pattern of the same length. With b bits you get 2 to the power b patterns, so you need b equal to log base 2 of k, rounded up. Eleven symbols need 4 bits each, as do sixteen. The space counts as a symbol in the game.

**Morse for comparison.** Morse is not a binary code: it uses dots, dashes and pauses of three lengths. The game counts marks, meaning dots and dashes, per letter, and leaves the pauses out. When your message uses common English letters, Morse scores better than it would on an alphabet where every letter is equally common, because that is what Morse was tuned for.

**Building the tree.** Start with one tiny tree per symbol, weighted by its count. Each step removes the two lightest trees and joins them under a new node whose weight is their sum. After k minus 1 steps one tree is left. Every symbol sits at a leaf, so no code is the start of another: the code is prefix-free. The rarest symbols get joined first and end up deepest, with the longest codes. The common ones join late and stay near the top. Ties can be broken any way: the code may change, but the average length does not.

**Why it is optimal.** In some best code, the two rarest symbols can be placed as siblings at the deepest level. Joining them leaves a smaller problem of the same kind, and the argument repeats. That is Huffman's proof in one breath.

**Decoding with no gaps.** A code is prefix-free when no codeword is the beginning of another. In the tree, that means every codeword is a leaf. Reading bit by bit, the moment you land on a leaf the letter is settled. So a stream of bits with no separators decodes in exactly one way. Compare the code A=0, B=01, C=10. A's codeword sits on the way to B's, so the bits 010 could be BA or AC, and the reader cannot tell. Morse has the same problem without its pauses: three dots could be S, EEE, EI or IE. Morse fixes it with gaps, which cost time. A prefix-free code needs none. A code can be uniquely decodable without being prefix-free, but it may then need look-ahead, and by the Kraft–McMillan inequality such codes never beat the best prefix code on length.

**The limit.** The floor is Shannon's entropy, H, the sum of minus p times log base 2 of p over the symbols. Huffman's average length L always satisfies H ≤ L < H + 1. It equals H only when every probability is a power of one half, as with probabilities 1/2, 1/4, 1/8 and 1/8. The gap comes from whole bits. A letter with probability 0.9 deserves about 0.15 bits but must get at least 1. Coding n letters at a time spreads that waste: the per-letter cost then lies between H and H + 1/n.

Take a coin that lands one way 90% of the time. Its entropy is about 0.47 bits per toss. Coded one toss at a time, Huffman needs 1 bit. In pairs, about 0.65 bits per toss. In triples, about 0.53. In fours, about 0.49. But grouping makes the code table grow fast: 27 symbols in triples is 19,683 codewords. Arithmetic coding, developed in the 1970s, gets the same benefit without a table, which is why many newer formats use it. Huffman stays popular because it is simple and fast to decode.

**Where it lives.** DEFLATE, used in zip, gzip and PNG, first replaces repeated stretches with short back-references, then Huffman-codes what is left; each block can carry its own code table. Baseline JPEG turns an image into rounded wave coefficients and Huffman-codes them with tables stored in the file.

### Key numbers

- **1 dot:** Morse's code for E, in 1844.
- **4 bits:** what a fixed-length code needs for 11 symbols, or 16.
- **k − 1:** the merges needed to build a tree for k symbols.
- **H ≤ L < H + 1:** Huffman lands less than one bit above the entropy floor.
- **0.9 and about 0.15 bits:** a common letter's probability and what it deserves, against the 1 bit it must get.
- **About 0.47 bits:** the entropy of a 90/10 coin; Huffman needs 1, 0.65, 0.53 and 0.49 bits per toss in groups of 1 to 4.
- **19,683:** codewords for 27 symbols coded in triples.

## What you can try in the game

**Chapter 0, Origins.** The story from Morse's single dot to Huffman's term paper.

**Chapter 1, Letters by frequency.** Type a message, or pick an example such as "she sells sea shells by the sea shore", "abracadabra" or the quick brown fox. Count each letter and compare a fixed-length code with Morse.

**Chapter 2, Build the tree.** Press "Merge the two smallest" again and again, or play the whole build, and watch your Huffman code appear.

**Chapter 3, Decode.** Read the bitstream one bit at a time down the tree. Then switch to the code that is not prefix-free, or to Morse without gaps, and see where reading goes wrong.

**Chapter 4, How close to the limit.** Compare your message, the 90/10 coin, 70/20/10, the halves-and-quarters option and 8 equal letters, and code letters in groups of 1, 2, 3 or 4.

**Chapter 5, What it means.** DEFLATE, JPEG and arithmetic coding, and a recap of the four ideas.

## Common mistakes

- **"Compression can squeeze anything."** Unequal frequencies are what make compression possible. Equal frequencies leave nothing to squeeze.
- **"You need gaps between letters to read a code."** A prefix-free code decodes without separators and without ambiguity. Morse needs its pauses because it is not prefix-free.
- **"Huffman reaches the entropy limit."** It lands less than one bit above it, and reaches it exactly only when every probability is a power of one half. Grouping narrows the gap.
- **"Building the tree from the top down is just as good."** Fano's top-down splits were good but not always best. Huffman's bottom-up merge is optimal.
- **"Ties change how good the code is."** Ties can be broken any way. The code may change; the average length does not.
- **"Huffman is obsolete."** It is still inside DEFLATE and baseline JPEG, because it is simple and fast to decode.

## What we don't know or simplified

- The game treats letters as independent draws with the frequencies counted in your message, so the code is tuned to that very message.
- A real compressor must also send or agree on the code table, which costs bits that are not counted here.
- Real compressors also model context and repeats, which the game leaves out. Real text has more structure, such as q being followed by u.
- The Morse comparison counts marks only; real Morse timing also includes pauses.
- Only the letters a to z and spaces are kept. The brute-force check in the game's tests covers alphabets of up to five letters.

## Sources

- D. A. Huffman, "A Method for the Construction of Minimum-Redundancy Codes", Proceedings of the IRE 40(9), 1098–1101 (1952).
- C. E. Shannon, "A Mathematical Theory of Communication", Bell System Technical Journal 27 (1948).
- R. M. Fano, "The Transmission of Information", Technical Report 65, Research Laboratory of Electronics, MIT (1949).
- G. Stix, "Profile: David A. Huffman", Scientific American (September 1991).
- P. Deutsch, "DEFLATE Compressed Data Format Specification version 1.3", RFC 1951 (1996).
- ITU-T Recommendation T.81 (ISO/IEC 10918-1), the JPEG standard (1992).
- T. M. Cover and J. A. Thomas, Elements of Information Theory, chapter 5 (data compression).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Morse giving E one dot and Huffman's 1951 term paper instead of an exam. Explain the simple version (join the two rarest) before the advanced one (prefix-free codes and the entropy floor). Use the key numbers: H ≤ L < H + 1, 90/10 coin, 19,683 codewords. Correct the mistakes, especially that you need gaps. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Build the tree.
