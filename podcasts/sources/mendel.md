# Mendel's Peas

## Episode facts

- **Game:** Mendel's Peas, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/SeQsiVTi2PZ8Egray6234G
- **One-line idea:** Cross pea plants, predict the next generation, and count your way to the 3 : 1 ratio that started genetics.
- **Chapters:** 0 Origins, 1 One trait, 2 Mendel's counts, 3 Two traits, 4 Testcross, 5 Too good to be true?, 6 What it means.

## Where the idea came from

In 1843 Gregor Mendel joined the Augustinian monastery of St Thomas in Brünn, now Brno in the Czech Republic. From 1856 to 1863 he grew and crossed many thousands of garden pea plants in the monastery garden.

Breeders already knew that a hybrid can look like one parent and that a vanished trait can return in later generations. Many people pictured heredity as blending. Mendel chose traits with two clear forms, such as round or wrinkled seeds, followed them for several generations, and counted every plant and seed.

The counts came out close to simple ratios such as 3 : 1. He explained them with paired factors that pass on unchanged, one from each parent. He presented the work in two lectures in February and March 1865, and the paper was printed in 1866. Few readers took it up, and in 1868 he became abbot of the monastery.

In 1900 Hugo de Vries, Carl Correns and Erich von Tschermak each published breeding results that pointed back to Mendel, though how far Tschermak understood the rules is disputed. William Bateson championed the work in English and gave the new science its name, genetics.

The timeline the game shows:

- **1856:** Mendel begins crossing garden peas at the Augustinian monastery in Brünn.
- **1865:** He presents his results in two lectures to the Brünn Natural History Society.
- **1866:** "Experiments on Plant Hybrids" is printed in the Society's Proceedings.
- **1900:** De Vries, Correns and Tschermak publish work that brings the paper back to light.
- **1906:** Bateson's word "genetics", proposed in a 1905 letter, is used publicly.
- **1936:** R. A. Fisher argues that Mendel's data fit too well.

## The idea, simply

People used to think children were a blend of their parents, like mixing two paints. A monk who grew peas counted thousands of seeds and found that traits come in separate pieces that never mix. A trait can hide for a generation and then come back unchanged.

Every pea plant carries two copies of a seed-shape instruction, one from each parent. A round copy wins over a wrinkled one, so a seed is wrinkled only when both copies say wrinkled. Cross two plants that each hide one wrinkled copy, and about one seed in four comes out wrinkled.

Follow two traits at once, shape and colour, and each is passed on separately, like flipping two different coins. Out of every 16 seeds you expect about 9 round yellow, 3 round green, 3 wrinkled yellow and 1 wrinkled green.

## The idea, properly

**One trait.** Each plant has two copies, or alleles, of the shape gene. R gives round, r gives wrinkled. R is dominant: one copy is enough. r is recessive: it shows only in rr. The letters are the genotype; the seed you see is the phenotype. Each parent passes one of its two copies, at random, to each pollen grain or egg. A Punnett square lists one parent's options across the top and the other's down the side, and each square is equally likely. A true-breeding round plant crossed with a wrinkled one, RR × rr, gives only Rr: all round. Crossing those hybrids, Rr × Rr, gives 1/4 RR, 1/2 Rr and 1/4 rr, so you expect 3 round : 1 wrinkled.

**Mendel's counts.** In his 1866 paper Mendel reports that his hybrids, left to pollinate themselves, produced 7,324 seeds: 5,474 round and 1,850 wrinkled, a ratio of 2.96 : 1. For seed colour they produced 8,023 seeds: 6,022 yellow and 2,001 green, a ratio of 3.01 : 1. If every seed is an independent draw with chance 3/4 of being dominant, the dominant share scatters around 75% with a standard deviation of about half a percentage point at these sizes.

**Two traits.** A plant that is RrYy makes four kinds of pollen and egg: RY, Ry, rY and ry. If the two genes sort independently, each kind makes up a quarter, and crossing two such plants fills a 4 × 4 square of 16 equal cells: 9 : 3 : 3 : 1. Mendel's own dihybrid cross gave 315 round yellow, 108 round green, 101 wrinkled yellow and 32 wrinkled green: 556 seeds. A perfect ratio would be 312.75, 104.25, 104.25 and 34.75. Independent assortment holds for genes on different chromosomes, or far apart on one. Genes close together are linked and tend to travel together. Linkage was first noticed in sweet peas soon after 1900 and explained with chromosomes by Thomas Hunt Morgan's fruit-fly work in the 1910s.

**Testcross.** RR and Rr plants both make round seeds. To tell them apart, cross the mystery plant with an rr tester. If it is RR, every offspring is round. If it is Rr, about half are wrinkled. A single wrinkled offspring proves the plant is Rr. All-round offspring are only evidence: an Rr plant gives n round offspring in a row with chance (1/2)^n. After 5 that is about 3%; after 10, about 0.1%.

**Too good to be true?** Karl Pearson's chi-square of 1900 measures how far counts sit from what a rule predicts. The p-value is the share of honest experiments that would land at least this far from the rule. A tiny p-value suggests the rule is wrong; a p-value very close to 1 means the data sit closer to the rule than chance usually allows. Mendel's shape counts give χ² ≈ 0.26, p ≈ 0.61, and his 9 : 3 : 3 : 1 cross χ² ≈ 0.47, p ≈ 0.93. Alone, neither is odd. In 1936 R. A. Fisher added up the chi-square values of Mendel's experiments and argued that, taken together, honest experiments would fit that well only very rarely. He also pointed to experiments where Mendel classified a plant by sowing ten of its seeds. A true Rr plant would show no recessive offspring among ten with chance (3/4)^10 ≈ 5.6%, so the expected split would be about 1.7 : 1, yet Mendel's counts fit 2 : 1. Fisher suggested that someone, perhaps an assistant, had shaded the results.

Many later writers have argued over this. Proposed explanations include unconscious bias when sorting borderline seeds, stopping a count once a ratio looked clear, choosing which experiments to report, and Fisher's own assumptions. Daniel Hartl and Daniel Fairbanks in 2007 argued that Fisher misread parts of the design and found no evidence of deliberate falsification. The 2008 book Ending the Mendel-Fisher Controversy collects the main papers; its authors do not all agree. The game gives no verdict on Mendel's honesty.

### Key numbers

- **3 : 1:** round to wrinkled from two hidden carriers.
- **5,474 : 1,850, or 2.96 : 1:** Mendel's seed-shape counts, from 7,324 seeds.
- **6,022 : 2,001, or 3.01 : 1:** his seed-colour counts, from 8,023 seeds.
- **9 : 3 : 3 : 1:** two independent traits; Mendel's 556 seeds gave 315, 108, 101 and 32.
- **(1/2)^n:** the chance a hidden carrier gives only round offspring in n tries: about 3% after 5, about 0.1% after 10.
- **χ² ≈ 0.26 and 0.47:** Mendel's shape and two-trait results.
- **5.6%, 1.7 : 1 and 2 : 1:** the numbers behind Fisher's ten-seed argument.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from 1856 to Fisher's 1936 paper.

**Chapter 1, One trait.** Cross P: RR × rr, then F1 self: Rr × Rr, or choose your own parents. Guess the wrinkled share, then plant 1, 10, 100 or 1,000 seeds and watch the Punnett square appear.

**Chapter 2, Mendel's counts.** Repeat both of Mendel's experiments once or ten times and see where your dots land in the band that covers 95% of honest outcomes.

**Chapter 3, Two traits.** Plant 556 or 5,560 seeds from RrYy × RrYy. Then switch on linked genes and lower the recombination rate towards 0%.

**Chapter 4, Testcross.** Grow offspring from a mystery plant one or five at a time, then call it RR or Rr.

**Chapter 5, Too good to be true?** Enter counts or load Mendel's, read the chi-square, and simulate 200 honest experiments to compare.

**Chapter 6, What it means.** Revisit the five garden beds, each with its headline ratio.

## Common mistakes

- **"Children are a blend of their parents."** Mendel's counts showed traits come in separate pieces that pass on unchanged.
- **"A cross of two carriers always gives exactly 3 round and 1 wrinkled."** Planting shows the ratio only roughly; the more seeds, the closer it gets.
- **"Dominant means more common or better."** Dominant only means one copy is enough to show the trait.
- **"All-round offspring prove a plant is RR."** They are only evidence. One wrinkled offspring, though, does prove the plant is Rr.
- **"Genes always sort independently."** Linked genes close together on one chromosome travel together.
- **"Fisher proved Mendel cheated."** The closeness of the fit is still discussed, and the question cannot be settled by statistics alone.

## What we don't know or simplified

- Mendel's seven pea traits are unusually clean. Most real traits, such as height in people, depend on many genes and on the environment. Some alleles are only partly dominant, some genes have many alleles, and linked genes travel together.
- The simulations draw every seed independently from a seeded pseudo-random generator, so a given seed always gives the same results.
- Mendel wrote A and a; R and r is the later classroom custom. Peas normally pollinate themselves, so "F1 self" means the hybrid's own pollen. Mendel's colour trait is the colour of the seed leaves, seen through the seed coat, and some seeds were hard to classify.
- In linked mode, both parents carry R with Y on one chromosome and r with y on the other.
- The debate in chapter 5 is summarised in a few lines and takes no side.

## Sources

- G. Mendel, "Versuche über Pflanzen-Hybriden", Verhandlungen des naturforschenden Vereines in Brünn 4 (for 1865, published 1866), 3–47. English: "Experiments on Plant Hybrids".
- W. Bateson, Mendel's Principles of Heredity: A Defence, Cambridge University Press, 1902.
- K. Pearson, "On the criterion that a given system of deviations from the probable …", Philosophical Magazine 50 (1900), 157–175.
- R. A. Fisher, "Has Mendel's work been rediscovered?", Annals of Science 1 (1936), 115–137.
- D. L. Hartl and D. J. Fairbanks, "Mud sticks: on the alleged falsification of Mendel's data", Genetics 175 (2007), 975–979.
- A. Franklin, A. W. F. Edwards, D. J. Fairbanks, D. L. Hartl and T. Seidenfeld, Ending the Mendel-Fisher Controversy, University of Pittsburgh Press, 2008.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Mendel counting peas in Brünn from 1856 and his forgotten 1866 paper. Explain the simple version (two copies, round wins, 1 in 4 wrinkled) before the advanced one (9 : 3 : 3 : 1, testcrosses and Fisher's chi-square). Use the key numbers: 3 : 1, 5,474 to 1,850, (1/2)^n. Correct the mistakes, especially blending. Give no verdict on Mendel's honesty or other open questions. Close by inviting listeners to open the game and try chapter 4, Testcross.
