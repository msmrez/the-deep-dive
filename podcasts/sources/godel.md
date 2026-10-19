# This Sentence Is Unprovable

## Episode facts

- **Game:** This Sentence Is Unprovable, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/EPcw1XbDor6NPhH8DgM8Rt
- **One-line idea:** Gödel's incompleteness theorems. Build a sentence that talks about its own proof, and watch a rule system run out of reach.
- **Chapters:** 0 Origins, 1 A tiny system, 2 Strings as numbers, 3 Self-reference, 4 True or false?, 5 What it means.

## Where the idea came from

The ancient Greeks knew the liar: someone says "I am lying", and the claim is true only if it is false. Eubulides of Miletus posed it in the 4th century BC. For centuries it looked like a word game.

Around 1900 it stopped being one. Gottlob Frege had tried to build arithmetic from pure logic. In 1902 Bertrand Russell wrote to him with a liar made of sets: the set of all sets that are not members of themselves. Frege's system contradicted itself. Whitehead and Russell's Principia Mathematica (1910–13) rebuilt the foundations with great care.

In the 1920s David Hilbert asked for more: a formal system for mathematics that is complete (it settles every statement), consistent (it never proves a contradiction), and provably consistent by simple, finite reasoning. He expected success.

On 7 September 1930, at a conference in Königsberg, the 24-year-old Kurt Gödel briefly announced that for systems containing arithmetic, this cannot all be had. The next day, in the same city, Hilbert ended an address with "Wir müssen wissen – wir werden wissen" ("We must know, we will know"). Gödel's paper appeared in 1931. In 1936 Alan Turing found a matching limit for machines.

The timeline the game shows:

- **4th century BC:** Eubulides of Miletus poses the liar.
- **1901–02:** Russell finds a paradox in set theory and writes to Frege.
- **1910–13:** Whitehead and Russell publish Principia Mathematica.
- **1920s:** Hilbert's program: a complete, consistent, provably consistent foundation.
- **7 September 1930:** In Königsberg, the 24-year-old Gödel announces his result.
- **1931:** The paper appears in Monatshefte für Mathematik und Physik.

## The idea, simply

Long ago, people hoped that with the right set of rules, maths could answer every question. Gödel showed this can't be done. Any rulebook for numbers that a machine can follow, and that never contradicts itself, leaves some questions it cannot answer.

Here is how. Give each letter a number, then turn a whole word into one big number with a recipe that can always be undone, like a secret code. Now questions about words become questions about numbers. Maths has no word like "this", so a sentence can't just point at itself. Gödel's trick is a copying machine that drops a copy of a phrase into that phrase's own blank, so the result ends up talking about itself. The sentence he built says "I cannot be proved".

Add that sentence as a new rule, and the bigger rulebook can prove it. But the bigger rulebook has its own unprovable sentence, and so on forever, like a ladder with no top rung. Maths keeps proving new things; it's just that no single rulebook of this kind can settle everything.

## The idea, properly

**A tiny formal system.** A formal system is a starting string (the axiom) and some rules for rewriting strings. Anything you can reach is a theorem. The letters mean nothing. The game uses Douglas Hofstadter's MIU system from Gödel, Escher, Bach (1979): start from MI, and try to make MU with four rules. Count the I's. MI has 1. Rules 1 and 4 leave that count alone, rule 2 doubles it, rule 3 takes away 3. If a number isn't a multiple of 3, doubling it or taking 3 away never makes it one. So no theorem has a multiple of 3 I's, and MU, with zero, is not a theorem. The rules could never tell you this. The answer came from reasoning about the system, from outside it.

**Gödel numbering.** Give each symbol a code: M = 1, I = 2, U = 3. Take the primes 2, 3, 5, 7, 11… in order, one per position, raise each to the code of the symbol in that position, and multiply. MI becomes 2¹ × 3² = 18; MU becomes 54. Because every whole number splits into primes in only one way, you can always get the string back. Each rewriting rule becomes a calculation, so "Is MU a theorem?" becomes "can 18 be turned into 54 by these calculations?" Gödel did the same for the formulas and proofs of arithmetic itself, with a larger alphabet and different codes. Arithmetic could now make statements about its own proofs.

**The diagonal trick.** A machine called SELF fills the blank in a phrase with a quoted copy of the whole phrase. Feed it a phrase about provability and the output says of itself that it is unprovable. Call it G. In Gödel's arithmetic there are no quotation marks: a phrase with a blank is a formula with a free variable, and its quoted copy is its Gödel number. SELF is an ordinary arithmetic function, sub(x). The template is "¬Prov(sub(x))": the formula numbered sub(x) has no proof. If that template's number is t, then G is ¬Prov(sub(t)), and sub(t) is the number of G itself. Feed the machine a phrase about falsehood instead and you rebuild the liar.

**Two branches.** Suppose the system proves G. Then it has proved a false sentence, and since a proof can be checked inside the system, it would also prove "G is provable": a contradiction, so the system is inconsistent. Suppose it never proves G. Then G is true and unprovable: the system is incomplete.

**The theorems, carefully.** Take any system that is consistent, whose axioms and rules can be checked by a mechanical procedure, and that includes enough arithmetic. Then some statement in its language can be neither proved nor refuted in it. That is the first theorem. The second: such a system can't prove its own consistency. Gerhard Gentzen proved the consistency of arithmetic in 1936, using a form of induction that goes beyond ordinary arithmetic. That is allowed. What fails is a system vouching for itself. And in 1936 Turing showed no program can decide, for every program, whether it halts. A system that proved every true "program P never halts" would let you decide halting by searching its proofs, so incompleteness also follows from Turing's result.

### Key numbers

- **7 September 1930 and 1931:** the announcement in Königsberg, at age 24, and the paper.
- **M = 1, I = 2, U = 3:** the symbol codes; MI is 18 and MU is 54.
- **Multiple of 3:** why MU can never be reached from MI.
- **1929:** Presburger shows arithmetic with addition alone is complete.
- **1936:** Gentzen's consistency proof, Turing's halting problem, and Rosser's improvement.

## What you can try in the game

**Chapter 0, Origins.** Follow the timeline from the liar to Gödel's announcement in Königsberg.

**Chapter 1, A tiny system.** Start from MI and tap rules to rewrite it, aiming for MU. Undo, start over, or let a machine search 6 steps deep. Then press "Is MU possible?" to step outside the system and count the I's.

**Chapter 2, Strings as numbers.** Type a word with the M, I and U buttons to see its number, or decode a number such as 18, 54, 100, 1500 or 77 back into a word. You can also bring in your string from chapter 1.

**Chapter 3, Self-reference.** Pick a phrase with one blank, press "Run the machine", then "Look inside" to see what SELF made. Then follow both branches on the board: suppose the system proves G, or suppose it never does.

**Chapter 4, True or false?** Mark each common reading of Gödel true or false, and read why.

**Chapter 5, What it means.** Press "Add G as an axiom" and watch the stronger system get a Gödel sentence of its own: a ladder with no top rung.

## Common mistakes

- **"Gödel proved that mathematics is uncertain and nothing in it can really be known."** Mathematicians still prove theorems, and those proofs stand. The theorem is a precise statement about formal systems: each one leaves some statements undecided.
- **"Every system of rules is incomplete in Gödel's sense: chess, legal codes, the MIU system."** The system has to express enough arithmetic. Arithmetic with addition alone is complete, as Presburger showed in 1929.
- **"Gödel's sentence G can't be proved in any system at all."** A stronger system, for example one with G added as an axiom, proves G easily. That system then has a Gödel sentence of its own.
- **"The consistency of arithmetic can never be proved by anyone."** Gentzen proved it in 1936 using induction beyond ordinary arithmetic. The second theorem only rules out arithmetic proving it about itself.
- **"True and provable mean the same thing."** If the system is consistent, G is true about the whole numbers and still unprovable in that system.

## What we don't know or simplified

- Chapter 3 is a sketch. The real proof must show that "is provable" can be written as a formula of arithmetic, and that substitution is a calculation the system can carry out. That is most of the work in Gödel's paper.
- The sketch treats "never proves false things" as the assumption. Gödel needed a slightly stronger condition than plain consistency for one half, which Rosser removed in 1936. The picture on the board assumes the system proves only true statements.
- The MIU system is far too weak for Gödel's theorem. It serves as a model of what a formal system is.
- Gödel used a larger alphabet and different codes; Hofstadter's own MIU numbering glues digits together instead. Any scheme works if it's mechanical and reversible.

## Sources

- Kurt Gödel, Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I, Monatshefte für Mathematik und Physik 38 (1931).
- Ernest Nagel and James R. Newman, Gödel's Proof (1958).
- Douglas R. Hofstadter, Gödel, Escher, Bach: an Eternal Golden Braid (1979).
- Torkel Franzén, Gödel's Theorem: An Incomplete Guide to Its Use and Abuse (2005).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Hilbert's hope and the 24-year-old Gödel in Königsberg, 1930. Explain the simple version (no single rulebook settles everything) before the advanced one (Gödel numbers and the sentence G). Use the key numbers: MI is 18, MU is 54, multiples of 3, 1931, 1936. Correct the mistakes, especially that maths is uncertain. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, A tiny system.
