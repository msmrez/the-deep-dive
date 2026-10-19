# Twenty Questions

## Episode facts

- **Game:** Twenty Questions, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/KdY2XYPbFXaQiGMXAbrp4h
- **One-line idea:** Halve what is left with every question, and twenty yes-or-no answers can pick out one thing in a million.
- **Chapters:** 0 Origins, 1 Guess my number, 2 A million in twenty, 3 The liar, 4 Uneven odds, 5 Where it's used, 6 What it means.

## Where the idea came from

Twenty Questions began as a parlour game. One player thinks of something and the others may ask only questions that are answered yes or no. In 1843 Charles Dickens put a version called "Yes and No" into A Christmas Carol: at his nephew's Christmas party, the guests work out that the thing being thought of is Scrooge himself. In 1946 the game became a radio panel show in the United States, and the BBC began its own in 1947.

The same year, computers were new. At the Moore School Lectures in Philadelphia in 1946, John Mauchly, one of the builders of ENIAC, described how a machine could find an entry in a sorted table: look in the middle, keep the half that must hold it, repeat. A person with a dictionary does something like this by feel. A machine needed the rule written out, and writing it correctly was harder than it looks. Donald Knuth records that the first published version that worked for tables of every size came from Derrick Lehmer in 1960.

In 1976 Stanislaw Ulam asked, in his autobiography, what happens if the person answering may lie once or twice. In 1987 Andrzej Pelc settled the case of one lie.

The timeline the game shows:

- **1843:** Dickens puts the party game "Yes and No" in A Christmas Carol.
- **1946:** John Mauchly describes binary search in the Moore School Lectures.
- **1946:** Twenty Questions goes on the air in the United States. The BBC follows in 1947.
- **1960:** Derrick Lehmer publishes a binary search that works for tables of any size.
- **1976:** Stanislaw Ulam asks how many questions you need if one answer may be a lie.
- **1987:** Andrzej Pelc solves the one-lie case: 25 questions for a million.

## The idea, simply

Someone thinks of a thing and you may only ask questions with a yes or no answer. If every question cuts the possibilities in half, you find the answer very fast. People played this at parties long before computers used the same trick to look things up.

Think of a number from 1 to 100. After each guess you hear "higher" or "lower". If you always guess the middle of what is left, you throw away half the numbers each time, and you never need more than 7 guesses.

Cut a million things in half twenty times and only one is left. So in a list of about a thousand words in ABC order, you can find any word in about ten looks.

If the person answering may tell one fib, you need extra questions to catch them out: for 1 to 100, 11 questions where 7 were enough before. And if your friend nearly always picks an apple, ask "Is it an apple?" first. Good questions split the chances in half, not the number of things.

## The idea, properly

**Why 7.** Each guess is "Is it x?" and the answer is higher, lower or correct. With k guesses, the best plan can reach 1 + 2 + 4 + … + 2^(k−1) = 2^k − 1 numbers: one first guess, two possible second guesses, four third guesses, and so on. Six guesses reach 63 numbers, too few for 100. Seven reach 127. So the worst case is ⌈log₂(100 + 1)⌉ = 7, and no plan can do better. The best plan averages 5.8 guesses. With plain yes-or-no questions such as "Is it more than 50?" you also need 7, because 2^7 = 128.

**Doubling.** One yes-or-no question tells apart 2 things, two tell apart 4, and each extra question doubles the count. Ten questions give 1,024, and twenty give 1,048,576. That is why twenty questions are enough for about a million, provided every question splits what is left exactly in half. Real players rarely manage that, which is why the parlour game is hard. The game's sorted list of 1,042 common words needs at most ⌈log₂(1,042 + 1)⌉ = 11 looks; reading from the top could take 1,042. The trick only works because the list is sorted.

**The liar.** In Ulam's game, the computer asks "Is your number one of the marked ones?" and may face one lie. Suppose it asks q questions. For each secret number the answers could go q + 1 ways: no lie, or a lie at question 1, 2, …, or q. All these patterns must lead to the right number, so they must all differ, and q yes-or-no answers make only 2^q patterns. So you need 100 × (q + 1) ≤ 2^q. Ten questions fail, since 1,100 is more than 1,024. Eleven pass, since 1,200 is at most 2,048, and the computer's plan shows 11 are enough. Ulam posed the problem for a number up to a million; the same count gives at least 25 questions, and Pelc proved in 1987 that 25 suffice.

**Uneven odds.** A friend picks a fruit from a bowl of eight kinds. Splitting the count, four against four, then two against two, then one against one, every fruit takes three questions. Splitting the chances, using David Huffman's 1952 method of joining the two least likely groups again and again, a likely fruit is found in one or two questions and a rare one sits deep down. No other yes-or-no plan has a lower average. No plan can average less than H = Σ p × log₂(1/p), the entropy of the bowl, from Claude Shannon's 1948 theory of information. Huffman's plan always lands within one question of H, and matches it exactly when every chance is a half, a quarter, an eighth and so on.

**Bisection.** A program worked 1,000 changes ago and is broken now. Test the change in the middle and keep the half with the bug. Git does this with git bisect, needing at most 10 tests for 1,000 changes, since 2^10 = 1,024, assuming that once broken, the program stays broken. To solve f(x) = 0, start with two points where f has opposite signs, check the sign at the midpoint and keep the half where it still changes. After k steps the root is known to within (b − a)/2^k: one binary digit per step, about 3.3 steps per decimal digit. Faster methods exist, but this one cannot miss, provided the function is continuous.

### Key numbers

- **7 guesses, average 5.8:** for 1 to 100 with higher, lower or correct.
- **2^20 = 1,048,576:** what twenty yes-or-no answers can tell apart.
- **1,042 words, 11 looks:** the game's sorted list.
- **11 and 25:** questions needed with one lie, for 1 to 100 and for a million.
- **H = Σ p × log₂(1/p):** the average no strategy can beat; Huffman gets within one question.
- **10 tests for 1,000 changes; 3.3 steps per decimal digit:** git bisect and root finding.

## What you can try in the game

**Chapter 0, Origins.** Yes and No: from Dickens's Christmas party to Mauchly, Lehmer, Ulam and Pelc, with the timeline.

**Chapter 1, Guess my number.** Pick a guess and press Ask, or "Guess the middle", and watch your guesses ringed on the halving tree of 1 to 100.

**Chapter 2, A million in twenty.** Type or pick a word, then press "Look once" or "Find it" to watch the list halve. Change the number of questions to see how many things they tell apart.

**Chapter 3, The liar.** Choose your secret number, then "Tell the truth" or "Lie once", and watch the bright and blue candidates. Switch between Honest and One lie allowed.

**Chapter 4, Uneven odds.** Slide the chance of an apple and compare splitting the count with Huffman's tree. Try the Halving bowl, where Huffman matches the entropy exactly.

**Chapter 5, Where it's used.** Hunt a bug with "Test the middle" or "Run to the end", then switch to root finding and halve the bracket.

**Chapter 6, What it means.** Every answer halves at best; the best question is one where yes and no are equally likely.

## Common mistakes

- **"Twenty questions can only sort out twenty or so things."** Each answer doubles the count, so twenty can tell apart 1,048,576, if every question splits exactly in half.
- **"Being told 'correct' early beats the worst case."** It saves a little on average, not in the worst case.
- **"One lie just costs one extra question."** For 1 to 100 it costs four more, 11 instead of 7, and for a million, 25 instead of 20.
- **"The best question always splits the things in half."** With uneven odds, split the chances in half instead.
- **"Binary search works on any list."** It only works because the list is sorted.

## What we don't know or simplified

- Chapter 1 counts a three-way answer, higher, lower or correct, as one guess. Later chapters use two-way or three-way comparisons, as stated in each.
- The word list is 1,042 common words chosen for the game, not a full dictionary.
- The liar's questions may name any set of numbers, so the marked cells are not always a neat range. The 11 and 25 are for at most one lie; with only "Is it more than x?" questions the analysis is different.
- The fruit bowl assumes you know the chances in advance, and Huffman's plan is best for one fruit at a time.
- git bisect assumes the bug, once in, stays in. Bisection assumes a continuous function.

## Sources

- Charles Dickens, A Christmas Carol (1843), Stave Three.
- Donald E. Knuth, The Art of Computer Programming, Vol. 3: Sorting and Searching, 2nd ed. (1998), section 6.2.1, on Mauchly (1946) and Lehmer (1960).
- S. M. Ulam, Adventures of a Mathematician (Scribner, 1976).
- Andrzej Pelc, "Solution of Ulam's problem on searching with a lie", Journal of Combinatorial Theory, Series A 44 (1987).
- C. E. Shannon, "A Mathematical Theory of Communication", Bell System Technical Journal (1948).
- D. A. Huffman, "A Method for the Construction of Minimum-Redundancy Codes", Proceedings of the IRE (1952).
- The Git manual page for git-bisect.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Dickens's 1843 party game and Mauchly's 1946 lecture on binary search. Explain the simple version (halve what is left each time) before the advanced one (Ulam's liar and uneven odds). Use the key numbers: 7 for 1 to 100, 2^20 = 1,048,576, 11 and 25 with one lie. Correct the mistakes. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, The liar.
