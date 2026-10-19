# Survival of the Fit Enough

## Episode facts

- **Game:** Survival of the Fit Enough, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Krx9jbUinywMRrc56shN3t
- **One-line idea:** Natural selection. Variation, inheritance, selection and time. No designer required.
- **Chapters:** 0 Origins, 1 Hide and seek, 2 No player needed, 3 Three ingredients, 4 Chance matters too, 5 What it means.

## Where the idea came from

Why does every living thing seem so well fitted to its life? In the early 1800s the usual answer in Britain was design: a creator had shaped each species for its place.

Charles Darwin, back in England after five years on HMS Beagle, kept a private notebook on whether species could change. In 1838 he read Thomas Malthus on how populations outgrow their food, and saw that in that struggle, small helpful differences would tend to be passed on. He worked on it quietly for twenty years. In 1858 Alfred Russel Wallace, collecting in the Malay Archipelago, sent him an essay with the same idea. Their papers were read together at the Linnean Society in London that year, and in 1859 Darwin published On the Origin of Species.

The idea met resistance. That species change was disputed. That blind selection could build complex organs was disputed even more, and Darwin could not explain how traits were inherited. That gap began to close when Gregor Mendel's 1866 work on inheritance was rediscovered in 1900. In 1930 R. A. Fisher's The Genetical Theory of Natural Selection helped join selection to genetics. In 1968 Motoo Kimura argued that much change in DNA is neutral, driven by chance.

The timeline the game shows:

- **1858:** Papers by Darwin and Wallace are read together at the Linnean Society in London.
- **1859:** Darwin publishes On the Origin of Species.
- **1900:** Gregor Mendel's 1866 work on inheritance is rediscovered.
- **1930:** R. A. Fisher's The Genetical Theory of Natural Selection helps join selection to genetics.
- **1968:** Motoo Kimura argues that much change in DNA is neutral, driven by chance.

## The idea, simply

Why do living things seem so well suited to the way they live? Long ago two naturalists had the same idea: living things differ a little, and the ones that happen to survive pass their looks on to their young. Over a very long time, that can slowly change a whole kind of animal.

Picture yourself as a hungry bird hunting moths on a tree. Moths that blend in with the bark are hard to spot, so they survive and have babies that look like them. Round after round, the moths end up matching the bark. Swap you for a simple rule, that moths which stand out are more likely to be eaten, and the same thing happens. Nobody is aiming at anything.

It takes three things: moths must differ from each other, babies must look like their parents, and how a moth looks must change its chance of being eaten. Take away any one of the three and the moths stop following the bark. Luck plays a part too, especially in small groups. "Fit" just means fit enough for that place and time.

## The idea, properly

**The peppered moth.** In industrial Britain, soot killed the pale lichens and darkened tree trunks. The black form of the peppered moth, once rare, became common near the cities. When the air was cleaned up in the 20th century, the pale form came back. In the 1950s Bernard Kettlewell released marked moths in a polluted and a clean wood and found birds took more of the moths that stood out. His methods were later criticised, so Michael Majerus repeated the work on a large scale over several years. His results, published after his death by Cook and colleagues in 2012, again showed birds eating more of the conspicuous moths. In the real moth the dark form comes mostly from a single genetic difference, so it is closer to either-or. The game makes colour a sliding number so you can watch it move.

**The automatic bird.** In chapter 2 the bird has one rule: chance of being eaten = strength × contrast, where contrast is the gap between a moth's lightness and the bark's, from 0 to 1. A perfect match is never caught. You can set the mutation size, how far a young moth's lightness can stray from its parent's; the selection strength, how sharp-eyed the birds are; and the population size. With mutation at zero for a long run, the spread shrinks, and when the bark changes there is little left to choose from.

**Three ingredients.** Darwin's argument has three parts: variation, inheritance and selection. The game switches each off in a precise way. No variation: every moth starts identical and young are exact copies. No inheritance: each young moth gets a colour drawn from the original range, unrelated to its parent. No selection: the bird eats the same number on average, picked at random. The bird uses strength 0.7, mutation 0.03 and 300 moths. With all three on, the population tracks the bark over 150 generations on soot-blackened bark. With any one off, it does not.

**Chance matters too.** Some moths die for no reason a bird would recognise, and some parents just happen to leave more young. In a big population these accidents mostly cancel out. In a small one they add up, and traits wander. This is random genetic drift. The game runs 8 separate populations with the same rules and tracks two traits: wing lightness, which the birds care about, and a made-up hindwing spot, which they ignore. Nothing selects the spot, yet small populations end up far apart. Kimura argued that much change at the level of DNA is like this: neutral, and fixed by chance.

**What it means.** Nobody chose the moth's colour. The bark did, one meal at a time. Over generations a population shifts toward whatever survives best here, now. There is no goal and no foresight. When the bark changed again, the same process ran the other way.

### Key numbers

- **20 moths, 8 seconds, up to 10:** each generation in chapter 1, you have 8 seconds to catch up to 10 of the 20.
- **50 and 80:** the starting average moth lightness and lichen bark lightness.
- **Strength × contrast:** the automatic bird's chance of eating a moth.
- **0.7, 0.03, 300:** selection strength, mutation size and population in chapter 3.
- **150 generations:** the reference run on soot-blackened bark.
- **8 populations:** run side by side in chapter 4 to show drift.
- **Twenty years:** how long Darwin worked quietly before 1858.

## What you can try in the game

**Chapter 0, Origins.** A naturalist's desk and the timeline from 1858 to 1968.

**Chapter 1, Hide and seek.** You are the bird. Tap moths on the bark before the clock runs out, play a few rounds, then switch the bark from lichen-covered to soot-blackened and keep going. Or let a bird hunt.

**Chapter 2, No player needed.** Run the automatic bird. Change the bark mid-run, and try different mutation sizes, selection strengths and population sizes.

**Chapter 3, Three ingredients.** Switch variation, inheritance and selection on and off, and compare your world with the run that has all three.

**Chapter 4, Chance matters too.** Shrink the moths per population and run again with new luck. Watch the spot averages drift apart even though nothing selects them.

**Chapter 5, What it means.** Open a specimen drawer: ten moths pinned every 40 generations through lichen, soot and clean air again. Simulated, not museum data.

## Common mistakes

- **"The moths changed colour on purpose."** The moths did not try to change. The ones that matched the bark simply survived more often.
- **"Evolution is heading towards a goal."** There is no goal and no foresight. When the bark changed back, the same process ran the other way.
- **"Survival of the fittest means the best possible."** "Fit" only means fit enough for the current conditions.
- **"Selection alone is enough."** It needs variation and inheritance too. Take any one away and the population stops tracking the bark.
- **"Every trait exists because it helps."** Traits that do not matter can still wander by chance, especially in small populations.
- **"The peppered moth story was debunked."** Kettlewell's methods were criticised, and Majerus repeated the work on a large scale. His results again showed birds eating more of the conspicuous moths.

## What we don't know or simplified

- Toy genetics: each moth carries a single heritable number for lightness, and one for the spot.
- Reproduction is asexual: one parent, no mating, no mixing of genes.
- Population size stays fixed. Generations do not overlap.
- The bird's rule is invented to be simple. Real predators learn, search and miss in messier ways.
- Lightness is a sliding scale in the game. The real peppered moth's dark form is mostly one inherited switch.
- Left out: sexual selection, gene flow, recombination, changing population sizes and much more. Each can matter a lot in real life.
- Every run is a seeded toy simulation; the history is real.

## Sources

- T. R. Malthus, An Essay on the Principle of Population (1798).
- C. Darwin and A. R. Wallace, "On the tendency of species to form varieties; and on the perpetuation of varieties and species by natural means of selection", Journal of the Proceedings of the Linnean Society of London, Zoology (1858).
- C. Darwin, On the Origin of Species (1859).
- H. B. D. Kettlewell, "Selection experiments on industrial melanism in the Lepidoptera", Heredity (1955).
- L. M. Cook, B. S. Grant, I. J. Saccheri and J. Mallet, "Selective bird predation on the peppered moth: the last experiment of Michael Majerus", Biology Letters (2012).
- R. A. Fisher, The Genetical Theory of Natural Selection (1930).
- M. Kimura, "Evolutionary rate at the molecular level", Nature (1968).
- M. Kimura, The Neutral Theory of Molecular Evolution (1983).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Darwin reading Malthus in 1838 and Wallace's 1858 essay. Explain the simple version (moths that blend in survive) before the advanced one (three ingredients, drift). Use the key numbers: 20 moths, strength × contrast, 150 generations. Correct the mistakes, especially that evolution has a goal. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, Hide and seek.
