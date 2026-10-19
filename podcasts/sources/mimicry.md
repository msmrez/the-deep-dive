# Copycats

## Episode facts

- **Game:** Copycats, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/E4gdDWrzGQMk5TbEWa8JA6
- **One-line idea:** Harmless species that look dangerous, and dangerous ones that look alike: the logic of mimicry.
- **Chapters:** 0 Origins, 1 Be the predator, 2 Batesian mimicry, 3 Müllerian mimicry, 4 Evolve it, 5 What it means.

## Where the idea came from

In 1848 two young English naturalists, Henry Walter Bates and Alfred Russel Wallace, sailed to the Amazon to collect animals for sale. Bates stayed eleven years. In the forest he saw slow, brightly patterned butterflies that seemed to fly without fear, and rarer ones flying with them that looked almost the same. Pinned in a box, the copies turned out to belong to a different family, related to the cabbage whites.

Naturalists already knew of odd resemblances, but had no reason for them. In 1862, three years after Darwin's On the Origin of Species, Bates argued that the common species were distasteful to birds and that the edible copies survived because birds mistook them. Natural selection had painted them.

That left a puzzle: some distasteful species also looked alike. In 1879 Fritz Müller, a German naturalist living in Brazil, answered with arithmetic. If birds must kill some number of each pattern before they learn, two species sharing a pattern share that loss.

In 1958 Jane Van Zandt Brower tested the idea with caged Florida scrub jays, monarchs and viceroys. In 1991 David Ritland and Lincoln Brower found that viceroys can taste as bad as monarchs.

The timeline the game shows:

- **1848:** Bates and Alfred Russel Wallace arrive at Pará, at the mouth of the Amazon.
- **1859:** Bates leaves the Amazon after eleven years. Darwin publishes On the Origin of Species.
- **1862:** Bates explains harmless butterflies copying distasteful ones, in the Transactions of the Linnean Society.
- **1879:** Fritz Müller, writing from Brazil, shows with numbers why distasteful species gain by looking alike.
- **1958:** Jane Van Zandt Brower feeds monarchs and viceroys to caged Florida scrub jays.
- **1991:** David Ritland and Lincoln Brower report that viceroys taste bad to birds too.

## The idea, simply

Some butterflies taste horrible, and birds learn to leave them alone. A naturalist in the Amazon noticed that some tasty butterflies wear the same colours, like a kid in a borrowed police costume. Later, people saw that horrible-tasting butterflies also copy each other, so birds have fewer patterns to learn.

A tasty copy is safe while most butterflies with that look taste bad. If copies become common, the bird keeps getting good meals from that look and stops avoiding it. Copying works best when copies are rare.

Young birds must taste a few bad butterflies before they learn. If two bad-tasting kinds wear different colours, each loses some butterflies to the lessons. If they wear the same colours, they share one lesson, and each loses fewer. And because the ones that look most like the toxic kind survive more often, a population of copies can drift closer to it, generation by generation.

## The idea, properly

**Be the predator.** In chapter 1 you are the bird. The clearing holds five kinds of butterfly, mixed by a seeded random draw. Two are toxic: the orange Tiger and the red Postman. Pecking one makes you sick. The others are a meal, and nothing tells you which is which until you taste. Watch for the Tiger look-alike: it is rare and perfectly tasty, but wears the Tiger's colours. Most players stop eating it once the Tiger has made them sick. That is Batesian mimicry, seen from the bird's side.

**Batesian mimicry.** One bird meets butterflies that share one pattern. A share f = r/(1 + r) are tasty mimics, where r is the number of mimics per model. The bird has an aversion A between 0 and 1 and attacks with chance 1 − A. A toxic model pushes aversion up, A ← A + α(1 − A); a tasty mimic pulls it down, A ← A − βA. Here α is how bad the model tastes and β = 0.15. The game follows a naive bird over 60 encounters. The bird settles where the lessons balance, A* = (1 − f)α / ((1 − f)α + fβ), which falls as mimics get more common. This is negative frequency dependence: the copy's benefit shrinks as the copy gets common. Batesian mimics are often rarer than their models, and some species copy several models at once. A tasty butterfly with a pattern of its own is never punished, so the bird's aversion to it stays at 0.

**Müllerian mimicry.** Müller assumed that each season birds kill a fixed number n of butterflies of any one pattern before they learn. Species A has a butterflies and species B has b. With separate patterns, each species pays the whole teaching cost: A loses n and B loses n, 2n together. With a shared pattern, the birds still need n tastes, and the victims are drawn from both species in proportion to their numbers. A species with k butterflies loses n · k / (a + b). The two losses add up to n, half the separate total, and each species' death rate falls to n/(a + b). Both gain, and the rarer one gains more: per butterfly, the gains stand in the ratio b² : a², the squared ratio Müller pointed out.

With the game's starting numbers, a = 1,000, b = 300 and n = 60, separate patterns cost A 6% of its butterflies and B 20%. Sharing a pattern drops both to about 4.6%.

**Heliconius.** The best-studied case is a pair of Neotropical longwing butterflies, Heliconius erato and Heliconius melpomene. Both are distasteful. Each is split into many regional races with different patterns, red bands in one valley and orange rays in the next, and wherever they meet, the local races of the two species match. Genome studies have found that some pattern genes have passed between related Heliconius species by hybridisation.

**Evolve it.** Each butterfly's pattern is three numbers between 0 and 1: ground colour, width of the black bands, and white spots. The toxic model is fixed at (0.75, 0.85, 0.70). A harmless population of 120 starts near (0.05, 0.15, 0.20). Birds generalise: their aversion falls off with distance d from the model as A* · e^(−d²/(2 · 0.35²)). A butterfly survives a generation with chance 1 − h(1 − aversion), where h is the hunting pressure. Each generation, 120 offspring pick parents by survival chance, and each number mutates a little. Learning predators keep removing the least convincing copies, so the population's pattern drifts toward the model. With pressure at 0 the patterns only wander.

### Key numbers

- **Eleven years:** Bates's stay in the Amazon, 1848 to 1859.
- **Five kinds, two toxic:** the butterflies in chapter 1, the Tiger and the Postman.
- **β = 0.15 and 60 encounters:** the mimic's pull on aversion and the length of a chapter 2 season.
- **n · k / (a + b):** a species' losses with a shared pattern.
- **b² : a²:** how the per-butterfly gains compare; the rarer species gains more.
- **1,000, 300 and 60:** the starting populations and tastes needed in chapter 3.
- **120 and 0.35:** the population in chapter 4, and how widely birds generalise.

## What you can try in the game

**Chapter 0, Origins.** Follow Bates and Wallace to the Amazon, then Müller's arithmetic and the Browers' experiments.

**Chapter 1, Be the predator.** Peck butterflies in the clearing. After a few bad tastes, check the panel to see which kinds you now avoid, including the tasty Tiger look-alike.

**Chapter 2, Batesian mimicry.** Slide mimics per model and how bad the model tastes, run a new season, and watch the mimic's protection fall as copies become common.

**Chapter 3, Müllerian mimicry.** Set the sizes of species A and B and the tastes needed to teach the birds, and compare losses with separate and shared patterns.

**Chapter 4, Evolve it.** Set the hunting pressure, play generations one or fifty at a time, and watch the harmless population's colours drift toward the model. Try pressure at zero.

**Chapter 5, What it means.** Review the four drawers: you learned, rare is safe, n·k/(a+b), and drifts closer.

## Common mistakes

- **"Mimics copy on purpose."** Nothing chooses. Learning predators keep removing the least convincing copies, and the population's pattern moves toward the model.
- **"More mimics means more protection."** For Batesian mimics, the opposite: protection fades as copies become common.
- **"Toxic species gain nothing by looking alike."** Sharing a pattern shares the cost of teaching predators. Both species lose fewer, and the rarer gains more.
- **"Batesian and Müllerian are two neat boxes."** The two kinds blur. Defences come in degrees, and the viceroy, long the textbook Batesian mimic, turned out to be distasteful in tests.
- **"Birds need a fixed number of tastes."** That was Müller's assumption. Later experiments have not supported a strict fixed n, though the shared-cost logic survives in learning models.

## What we don't know or simplified

- Every model in the game is a cartoon. Chapter 1 has one learner, you; real birds also learn from watching others, forget over time, and weigh hunger against risk.
- Chapter 2 averages a simple learning rule for one bird with fixed rates and no forgetting between seasons, with models and mimics identical to the bird.
- Chapter 3 uses Müller's fixed-n assumption, which later work has not supported in that strict form.
- Chapter 4 uses asexual breeding, a three-number pattern and a model that never evolves away. Real mimicry often begins with a large mutation that gives a rough resemblance, then fine-tuning.
- The random draws are seeded, so a seed always replays the same way.

## Sources

- H. W. Bates, "Contributions to an insect fauna of the Amazon Valley. Lepidoptera: Heliconidae", Transactions of the Linnean Society of London 23: 495–566 (1862).
- H. W. Bates, The Naturalist on the River Amazons, John Murray (1863).
- F. Müller, "Ituna and Thyridia: a remarkable case of mimicry in butterflies", translated by R. Meldola, Proceedings of the Entomological Society of London (1879). Original in Kosmos 5 (1879).
- J. V. Z. Brower, "Experimental studies of mimicry in some North American butterflies. Part I. The monarch, Danaus plexippus, and viceroy, Limenitis archippus archippus", Evolution 12: 32–47 (1958).
- D. B. Ritland and L. P. Brower, "The viceroy butterfly is not a Batesian mimic", Nature 350: 497–498 (1991).
- G. D. Ruxton, T. N. Sherratt and M. P. Speed, Avoiding Attack, Oxford University Press (2004).
- The Heliconius Genome Consortium, "Butterfly genome reveals promiscuous exchange of mimicry adaptations among species", Nature 487: 94–98 (2012).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Bates's eleven years in the Amazon and Müller's 1879 arithmetic. Explain the simple version (birds learn a look, and copies borrow it) before the advanced one (rare mimics are safe; shared patterns split the cost). Use the key numbers: n·k/(a+b), b²:a², 1,000 and 300. Correct the mistakes, especially the viceroy story. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, Be the predator.
