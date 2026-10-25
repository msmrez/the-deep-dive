# Schrödinger's Cat

## Episode facts

- **Game:** Schrödinger's Cat, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/AD3DcXQ4KA75igXjqXcxxe
- **One-line idea:** Superposition, measurement and a famous thought experiment. Seal the box, wait, and see what each interpretation says is inside.
- **Chapters:** 0 Origins, 1 The box, 2 Amplitudes, 3 Interpretations, 4 Cats in the lab, 5 What it means.
- **A note on the cat:** in the game no cat is harmed. The flask holds a sleeping draught, so a decay sends the cat to sleep.

## Where the idea came from

In May 1935 Albert Einstein, Boris Podolsky and Nathan Rosen asked in print whether quantum mechanics gives a complete description of reality. That paper is known as EPR. Erwin Schrödinger, then in Oxford, took up the question that summer in letters with Einstein, who was in Princeton. In August Einstein offered a crude example: a heap of gunpowder that might go off on its own within about a year. Read literally, the wavefunction would describe a blend of exploded and unexploded powder.

Late in 1935 Schrödinger published "Die gegenwärtige Situation in der Quantenmechanik" (The present situation in quantum mechanics) in Die Naturwissenschaften. In one paragraph a cat is shut in a steel chamber with a Geiger counter and a tiny bit of radioactive substance. Within an hour one atom may decay, with even odds. If it does, the counter fires, a hammer breaks a small flask of hydrocyanic acid, and the cat is poisoned.

He called such setups "ganz burleske Fälle", quite ridiculous cases. The cat was a reductio, an argument that leads to an absurd conclusion on purpose: if the wavefunction is the whole story, it seems to leave the cat undecided until someone looks, and that is absurd.

The game's timeline runs on to 1957, when Hugh Everett proposed the relative-state (many-worlds) view; 1970, when H. Dieter Zeh described what is now called decoherence; and 1996, when labs made small "cat states" of an ion and of light.

## The idea, simply

Tiny things like atoms follow strange rules. Schrödinger imagined hiding a cat in a box with one atom that might or might not break apart. He wanted to show that if you apply the tiny-thing rules to a cat without care, you get a silly answer.

Nobody can say when that one atom will break apart, only how likely it is by a certain time. Close the box, wait, then peek: is the cat awake or asleep? Do it with thousands of boxes and the count matches the prediction.

Quantum physics describes the shut box with an arrow that slowly turns from "awake" toward "asleep". The size of each square tells you how likely each answer is, and the two always add up to the whole. When you open the box you get just one answer, and physicists still argue about why. What everyone agrees on is that big things like cats touch so much of the world that their quantum effects vanish almost at once.

## The idea, properly

**The atom.** A radioactive atom has no clock inside it. All you can know is its half-life, T: the time by which it has an even chance of having decayed. The chance it has decayed by time t is P(t) = 1 − 2^(−t/T). At t = T that gives 1 − ½ = ½. Schrödinger chose an amount of substance that gives even odds in one hour, so the game starts with T = 60 minutes and t = 60 minutes. A single atom's moment is unpredictable, but many atoms follow that curve closely.

**Amplitudes.** Quantum mechanics describes the closed box by a state with two parts: an amplitude a for "not decayed" and b for "decayed", like the two shadows of one arrow of length 1. The Born rule says the chance of each result is the square of its amplitude, and Pythagoras keeps them adding to one: |a|² + |b|² = 1.

While the box stays shut, the Schrödinger equation turns the arrow smoothly and predictably. Opening the box gives one definite result. Nothing in the smooth equation says when or how that jump happens. That gap is called the measurement problem.

The detector, the hammer and the cat get pulled into the description too, so the full state reads roughly a|not decayed, awake⟩ + b|decayed, asleep⟩. A literal reading of that sum would say the cat is both awake and asleep. Schrödinger offered that reading as an absurdity, and nobody has ever seen a cat in such a state.

**Decoherence.** Decoherence is a physical process, not an interpretation. Zeh described it in 1970 and Wojciech Zurek developed it through the 1980s. Every particle of air or light that touches the box ends up slightly different depending on the outcome. If those two versions overlap by a factor s, then N particles overlap by s to the power N, and that shrinks the interference term, the part that would let the two possibilities mix. With s = 0.9 and N = 50 it is already below 1%, and a real box meets vastly more particles every second. After that, no test on the box alone can tell it from a hidden coin that is already heads or tails. Decoherence on its own does not say which result you will see.

**Cats in the lab.** In 1996 David Wineland's group at NIST put a single beryllium ion into a superposition of two places about 80 nanometres apart. The same year Serge Haroche's group in Paris put a few photons into a superposition of two phases inside a cavity of mirrors, then watched its interference fade. Haroche and Wineland shared the 2012 Nobel Prize in Physics. In 2013 a group at Yale stored cat states with around a hundred photons. For a cat made of light, interference fades about 2n̄ times faster than the light itself leaks away, where n̄ is the average number of photons. That holds when the two phases are opposite. Haroche’s group used phases closer together and saw the general version of the rule: the further apart the two phases, and the more photons, the faster the fade. Twice the photons, half the time.

### Key numbers

- **60 minutes:** the half-life and waiting time that give Schrödinger's even odds of **½**.
- **s = 0.9, N = 50:** interference already below 1%.
- **About one hit per 10^16 seconds per particle**, a few hundred million years: the objective-collapse rate proposed in 1986.
- **About 80 nanometres** (1996 ion cat) and **around a hundred photons** (2013 Yale cats).
- **About 2n̄ times faster:** how quickly a light cat's interference fades.

## The interpretations, side by side

The game offers five lenses and gives no verdict between them; the hosts should not either. All reproduce the same lab predictions for this box, except objective-collapse theories, which predict tiny deviations that experiments are now testing.

- **Copenhagen.** From Niels Bohr and Werner Heisenberg in the late 1920s. The wavefunction is a tool for predicting measurements; when a result comes in, you update the state, a step called "collapse". Many in this tradition would say the Geiger counter already counts as a measurement, so the cat is never undecided.
- **Many worlds.** Everett in 1957 kept the smooth equation with no collapse. Atom, counter, cat and observer become correlated in branches that no longer interfere, so each observer finds one result. How to read branch weights as probabilities is an active research question in this view.
- **Wigner's friend.** In 1961 Eugene Wigner put a friend inside the lab. The friend sees one result; Wigner, outside, describes the whole lab as a sum. Wigner used the story to suggest consciousness might play a special role. He later moved away from that idea, and it is not established physics.
- **Objective collapse.** In 1986 Ghirardi, Rimini and Weber changed the equation: each particle occasionally gets a tiny spontaneous "hit". An isolated atom almost never feels it, but a cat has so many particles that one hit settles the whole thing within a tiny fraction of a second.
- **Decoherence.** Measurable physics, as above.

## What you can try in the game

**Chapter 1, The box.** Set the half-life and opening time, seal the box, let time run and open it. Then run 100 or 10,000 boxes and watch the staircase of results hug the curve.

**Chapter 2, Amplitudes.** Watch the arrow turn while the box is shut, then open identical boxes 100 or 1,000 at a time.

**Chapter 3, Interpretations.** Switch between the five lenses. With decoherence, raise the number of environment particles and watch the fringes flatten. With objective collapse, raise the particle count and watch the average wait between hits shrink.

**Chapter 4, Cats in the lab.** Make the light cat bigger and watch its interference fade faster.

## Common mistakes

- **"Quantum mechanics says the cat is literally both alive and dead."** Schrödinger offered that literal reading as an absurdity, and nobody has ever seen a cat in such a state. How one result appears is the open measurement problem.
- **"Schrödinger was promoting an undecided cat."** He was criticising the idea. The cat was a reductio.
- **"A conscious person looking is what decides."** That was Wigner's suggestion, which he later moved away from. It is not established physics.
- **"Decoherence solves everything" or "decoherence is just another interpretation."** It is real, measurable physics explaining why big, distinct states never show interference. Whether it settles the measurement problem is still debated.
- **"Physics has picked a winning interpretation."** The game takes no side, and all but one make the same predictions for this box.
- **"Cat states are science fiction."** Small ones are made in labs every day. They stay small because bigger ones decohere faster.

## What we don't know or simplified

The two-state model keeps the amplitudes real and ignores the directions a decay product can fly. Isolated decay is very close to exponential, though not exactly at very short and very long times. The decoherence model assumes every particle overlaps by the same factor s. Chapter 4's ladder from a molecule to a cat is an illustration with made-up units beyond the lab points. Lab dates and sizes are simplified, and random draws use a seeded generator.

## Sources

- E. Schrödinger, "Die gegenwärtige Situation in der Quantenmechanik", Die Naturwissenschaften 23 (1935) 807–812, 823–828, 844–849. English translation by J. D. Trimmer, Proc. Am. Philos. Soc. 124 (1980) 323–338.
- A. Einstein, B. Podolsky, N. Rosen, "Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?", Phys. Rev. 47 (1935) 777.
- H. Everett III, "'Relative State' Formulation of Quantum Mechanics", Rev. Mod. Phys. 29 (1957) 454.
- E. P. Wigner, "Remarks on the Mind-Body Question", in I. J. Good (ed.), The Scientist Speculates (1961).
- H. D. Zeh, "On the Interpretation of Measurement in Quantum Theory", Found. Phys. 1 (1970) 69.
- W. H. Zurek, "Pointer basis of quantum apparatus", Phys. Rev. D 24 (1981) 1516; "Decoherence and the Transition from Quantum to Classical", Physics Today 44 (1991).
- G. C. Ghirardi, A. Rimini, T. Weber, "Unified dynamics for microscopic and macroscopic systems", Phys. Rev. D 34 (1986) 470.
- C. Monroe, D. M. Meekhof, B. E. King, D. J. Wineland, "A 'Schrödinger Cat' Superposition State of an Atom", Science 272 (1996) 1131.
- M. Brune et al., "Observing the Progressive Decoherence of the 'Meter' in a Quantum Measurement", Phys. Rev. Lett. 77 (1996) 4887.
- B. Vlastakis et al., "Deterministically Encoding Quantum Information Using 100-Photon Schrödinger Cat States", Science 342 (2013) 607.
- The Nobel Prize in Physics 2012, Serge Haroche and David J. Wineland, nobelprize.org.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with the 1935 origin: EPR, Einstein's gunpowder letter, Schrödinger's cat as a reductio. Explain the simple version (odds for one atom) before amplitudes and decoherence. Use the key numbers: 60-minute half-life, 1/2 odds, s=0.9 and N=50. Correct the mistakes: the cat is not literally both alive and dead. Take no side between interpretations. Close by inviting listeners to open the game and try chapter 3, Interpretations.
