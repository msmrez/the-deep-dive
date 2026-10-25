# The Endless Tape

## Episode facts

- **Game:** The Endless Tape, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/ViVbjFDUPBBFUMrWkoZXwV
- **One-line idea:** How a strip of paper and a card of rules can compute anything a computer can.
- **Chapters:** Origins, then levels 0 The tape never ends, 1 Erase, 2 Flip, 3 Even or odd, 4 Add one, 5 One card, any program, 6 Busy beaver, 7 What it means.

## Where the idea came from

In 1928 David Hilbert and Wilhelm Ackermann asked the Entscheidungsproblem, the "decision problem": is there a definite procedure that can decide, for any statement of logic, whether it can be proved?

Back then a "computer" was a person who calculated by following rules. In 1936 Alan Turing, a young fellow of King's College, Cambridge, pictured the simplest possible one: a strip of paper read one square at a time, and only a few states of mind. With it he showed that the answer is no.

The surprise came along the way. One machine, handed another machine's rules written on its tape, could imitate it exactly. In Princeton, Alonzo Church reached the same no with a completely different tool, the lambda calculus, and Turing soon went to work with him there. That same year Emil Post described a model much like Turing's. Within about a decade, the idea of a machine that keeps its program in memory was being built in metal.

The timeline the game shows:

- **1928:** Hilbert and Ackermann pose the decision problem.
- **1936:** Church answers no with the lambda calculus; Emil Post describes a model much like Turing's.
- **1936:** Turing's "On Computable Numbers" answers no, and introduces the universal machine.
- **1945:** John von Neumann's EDVAC report describes a computer that keeps its program in memory.
- **1948:** In June, the Manchester Baby runs the first stored program.

## The idea, simply

Long ago, a "computer" was a person who did sums by following rules. A young mathematician imagined the simplest rule-follower possible: a long paper strip read one square at a time, and a small card of rules. With it he showed that no single step-by-step method can answer every question of a certain kind about logic.

The machine looks at one square at a time and does what its card says. It does not understand anything. It just looks up the row for what it sees and does what the row says. Its only memory, apart from the strip, is which mode it is in, like a light switch it can flip.

One special machine has a card that never changes. Write another machine's card onto the strip, and the special machine reads it and does exactly what that other machine would do. It is slow, but this one machine can stand in for any of the others.

As far as anyone knows, a paper strip, a reader that sees one square, and a card of rules can carry out any step-by-step recipe. One special card can even run every other card, which is the idea behind computers that run any program. Real computers do not have endless paper, and some questions cannot be answered by any machine at all.

## The idea, properly

**The machine.** A Turing machine is a tape, a head that sees one square, and a card of rules. Each row of the card says: in this state, reading this symbol, write this symbol, move left or right, then go to this state. The game uses blanks, 0s and 1s, states named A and B, and halting states such as H, or YES and NO. Alan Turing described it in 1936 to pin down what "following a procedure" means.

**States are memory.** One state is enough when the machine never needs to remember anything, as when it flips every bit. To say whether a number has an even or odd count of 1s, two states are enough: A means "even so far" and B means "odd so far". Each 1 switches between them, and the answer is which way it halts. To add one in binary, a carrying state walks left turning 1s into 0s until it finds somewhere to put the 1.

**The universal machine.** One fixed card can read any other card off the tape and do what that card would do. In the game, a program's card is written onto the tape as symbols, followed by an input. The sealed universal machine has a fixed set of states, like every Turing machine, and uses only its tape, walking back and forth between program and data. Its card is long, so the game keeps it sealed. Small universal machines have been written out in full: Marvin Minsky's from 1962 needs just 7 states and 4 symbols. You do not need a new machine for each job, only a new tape.

**Turing complete.** A system is Turing complete if it can imitate any Turing machine, given enough memory and time. The usual way to show it is to build the universal machine inside it. The game's chain runs from a rule card, to the universal card, to any program (code in an ordinary language can be translated into a rule card and back), to anything that hosts it: your phone, most programming languages, and Conway's Game of Life. For Life, Berlekamp, Conway and Guy sketched the proof in 1982, with gliders carrying bits and their collisions acting as logic. Paul Rendell built a working Turing machine out of Life patterns in 2000, and later a universal one whose tape keeps growing as it needs more.

**The busy beaver.** Tibor Radó's game from 1962: with a given number of states, starting on a blank tape, write as many 1s as you can, but the machine must halt. With two states the best possible is 4 ones. With five states the answer was only proven in 2024, by a large online collaboration: the best machine runs 47,176,870 steps before halting. Trying every machine fails because you cannot always tell which ones will never stop.

### Key numbers

- **1928 and 1936:** the decision problem is posed, then answered no by Church and Turing.
- **One square:** all the head ever sees.
- **2 states:** enough to tell even from odd.
- **7 states and 4 symbols:** Minsky's 1962 universal machine.
- **4:** the most 1s a halting two-state busy beaver can write.
- **47,176,870:** steps run by the best five-state busy beaver, proven in 2024.
- **200 steps:** where the game's tests stop and say "hasn't halted after 200 steps".

## What you can try in the game

**Origins.** Read the story of the decision problem and the timeline from Hilbert to the Manchester Baby.

**Level 0, The tape never ends.** Watch a one-rule machine punch 1s and move right forever. Drag the slider back or let it run.

**Level 1, Erase.** Fill in the one missing choice so the machine wipes every bit and stops at the first blank.

**Level 2, Flip.** Fill in two missing choices to turn 0s into 1s and 1s into 0s.

**Level 3, Even or odd.** Complete a two-state card that halts on YES for an even count of 1s and NO for odd.

**Level 4, Add one.** Write the whole card yourself to add 1 to a binary number, carrying as on paper.

**Level 5, One card, any program.** Pick Flip, Even or odd, or Add one, and watch the sealed universal machine run it from the tape, one simulated step at a time.

**Level 6, Busy beaver.** With two states, write as many 1s as you can on a blank tape and still halt. The best is 4.

**Level 7, What it means.** Read what "Turing complete" means and the honest small print.

## Common mistakes

- **"The machine understands its task."** It does not. It looks up the row for what it sees and does exactly what the row says.
- **"Real computers are Turing machines with endless memory."** A real computer has finite memory, so strictly it is a very large finite machine. It acts Turing complete for every problem that fits.
- **"The Church–Turing thesis has been proved."** It is a thesis, not a theorem. Nobody has found a counterexample. Most experts think it cannot be proved, because "step-by-step procedure" is an informal idea.
- **"If a machine runs a long time, it never halts."** No procedure can decide, for every machine, whether it will halt. The game only says "hasn't halted after 200 steps", never "never halts".
- **"Universal means fast."** The sealed card took dozens of its own steps for each step of your program.

## What we don't know or simplified

- The endless tape is an ideal. Real machines get closer by adding more memory when they need it.
- The universal machine's card is kept sealed because it is long; it uses a finite memory of which phase it is in plus a few remembered symbols.
- "Anything a computer can do, a Turing machine can do" is the Church–Turing thesis, not a theorem.
- Being Turing complete brings a limit: no procedure can decide, for every machine, whether it will halt.
- Universal does not mean fast.

## Sources

- D. Hilbert, W. Ackermann, Grundzüge der theoretischen Logik, 1928.
- A. M. Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem", 1936.
- A. Church, "An Unsolvable Problem of Elementary Number Theory", 1936; "A Note on the Entscheidungsproblem", 1936.
- E. L. Post, "Finite Combinatory Processes. Formulation 1", 1936.
- J. von Neumann, "First Draft of a Report on the EDVAC", 1945.
- F. C. Williams, T. Kilburn, "Electronic Digital Computers", Nature, 1948.
- M. Minsky, Computation: Finite and Infinite Machines, 1967.
- E. Berlekamp, J. Conway, R. Guy, Winning Ways for Your Mathematical Plays, 1982.
- P. Rendell, "A Turing Machine in Conway's Game of Life", 2000; "A Universal Turing Machine in Conway's Game of Life", 2011.
- T. Radó, "On Non-Computable Functions", 1962. The bbchallenge collaboration, proof of the fifth busy beaver value, 2024.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with the 1928 decision problem and Turing's 1936 paper. Explain the simple version (a tape, a head, a rule card) before the advanced one (the universal machine and halting). Use the key numbers: 2 states, Minsky's 7 states, busy beaver 4 and 47,176,870. Correct the mistakes, especially endless memory. Give no verdicts on open questions. Close by inviting listeners to open the game and try level 5, One card, any program.
