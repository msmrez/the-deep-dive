# Easy to Check, Hard to Solve

## Episode facts

- **Game:** Easy to Check, Hard to Solve, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Skpmt9LPCNXMoJiCmR61N9
- **One-line idea:** P versus NP: can every puzzle whose answer is quick to check also be solved quickly? Nobody knows.
- **Chapters:** 0 Origins, 1 Check vs solve, 2 Explosive growth, 3 Shortcuts, 4 One for all, 5 What it means.

## Where the idea came from

In March 1956 the logician Kurt Gödel wrote a letter to John von Neumann, who was then seriously ill. In it Gödel asked, in effect, how quickly a machine could find a proof of a mathematical statement, compared with checking one. If proofs of length n could always be found in roughly n or n² steps, he wrote, much of a mathematician's work on yes-or-no questions could be handed to machines. The letter became widely known only in the late 1980s.

By then the question had been asked again in computer science. Programmers kept meeting problems that seemed to need a search through every possibility: timetables, delivery routes, packing. In 1965 Jack Edmonds, working on how to pair things up efficiently, argued that a method counts as good when its running time grows like a polynomial in the size of the input. In 1971 Stephen Cook, and independently Leonid Levin in Moscow, showed that certain problems are complete: a fast method for one would give a fast method for every problem whose answers are quick to check. In 1972 Richard Karp showed that 21 well-known problems are complete in this sense.

Whether those fast methods exist is still an open question.

The timeline the game shows:

- **1956:** Gödel's letter to von Neumann asks how fast proofs can be found.
- **1965:** Edmonds, "Paths, trees, and flowers": polynomial time as the mark of an efficient method.
- **1971:** Cook, "The complexity of theorem-proving procedures": the first NP-complete problem.
- **1972–73:** Karp lists 21 NP-complete problems. Levin's independent paper appears in 1973.
- **2000:** The Clay Mathematics Institute names P vs NP one of seven Millennium Prize Problems, with $1 million for a solution.

## The idea, simply

Some puzzles are hard to solve but easy to check, like a jigsaw: finding where every piece goes takes ages, but one look tells you it is finished.

Here is another. Pick some numbers from a list that add up to a target. Finding the right pick can take lots and lots of tries, because each extra number doubles how many picks there are. But if a friend shows you a pick, you just add it up once to see if they are right.

People have asked whether every puzzle that is easy to check is secretly easy to solve too. Any such puzzle can be quickly turned into one special puzzle made of on-off switches and rules, so a quick way to solve that one puzzle would quickly solve all of them. Nobody has found such a way, and nobody has proved there is none. Most experts guess not, but it is one of the biggest unsolved questions in maths.

## The idea, properly

**P and NP.** Problems where a proposed answer can be checked quickly form the class called NP. Problems that can be solved quickly form the class P. Computer scientists call a method fast when its number of steps grows like a polynomial in the size of the input: n, n², n³ and so on. Doubling with every extra item is exponential, and slow in this sense. Every problem in P is also in NP: if you can solve it fast, you can check an answer by solving it again. The open question is whether the reverse holds.

**Subset sum.** The puzzle in chapter 1 is called subset sum. The number of possible picks doubles with every number you add: with 12 numbers there are 4,096 possible picks, with 16 there are 65,536. Checking a claimed pick takes one addition fewer than there are numbers in it, then one comparison, and never needs a search. Wrong claims are caught just as fast.

**Doubling outruns everything.** Suppose a computer checks a billion picks every second. With 50 numbers, trying all 2^50 picks takes about 13 days. With 80 numbers it takes about 38 million years. With 89 numbers it takes about 20 billion years, longer than the age of the universe, about 13.8 billion years. An n³ method on 89 numbers would finish in under a thousandth of a second. Trying every pick is the plainest method, not the best known: cleverer searches split the list in half and need roughly 2^(n/2) steps, which is still exponential. When the numbers themselves are small a table method is fast; subset sum is hard in general when the numbers have many digits.

**Sometimes there is a shortcut.** Colour a map so neighbours never share a colour. With two colours there is a fast method: colour any region, give its neighbours the other colour, and keep spreading. Either every border ends up fine, or two neighbours are forced to share a colour, which means the method has found a loop with an odd number of regions, and no 2-colouring can exist. The work grows roughly with the number of borders, so 2-colouring is in P. With three colours no such method is known; a search that backs up when stuck can grow exponentially on large maps. Hard-looking problems sometimes have shortcuts: the shortest route between two towns can be found fast with Dijkstra's method of 1959, while the shortest round trip through many towns, the travelling salesman problem, has no known fast method.

**One for all.** Give every region three on-off switches: "A is red", "A is blue", "A is yellow". Write rules, called clauses. Each region gets at least one colour (one clause) and never two (three clauses). Each border gets three clauses: its two regions are not both red, not both blue, not both yellow. A switch setting that obeys every clause is exactly a valid 3-colouring. Finding one is the satisfiability problem, SAT. The translation is quick: 4 clauses per region and 3 per border. Cook and Levin showed every problem in NP can be translated into SAT this quickly. Karp and others then translated SAT into 3-colouring, subset sum, the travelling salesman problem and thousands more. Such problems are called NP-complete. A fast method for any one of them would give a fast method for every problem in NP, and P would equal NP. Most researchers believe P ≠ NP. It remains unproven.

**Codes and passwords.** Much of today's public-key cryptography relies on problems such as factoring large numbers being hard. Factoring is in NP, but it is not known to be NP-complete, and most researchers doubt that it is. A practical fast method for all of NP would break such schemes. The reverse does not follow: a proof that P ≠ NP would not by itself show that factoring is hard.

### Key numbers

- **4,096 and 65,536:** the possible picks with 12 and 16 numbers.
- **About 13 days, 38 million years, 20 billion years:** brute force at a billion picks a second on 50, 80 and 89 numbers.
- **13.8 billion years:** the age of the universe.
- **Under a thousandth of a second:** an n³ method on 89 numbers.
- **4 and 3:** clauses per region and per border when turning a map into SAT.
- **21:** the NP-complete problems in Karp's 1972 list.
- **$1 million:** the Clay Mathematics Institute's prize for a solution.

## What you can try in the game

**Chapter 0, Origins.** Two puzzles sit on one desk: on the left someone has to find where each piece goes, on the right someone only has to look.

**Chapter 1, Check vs solve.** Tap numbers to hit the target, choosing a size of 8, 12 or 16. Then press "Check a claimed answer" and see how quickly a pick, right or wrong, is checked.

**Chapter 2, Explosive growth.** Watch the computer search every pick, then drag the size slider and compare n², n³ and 2ⁿ steps on a plain scale or in powers of ten.

**Chapter 3, Shortcuts.** Colour the maps. On "One extra border", try two colours by hand, then run the quick method and watch it find the odd loop. On "The eleven", try three colours: it has no triangle of mutual neighbours, yet three colours are not enough.

**Chapter 4, One for all.** Tap dashed lines to add or remove borders on maps such as "Ring of five" and "Four all touching". The clauses rewrite themselves; press "Solve the clauses" to read the switches back as colours.

**Chapter 5, What it means.** A summary: checking is easy, solving looks hard, and one key would open all.

## Common mistakes

- **"P vs NP has been solved" or "P ≠ NP is proven."** It is unsolved. Most researchers expect P ≠ NP, but no proof exists either way.
- **"Hard-looking problems never have shortcuts."** Some do: 2-colouring and shortest routes can be solved fast.
- **"Trying every possibility is the best known method."** Cleverer searches exist, though for NP-complete problems they are still exponential in the worst case.
- **"NP means not polynomial."** NP is the class of problems whose proposed answers can be checked quickly. Every problem in P is in NP.
- **"Proving P ≠ NP would prove our codes safe."** It would not by itself show that factoring is hard. Factoring is not known to be NP-complete.
- **"Polynomial always means practical."** A polynomial like n^100 is fast in theory but useless in practice, and many NP-complete problems are solved well in practice on typical inputs.

## What we don't know or simplified

- P and NP are formally defined for yes-or-no questions answered by an idealised computer. The game uses everyday wording and small puzzles.
- "Fast" means polynomial time in the worst case.
- The puzzles in the game are tiny, so the computer finishes every search instantly. The trouble only shows at large sizes.
- Subset sum with small numbers is easy with a table method. The time figures in chapter 2 count plain brute force at a billion picks a second.
- Whether P equals NP is open. The Clay Mathematics Institute offers $1 million for a correct solution.

## Sources

- J. Edmonds, "Paths, trees, and flowers", Canadian Journal of Mathematics 17 (1965).
- S. A. Cook, "The complexity of theorem-proving procedures", Proceedings of the 3rd ACM Symposium on Theory of Computing (STOC 1971).
- R. M. Karp, "Reducibility among combinatorial problems", in Complexity of Computer Computations (Plenum, 1972).
- L. A. Levin, "Universal sequential search problems", Problems of Information Transmission 9 (1973).
- M. R. Garey and D. S. Johnson, Computers and Intractability: A Guide to the Theory of NP-Completeness (W. H. Freeman, 1979).
- M. Sipser, "The history and status of the P versus NP question", STOC 1992. Discusses Gödel's 1956 letter.
- Clay Mathematics Institute, Millennium Prize Problems (announced 2000).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Gödel's 1956 letter to von Neumann, then Cook, Levin and Karp. Explain the simple version (checking a pick is easy, finding it is hard) before the advanced one (SAT and NP-completeness). Use the key numbers: 4,096 picks, 38 million years, 89 numbers, $1 million. Correct the mistakes. P vs NP is unsolved: give no verdict on it. Close by inviting listeners to open the game and try chapter 1, Check vs solve.
