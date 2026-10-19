# Islands of Life

## Episode facts

- **Game:** Islands of Life, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Uw8pkE9RxqRBE22GY9qHfB
- **One-line idea:** Why big islands near the mainland hold more species: the balance of arrivals and losses called island biogeography.
- **Chapters:** 0 Origins, 1 Arrivals and losses, 2 Size and distance, 3 The species–area law, 4 Turnover, 5 What it means.

## Where the idea came from

Naturalists had long known that bigger areas hold more kinds of plants and animals. In 1921 the Swedish scientist Olof Arrhenius wrote that rule as a power law. Islands were mostly explained one at a time, by their history, climate and habitats.

In the early 1960s the ecologist Robert MacArthur and the ant specialist Edward O. Wilson asked a different question. What if an island's species count is a balance? New species keep arriving from the mainland, and resident species keep dying out. In a 1963 paper and their 1967 book, The Theory of Island Biogeography, they argued that the count settles at an equilibrium while the species themselves keep changing.

Nature had already run a test. The 1883 eruption of Krakatoa buried its remaining islands in hot ash, and visiting botanists, starting with Melchior Treub in 1886, recorded life coming back. Then Daniel Simberloff and Wilson ran their own test. They covered tiny mangrove islands in the Florida Keys with tents, fumigated them to remove the insects and spiders, and counted what returned. They published the results in 1969.

The timeline the game shows:

- **1883:** Krakatoa erupts and buries its remaining islands in hot ash.
- **1886:** Melchior Treub surveys the first plants back on Krakatoa.
- **1921:** Olof Arrhenius writes the species–area rule as a power law.
- **1963:** MacArthur and Wilson publish their equilibrium theory in Evolution.
- **1967:** Their book, The Theory of Island Biogeography, appears.
- **1969:** Simberloff and Wilson publish their fumigated mangrove islands experiment.

## The idea, simply

Plants and animals keep reaching islands by floating, flying or blowing over the sea, and some of the ones already there die out. Two scientists saw that an island fills up until new arrivals and losses balance out, like a bath with the tap on and the plug out.

An empty island gets new kinds of animals quickly, because every newcomer is new. As it fills, most newcomers are kinds it already has, and with more kinds living there, more of them die out. The number stops growing where arrivals and losses are equal.

An island far out at sea is hard to reach, so fewer newcomers arrive. A big island has room for bigger groups of each animal, so they die out less often. Near and big means more kinds of life; far and small means fewer.

Make a place ten times bigger and it usually holds about twice as many kinds of living things, not ten times as many. And even when an island holds a steady number of kinds, they are not always the same ones. It is like a busy café that is always about half full with different people.

## The idea, properly

**The balance.** In chapter 1 the mainland holds a pool of P = 50 species, and the island holds S of them. Each species not on the island arrives at a small steady rate, so the total immigration rate is I = I₀(1 − S/P). It is highest when the island is empty and falls to zero when the island holds the whole pool. Each species on the island dies out there at its own small rate, so the total extinction rate is E = E₀·S/P, rising as the island fills. The two lines cross where I = E, which gives the equilibrium S* = P·I₀/(I₀ + E₀). With the game's starting rates of 6 arrivals a year when empty and 4 losses a year when full, that is 30 species. The simulated count wobbles, but its long-run average sits at S*. MacArthur and Wilson drew these rates as curves; straight lines are the simplest version and give the same picture.

**Size and distance.** Distance acts on arrivals. Seeds, spiders and birds that drift or fly out from the mainland thin out with every kilometre, so a farther island has a lower immigration line; in the game I₀ falls exponentially with distance. Area acts on losses. A larger island holds larger populations and more kinds of habitat, so each species is less likely to be wiped out by a bad year; in the game E₀ falls with area as A^−0.4. The four crossings of near and far, small and large, make the classic MacArthur–Wilson figure: the near, large island has the most species and the far, small island the fewest. The exact formulas are made up for the picture; only their direction comes from the theory.

**The species–area law.** Counts of species on islands of different sizes often follow S = c·A^z. On log–log axes that is a straight line with slope z. Many studies find z between about 0.15 and 0.35, and about 0.25 is a common middle value. Each tenfold step in area multiplies species by 10^z: with z = 0.25 that is about 1.78, and with z = 0.3 it is about 2. Run it backwards and losing 90% of a habitat leaves, in the long run, about half its species.

**SLOSS.** Habitat fragments behave like islands in a sea of farmland or roads. That raised a question for reserve design: a single large reserve or several small ones of the same total area? In 1975 Jared Diamond drew on island theory to favour single large reserves. In 1976 Daniel Simberloff and Lawrence Abele replied that the theory does not settle it: several small reserves can hold more species if they hold different ones. If the small reserves share most species, the big one wins; if they share few, the small ones together hold more. Real answers also turn on edge effects, disease and fire spreading, and whether animals can move between patches. Ecologists still disagree, and it depends on the case.

**Turnover.** In chapter 4 the island starts at equilibrium with 40 species in the pool and S* = 20. At equilibrium, arrivals and losses each run at I₀E₀/(I₀ + E₀) species per year, here 2 of each. The count barely moves, yet the list of who is there keeps changing. The number of species from your starting list still present drifts down toward about half, because a species that leaves can later come back. In the mangrove experiment, counts on most islands came back close to their earlier levels, though the lists of species were not the same. Measuring turnover in the field is hard, because a survey can miss a species that is still there.

### Key numbers

- **S* = P·I₀/(I₀ + E₀):** the equilibrium count; 30 species with the chapter 1 starting values.
- **A^−0.4:** how losses fall with area in the game's picture.
- **S = c·A^z, z about 0.15 to 0.35:** the species–area law, with 0.25 a common middle value.
- **×10 area ≈ ×2 species:** about 1.78 with z = 0.25, about 2 with z = 0.3.
- **90% habitat lost, about half the species:** the law run backwards, in the long run.
- **S* = 20, 2 arrivals and 2 losses a year:** the turnover island in chapter 4.

## What you can try in the game

**Chapter 0, Origins.** Counting life on islands: Krakatoa, MacArthur and Wilson, and the fumigated mangrove islands, with the timeline.

**Chapter 1, Arrivals and losses.** Set the arrival rate when empty and the loss rate when full, run at 1×, 4× or 16×, and press "Empty the island" to watch the count climb toward the crossing of the two lines. A new seed gives a new run.

**Chapter 2, Size and distance.** Drag the island sideways or resize it, or use the distance and area sliders, and try the "Near, large" and "Far, small" presets. Faint marks trace where the equilibrium has been.

**Chapter 3, The species–area law.** Change z and the area by ten times, then in the SLOSS panel choose 2, 4 or 8 small reserves and slide how many species they share.

**Chapter 4, Turnover.** Watch the field log of arrivals and losses, and press "Start a new list here" to track how many of today's species are still present later.

**Chapter 5, What it means.** Four plates sum up the balance, size and distance, the species–area rule and turnover.

## Common mistakes

- **"Once full, an island's species stay the same."** At equilibrium species still arrive and vanish. Only the total holds steady.
- **"Ten times the area means ten times the species."** With z between about 0.25 and 0.3, ten times the area gives roughly 1.8 to 2 times the species.
- **"The theory proves one big reserve is best."** Simberloff and Abele argued it does not settle it. Ecologists still disagree, and it depends on the case.
- **"The species–area law is a law of nature."** It is a pattern seen in data, and z varies between groups and places.
- **"Distance and area do the same job."** Distance lowers the arrival line; area lowers the loss line.

## What we don't know or simplified

- The game treats every species as the same, with the same chance to arrive and to vanish. Real species differ hugely in how they travel and how well they survive.
- The rates are straight lines, and the distance and area formulas are invented for the picture. Only their directions come from the theory.
- Species do not affect each other in the game. In reality predators, competitors and food plants matter, and some species can only arrive after others.
- The model ignores new species evolving on the island, which matters on large, remote islands such as Hawaii.
- A large island may hold more species partly because it has more kinds of habitat; the game lumps these together.
- Equilibrium can take a long time to reach, and disturbance can keep real islands away from it.
- The grey dots in chapter 3 are invented islands, not measurements, and the SLOSS panel is a cartoon of the debate's logic, not an answer for any real reserve.

## Sources

- MacArthur, R. H. & Wilson, E. O. (1963). An equilibrium theory of insular zoogeography. Evolution 17(4), 373–387.
- MacArthur, R. H. & Wilson, E. O. (1967). The Theory of Island Biogeography. Princeton University Press.
- Simberloff, D. S. & Wilson, E. O. (1969). Experimental zoogeography of islands: the colonization of empty islands. Ecology 50(2), 278–296.
- Arrhenius, O. (1921). Species and area. Journal of Ecology 9, 95–99.
- Diamond, J. M. (1975). The island dilemma: lessons of modern biogeographic studies for the design of natural reserves. Biological Conservation 7, 129–146.
- Simberloff, D. S. & Abele, L. G. (1976). Island biogeography theory and conservation practice. Science 191, 285–286.
- Thornton, I. (1996). Krakatau: The Destruction and Reassembly of an Island Ecosystem. Harvard University Press.
- Losos, J. B. & Ricklefs, R. E., eds. (2010). The Theory of Island Biogeography Revisited. Princeton University Press.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Krakatoa in 1883 and Simberloff and Wilson's fumigated islands. Explain the simple version (arrivals and losses balance) before the advanced one (size, distance, species–area law, turnover). Use the key numbers: S* = P·I₀/(I₀+E₀), z about 0.25, ×10 area ≈ ×2 species. Correct the mistakes. Present SLOSS fairly, with no verdict. Close by inviting listeners to open the game and try chapter 2, Size and distance.
