# Four Colours

## Episode facts

- **Game:** Four Colours, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/4KwfJLX8riv6k56R3sfF8s
- **One-line idea:** The four colour theorem. Colour any flat map so that neighbours never match. You will never need a fifth colour, and it took 124 years and a computer to be sure.
- **Chapters:** 0 Origins, 1 Colour a map, 2 Maps are graphs, 3 Why not three, why not five, 4 The computer proof, 5 What it means.

## Where the idea came from

In October 1852 Francis Guthrie, a former student of Augustus De Morgan at University College London, was colouring a map of the counties of England. Four colours were enough to give every pair of neighbouring counties different colours, and he wondered whether that held for every map. His brother Frederick, then De Morgan's student, passed the question on.

De Morgan could not answer it. On 23 October 1852 he wrote about it to William Rowan Hamilton in Dublin, who was not interested. The question sat quietly until 1878, when Arthur Cayley asked the London Mathematical Society whether anyone had solved it.

A year later Alfred Kempe, a barrister and amateur mathematician, published a proof, and for eleven years people accepted it. In 1890 Percy Heawood found a gap. What survived of Kempe's idea proved that five colours always suffice. Four stayed open until 1976, when Kenneth Appel and Wolfgang Haken at the University of Illinois finished a proof that needed a computer to check more cases than any person could.

The timeline the game shows:

- **1852:** Francis Guthrie notices four colours suffice for England's counties. On 23 October De Morgan writes to Hamilton about it.
- **1879:** Alfred Kempe publishes a proof in the American Journal of Mathematics.
- **1890:** Percy Heawood finds the flaw, and proves that five colours always suffice.
- **1976:** Kenneth Appel and Wolfgang Haken announce a proof checked by computer.
- **1997:** Robertson, Sanders, Seymour and Thomas publish a simpler computer proof.
- **2005:** Georges Gonthier completes a proof checked line by line in the Coq proof assistant.

## The idea, simply

In 1852 a young man colouring a map of England noticed he never needed more than four colours, as long as neighbouring counties got different ones. He wondered whether four is always enough, for any map at all. It took 124 years, and a computer, to prove that it is.

Some maps can be done with three colours, and some cannot, however clever you are. Three colours fail when a region is wrapped in a ring of an odd number of neighbours: the ring has to take turns between two colours, and an odd ring cannot take turns all the way round. Five colours are always enough, by a trick that swaps two colours along a chain of regions to free up a colour where you need it.

The proof for four works like a checklist. First show that every map must contain at least one of the trouble spots on a list. Then show that each trouble spot on the list can always be coloured. The list had nearly two thousand entries, so a computer did the checking.

## The idea, properly

**The rule.** Two regions are neighbours when they share a stretch of border. Regions that meet only at a single point are not neighbours. Utah, Colorado, Arizona and New Mexico meet at a single point; if corners counted, a pie cut into eight slices would need eight colours, and there would be no limit at all.

**Maps are graphs.** Put a dot in every region and draw a line between two dots when their regions share a border. Colouring the map becomes colouring the dots so that no line joins two dots of the same colour. Because the map lies flat, its graph can be drawn with no lines crossing; such a graph is called planar. The theorem says every planar graph can be coloured with four colours.

**Four is the least.** Four regions that each touch the other three need four colours, so no rule with fewer could be true. Five regions that all touch each other cannot be drawn on flat paper, but that alone does not prove the theorem: a map can need many colours without any five regions all touching.

**The odd ring.** A middle region surrounded by a ring of five takes one colour. The ring must share the other two and alternate. Going round a ring of five, the fifth region meets the first, so a fourth colour is needed.

**Five colours always suffice.** Euler's formula, linking the numbers of regions, borders and corners, shows every flat map has some region with at most five neighbours. Set it aside, colour the rest, and put it back. If its neighbours use all five colours, pick two non-adjacent neighbours, say rose and sage. A Kempe chain is every region reachable from the rose neighbour stepping only on rose and sage regions. Swapping rose and sage along it never creates a clash. If the chain never reaches the sage neighbour, the swap frees rose. If it does, the chain and the middle region make a closed loop that shuts the ochre neighbour away from the blue one, so swapping the ochre and blue chain frees ochre. This is Heawood's 1890 argument. Kempe had made two swaps at once for four colours; the chains can tangle, and Heawood drew a map where the second swap brings a clash back.

**The computer proof.** Peeling off regions with at most five neighbours and putting them back shows six colours always do; the chain trick gets this to five. For four, an unavoidable set is a list of patterns such that every map contains at least one. A pattern is reducible if any colouring of the rest of the map can be adjusted to cover it. If every pattern in an unavoidable set is reducible, no map needs five colours. Appel and Haken built an unavoidable set by a method called discharging: 1,936 patterns in 1976 and 1,482 in their later corrected version. A computer checked each for reducibility in roughly 1,200 hours of machine time.

**Can you trust it?** Some mathematicians felt that a proof no person could check by hand was a different kind of proof. The philosopher Thomas Tymoczko argued in 1979 that accepting it changed what "proof" means. Small errors were later found in the hand-checked part and repaired. In 1997 a simpler proof used 633 patterns, still checked by computer, and gave a fast method for finding a four-colouring. In 2005 Gonthier, with Benjamin Werner, finished a proof in Coq, where every step is verified by a small program that is itself easy to inspect.

**Other surfaces.** On a doughnut shape, a torus, seven regions can all touch each other, so seven colours can be needed, and seven always suffice. Heawood's 1890 formula for surfaces with holes was proved correct for every one of them in 1968. The odd one out is the Klein bottle, a one-sided surface: the formula says seven there, but six colours always do.

### Key numbers

- **4:** colours that always suffice for a flat map. Some maps need all four.
- **124 years:** from Guthrie's question in 1852 to the 1976 proof.
- **5:** colours that Heawood proved always suffice, in 1890.
- **1,936 and 1,482:** patterns in Appel and Haken's 1976 proof and their corrected version.
- **About 1,200 hours:** machine time for the reducibility checks.
- **633:** patterns in the 1997 proof.
- **7:** colours that can be needed, and always suffice, on a doughnut.

## What you can try in the game

**Chapter 0, Origins.** A map on a desk and the story from Guthrie in 1852 to Gonthier in 2005.

**Chapter 1, Colour a map.** Pick a colour and tap regions. Turn on Only 3 colours and try The Ring. Press Is 3 enough? to let the game try every colouring, or Show a solution.

**Chapter 2, Maps are graphs.** Drag the slider from map to graph. Try Four corners and Four neighbours to see why corners do not count and why four is the least.

**Chapter 3, Why not three, why not five.** Grow or shrink the odd ring and try 3 colours. Then step through Kempe chains, case 1 and case 2.

**Chapter 4, The computer proof.** Peel and put back, read The checklist, and see seven regions touch On a doughnut.

**Chapter 5, What it means.** Draw another map and try 3 colours again.

## Common mistakes

- **"Regions touching at a corner are neighbours."** Only a shared stretch of border counts. Otherwise there would be no limit at all.
- **"If no five regions all touch each other, four colours must be enough."** A map can need many colours without any five regions all touching. That fact alone does not prove the theorem.
- **"Kempe proved it in 1879."** His proof was accepted for eleven years until Heawood found a gap in 1890. What survived proved five colours.
- **"The theorem works on any surface."** On a doughnut, seven colours can be needed.
- **"Since four always works, checking three is easy."** Deciding whether a map can be done with three colours is one of the classic hard problems: no fast method is known.
- **"Real political maps always need only four."** Exclaves, parts of a county cut off from the rest that must share its colour, can force more than four.

## What we don't know or simplified

- Every region in the game is one connected piece. Exclaves can force more than four colours.
- The maps are built by splitting an island around scattered points. Real borders are messier, which changes nothing about the rule.
- "Is 3 enough?" tries every colouring with early pruning. That works for a few dozen regions and gets slow for big maps.
- Chapter 4 explains the idea of the proof, not the proof. Its patterns are illustrations, not the real patterns from the proof.
- Counts of patterns differ between versions of the proof.
- Whether a computer-checked proof is a different kind of proof is a question people have argued over; the game reports the debate without settling it.

## Sources

- K. Appel and W. Haken, "Every planar map is four colorable. Part I: Discharging", Illinois Journal of Mathematics 21 (1977). Part II, "Reducibility", with J. Koch, in the same volume.
- P. J. Heawood, "Map-colour theorem", Quarterly Journal of Pure and Applied Mathematics 24 (1890).
- A. B. Kempe, "On the geographical problem of the four colours", American Journal of Mathematics 2 (1879).
- N. Robertson, D. Sanders, P. Seymour and R. Thomas, "The four-colour theorem", Journal of Combinatorial Theory, Series B 70 (1997).
- G. Gonthier, "Formal proof: the four-color theorem", Notices of the AMS 55 (2008).
- R. Wilson, Four Colors Suffice: How the Map Problem Was Solved, Princeton University Press (2002).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Francis Guthrie colouring England's counties in 1852. Explain the simple version (neighbours never match) before the advanced one (Kempe chains, the computer checklist). Use the key numbers: 124 years, 1,936 patterns, 1,200 hours, 7 on a doughnut. Correct the mistakes, especially about corners. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, Colour a map.
