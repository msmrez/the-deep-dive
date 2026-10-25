# Fixing Mistakes

## Episode facts

- **Game:** Fixing Mistakes, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/FovQNcW8jU2Koyxotc3pgK
- **One-line idea:** Flip a bit on its way down the wire and watch a few clever check bits find it and put it back. Hamming codes and error correction.
- **Chapters:** 0 Origins, 1 The noisy channel, 2 Say it three times, 3 Parity, 4 Hamming(7,4), 5 Distance, 6 Where it's used, 7 What it means.

## Where the idea came from

In 1946 Richard Hamming joined Bell Telephone Laboratories. Its computers were built from telephone relays and fed by punched paper tape. They checked their own work: numbers were stored in codes with a simple rule, and if a group of bits broke the rule the machine knew a relay had misfired. All it could do then was stop.

On weekdays operators restarted it. Hamming only got machine time at weekends, when nobody was there, so after an error the machine dropped his job and moved to the next one. More than once he came back on Monday to nothing.

His frustration became a question: if the machine can detect an error, why can't it find where the error is and correct it? He designed codes that do exactly that and published them in 1950.

Engineers had long assumed that the only way to beat noise was to send more power or repeat yourself, paying more for every gain. In 1948 Claude Shannon, also at Bell Labs, proved that every noisy channel has a capacity: below that rate, clever codes can make errors as rare as you like. Hamming's codes were among the first practical steps.

The timeline the game shows:

- **1946:** Richard Hamming joins Bell Telephone Laboratories.
- **1948:** Claude Shannon publishes "A Mathematical Theory of Communication".
- **1949:** Marcel Golay publishes a short note with new correcting codes.
- **1950:** Hamming publishes "Error Detecting and Error Correcting Codes".
- **1960:** Irving Reed and Gustave Solomon publish their polynomial codes.
- **1994:** Denso Wave creates the QR code, built on Reed–Solomon.

## The idea, simply

An early computer could tell when one of its numbers had gone wrong, but all it could do was give up. Hamming got fed up with coming back to unfinished work. He found a way to add a few extra bits so the machine could point to the broken bit and fix it by itself.

A picture is sent as a long row of 0s and 1s. On the way, a crackle on the line can turn a few 0s into 1s or 1s into 0s, and the receiver has no idea which ones changed. You could send every bit three times and go with the majority, but that takes three times as long. Hamming's trick is cheaper: put the bits in three overlapping circles, and make each circle hold an even number of 1s. When one bit flips, only the circles it sits in go wrong, and the wrong circles point straight at the broken bit.

That quiet repair work happens all around you: in computer memory, music discs, QR codes and messages from space probes.

## The idea, properly

**The noisy channel.** The game's picture is 24 by 16 squares, one bit each: 384 bits. Each bit flips with a set chance, independently of the others. Engineers call this a binary symmetric channel. At 5% noise, about 19 of the 384 bits arrive wrong on average. The receiver cannot tell a stray flipped bit from a correct one.

**Repetition.** Send 0 as 000 and 1 as 111, and take a majority vote. One flip in a group is outvoted; two flips win the vote and the bit comes out wrong. If each bit flips with chance p, a voted bit is wrong only when two or three copies flip: 3p²(1−p) + p³. At 5% noise that is about 0.7%, seven times better. The price is the rate: only one bit in three carries information. Before Shannon, many engineers assumed this trade was unavoidable.

**Parity.** Add one check bit so every word has an even number of 1s. Any single flip makes the count odd, so the receiver knows something broke, but any of the five bits could be the culprit, so all it can do is ask again. That is what the relay machines did. Two flips make the count even again and slip through. Parity catches any odd number of flips and misses any even number.

**Hamming(7,4).** Number seven positions 1 to 7. Positions 1, 2 and 4 hold check bits; 3, 5, 6 and 7 hold four message bits. Check 1 covers every position with a 1 in the ones place of its binary number (1, 3, 5, 7). Check 2 covers the twos place (2, 3, 6, 7). Check 4 covers the fours place (4, 5, 6, 7). Flip the bit at position 5, binary 101: it lies in circles 4 and 1, so exactly those fail, and reading the failed checks as binary gives 101 = 5. That works for every position. Seven bits carry four bits of message, a rate of 4/7 against 1/3 for repetition, and it still fixes any single flip. Flip two bits and the checks point at a third bit, so the repair makes things worse. One more parity bit over the whole word tells the cases apart: it fixes one flip and reports two as uncorrectable. This is SECDED, single error correction and double error detection.

**Distance.** The Hamming distance between two words is the number of positions where they differ. Hamming introduced it in his 1950 paper, treating codewords as corners of a cube in many dimensions. Seven bits give 128 corners; 16 are codewords. The distances between codewords are only 0, 3, 4 and 7, so the minimum distance is 3. Around each codeword draw a sphere of radius 1: the word and its 7 one-flip neighbours, 8 words in all. Spheres never overlap, and 16 × 8 = 128, so they cover every 7-bit word exactly once. Such a code is called perfect. With distance 3 you can correct one flip or detect up to two, but not both on the same word. The whole-word check raises the minimum distance to 4, enough to do both.

**In the world.** For decades, server memory stored each 64 bits of data with 8 check bits, a code from Hamming's family with an extra overall check, fixing any single flip and flagging any two; newer memory splits its words differently and often uses stronger codes. The game's 72-bit word puts check bits at positions 1, 2, 4, 8, 16, 32 and 64, with position 0 as the whole-word check. Discs and QR codes face scratches and smudges that wipe out neighbouring bits, so they use Reed–Solomon codes, which work on whole bytes. The highest of a QR code's four levels can rebuild about 30% of the codewords. Discs interleave data so a scratch hits a few bytes in many blocks. NASA missions such as the Voyager probes combine Reed–Solomon with other codes. Modern phones and Wi-Fi use newer codes, such as LDPC and turbo codes, that come close to Shannon's limit.

### Key numbers

- **384 bits and about 19:** the picture's size, and how many arrive wrong at 5% noise.
- **About 0.7%:** the error rate after voting on three copies at 5% noise.
- **1/3 and 4/7:** the rates of the repetition code and Hamming(7,4).
- **101 = 5:** the failed checks spelling out the flipped position.
- **3 and 4:** the minimum distance of Hamming(7,4), and with the whole-word check.
- **16 × 8 = 128:** sixteen spheres of eight words filling all 7-bit words exactly.
- **64 + 8:** data and check bits in a classic server memory word.
- **About 30%:** the share of codewords the highest QR level can rebuild.

## What you can try in the game

**Chapter 0, Origins.** Read the story of the wasted weekends and see the timeline from Bell Labs to the QR code.

**Chapter 1, The noisy channel.** Set the noise, press "Send again", and use "Mark errors" to see which bits flipped. Tap the received picture to flip bits yourself.

**Chapter 2, Say it three times.** Send the picture with tripled bits. In "Up close", send a 1 and flip copies one, two or three to see when the vote fails.

**Chapter 3, Parity.** Tap bits in transit to flip them and watch the parity lamp. Flip two and see it turn green on a wrong word.

**Chapter 4, Hamming(7,4).** Flip a bit in the three circles and read the failed checks as a binary position, then press Repair. Flip two, then turn on the extra whole-word check.

**Chapter 5, Distance.** Compare codewords A and B in the distance table, and see the grid where each codeword's label appears exactly 8 times.

**Chapter 6, Where it's used.** Flip bits in a 72-bit memory word with 8 check bits and press Repair. Read about QR codes, ECC memory, CDs and DVDs, and deep space.

**Chapter 7, What it means.** A summary from noise to Shannon's limit.

## Common mistakes

- **"The receiver can see which bits are wrong."** It cannot. The game marks errors only because it knows what was sent.
- **"Repeating yourself is the only way to beat noise."** Engineers long assumed so. Shannon showed good codes can make errors as rare as you like below a channel's capacity, and Hamming(7,4) protects at a rate of 4/7, not 1/3.
- **"A parity check catches every error."** It misses any even number of flips.
- **"Hamming codes fix any number of errors."** Hamming(7,4) fixes one flip. With two, the decoder may "repair" the wrong bit; the whole-word check lets it report two instead.
- **"One code suits every job."** Hamming codes fix scattered single flips. Scratches and smudges need Reed–Solomon codes that work on whole bytes.

## What we don't know or simplified

- The noisy channel flips each bit independently with a fixed chance, using a seeded pseudo-random generator, so a seed always gives the same flips. Real channels have bursts, erasures and analogue noise.
- The decoders trust the code completely: when there are more flips than the code can handle they may "repair" the wrong bit.
- The 72-bit memory word follows the textbook layout; real memory controllers use their own layouts and add other protection.
- The QR, disc and space descriptions are simplified.

## Sources

- R. W. Hamming, "Error Detecting and Error Correcting Codes", Bell System Technical Journal 29 (1950), 147–160.
- C. E. Shannon, "A Mathematical Theory of Communication", Bell System Technical Journal 27 (1948).
- M. J. E. Golay, "Notes on Digital Coding", Proceedings of the IRE 37 (1949), 657.
- I. S. Reed and G. Solomon, "Polynomial Codes over Certain Finite Fields", Journal of SIAM 8 (1960).
- T. M. Thompson, From Error-Correcting Codes through Sphere Packings to Simple Groups, Mathematical Association of America, 1983 (includes Hamming's account of the weekend runs).
- R. W. Hamming, The Art of Doing Science and Engineering, 1997.
- ISO/IEC 18004, the QR code standard.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Hamming's lost weekend jobs at Bell Labs. Explain the simple version (overlapping circles point at the broken bit) before the advanced one (distance, perfect codes). Use the key numbers: 0.7%, rates 1/3 and 4/7, 101 = 5, 16 × 8 = 128, 64 + 8. Correct the mistakes, especially that parity catches everything. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, Hamming(7,4).
