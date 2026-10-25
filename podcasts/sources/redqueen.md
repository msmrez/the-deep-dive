# The Red Queen

## Episode facts

- **Game:** The Red Queen, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/BSnhZ8212bCoLzZYdzRzzo
- **One-line idea:** Hosts and parasites running just to stay in place.
- **Chapters:** 0 Origins, 1 Locks and keys, 2 Arms race, 3 Why sex, 4 Van Valen's law, 5 What it means.

## Where the idea came from

In Lewis Carroll's Through the Looking-Glass (1871), Alice runs hand in hand with the Red Queen across a country laid out like a chessboard, and when they stop they are where they began. The Queen explains that here you need all the running you can do just to keep in the same place.

A century later the biologist Leigh Van Valen was counting how long groups of fossil species had lasted. You might expect an old, well-tried lineage to be safer than a new one. His survival plots said otherwise: within a group, the chance of dying out stayed roughly the same however old a lineage was. In "A New Evolutionary Law" (1973) he offered a reason. Each species lives among other species that are also evolving, so any gain by one is a loss for others, and everyone must keep evolving just to hold their ground. He named the idea after the Red Queen.

From around 1980, W. D. Hamilton and others used the same idea on an old puzzle: why do so many living things bother with sex when copying yourself is twice as quick? Their answer was parasites. Curtis Lively found support in New Zealand mud snails in 1987, finding more sexual snails where parasites were common in lakes. In 2011 Levi Morran and colleagues tested it in lab worms and showed that co-evolving parasites keep worms outcrossing.

The timeline the game shows:

- **1871:** Lewis Carroll publishes Through the Looking-Glass, with the Red Queen's race.
- **1973:** Leigh Van Valen's "A New Evolutionary Law" names the Red Queen idea.
- **1980:** W. D. Hamilton's "Sex versus non-sex versus parasite" links sex to parasites.
- **1987:** Curtis Lively finds more sexual snails where parasites are common in New Zealand lakes.
- **2011:** Morran and colleagues show co-evolving parasites keep worms outcrossing.

## The idea, simply

In a story, a queen tells a girl that in her land you must run as fast as you can just to stay where you are. Scientists borrowed the idea for living things: germs keep changing to attack, their hosts keep changing to escape, and neither side gets ahead for long.

Think of hosts as locks and germs as keys. A key only opens a lock of its own shape. When round locks are common, round keys do well and spread. Then round locks get sick and square locks take over, and the keys have to switch again. Round and round it goes.

A fox chases a hare. The hares that get away are the fast ones, and the foxes that eat are the fast ones, so both get faster. But the hare's lead stays about the same, like two runners on side-by-side treadmills.

Some animals just copy themselves, so they grow twice as fast as animals that need a mate. But copies are all alike. Once a copy family gets common, germs that fit it spread and make it sick. Animals that mate mix up their genes, so the germs have no single target.

And Van Valen found the fossils say old groups of species died out about as often as young ones. It is like rolling a die every year, and the die never gets kinder.

## The idea, properly

**Locks and keys.** Each host carries one of two lock types, round (A) or square (B). Each parasite carries a key, round (a) or square (b), and can infect only a host whose lock matches. This is a matching-alleles model. With host share of A written p and key share of a written q, host fitness is 1 − s·q for A and 1 − s·(1−q) for B; parasite fitness is 1 − t·(1−p) for a and 1 − t·p for b. Here s is the harm to an infected host and t is the cost to a key with no lock. A small mutation rate stops any type being lost for good. The keys peak a little after the locks they fit, which pushes those locks down, which then hurts those keys. Neither side wins, and neither stays put. Turn the harm and cost down, or mutation up, and the swings fade toward 50:50. The cycles need parasites that matter.

**Arms race.** The trait is speed, in made-up units. The hare's escape chance depends only on how much faster it is than the fox: P = 1/(1+e^(−(hare−fox)/1.5)). So equal gains on both sides cancel out. Whoever is losing feels the stronger push, which keeps the gap from running away. A bigger stake for the hare, since a hare that loses dies while a fox that loses misses a meal, gives the hare a bigger but steady lead. With no cost to speed, the race climbs for ever. With a cost, it flattens out. Either way the escape chance hardly moves.

**Why sex.** The pond holds sexual snails with four genetic types, AB, Ab, aB and ab. One asexual clone of type AB appears. All its young are daughters that copy her exactly. A sexual snail spends half its young on sons, so the clone starts with up to twice the growth rate. This is the "twofold cost of sex". With no parasites the clone takes over within a few dozen generations. With harmful parasites, the clone grows until it is the commonest type; then the parasites that fit it boom, and it crashes. Then it comes back and crashes again, over and over. At the default settings the clone never takes over, so the sexual snails are never driven out. With weaker harm the clone still wins, which matches the theory: parasites favour sex only when they are common and harmful.

**Van Valen's law.** Follow a cohort of lineages and plot the share still alive against age on a log scale. If every lineage faces the same risk each million years, the curve is a straight line. If old lineages became safer, it would bend and flatten; if they wore out, it would bend and steepen. Van Valen found curves close to straight for many groups of fossil animals and plants. The game's bent curves use a Weibull model, S(t) = exp(−(r·t)^k), where k = 1 gives constant risk.

### Key numbers

- **1871 and 1973:** Carroll's Red Queen and Van Valen's law.
- **2 types:** round and square locks and keys, drifting toward 50:50 when parasites matter little.
- **2×:** the twofold cost of sex, the clone's head start.
- **4 genetic types:** AB, Ab, aB and ab in the snail pond.
- **10% per million years:** the default extinction risk in chapter 4.
- **k = 1:** constant risk, a straight line on the log plot.

## What you can try in the game

**Chapter 0, Origins.** Read the story from Carroll's chessboard race to the lab worms of 2011.

**Chapter 1, Locks and keys.** Change the harm to an infected host, the cost to a key with no lock, and the mutation rate. Watch the waves and the loop, and find when the cycles fade.

**Chapter 2, Arms race.** Change the cost of extra speed and the hare's stake versus the fox's. Watch both speeds climb while the escape chance stays put.

**Chapter 3, Why sex.** Release a new clone, set the harm to an infected snail and the clone's head start, and compare with the dashed no-parasite line.

**Chapter 4, Van Valen's law.** Choose risk with age, constant, falls or rises, and set the extinction risk. Watch the survivorship line stay straight or bend.

**Chapter 5, What it means.** Review four summary cards: chase, never catch; faster, same odds; 2× is not enough; old is not safe.

## Common mistakes

- **"In an arms race, one side eventually wins."** Both sides can improve a great deal while their odds against each other stay the same.
- **"Parasites always make sex worth it."** In the model, parasites favour sex only when they are common and harmful. With weaker harm the clone still wins.
- **"The parasite explanation for sex is settled."** Field and lab studies support it in some species; it is one of several explanations still studied.
- **"Old species are safer than young ones."** Van Valen read the fossil record as showing extinction risk that does not fall with age, though later studies have found many exceptions.
- **"Host-parasite cycles settle down to a balance."** In the model they cycle without end when parasites matter. They fade to 50:50 only when harm and cost are low or mutation high.

## What we don't know or simplified

- Every model in the game is a deterministic toy: infinite populations, no chance events, two types or two genes, one update per generation, made-up units.
- Real host and parasite cycles are noisy and often hard to detect.
- The arms race uses one trait per side. Real races involve many traits and real genetics.
- The sex model has one clone and needs strong harm to cancel a full twofold cost. Real populations are finite, chance can wipe out a type or a clone, and many different clones together can do much better.
- The survivorship curves are illustrative and not real data. Van Valen's law has been debated since 1973, and many groups do not follow it closely.

## Sources

- L. Carroll, Through the Looking-Glass, and What Alice Found There, Macmillan, 1871.
- L. Van Valen, "A New Evolutionary Law", Evolutionary Theory 1: 1–30 (1973).
- J. Maynard Smith, The Evolution of Sex, Cambridge University Press (1978).
- R. Dawkins and J. R. Krebs, "Arms races between and within species", Proceedings of the Royal Society B 205: 489–511 (1979).
- W. D. Hamilton, "Sex versus non-sex versus parasite", Oikos 35: 282–290 (1980).
- C. M. Lively, "Evidence from a New Zealand snail for the maintenance of sex by parasitism", Nature 328: 519–521 (1987).
- L. T. Morran, O. G. Schmidt, I. A. Gelarden, R. C. Parrish and C. M. Lively, "Running with the Red Queen: host-parasite coevolution selects for biparental sex", Science 333: 216–218 (2011).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Carroll's 1871 race and Van Valen's 1973 fossil law. Explain the simple version (locks, keys, running to stay in place) before the advanced one (arms races, sex and parasites, survivorship). Use the key numbers: 2×, 4 snail types, 1973, straight log line. Correct the mistakes, especially that one side wins. Give no verdict on why sex exists. Close by inviting listeners to open the game and try chapter 3, Why sex.
