# The Simulation Argument

## Episode facts

- **Game:** The Simulation Argument, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/CBb2oUg5vzW83oXSigypiV
- **One-line idea:** Set your own guesses about future civilisations, count the minds, and follow where the logic forces you to stand.
- **Chapters:** 0 Origins, 1 Count the minds, 2 The three horns, 3 Indifference, 4 Objections, 5 What it means.

## Where the idea came from

People have long asked how you could tell waking life from a convincing illusion. In the Zhuangzi, a Chinese text from around 300 BCE, Zhuang Zhou dreams he is a butterfly, then wakes unsure whether he is a man who dreamt of being a butterfly or a butterfly now dreaming it is a man.

In 1641 René Descartes, in his Meditations, imagined an evil demon feeding him a false world, so he could find what he could still be certain of. In 1981 Hilary Putnam recast the worry as a brain in a vat wired to a computer, and argued that the hypothesis undermines itself, since a vat-brain's word "vat" could not refer to real vats.

These were all possibilities: could it be so, and how would you know? In 2003 the philosopher Nick Bostrom changed the question into one of counting. If future civilisations could run many detailed simulations of their ancestors, simulated minds like ours could vastly outnumber real ones. He did not claim that anyone runs them. He argued that at least one of three statements must be true, and the game lets you set the numbers yourself.

The timeline the game shows:

- **c. 300 BCE:** The Zhuangzi: a man dreams he is a butterfly and wakes unsure which is which.
- **1641:** Descartes, Meditations on First Philosophy: an evil demon who could fake the whole world.
- **1981:** Putnam, Reason, Truth and History: the brain in a vat, and why he thought it refutes itself.
- **2003:** Bostrom, "Are You Living in a Computer Simulation?", Philosophical Quarterly.
- **2011:** Bostrom and Kulczycki, "A Patch for the Simulation Argument", Analysis.
- **2022:** Chalmers, Reality+: what virtual worlds would mean for what is real.

## The idea, simply

People have long wondered if life could be a very good dream. In 2003 a philosopher turned that worry into a counting puzzle. Imagine one real town, and some of the grown-up towns like it build model towns full of pretend people. If each one builds lots of models, the pretend people soon outnumber the real ones.

There are only three ways out. Almost no towns grow up, or almost none of the grown-up towns want to build models, or almost all minds are pretend ones. If you say "no" to the first two, the counting pushes you into the third.

To get from there to a claim about you, picture lots of identical booths. You are in one but cannot see the sign on the door. If 9 out of 10 booths are pretend ones, a fair guess is 9 in 10 that yours is too. That fair guess only works if nothing in your booth gives the answer away, and people argue about which booths should count.

The argument is a sorting machine for your guesses. It tells you which of three surprising things you are committed to. It cannot tell you which guesses are right, and nobody has evidence that settles it.

## The idea, properly

**Three guesses.** Start with civilisations at roughly our stage.

- **f_p:** the fraction that survive to a "posthuman" stage, with computers vast enough to simulate whole minds.
- **f_I:** the fraction of those interested in running ancestor simulations, detailed simulations of people like their forebears.
- **N:** the average number of such simulations each interested civilisation runs.

Each real history then comes with f_p·f_I·N simulated ones on average. Bostrom's paper simplifies by assuming a simulated history holds as many people as a real one, so the fraction of all human-type minds that are simulated is

f_sim = f_p·f_I·N / (f_p·f_I·N + 1)

If f_p or f_I is zero, nobody runs simulations and f_sim is zero. If both are above zero, then as N grows the fraction climbs towards one, though it never reaches it.

**The trilemma.** At least one of these is true. Horn 1: almost no civilisation like ours reaches a posthuman stage. Horn 2: almost no posthuman civilisation is interested in running ancestor simulations. Horn 3: almost all minds with experiences like ours are simulated. Bostrom's third horn is stated about you: "we are almost certainly living in a computer simulation". Getting there from a fraction of minds needs one more step, the indifference principle.

Why one horn must hold: say "almost" means within a margin ε. If neither horn 1 nor horn 2 holds, then f_p ≥ ε and f_I ≥ ε, so f_p·f_I·N ≥ ε²N. Once N ≥ (1 − ε)/ε³, the formula gives f_sim ≥ 1 − ε, which is horn 3. So the trilemma leans on a factual premise: a posthuman civilisation that wanted to could run a very large number of simulations. With 1% as the margin, that number is about a million. With small N, a gap opens and no horn holds. Bostrom argues the premise is reasonable from rough estimates of computing power; critics question that estimate.

**Indifference.** Bostrom adds what he calls a bland principle of indifference: if you know a fraction x of all observers with human-type experiences are simulated, and you have no information that makes your own case more or less likely than others', your credence that you are simulated should be x. In symbols, Cr(SIM | f_sim = x) = x. It is contested on three fronts. Which minds count: the answer depends on the reference class. Treating yourself as a random sample: Bostrom defends this kind of reasoning in his 2002 book Anthropic Bias; others reject it or think it gives odd results elsewhere. Hidden evidence: if anything told real and simulated minds apart, indifference would not apply.

**Objections and replies.**

- **Cost.** A simulation down to every atom may be impossible. Bostrom replies that a simulation only needs to render what simulated minds notice. His rough estimate puts the whole mental history of humankind at about 10^33 to 10^36 operations, against about 10^42 operations per second for a planet-sized computer. Critics doubt such estimates.
- **The reference class.** Defenders say "observers with experiences like ours" is the natural choice; critics say there is no principled way to pick.
- **Consciousness.** The argument assumes substrate independence: a mind could run on a computer as well as on a brain. If a simulated brain would have no experiences, the count collapses.
- **The 2011 patch.** Bostrom and Marcin Kulczycki reported a bug in the original derivation, which leaned on assumptions about how many people live in real and simulated histories, and proposed two repairs so the trilemma still follows with adjusted premises.
- **What to do.** The conclusion is about what exists. On its own it does not say how to live. David Chalmers, in Reality+ (2022), argues that even a simulated world would be real in the ways that matter; others disagree.

### Key numbers

- **f_sim = f_p·f_I·N / (f_p·f_I·N + 1):** the fraction of minds simulated.
- **3 horns:** at least one must hold.
- **N ≥ (1 − ε)/ε³:** how many simulations force horn 3; about a million with a 1% margin.
- **10^33 to 10^36 and 10^42:** Bostrom's rough operation counts for humanity's mental history and a planet-sized computer per second.
- **400 minds:** the box in chapter 1, each dot a quarter of a percent.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from the Zhuangzi to Chalmers.

**Chapter 1, Count the minds.** Move the log-scale sliders for f_p, f_I and N and watch a box of 400 minds change colour.

**Chapter 2, The three horns.** Try the presets Few make it, Few want to, Many simulations and Only a few sims, and set "almost" to 1% or 0.1%. With Only a few sims, a grey gap opens where no horn holds.

**Chapter 3, Indifference.** Pick one mind or 100 from the booths. Turn on Give real minds a tell and the fair guess fails. Move the slider for how many simulated minds count, and watch the credence follow your choice of reference class.

**Chapter 4, Objections.** Pick Cost, Which minds count, Consciousness, The 2011 patch or What to do, and see which link of the chain each pulls on.

**Chapter 5, What it means.** A summary of what follows from what.

## Common mistakes

- **"The argument says we live in a simulation."** It says at least one of three statements is true. It does not say which.
- **"Bostrom claimed someone is running simulations."** He did not claim that anyone runs them.
- **"The trilemma is pure logic."** It leans on a factual premise: that a posthuman civilisation could run a very large number of simulations.
- **"The fraction of simulated minds is automatically my chance."** That needs the indifference step, which is contested over reference classes, random sampling and hidden evidence.
- **"The argument tells us how to live."** It is a statement about what exists, not about what to do.
- **"Somebody has evidence either way."** There is no known evidence either way.

## What we don't know or simplified

- The game uses the paper's simplified fraction, which assumes simulated and real histories hold the same number of people on average. The 2011 patch is about exactly this kind of bookkeeping.
- "Almost" is a fixed margin you choose. Bostrom's propositions are stated in words, without a margin.
- Three numbers stand in for a huge range of possible histories. Averages hide how civilisations might differ.
- The booths are a picture of the indifference principle, not a model of anyone's real situation.
- The sliders use log scales, and the box of 400 minds is rounded.
- The game gives no verdict on which horn holds.

## Sources

- Nick Bostrom, "Are You Living in a Computer Simulation?", Philosophical Quarterly 53 (2003).
- Nick Bostrom and Marcin Kulczycki, "A Patch for the Simulation Argument", Analysis 71 (2011).
- Nick Bostrom, Anthropic Bias: Observation Selection Effects in Science and Philosophy (2002).
- René Descartes, Meditations on First Philosophy (1641), First Meditation.
- Hilary Putnam, Reason, Truth and History (1981), chapter 1, "Brains in a vat".
- Zhuangzi, chapter 2, the butterfly dream.
- David J. Chalmers, Reality+: Virtual Worlds and the Problems of Philosophy (2022).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with the butterfly dream, Descartes's demon and Bostrom's 2003 counting turn. Explain the simple version (model towns, three ways out) before the advanced one (the formula, indifference). Use the key numbers: three horns, about a million simulations at 1%. Correct the mistakes, especially that it says we are simulated. Give no verdict on which horn holds. Close by inviting listeners to open the game and try chapter 2, The three horns.
