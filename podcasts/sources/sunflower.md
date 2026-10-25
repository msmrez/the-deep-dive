# Sunflower Seeds

## Episode facts

- **Game:** Sunflower Seeds, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/9YZCyrYQvi9dBqKj9v5Bcb
- **One-line idea:** Phyllotaxis and the golden angle. Place seeds one turn at a time and find the angle that packs a flower head, and the Fibonacci spirals it leaves behind.
- **Chapters:** 0 Origins, 1 Seed by seed, 2 The angle dial, 3 Counting spirals, 4 Why plants do it, 5 What it means.

## Where the idea came from

In the 1830s two German botanists, Karl Friedrich Schimper and Alexander Braun, studied leafy stems and pine cones. They described where each new leaf or scale sits as a fraction of a turn around the stem: 1/2, 1/3, 2/5, 3/8, 5/13. The tops and bottoms of those fractions are Fibonacci numbers.

In 1837 the brothers Louis and Auguste Bravais, a botanist and a physicist, showed that the same patterns fit one fixed turn between neighbours, close to 137.5°. Today that turn is called the golden angle.

What nobody could say was why. In 1868 Wilhelm Hofmeister noted that each new bud appears in the biggest gap left by the others. In his last years Alan Turing worked on the mathematics of leaf arrangement; much of it was published only in 1992, long after his death in 1954. In 1979 H. Vogel gave a short recipe that draws a convincing sunflower head. In 1992 Stéphane Douady and Yves Couder grew the same spirals in a dish of oil, with no plant at all. For Turing's centenary in 2012, the Turing's Sunflowers project asked the public to grow sunflowers and count their spirals.

The timeline the game shows:

- **1830s:** Schimper and Braun write leaf and pine-cone arrangements as fractions of a turn.
- **1837:** Louis and Auguste Bravais link spiral patterns to a turn of about 137.5°.
- **1952:** Alan Turing publishes on morphogenesis, then works on phyllotaxis until his death in 1954.
- **1979:** H. Vogel gives a simple formula that draws a sunflower head.
- **1992:** Douady and Couder grow the spirals in a dish of oil with magnetised droplets.
- **2012:** Turing's Sunflowers asks the public to grow and count sunflower heads.

## The idea, simply

Look at the middle of a sunflower and you can see the seeds lined up in spirals, some curling left and some curling right. People have counted these spirals for almost two hundred years and keep finding the same special numbers.

A flower head is built one seed at a time. Each new seed is turned a little from the one before, like a clock hand that jumps the same amount every tick. If the turn is a simple fraction of a circle, like a third, the seeds keep coming back to the same few directions and pile up in straight spokes with empty wedges between. The golden angle never lines up with any simple fraction, so each new seed lands in a gap.

Your eye joins each seed to its nearest neighbours, and those joins make spirals going both ways. Count each set and you get two neighbouring numbers from the list 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, where each number is the two before it added up. A plant does not need to measure angles to get there. If each new bud simply grows where there is the most room, the golden angle tends to appear by itself.

## The idea, properly

**Vogel's model.** Seed number n, counted from the centre, sits at distance c·√n and is turned by n times the angle. The square root keeps the crowding even: the area of a disc grows like the square of its radius, and so does the number of seeds inside it. A half turn (180°) gives two straight rows, a third of a turn (120°) three rows, and 144° (two fifths) five, with empty wedges between. At 137.5° the gaps never open.

**Rational and irrational turns.** Write the turn as a fraction of a circle, f = angle / 360°. If f is exactly p/q, every q-th seed points the same way, so the seeds form q spokes. If f is only close to p/q, the spokes bend slowly and gaps still open. Any number can be written as a continued fraction, [0; a₁, a₂, a₃, …]. Stopping early gives the best simple fractions, and a large term means a very good fit, which makes spokes.

**The golden angle.** It is 360° × (2 − φ) ≈ 137.508°, where φ = (1 + √5)/2 is the golden ratio. As a fraction of a turn it is [0; 2, 1, 1, 1, …]: after the 2 every term is 1, the smallest possible. Its best fractions, 1/2, 1/3, 2/5, 3/8, 5/13, 8/21, are ratios of Fibonacci numbers: the same fractions Schimper and Braun found on stems. Hurwitz proved in 1891 that every irrational number has endless fractions p/q within 1/(√5·q²) of it, and that the √5 cannot be raised for the golden ratio. In that precise sense the golden ratio is the hardest number to approximate by fractions, which is why it is often called the most irrational number. By contrast, 137.5° exactly is 55/144 of a turn, so it makes 144 spokes once the head is big enough.

**Counting spirals.** The spirals your eye picks out are called parastichies. If a seed's nearest outward neighbour is k seeds later, seeds n, n + k, n + 2k, … trace one spiral, and that family has exactly k arms. Seeds n and n + k are close only when k turns add up to nearly a whole number of circles, which for the golden angle happens when k is a Fibonacci number. Near the centre the neighbours are 8 and 13 or 13 and 21 apart; at the rim of a big head, 34 and 55 or 55 and 89. The list is named after Leonardo of Pisa, known as Fibonacci, whose Liber Abaci (1202) included a rabbit-breeding puzzle that produces it. The ratio of neighbouring terms approaches φ.

**Why plants do it.** The game scores every turn from 130° to 145° on a 600-seed head by the closest squeeze between any two seeds, compared with a perfect honeycomb. Near simple fractions the score drops; the golden angle stays high, and a few other turns whose continued fractions end in a long run of 1s score well too. In 1868 Hofmeister observed that each new bud forms in the largest open space next to the tip. Later work found a likely mechanism: the hormone auxin is pumped toward the tip, existing buds drain it from their surroundings, and the next bud forms where it builds up (Reinhardt and colleagues, 2003). In Douady and Couder's dish, slow dripping put each drop 180° from the last; faster dripping gave spirals near 137.5° in Fibonacci numbers.

**Not every plant.** Many plants place leaves in opposite pairs or in rings. In the most reliable counts from Turing's Sunflowers, about three in four spiral counts were Fibonacci numbers. Some others followed related sequences, such as the Lucas numbers 4, 7, 11, 18, 29, 47. Nearly one in five fit no Fibonacci-type pattern at all, and some heads had no clear order. Whether even packing is what natural selection favoured, or a side effect of how buds space themselves at the tip, is still debated.

### Key numbers

- **137.508°:** the golden angle, 360° × (2 − φ).
- **φ = (1 + √5)/2:** the golden ratio.
- **[0; 2, 1, 1, 1, …]:** the golden turn as a continued fraction.
- **r ∝ √n:** the spacing that keeps the crowding even.
- **21 · 34 · 55:** typical spiral counts, neighbouring Fibonacci numbers.
- **55/144:** 137.5° exactly, which makes 144 spokes in a big head.
- **About 1 in 5:** spiral counts in Turing's Sunflowers with no Fibonacci-type pattern.

## What you can try in the game

**Chapter 0, Origins.** Fractions on a pine cone, and the timeline from the 1830s to 2012.

**Chapter 1, Seed by seed.** Place a seed, or add 10 or 100. Try 180°, 120°, 144° and then 137.5°.

**Chapter 2, The angle dial.** Nudge the turn by as little as 0.01° and watch the pattern break. Try 135, 137.5, golden, 137.6 and 140, with 200, 800 or 2,000 seeds.

**Chapter 3, Counting spirals.** Trace every 8, 13, 21, 34, 55 or 89, then try 20 or 30 to see lines that make no spiral. Grow the head with the slider and the pair moves up the list.

**Chapter 4, Why plants do it.** Compare the packing score across turns, then switch to Droplets and run slow to fast.

**Chapter 5, What it means.** A summary of the rule, the angle, the spirals and the growth that finds them.

## Common mistakes

- **"137.5° is the golden angle."** Close, but 137.5° exactly is 55/144 of a turn and makes 144 spokes in a big head. The golden angle is about 137.508°.
- **"Plants measure the angle."** A growing tip does not measure angles. Putting each new bud where there is most room tends to find it.
- **"The spirals are built into each seed."** They are your eye joining nearest neighbours, which sit a Fibonacci number apart.
- **"Every plant follows Fibonacci."** Many do not. About one in five spiral counts in Turing's Sunflowers fit no Fibonacci-type pattern.
- **"We know why plants evolved this."** Whether even packing was selected for, or is a side effect of bud spacing, is still debated.

## What we don't know or simplified

- The model treats seeds as points on an exact formula, with no variation from seed to seed. Real heads have irregular seeds, damaged regions and transitions between spiral pairs.
- In the game the newest seed appears at the centre; in a real sunflower head the florets form from the rim inward. Vogel's formula describes the finished layout, which is the same either way.
- On a real head people count by eye, and counts can be off by one.
- The packing score is one simple measure among several.
- The droplet simulation is a stripped-down form of the experiment and uses no randomness. Started at a fixed fast rhythm, the drops can lock into other patterns, such as a turn near 100°.

## Sources

- K. F. Schimper (1830) and A. Braun (1831), papers on the spiral order of leaves and pine-cone scales.
- L. and A. Bravais, "Essai sur la disposition des feuilles curvisériées", Annales des Sciences Naturelles, Botanique (1837).
- W. Hofmeister, Allgemeine Morphologie der Gewächse (1868).
- A. Hurwitz, on approximating irrational numbers by fractions, Mathematische Annalen 39 (1891).
- A. M. Turing, "The chemical basis of morphogenesis", Philosophical Transactions of the Royal Society B 237 (1952); and Collected Works of A. M. Turing: Morphogenesis, ed. P. T. Saunders (1992).
- H. Vogel, "A better way to construct the sunflower head", Mathematical Biosciences 44 (1979).
- S. Douady and Y. Couder, "Phyllotaxis as a physical self-organized growth process", Physical Review Letters 68 (1992).
- D. Reinhardt and colleagues, "Regulation of phyllotaxis by polar auxin transport", Nature 426 (2003).
- J. Swinton, E. Ochu and the MSI Turing's Sunflower Consortium, "Novel Fibonacci and non-Fibonacci structure in the sunflower: results of a citizen science experiment", Royal Society Open Science 3 (2016).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Schimper and Braun's pine-cone fractions in the 1830s. Explain the simple version (one turn per seed) before the advanced one (continued fractions, spiral counts). Use the key numbers: 137.508°, 21 · 34 · 55, about 1 in 5. Correct the mistakes, especially that every plant is Fibonacci. Give no verdict on why it evolved. Close by inviting listeners to open the game and try chapter 2, The angle dial.
