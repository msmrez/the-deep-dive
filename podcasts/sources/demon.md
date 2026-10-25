# Maxwell's Demon

## Episode facts

- **Game:** Maxwell's Demon, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/AUvkAbcATv5X1Y4bnQric9
- **One-line idea:** Can a tiny sorter beat the second law? Play the demon, then find out what it has to pay.
- **Chapters:** 0 Origins, 1 Be the demon, 2 An automatic demon, 3 The demon's notebook, 4 Szilárd's engine, 5 What it means.

## Where the idea came from

In 1867 James Clerk Maxwell wrote to his friend Peter Guthrie Tait, who was writing a short book on heat. Maxwell sent a puzzle. Take a gas in two vessels joined by a small hole with a slide over it. Imagine a being who can see each molecule and work the slide. It lets fast molecules into one vessel and slow ones into the other. Soon one side is hot and the other cold, and nobody has done any work. That goes against the second law of thermodynamics, which says heat never flows from cold to hot by itself.

Maxwell's point was that the second law is a law of statistics. It holds because we can only handle molecules in crowds. In his 1871 book Theory of Heat he described "a being whose faculties are so sharpened that he can follow every molecule in its course". In 1874 William Thomson, later Lord Kelvin, called it a demon.

For decades people asked what the demon pays. Leó Szilárd looked at measuring in 1929, and Léon Brillouin at the light needed to see. In 1961 Rolf Landauer found a cost in forgetting, and in 1982 Charles Bennett showed that forgetting is where the demon pays.

The timeline the game shows:

- **1867:** Maxwell describes the sorting being in a letter to P. G. Tait.
- **1874:** William Thomson (later Lord Kelvin) calls it a demon.
- **1929:** Leó Szilárd's one-molecule engine.
- **1951:** Léon Brillouin: seeing a molecule costs energy.
- **1961:** Rolf Landauer: erasing a bit costs at least kT ln 2 of heat.
- **1982:** Charles Bennett: the demon pays when it erases its memory.

## The idea, simply

Warm air is made of tiny bits zooming around fast, and cold air of slower ones. Maxwell imagined a tiny creature at a little door who lets only fast bits through one way and slow bits the other, making one side hot and the other cold without any effort. People spent about a hundred years working out what that trick really costs.

Even if the door sorts by itself with a simple rule, and nobody pushes anything, one side warms up and the other cools down, which never happens on its own. So there must be a hidden cost.

The cost is in memory. To sort, the doorkeeper has to notice each bit and remember what it decided, like writing in a notebook. A notebook fills up, so it must be wiped clean to keep going. Wiping it always makes a little heat, at least enough to cancel out what the sorting gained. Knowing something means storing it in something real, and wiping that memory clean always has a cost. Scientists have even measured this tiny heat in a lab.

## The idea, properly

**The box.** In the game, 90 discs share a box, 45 on each side, both halves starting at 300 K. A collision can speed a disc up or slow it down. Temperature here is the average kinetic energy of the discs on one side, scaled so the start reads 300 K. The demon opens a slide when a fast disc is about to cross to the right or a slow one to the left.

**The automatic demon.** Let a rule work the slide: a fast disc coming from the left may pass, a slow disc coming from the right may pass, and every other disc bounces back. Nobody pushes a disc, and Maxwell's slide has no mass and no friction, so moving it costs nothing. Yet the right side warms and the left side cools: heat moving from cold to hot by itself. Run an engine between the two halves and you would get work out of a gas that began at one temperature. So where is the catch?

**The notebook.** To act, the demon has to know. Each time a disc reaches the opening it checks fast or slow and acts on the answer: one yes-or-no decision, one bit. Its notebook gets one square per decision. Any real notebook is finite, so to keep working forever the demon has to wipe it and start again.

**Landauer's principle.** Erasing one bit in surroundings at temperature T releases at least kT ln 2 of heat, where k is Boltzmann's constant. That raises the entropy of the surroundings by at least k ln 2 per bit. At 300 K, kT ln 2 is about 2.87 × 10⁻²¹ joules. The game compares the entropy the sorting takes from the gas with the entropy the erasing must give back, and the erasing always covers it. The game treats this as a model of the principle, not an exact budget for its toy gas: each half is treated as an ideal gas in two dimensions and every decision counts as one full bit. A smarter demon could keep shorter notes, and the second law says the total still cannot come out negative.

**Szilárd's engine.** In 1929 Szilárd shrank the demon's job to one molecule in a box, in contact with a heat bath at temperature T. The cycle has five steps:

1. Slide a partition into the middle.
2. Look: which side is the molecule on? Write it down. That is one bit.
3. Let the molecule push the partition, now a piston, toward the empty side. It lifts a weight while the bath tops up its energy. The work is kT ln 2.
4. Take the piston out. The box is back where it started.
5. Erase the bit, releasing at least kT ln 2 of heat.

With erasing, the books balance: kT ln 2 out as work, at least kT ln 2 back as heat. Switch erasing off and the engine looks like a winner until its memory fills. Blank memory was the fuel all along. Bennett showed in 1982 that the looking can in principle be done at no cost. The cost that cannot be avoided is the erasing.

**The lab.** In 2012 Antoine Bérut and colleagues erased a one-bit memory made of a tiny glass bead held by laser light in a double-well trap. The heat they measured came close to the Landauer bound as they made the erasing slower.

### Key numbers

- **90 discs, 45 a side, 300 K:** the starting gas in chapters 1 and 2.
- **40 seconds:** the length of a round when you play the demon.
- **1 bit:** one fast-or-slow decision at the slide.
- **kT ln 2:** the least heat released by erasing one bit, and the work Szilárd's engine gets per cycle.
- **k ln 2:** the least entropy added to the surroundings per erased bit.
- **2.87 × 10⁻²¹ J:** kT ln 2 at 300 K.
- **1867, 1929, 1961, 1982, 2012:** Maxwell's letter, Szilárd, Landauer, Bennett, and the Bérut experiment.

## What you can try in the game

**Chapter 0, Origins.** Read Maxwell's puzzle and the timeline from his 1867 letter to Bennett in 1982.

**Chapter 1, Be the demon.** Hold the button, hold Space, or press on the box to open the slide. Let fast orange discs go right and slow blue discs go left, and watch the "right minus left" temperature over a 40-second round.

**Chapter 2, An automatic demon.** Watch the slide sort by itself with no push on any disc. Fast forward and see the right side warm and the left side cool.

**Chapter 3, The demon's notebook.** Watch the tape fill one square per decision. Compare the entropy the sorting takes from the gas with the least entropy that erasing the notebook must add, both in units of k, for your own run from chapter 1 and for the automatic demon, then press "Erase the notebook".

**Chapter 4, Szilárd's engine.** Run the one-molecule cycle. Turn "Erase the memory each cycle" on and off to see the books balance, or the engine appear to win until its memory fills.

**Chapter 5, What it means.** See the double-well sketch of the 2012 experiment and the summary of where the demon pays.

## Common mistakes

- **"The demon breaks the second law."** It lowers the entropy of the gas, but it must record what it sees and erase that record to keep going. Count the gas, the demon and the surroundings together and entropy does not go down.
- **"The cost is in moving the door."** Maxwell's slide has no mass and no friction, so moving it costs nothing in the idealisation.
- **"The cost is in looking at the molecules."** Brillouin argued that seeing costs energy, but Bennett showed in 1982 that the looking can in principle be done at no cost. The unavoidable cost is the erasing.
- **"Information is abstract and has no physical cost."** A record has to live in something real, a molecule, a bead, a transistor, and wiping it clean releases at least kT ln 2 of heat per bit.
- **"Szilárd's engine gets free work."** Only until its memory fills. With erasing counted, kT ln 2 out as work is matched by at least kT ln 2 back as heat.
- **"The question is fully closed."** Physicists and philosophers still debate how general the proofs of Landauer's principle are.

## What we don't know or simplified

- The gas is 90 hard discs in two dimensions, not 10²³ molecules in three, so temperatures wobble visibly.
- Kelvin in the game is a label: the average kinetic energy at the start is called 300 K.
- The slide has no mass or friction and the demon sees for free. These are Maxwell's idealisations.
- Chapter 3 treats each half as an ideal gas and counts every decision as one bit. Both are estimates. Notes about predictable decisions could be compressed.
- The Szilárd cycle is drawn as slow and frictionless. Work equals kT ln 2 only in that ideal limit.
- The double well on the stage is a sketch of the idea, not the experiment's data.
- Physicists and philosophers still debate how general the proofs of Landauer's principle are. For why entropy rises in the first place, the game points to another game in The Deep Dive, The Arrow of Time.

## Sources

- J. C. Maxwell, Theory of Heat (Longmans, Green and Co., London, 1871).
- W. Thomson, "The kinetic theory of the dissipation of energy", Nature 9 (1874); also Proc. R. Soc. Edinburgh.
- L. Szilárd, "Über die Entropieverminderung in einem thermodynamischen System bei Eingriffen intelligenter Wesen", Zeitschrift für Physik 53 (1929).
- R. Landauer, "Irreversibility and heat generation in the computing process", IBM Journal of Research and Development 5 (1961).
- C. H. Bennett, "The thermodynamics of computation: a review", International Journal of Theoretical Physics 21 (1982).
- A. Bérut et al., "Experimental verification of Landauer's principle linking information and thermodynamics", Nature 483 (2012).
- H. S. Leff and A. F. Rex (eds), Maxwell's Demon 2: Entropy, Classical and Quantum Information, Computing (IOP Publishing, 2003).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Maxwell's 1867 letter to Tait and Kelvin naming the demon. Explain the simple version (a doorkeeper sorts fast and slow molecules) before the advanced one (Landauer's erasure cost). Use the key numbers: kT ln 2, 2.87 × 10⁻²¹ J at 300 K, one bit. Correct the mistakes, especially that looking is the cost. Give no verdicts on open debates. Close by inviting listeners to open the game and try chapter 4, Szilárd's engine.
