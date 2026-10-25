# Half-Life

## Episode facts

- **Game:** Half-Life, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/3q86sxdy8B5suoc3m55VPk
- **One-line idea:** No one can say when a single atom will decay. Put enough of them together and they keep time better than a clock.
- **Chapters:** 0 Origins, 1 A box of atoms, 2 Halving, 3 No memory, 4 Clocks in rocks, 5 What it means.

## Where the idea came from

Before 1896, chemists treated atoms as permanent. An element stayed itself forever.

That year Henri Becquerel was testing whether uranium salts, which glow after sitting in sunlight, give off the newly found X-rays. He wrapped photographic plates in black paper and laid the salts on top. In a spell of cloudy weather he left plates and salts in a drawer, then developed a plate anyway. It was fogged. The uranium sent out rays by itself, with no light needed.

Marie and Pierre Curie measured the rays with an electrometer and in 1898 found two new, far stronger elements: polonium and radium. Marie Curie named the effect radioactivity.

In 1900 Ernest Rutherford saw that the activity of a gas given off by thorium fell by half in about a minute, then by half again, however much he started with. With Frederick Soddy he showed in 1902–03 that radioactive atoms change into other elements. In 1905 Egon von Schweidler argued that each atom decays purely by chance, and that the smooth law comes from huge numbers of atoms. In 1949 Willard Libby and colleagues introduced radiocarbon dating, and Libby received the Nobel prize in 1960.

As the game puts it: each atom's moment became a lottery. The crowd kept time.

The timeline the game shows:

- **1896:** Becquerel: uranium salts fog a wrapped photographic plate in the dark.
- **1898:** Marie and Pierre Curie find polonium and radium. She coins radioactivity.
- **1900:** Rutherford: the activity of thorium emanation halves in about a minute.
- **1902–03:** Rutherford and Soddy: decay turns one element into another.
- **1905:** Von Schweidler: each atom decays by chance.
- **1949:** Libby and colleagues: radiocarbon dating. Nobel 1960.

## The idea, simply

Long ago, people thought atoms lasted forever. Then scientists found that some things, like uranium, give off invisible rays all by themselves, because their atoms slowly break apart and turn into something else. Nobody can say when one atom will break, but a big pile of them breaks down at a steady pace.

Count the atoms that are left as time goes by. After a while about half are left, then after the same time again about a quarter, then an eighth. That waiting time is the half-life.

An atom does not get old or tired. An atom that has lasted a long time has exactly the same chance to change next as a brand-new one. It is never "due". And because a big pile halves at a steady pace, the amount left works like a clock, which lets us find the age of old bones and ancient rocks.

## The idea, properly

**One chance per tick.** The game starts with 400 atoms of a made-up element. On every tick, each green atom gets its own 3% chance of decaying. When one decays it flashes and turns into a grey daughter atom, and it stays that way. The atoms are identical, and nothing inside one tells you it is about to go. You can try to pick the next one to decay, and you will mostly be wrong.

**The half-life.** Count the survivors and a pattern appears: after some fixed time about half are left, then a quarter, then an eighth. That time is the half-life, T, and the smooth law is N₀ · 2^(−t/T), where N₀ is the starting number. The more atoms, the smaller the relative scatter. With 40 atoms the halfway point wanders from run to run; with 40,000 it barely moves.

**No memory.** Follow one atom with a half-life of 20 ticks. Each tick the dial spins, and if it stops in a small wedge, the atom decays. The wedge is the same 3.4% on the first tick and the hundredth. Ask about an atom that has already lasted 60 ticks: its chance of decaying on the next tick is the same as a brand-new one's. The histogram of lifetimes shows the same falling curve as the count, and the remaining lifetimes of old atoms have that same shape. Surviving tells you nothing about the future.

**Carbon-14.** Living things take in carbon from the air, and a tiny, steady share of it is carbon-14. After death no new carbon comes in and the carbon-14 decays, with a half-life of about 5,730 years. Measure the share left and the age is T × log₂(1 / share). Half left means one half-life, about 5,730 years; a quarter means about 11,460 years. The formula assumes the sample started with the same share as today's air and has not gained or lost carbon since. The air's share has varied, so real dates are corrected with calibration curves built from tree rings and other records. Beyond about 50,000 years too little is left to measure. Labs still report a "conventional" radiocarbon age using Libby's 5,568-year half-life before calibration. The current evaluated value for carbon-14 is 5,700 ± 30 years.

**Decay chains and rocks.** Often the daughter is radioactive too: a parent decays into a daughter, which decays into a stable atom, and the daughter first builds up, then dies away. If it decays faster than its parent, it dies away with the parent; if it decays slower, it outlasts the parent. Uranium-238 goes through 14 steps (8 alpha and 6 beta decays) before it ends as stable lead-206. Every step is far quicker than the first, so lead piles up almost as if uranium turned straight into it. In a crystal that held no lead when it formed, the lead-to-uranium ratio is 2^(t/T) − 1. With T = 4.47 billion years, uranium–lead dating reaches ages of billions of years.

**A huge range.** Half-lives span about 21 powers of ten: polonium-214 about 164 microseconds, radon-222 3.82 days, iodine-131 8.02 days, cobalt-60 5.27 years, carbon-14 5,730 years and uranium-238 4.47 billion years. Polonium-214 and uranium-238 both decay by throwing out an alpha particle; why one takes a blink and the other billions of years is a quantum story told in another game in The Deep Dive, Through the Wall.

### Key numbers

- **400 atoms and 3%:** the box in chapter 1 and each atom's chance per tick.
- **40, 400 and 40,000:** box sizes in chapter 2, showing scatter shrink.
- **3.4% and 20 ticks:** the unchanging chance per tick, and the half-life, in chapter 3.
- **About 5,730 years:** carbon-14's long-used half-life; 5,700 ± 30 is the current value; Libby's was 5,568.
- **About 50,000 years:** the limit of radiocarbon dating.
- **14 steps, 4.47 billion years:** uranium-238's chain to lead-206, and its half-life.
- **About 21 powers of ten:** from polonium-214 to uranium-238.

## What you can try in the game

**Chapter 0, Origins.** Follow the story from Becquerel's fogged plate to Libby's radiocarbon dating.

**Chapter 1, A box of atoms.** Watch 400 atoms flash and turn grey, tick by tick. Tap a green atom you think will decay next and see how rarely you are right.

**Chapter 2, Halving.** Set the half-life, choose 40, 400 or 40,000 atoms, guess the tick when half are left, then run. Try 40 atoms a few times, then 40,000, and watch the halfway dots gather.

**Chapter 3, No memory.** Answer the question about a 60-tick-old atom, add 5,000 atoms, and slide the age up to see that old atoms' remaining lifetimes have the same shape.

**Chapter 4, Clocks in rocks.** On the Carbon-14 tab, set the share left from 100% down to 1% and read the age. On Decay chains, change the daughter's half-life. On Half-lives, compare nuclei from microseconds to billions of years.

**Chapter 5, What it means.** Review why the randomness of one atom and the steadiness of the crowd fit together.

## Common mistakes

- **"An old atom is due to decay."** The chance is the same on every tick, at any age. Surviving tells you nothing about the future.
- **"After two half-lives everything is gone."** After one half-life about half are left, after two about a quarter, after three about an eighth.
- **"You can predict which atom goes next."** The atoms are identical, and nothing inside one tells you it is about to go.
- **"Every run halves at exactly the same moment."** Small samples scatter. With 40 atoms the halfway point wanders; with 40,000 it barely moves.
- **"Radiocarbon can date anything, however old."** Beyond about 50,000 years too little carbon-14 is left, and real dates need calibration because the air's share has varied. Billions of years need slower clocks such as uranium–lead.
- **"Heat or chemistry speeds decay up."** Chemistry, heat and pressure leave nearly all half-lives unchanged; tiny exceptions exist for decays that involve an atom's own electrons.

## What we don't know or simplified

- The game counts time in ticks and gives each atom one chance per tick. Real decay can happen at any instant, which is the limit of very short ticks. The game's measured mean lifetime comes out about half a tick longer than T / ln 2 for that reason.
- The atoms are independent, never interact and are all of one kind. Real samples hold mixtures, and daughters may be radioactive too.
- The carbon-14 examples are worked examples, not real finds.
- The randomness of each decay is a feature of quantum physics; the game imitates it with a seeded pseudo-random generator, so every run can be replayed.

## Sources

- H. Becquerel, notes on the rays emitted by uranium salts, Comptes rendus 122 (1896).
- E. Rutherford, "A radio-active substance emitted from thorium compounds", Philosophical Magazine 49 (1900).
- E. Rutherford and F. Soddy, "The cause and nature of radioactivity", Philosophical Magazine (1902), and "Radioactive change", Philosophical Magazine (1903).
- E. von Schweidler, on fluctuations in radioactive decay, 1905.
- W. F. Libby, E. C. Anderson and J. R. Arnold, "Age determination by radiocarbon content: world-wide assay of natural radiocarbon", Science 109 (1949).
- Half-lives: evaluated nuclear data from the NNDC (Brookhaven) and the IAEA.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Becquerel's fogged plate in 1896 and Rutherford's halving gas. Explain the simple version (one atom is a lottery, the crowd keeps time) before the advanced one (no memory, carbon-14 and uranium–lead dating). Use the key numbers: 3% per tick, 5,730 years, 4.47 billion years. Correct the mistakes. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, No memory.
