# Drift

## Episode facts

- **Game:** Drift, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/7nhDmacmSFvqyqvLUA8G5z
- **One-line idea:** Draw a new jar of beads from the old one, again and again. In a small jar, luck can beat the better bead.
- **Chapters:** 0 Origins, 1 A jar of beads, 2 Many jars, 3 Drift vs selection, 4 Bottlenecks, 5 What it means.

## Where the idea came from

The question was: can a population change when nothing is pushing it?

In the 1920s population genetics was turning Darwin's selection into arithmetic. The British statistician R. A. Fisher worked out, in his 1922 paper "On the dominance ratio" and in his 1930 book The Genetical Theory of Natural Selection, how a gene variant can spread or vanish by chance as well as by advantage. In large populations, he concluded, chance mostly averages out and selection steers.

In the United States, Sewall Wright had spent years studying inbreeding in guinea pigs. He built a model on the same core idea: each generation's genes are a random sample of the last generation's. His 1931 paper, "Evolution in Mendelian Populations", in Genetics, showed that in a small population this sampling alone can carry a variant to 100% or to nothing.

Wright thought small, partly isolated groups were common, so drift mattered a lot. Fisher thought it rarely did. They argued for decades.

Their shared model, now called Wright–Fisher, is a jar of beads: fill a new jar by drawing from the old one, again and again. In 1956 Peter Buri watched drift happen in fruit flies. In 1962 Motoo Kimura derived the chance that a new variant spreads to the whole population, and in 1968 he argued that most change in DNA happens by drift.

The timeline the game shows:

- **1922:** R. A. Fisher's paper "On the dominance ratio" works out how chance alone can remove gene variants from a population.
- **1930:** Fisher publishes The Genetical Theory of Natural Selection.
- **1931:** Sewall Wright's "Evolution in Mendelian Populations" appears in Genetics, giving drift a central role in small populations.
- **1956:** Peter Buri tracks 107 small fruit-fly populations for 19 generations and watches drift happen.
- **1962:** Motoo Kimura derives the chance that a new variant spreads to the whole population.
- **1968:** Kimura proposes the neutral theory: much change in DNA is drift, not selection.

## The idea, simply

Imagine a jar of blue and amber beads. Each bead is like one copy of a gene in a living thing, and neither colour is better. You fill a new jar by picking beads from the old one without looking, again and again. Just by luck, one colour can end up filling the whole jar, and in a small jar this happens fast.

Start a hundred jars exactly the same way and they drift apart, and each one ends up all one colour. A colour's chance of winning matches how much of the jar it started with.

Now give amber a small edge, like an animal that is slightly better at surviving. In a big jar that edge usually wins. In a small jar luck is stronger, and the better colour often disappears anyway. And if almost a whole group dies out, or a few leave to start a new group, many colours are lost at once and come back only very slowly.

Living things change over time partly because some are better at surviving, and partly by plain luck in which genes get passed on. A gene can spread or vanish without being better or worse.

## The idea, properly

**The jar.** A population has N individuals. Each carries two copies of one gene, and each copy is blue or amber, so the jar holds 2N beads. To make the next generation you draw a bead at random, note its colour, put it back, and repeat 2N times. Neither colour is better. With N = 10 the jar holds 20 beads.

**Many jars.** One jar is a story; a hundred jars are a pattern. Every jar starts the same and follows the same rule. They spread apart anyway, and each one ends with a single colour. Small jars spread and settle fast; large jars wander slowly. With no advantage, the chance that a colour takes over equals its starting share. Start blue at 30% and blue wins about 30% of the jars.

**Drift against selection.** Now each amber bead is drawn with weight 1 + s, blue with weight 1. Amber starts at 10% of the jar. With no edge it would win 10% of the time. Kimura (1962) gave the chance that a variant with advantage s, starting at share p in a population of N, takes over:

u(p) = (1 − e^(−4Nsp)) / (1 − e^(−4Ns))

For one new copy, p = 1/(2N), this becomes (1 − e^(−2s)) / (1 − e^(−4Ns)). It is an approximation for small s. The deciding quantity is N × s. When N × s is well below 1, drift rules and the better colour usually loses. When it is well above 1, selection rules. With N = 10 and s = 0.02, N × s is 0.2 and the formula gives amber a 14% chance, only a little above the 10% it would have with no edge. It still loses in most jars.

**Bottlenecks and founders.** When a population shrinks to a few, the jar is refilled from a handful of beads. In the game a population of 500 has six colours, equally common. At generation 20 only a few individuals survive, five by default, for 3 generations, then it regrows to 500, while an untouched twin stays at 500. In the founders version, a few founders settle an island and their descendants double each generation up to 500 while the mainland carries on. Regrowing to 500 does not bring lost colours back. In this model only new mutations or migrants could.

Variety is measured as the chance that two random beads differ. With six equal colours it starts at 0.83.

**In real populations.** Northern elephant seals were hunted close to extinction in the 1800s. They have since recovered to large numbers but carry unusually little genetic variety. Founder effects show up in people too. Some communities that grew from a small number of settlers and stayed fairly separate carry certain rare inherited conditions more often than elsewhere, and others less often. Geneticists have documented this in Finland and among the Old Order Amish, for example. It reflects which gene copies a few founders happened to carry, nothing more.

**Buri's flies.** The game simulates Buri's setup: 107 jars of 16 individuals for 19 generations. Buri's real flies drifted faster than the simulation, as if each population were smaller than 16.

### Key numbers

- **2N:** beads in the jar, two gene copies per individual.
- **Starting share:** the chance a colour takes over when there is no advantage.
- **N × s:** well below 1, drift rules; well above 1, selection rules.
- **10% and 14%:** amber's chance with no edge, and with s = 0.02 at N = 10.
- **107, 16, 19:** Buri's populations, individuals each, and generations.
- **500 and 6:** the bottleneck population and its starting colours; variety starts at 0.83.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Fisher in 1922 to Kimura's neutral theory in 1968, beside an illustration of a jar sampled again and again.

**Chapter 1, A jar of beads.** Set the population size and starting share of blue, then press Draw one generation, or Run. A chart plots the share of blue, one point per generation. Try N = 10 a few times, then N = 1000. Same rule, very different pace.

**Chapter 2, Many jars.** Run 100 jars at once, starting at N = 20 and 30% blue. Bars count jars still mixed, won by blue and won by amber. Add 1,000 fast runs and watch the winning share settle on the dashed line at the starting share.

**Chapter 3, Drift vs selection.** Give amber an edge s and set N. The game shows N × s, amber's chance from Kimura's formula, and how often amber actually won. A chart compares the formula with simulations, 400 runs per dot.

**Chapter 4, Bottlenecks.** Choose Bottleneck or Founders and set the number of survivors. Watch colours left and variety in the large and the small population, then replay or start a new run.

**Chapter 5, What it means.** See Buri's setup simulated, 107 jars of 16 individuals over 19 generations, and read the summary.

## Common mistakes

- **"Evolution is only selection."** Some change is luck in the draw. Nothing has to be better for a variant to take over.
- **"If nothing is pushing, nothing changes."** Every generation is a sample of the last, and samples wobble. Over time one variant takes over and the rest are lost.
- **"The better variant always wins."** Only when N × s is well above 1. In a small population the better colour often disappears anyway.
- **"A rare condition common in one community means something was selected for it."** Founder effects reflect which gene copies a few founders happened to carry, nothing more.
- **"When a population regrows, its variety comes back."** Lost colours return only slowly, through new mutations or incoming migrants.
- **"N is the head count."** Real populations have an effective size, usually smaller than the head count, and that is what N stands for.

## What we don't know or simplified

- This is the idealised Wright–Fisher model: random mating, a fixed population size, generations that do not overlap, and one gene with no mutation and no migration.
- Two copies per individual, but sexes, mating pairs and dominance are left out. Selection acts on each bead separately.
- Kimura's formula is a diffusion approximation for small s. It is close to the simulation, not identical.
- The bottleneck and island sizes are invented to be simple, and regrowth is instant or doubling.
- Every run is a seeded toy simulation; the history is real. The Buri chapter is simulated with the game's model, not Buri's data.
- Fisher and Wright's disagreement about how much drift matters is described, not decided.

## Sources

- R. A. Fisher, "On the dominance ratio", Proceedings of the Royal Society of Edinburgh 42 (1922).
- R. A. Fisher, The Genetical Theory of Natural Selection (1930).
- S. Wright, "Evolution in Mendelian populations", Genetics 16 (1931).
- P. Buri, "Gene frequency in small populations of mutant Drosophila", Evolution 10 (1956).
- M. Kimura, "On the probability of fixation of mutant genes in a population", Genetics 47 (1962).
- M. Kimura, "Evolutionary rate at the molecular level", Nature 217 (1968).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Fisher and Wright arguing for decades over chance in evolution. Explain the simple version (a jar of beads refilled by luck) before the advanced one (Kimura's formula, N × s). Use the key numbers: N × s near 1, 10% vs 14%, Buri's 107 jars. Correct the mistakes, especially that the better gene wins. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Drift vs selection.
