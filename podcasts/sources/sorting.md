# Sorting Things Out

## Episode facts

- **Game:** Sorting Things Out, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Jdh9aKHpTuYJwY7F5nvJMH
- **One-line idea:** Six ways to put things in order, and the floor none of them can dig under.
- **Chapters:** 0 Origins, 1 By hand, 2 The race, 3 Growth, 4 The limit, 5 What it means.

## Where the idea came from

In 1890 the United States counted its people on cards. Herman Hollerith's system punched each person's answers into a card as holes. Pins pressed through the holes to close electric circuits, dials counted, and the lid of a sorting box sprang open so a clerk could drop the card into the right compartment. Around 1900 came sorters that did the dropping themselves, one column per pass, into a row of pockets.

When the first stored-program computers were planned, sorting was among the first jobs people wrote for them. In 1945 John von Neumann wrote a merge-sort program for the EDVAC. Donald Knuth later studied that manuscript in a 1970 paper titled "Von Neumann's First Computer Program".

In 1959 Tony Hoare was a visiting student in Moscow, working on machine translation. He needed to put the words of a sentence in order before looking them up, and found quicksort: pick one word, put smaller ones on one side and larger ones on the other, then repeat on each side.

Is there a best method still waiting to be found? A simple count of yes-or-no answers puts a floor under every method that sorts by comparing.

The timeline the game shows:

- **1889:** Hollerith is granted a US patent for his punched-card method of compiling statistics.
- **1890:** The US census is tabulated on Hollerith's electric machines.
- **1945:** John von Neumann writes a merge-sort program for the EDVAC.
- **1961:** Tony Hoare publishes quicksort as Algorithm 64; a full paper follows in 1962.
- **1973:** Donald Knuth's The Art of Computer Programming, Volume 3: Sorting and Searching is published.
- **2002:** Tim Peters writes Timsort for Python, a merge sort that hunts for runs already in order.

## The idea, simply

Long before computers, people sorted huge piles of paper cards with holes punched in them, using machines that dropped each card into the right slot. When computers arrived, sorting was one of the first jobs people gave them.

Sort eight cards of different heights face up and it feels easy, because your eyes take in the whole row at once. Sort them face down, peeking at only two at a time, and you are doing what a computer does. Different methods sort the same jumbled pile in different ways. Give the simple methods twice as many cards and they need about four times the work. The clever methods need only a bit more than twice the work.

Sorting by comparing is like a guessing game where each question has only two answers, so each answer can at best cut the possible orders in half. Some deals always need a certain number of questions, however clever you are. The only way around that limit is to read the labels themselves, like sorting letters by postcode, which is what the old card sorters did.

## The idea, properly

**The six methods.** The game races six methods on the same shuffled bars:

- **Bubble sort:** walk along, swapping any neighbours that are out of order; repeat until a pass makes no swap.
- **Insertion sort:** take the next card and slide it left until it meets one that is not bigger.
- **Selection sort:** find the smallest of the rest and put it next in line; repeat.
- **Merge sort:** split in half, sort each half, then merge the two sorted piles by taking the smaller front card.
- **Quicksort:** pick a pivot, put smaller cards left and larger right, then do the same to each side.
- **Heap sort:** arrange the cards as a tree where every parent beats its children, then keep taking the top.

Which wins depends on the starting order. On nearly sorted bars, insertion and bubble sort notice there is little to do and finish fast, while selection sort keeps hunting for the smallest bar. Reversed bars are the worst day for insertion and bubble sort. With few unique values, the game's simple quicksort stumbles over all the equal bars.

**Two families of slopes.** The game measures comparisons live, three shuffles per size, from 8 to 1024 cards, on log-log axes. Bubble, insertion and selection sort climb with the steep n² line: double the cards and the work goes up four times. At 1024 cards bubble and selection sort make about half a million comparisons, and insertion sort about a quarter of a million. Merge, quick and heap sort follow the gentle n log₂ n line: double the cards and the work goes up a little more than twice. At 1024 cards that is about 9,000 to 17,000 comparisons, with heap sort the highest because it checks two cards at each step down its tree. On nearly sorted cards, insertion sort drops close to one comparison per card.

**Why n log₂ n is a floor.** A method that only compares can be drawn as a tree. Each box asks one question with two answers, and each leaf is one finished order. Three cards can arrive in 3 × 2 × 1 = 6 orders, and each needs its own leaf. A tree that asks at most 2 questions has at most 4 leaves, so some deal of three cards always costs 3 questions. With n cards there are n! orders, and d questions give at most 2^d leaves. So the worst deal needs at least log₂(n!) comparisons, about n log₂ n − 1.44n. For 8 cards there are 40,320 possible orders, so 16 comparisons is the least anyone can promise for every deal.

**Beating the floor with pockets.** Radix sort, the card-sorter way, never compares two cards. It reads one digit and drops the card into one of ten pockets, a question with ten answers. Two passes, last digit first, sort any two-digit numbers: 2n steps for n cards. This does not break the rule, because the floor only covers methods that learn by comparing pairs. Radix sort knows something extra: every key is a short number with a fixed set of digits. Longer keys need more passes. It works because each pass keeps cards in the same pocket in the order they arrived; sorting with that property is called stable. Card-room operators sorted this way for decades.

**What it means.** The slow methods are not useless. Insertion sort is quick on small or nearly sorted piles, which is why Timsort uses it on short runs.

### Key numbers

- **Six methods:** bubble, insertion, selection, merge, quick and heap sort.
- **n² versus n log₂ n:** the two families; double the cards and the work goes up four times, or a little more than twice.
- **About half a million, a quarter of a million and about 9,000 to 17,000:** comparisons at 1024 shuffled cards for bubble and selection sort, for insertion sort, and for the fast family.
- **6 orders, 4 leaves, 3 questions:** the three-card argument.
- **40,320 and 16:** the orders of 8 cards, and the fewest comparisons anyone can promise for them.
- **log₂(n!), about n log₂ n − 1.44n:** the floor for comparison sorts.
- **2n:** radix sort's digit reads for two-digit numbers.
- **About 11,000:** this quicksort's average comparisons on 1,000 cards.

## What you can try in the game

**Chapter 0, Origins.** Watch a card sorter drop cards into digit pockets, and follow the timeline from Hollerith to Timsort.

**Chapter 1, By hand.** Sort eight cards face up by swapping neighbours, then switch to Face down, where you can only Compare two cards at a time, and see your comparisons beside the six methods on the same deal.

**Chapter 2, The race.** Set 16, 40 or 96 bars and a speed, then Run or Step. Try Nearly sorted, Reversed and Few unique starting orders.

**Chapter 3, Growth.** Press Measure again and read how comparisons grow from 8 to 1024 cards, against the n², n log₂ n and log₂(n!) lines.

**Chapter 4, The limit.** Tap a leaf of the three-card decision tree and follow the questions, try the size calculator, then run radix sort and watch it sort with no comparisons at all.

**Chapter 5, What it means.** Compare the six side by side on 1024 shuffled cards.

## Common mistakes

- **"A clever enough comparison sort could beat n log₂ n."** No method that only compares can promise fewer than log₂(n!) comparisons on its worst input.
- **"Radix sort breaks the rule."** It never compares; it reads digits, using extra knowledge about the keys. For things you can only compare, the rule stands.
- **"Simple methods are useless."** Insertion sort is quick on small or nearly sorted piles, and Timsort uses it on short runs.
- **"Fewer comparisons always means faster."** Real running time also depends on memory, caches and the cost of a comparison. Quicksort often runs fastest in practice though it compares more than merge sort.
- **"Sorting face up shows how hard sorting is."** Your eyes made dozens of comparisons for free. A program can only ask about two cards at a time.

## What we don't know or simplified

- The game counts comparisons and moves. Real running time also depends on memory, caches and how costly a comparison is.
- The quicksort takes the middle item as pivot and splits in one simple way. Other versions behave differently, especially with many equal keys.
- On 1,000 shuffled cards this quicksort averages about 11,000 comparisons, matching the exact average 2(n+1)Hₙ − 4n. The often-quoted 2n ln n (about 13,800 here) is only the leading term and overshoots at this size.
- In the race, a comparison and a move each take one tick, so the finishing order is a simplification.
- The floor covers the worst input and the average over all shuffles. A method can still be fast on special inputs.
- Radix sort's cost grows with the length of the keys, and it needs space for the pockets.

## Sources

- Herman Hollerith, "Art of Compiling Statistics", US Patent 395,781, 8 January 1889.
- Donald E. Knuth, "Von Neumann's First Computer Program", ACM Computing Surveys 2(4), 1970.
- C. A. R. Hoare, "Algorithm 64: Quicksort", Communications of the ACM 4(7), 1961.
- C. A. R. Hoare, "Quicksort", The Computer Journal 5(1), 1962.
- J. W. J. Williams, "Algorithm 232: Heapsort", Communications of the ACM 7(6), 1964.
- Donald E. Knuth, The Art of Computer Programming, Volume 3: Sorting and Searching, Addison-Wesley, 1973.
- Tim Peters, "listsort.txt", notes on Timsort in the CPython source, 2002.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Hollerith's 1890 census cards and Hoare finding quicksort in Moscow. Explain the simple version (peek at two cards at a time) before the advanced one (the decision tree floor, log₂ n!). Use the key numbers: n² versus n log₂ n, 40,320 orders and 16 comparisons for 8 cards. Correct the mistakes. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, By hand.
