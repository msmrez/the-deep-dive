# Hilbert's Hotel

## Episode facts

- **Game:** Hilbert's Hotel, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Qaibar1ShCbxrVn8KvD4iz
- **One-line idea:** Some infinities are bigger than others (Cantor). Every room is taken and there is always room for one more. Then comes a crowd that no hotel can hold.
- **Chapters:** 0 Origins, 1 One new guest, 2 A bus of infinitely many, 3 Infinitely many buses, 4 The diagonal, 5 What it means.
- **Your role:** you are the night manager, and every room is full.

## Where the idea came from

In 1638, in his book Two New Sciences, Galileo noticed a puzzle. Every whole number has a square, so the squares are as many as the numbers. Yet most numbers are not squares. He concluded that "equal", "greater" and "less" do not apply to infinite collections. For two centuries most mathematicians agreed, and treated infinity as a process that never finishes.

Georg Cantor, working at Halle, took the other road. Two collections have the same size, he said, when their members can be paired off one to one. In 1874 he proved that the real numbers can never be paired with the whole numbers. In 1891 he gave a shorter proof, the diagonal argument. Some infinities are bigger than others. Many of his contemporaries resisted the idea.

David Hilbert defended it. In a 1924 lecture he described a hotel with infinitely many rooms, all full, that can still take new guests. George Gamow's 1947 book One Two Three... Infinity made the hotel famous. In 1926, in his essay Über das Unendliche (On the Infinite), Hilbert wrote a line the game quotes: "No one shall expel us from the paradise that Cantor has created."

## The idea, simply

Imagine a hotel with a hallway of rooms that never ends, and every room has a guest. People once argued about whether one endless collection can be bigger than another. A simple idea helped answer it: two groups are the same size if you can pair each member of one with exactly one member of the other.

Every room is full, but a new guest arrives. Ask everyone to move one room up: room 1 to room 2, room 2 to room 3, and so on forever. Nobody loses a room, and room 1 is now free.

Now a bus arrives carrying endlessly many people. Ask each guest to move to the room with double their number. Every odd-numbered room is now empty, and there are endlessly many of those, enough for the whole bus.

Then endlessly many full buses arrive. If you seat the whole first bus first, you never get to the second. Instead, picture everyone in a grid and walk through it one short slanted row at a time, so every passenger gets a room sooner or later.

Finally, imagine a guest for every endless string of 0s and 1s. Whatever list of rooms you make, you can build a new string by flipping the first digit of room 1's string, the second digit of room 2's, and so on. That string differs from every one on the list, so this crowd can never all fit. Infinity comes in more than one size.

## The idea, properly

**One new guest.** Every guest moves from room n to room n + 1. Everyone has a next room. Nobody has to share. Nobody falls off the end, because there is no end. Room 1 is now free.

**A bus of infinitely many.** The bus has a seat for every whole number, and every seat is taken. Moving everyone along by some fixed number will not do, because the bus never runs out of passengers. So each guest moves from room n to room 2n: the guest in 1 goes to 2, the guest in 2 to 4, in 3 to 6. Now the even rooms are full and every odd room is empty. Passenger m takes room 2m − 1, so passenger 1 takes room 1, passenger 2 takes room 3, passenger 3 takes room 5. Repeat the trick and a second bus fits, then a third.

**Infinitely many buses.** First, the old guests move to the even rooms, which leaves the odd rooms free. Treat those as a fresh, empty hotel and number them 1, 2, 3 in order. Now picture a grid with one row for each bus and one column for each seat. Sweep it one diagonal at a time. Each diagonal is finite, so every passenger is reached after finitely many steps. The rule the game uses is room = (b + s − 2)(b + s − 1)/2 + s, for bus b and seat s. For example, bus 2, seat 3 gets free room 9.

The same sweep works for fractions. Write the fraction p/q in row p, column q, and sweep the same way, skipping any fraction not in lowest terms, such as 2/4, because 1/2 already has a room. Every positive fraction gets one. Between any two fractions there are infinitely many more, and still they fit in a list.

There is another way: send bus b, seat s to room 2 to the power b times 3 to the power s. Two different pairs never share a room, because every number splits into primes in only one way. Many rooms stay empty, which is allowed.

**The diagonal.** A new kind of crowd arrives: one guest for every infinite string of 0s and 1s. Suppose someone hands you a register that claims to give each of them a room. Read down the diagonal: digit 1 of room 1, digit 2 of room 2, and so on. Flip each one. The result is a string that differs from room n at digit n, for every n. It is in no room. If you give the new string room 1, everyone else moves down one, as in chapter 1, and the diagonal then builds a different missing string. No list can ever be complete. In 1891 Cantor ran this argument with strings of two letters, m and w.

**What it means.** A set is countable when its members can be given rooms 1, 2, 3 and so on with nobody left out. The whole numbers, the even numbers, the integers, pairs of numbers and the fractions are all countable. Their size has a name: aleph-null, written ℵ₀. The infinite binary strings are uncountable, and so are the real numbers, which have the same size. That size is called the continuum, 2 to the power aleph-null. Cantor's 1891 argument goes further: the collection of all subsets of any set is always bigger than the set. The sizes of infinity never stop.

**The continuum hypothesis.** Cantor guessed that no size sits strictly between aleph-null and the continuum. Hilbert put it first on his list of problems in 1900. Gödel showed in 1940 that the usual axioms of set theory, called ZFC, cannot disprove it, and Cohen showed in 1963 that they cannot prove it. Those axioms leave it open.

### Key numbers

- **n → n + 1:** one new guest.
- **n → 2n, and m → 2m − 1:** a whole bus.
- **room = (b + s − 2)(b + s − 1)/2 + s:** infinitely many buses; bus 2, seat 3 gets room 9.
- **2^b · 3^s:** the prime-power way to seat every bus.
- **ℵ₀ (aleph-null):** the size of every countable set. **2^ℵ₀:** the continuum.
- **1874, 1891, 1900, 1940, 1963:** Cantor's two proofs, Hilbert's problem list, Gödel, Cohen.

## What you can try in the game

**Chapter 1, One new guest.** Press "Make room" and watch every guest shift from n to n + 1 while the walk-in takes room 1. Walk the corridor to room 1, room 1,000 or room 1,000,000 and ask who is in a room. Walk-ins get letters; old guests keep the number of the room they started in.

**Chapter 2, A bus of infinitely many.** Press "Everyone to room 2n", then "Seat the bus". Repeat and watch a second and third bus fit.

**Chapter 3, Infinitely many buses.** Sweep the grid of buses and seats, step by step, and look up which room any bus and seat gets. Then switch to Fractions and watch every fraction in lowest terms get a room.

**Chapter 4, The diagonal.** Press "Build the diagonal" to make the missing string, then "Give it room 1" and see a new missing string appear. Tap any digit to flip it, or try a random register. Try to make a room hold the new string: changing that room's diagonal digit changes the new string too.

**Chapter 5, What it means.** Countable, uncountable, and the continuum hypothesis.

## Common mistakes

- **"Infinity is just one size."** Cantor showed otherwise. The whole numbers and the fractions are the same size, aleph-null, but the infinite binary strings and the real numbers are bigger.
- **"There are more fractions than whole numbers because fractions are packed so densely."** Between any two fractions there are infinitely many more, yet the fractions still fit in a list. They are countable.
- **"A bigger-looking infinite set must be bigger."** Galileo noticed the squares are as many as the whole numbers, even though most numbers are not squares. Size is about pairing one to one, not about which set seems to contain the other.
- **"Just add the diagonal string to the list and you're done."** Giving it room 1 shifts everyone down, and the diagonal then builds a different missing string. No list can ever be complete.
- **"The guests are walking forever."** The hotel is a picture. A "move" is a rule that pairs old rooms with new ones; nothing has to happen in time.
- **"Cantor's first proof was the diagonal argument."** His 1874 proof used nested intervals. The diagonal argument came in 1891.
- **"The continuum hypothesis is unsolved because nobody has been clever enough."** Gödel and Cohen showed the usual axioms can neither prove nor disprove it. Those axioms leave it open.

## What we don't know or simplified

- The hotel is a picture. A "move" here is a rule that pairs old rooms with new ones; nothing has to happen in time, and nobody walks forever.
- The game draws finitely many rooms and digits. The arguments are about all of them at once.
- Some real numbers have two binary forms, such as 0.0111… and 0.1000…. A careful proof that the reals are uncountable deals with this; the strings themselves have no such issue.
- Cantor's 1874 proof used nested intervals, not the diagonal.

## Sources

- G. Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze (Two New Sciences), Leiden (1638).
- G. Cantor, "Über eine Eigenschaft des Inbegriffes aller reellen algebraischen Zahlen", Journal für die reine und angewandte Mathematik (Crelle's Journal) 77 (1874).
- G. Cantor, "Über eine elementare Frage der Mannigfaltigkeitslehre", Jahresbericht der Deutschen Mathematiker-Vereinigung 1 (1891).
- D. Hilbert, "Über das Unendliche", Mathematische Annalen 95 (1926).
- G. Gamow, One Two Three... Infinity, Viking Press (1947).
- K. Gödel, The Consistency of the Continuum Hypothesis, Princeton University Press (1940).
- P. J. Cohen, "The independence of the continuum hypothesis", Proceedings of the National Academy of Sciences 50 (1963).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Galileo's 1638 squares puzzle, Cantor's pairing idea and Hilbert's 1924 hotel. Explain the simple version (one new guest, n to n+1) before the advanced one (the diagonal argument). Use the key numbers: n to 2n, 2m−1, 1874, 1891. Correct the common mistakes, especially that infinity has one size. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, The diagonal.
