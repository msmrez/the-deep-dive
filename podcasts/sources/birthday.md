# Twenty-Three People

## Episode facts

- **Game:** Twenty-Three People, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/1pTvC6769YQGWUNYsnga1U
- **One-line idea:** The birthday problem. Fill a room until two guests share a birthday. It happens much sooner than you think.
- **Chapters:** 0 Origins, 1 Fill the room, 2 Why so few, 3 Real birthdays, 4 Collisions everywhere, 5 What it means.

## Where the idea came from

In 1939 Richard von Mises published a paper on what happens when objects are dropped at random into boxes. Von Mises was a mathematician who had published Wahrscheinlichkeit, Statistik und Wahrheit in 1928 and had left Berlin for the University of Istanbul in 1933. His 1939 paper is usually credited as the first printed version of the birthday problem: how many people must gather before it is more likely than not that two of them share a birthday? Some accounts say the number theorist Harold Davenport had posed the puzzle earlier, informally, without publishing it.

Most people guess a big number, somewhere near half of 365. The answer is 23. A room is full of pairs, and every pair is a fresh chance.

In 1950 William Feller used birthdays in his probability textbook, and the problem became a classroom favourite. In 1979 Gideon Yuval showed that it had teeth. His paper "How to swindle Rabin" explained how a cheat could find two documents with the same hash, one harmless and one fraudulent. A puzzle about parties had become a tool for attacking computer security.

The timeline the game shows:

- **1928:** Richard von Mises publishes Wahrscheinlichkeit, Statistik und Wahrheit.
- **1933:** He leaves Berlin for the University of Istanbul.
- **1939:** His paper on dropping objects into boxes puts the birthday question in print.
- **1950:** William Feller's probability textbook makes birthdays a classroom staple.
- **1979:** Gideon Yuval's "How to swindle Rabin" turns it on hash functions.

## The idea, simply

How many people must be in a room before two of them probably share a birthday? Most people guess a big number, but the answer is only 23.

The trick is that a match can be between any two guests, not just you and someone else. With 23 people there are 253 different pairs, and every pair is a fresh chance. Finding someone who shares your own birthday is a different question, and it takes a far bigger crowd.

Real babies are not born evenly through the year. Some months are busier and big holidays are quieter. When some days are more crowded, guests bunch up on them, so matches become a little more likely, not less.

The same surprise turns up anywhere things get sorted into boxes. A computer "fingerprint" with 65,536 possible values repeats surprisingly fast: after about 300 items, a repeat is as likely as not. With a million choices, a repeat is likely after only about a thousand picks. That is why computer fingerprints have to be very long.

## The idea, properly

**Counting pairs.** A match does not need to involve you. Any two people will do, and the number of pairs grows much faster than the number of people: n people make n(n−1)/2 pairs. For 23 people that is 253 pairs.

**The product.** The chance that nobody matches is a product. The second guest misses the first with chance 364/365. The third misses both with chance 363/365, and so on. Multiply these together, and at 23 people the product dips below one half. So with 23 people, the chance of a shared birthday is 50.7%. With 50 people it is 97.0%. With 70 people it is 99.9%.

**Someone shares mine.** For someone to match you in particular, each other person has only a 1 in 365 chance. It takes 253 others to reach even odds. "Someone shares a birthday" and "someone shares mine" are very different questions: 23 people versus 253.

**Uneven calendars.** Births are not spread evenly. Uneven days make matches more likely, because guests crowd onto the popular ones. With the gentle swing seen in real records, the answer stays at 23. Push the swing to an extreme and it falls to 22. The leap day, 29 February, comes round about once in four years, so the game gives it a quarter of an ordinary day's weight. Adding a rare extra day spreads birthdays out, which nudges matches very slightly down.

**Hashes.** A hash function turns any text into a short fingerprint. The game's toy hash gives 16 bits: 65,536 possible values. With 2^n possible values, clashes become likely after about 2^(n/2) items. For 65,536 values that is about √(2 · ln 2 · 65,536), roughly 301. Counted exactly, the halfway point is note 302. This is why real hashes are long. Yuval's 1979 trick was to prepare many harmless versions of a contract and many fraudulent ones, hash them all, and look for a pair that match. A signature on one then fits the other.

**The general rule.** With N equally likely values, a repeat becomes more likely than not after roughly √(2 ln 2 · N), about 1.18 times the square root of N. On a log scale that is always about halfway. A group of n has about n²/2 pairs, so rare-looking matches turn up fast. To make clashes hopeless, a fingerprint must be twice as long as you might guess.

### Key numbers

- **23:** people needed for an even chance that two share a birthday (50.7%).
- **253:** the number of pairs among 23 people, and also the number of others needed for even odds that someone shares your birthday.
- **364/365, 363/365:** the first steps of the product that gives the chance nobody matches.
- **50 and 70 people:** 97.0% and 99.9% chance of a match.
- **22:** the even-odds point with an extreme seasonal swing.
- **65,536 and about 301 (exactly 302):** values in the 16-bit toy hash, and notes until a clash is as likely as not.
- **1.18√N:** the general rule for even odds of a repeat among N values.
- **23 on a football pitch:** 22 players and a referee.

## What you can try in the game

**Chapter 0, Origins.** A party scene shows guests pinning their birthdays to a calendar until two land on the same day, alongside the timeline from von Mises to Yuval.

**Chapter 1, Fill the room.** Let guests in one by one, or fill the room until a match. Throw 1,000 parties and watch the histogram of how many guests were inside at the first match. A thin line shows the exact answer, and half of all parties are over by guest 23. The runs use a seed you can change.

**Chapter 2, Why so few.** Slide the number of people, or jump to 23, 50 or 70, and read the chance of a shared birthday. Turn on "Who shares my birthday?" to see the much slower curve that reaches even odds at 253 others.

**Chapter 3, Real birthdays.** Switch between every day equal and a seasonal curve, change the size of the seasonal swing, add fewer births on big holidays, and include 29 February. Watch where even odds lands.

**Chapter 4, Collisions everywhere.** In A tiny hash, hash notes until two share a fingerprint, or run 1,000 races and compare the median to 301. In On the pitch, play a match with 22 players and a referee, or a 380-match season, and count the shared birthdays.

**Chapter 5, What it means.** Slide the number of possible values from small to huge and compare it with the picks needed for even odds of a repeat, from days in a year and 4-digit PINs up to 64-bit hashes.

## Common mistakes

- **"You need about 183 people, half of 365."** Most people guess near half of 365. The answer is 23, because the match can be between any pair.
- **"23 people means a 23 in 365 chance."** The chance comes from pairs, not people. 23 people make 253 pairs.
- **"Someone in this room will share my birthday."** That is a different question. It takes 253 others to reach even odds.
- **"Uneven birth seasons make matches rarer."** They make matches more likely, because guests crowd onto the popular days. With a realistic gentle swing the answer stays at 23.
- **"A hash with 65,536 values is safe for tens of thousands of items."** A clash is as likely as not after about 301 items. Fingerprints must be about twice as long as you might guess.

## What we don't know or simplified

- Chapters 1, 2 and 4 treat every birthday as equally likely and ignore twins. Real births are uneven, which makes matches slightly more likely.
- The seasonal curve in chapter 3 is invented for illustration: a smooth bump peaking in mid September with dips on a few holidays. It is not any country's data. The weight of a quarter for 29 February is an approximation.
- The football birthdays are random and evenly spread, so they are an illustration, not a survey of real players. In many countries, top players' birthdays bunch up in the months just after the youth-football cut-off date, which would make shared birthdays a little more common.
- The 16-bit hash is a toy. Real attacks on modern hashes are harder, and some broken hashes fell to cleverer methods than this one.
- All runs use a seeded generator, so they repeat exactly. Exact chances are computed from the formulas, not from the runs.

## Sources

- R. von Mises, "Über Aufteilungs- und Besetzungswahrscheinlichkeiten", Revue de la Faculté des Sciences de l'Université d'Istanbul, N.S. 4 (1939).
- W. Feller, An Introduction to Probability Theory and Its Applications, Vol. 1, Wiley (1950).
- G. Yuval, "How to swindle Rabin", Cryptologia 3 (1979).
- P. Diaconis and F. Mosteller, "Methods for Studying Coincidences", Journal of the American Statistical Association 84 (1989).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with von Mises's 1939 paper and Yuval's 1979 hash trick. Explain the simple version (23 people, 253 pairs) before the advanced one (1.18√N and hash length). Use the key numbers: 23, 253, 50.7%, 65,536 and about 301. Correct the mistakes, especially half of 365 and "shares mine". Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, Why so few.
