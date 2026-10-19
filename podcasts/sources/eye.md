# The Eye, Step by Step

## Episode facts

- **Game:** The Eye, Step by Step, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/HcN4ie1WBNn1c72J3MdpLU
- **One-line idea:** How a complex eye can evolve through small improvements.
- **Chapters:** 0 Origins, 1 Light patch, 2 Cup to pinhole, 3 Adding a lens, 4 Many eyes, 5 What it means.

## Where the idea came from

In 1802 the English clergyman William Paley published Natural Theology. It opens with a walk across a heath: you find a watch, see that its parts fit together to tell the time, and conclude it had a maker. Paley then turned to the eye, saying there is "precisely the same proof that the eye was made for vision, as there is that the telescope was made for assisting it." Most naturalists of his day agreed that organs fitted this well had been designed.

In 1859 Charles Darwin's On the Origin of Species took on the eye directly. In the chapter "Difficulties on Theory" he wrote that its formation by natural selection "seems, I freely confess, absurd in the highest possible degree." He then argued that if living animals show a series of eyes from simple to complex, each useful to its owner, and if eyes vary and the variations are inherited, the difficulty is not real.

Darwin gave no numbers. In 1994 Dan-Eric Nilsson and Susanne Pelger, at Lund University, built a model eye and counted the small steps from a flat patch to a focused camera eye. The game retraces their path.

The timeline the game shows:

- **1802:** William Paley's Natural Theology compares the eye with a telescope as evidence of design.
- **1859:** Darwin's On the Origin of Species argues a series of useful steps could build an eye.
- **1977:** Salvini-Plawen and Mayr argue that eyes arose independently at least 40 times.
- **1994:** Nilsson and Pelger estimate under 364,000 generations from light patch to camera eye.
- **1995:** Halder, Callaerts and Gehring grow extra eyes on flies by switching on the gene eyeless, the fly's Pax6.

## The idea, simply

Long ago, people said an eye is so clever it must have been designed, like a watch. Darwin replied that an eye could be built slowly, one small useful change at a time. Much later, two scientists counted how many small changes it would take.

A flat patch of light-sensing cells can tell when it gets darker, like closing your eyes and noticing a cloud, but it cannot tell where the shadow came from. Sink the patch into a cup and each cell sees only a slice of the sky, so the eye learns where things are. Make the cup's opening small, like a pinhole camera, and the picture gets sharper, but a small hole lets in little light, so the picture turns grainy. A lens bends light so that a wide opening still makes a sharp picture.

Each of these steps is a little better than the one before, and animals alive today use every one of them. Different animals found different ways to see, yet many use some of the same old genes to start building an eye.

## The idea, properly

**The light patch.** The patch is a row of receptor cells on a flat surface, and each collects light from the whole sky above it. When a fish swims overhead, every cell dims together. A shadow crossing left to right produces the same signal, in the same order, as one crossing right to left, so guesses about direction hover near 50%. Bend the patch into a slight dip and the cells on one side are shaded by the rim from part of the sky, so the two halves dim at different times. That small bend is the start of direction sensing. The game measures acuity as how many separate directions the patch can tell apart across the sky: 180° divided by its blur angle.

**Cup to pinhole.** A cell at the bottom of a cup sees only the directions that pass through the opening. The deeper the cup, the narrower that cone. Light from one direction lands on a patch of the retina as wide as the opening, so the blur angle is about opening ÷ depth; exactly, blur = 2·atan(A / 2d). The light let in goes with the area of the opening, so it falls with A²: half the opening, a quarter of the light. Fewer light particles means a noisier image, and in real eyes diffraction also smears a tiny hole. The game's "usable blur" adds a noise term, 0.005 / A, to the geometry, so there is a best pinhole size. In this toy, usable blur goes from 180° for a flat patch to about 3° for the best pinhole. Living examples: the limpet's eye is an open cup; the Nautilus eye is a deep pinhole open to the sea, with no lens.

**Adding a lens.** A lens escapes the trade-off. With lens power P, a thin-lens version of the blur rule is blur = 2·atan(A·|P − 1/d| / 2). With P = 1/d the geometric blur vanishes, so the opening can widen, the image stays sharp, and the noise drops. Real eyes use a graded-index lens, denser in the middle, which bends light strongly without the blur of a simple glass bead.

**The walk.** Starting from an almost flat patch, the model tries every 1% change, to depth, opening or lens strength, up or down, and keeps the one that most improves usable acuity. Anything that does not help is rejected, so acuity can only go up. In this toy, about 1,600 such changes turn a flat patch into a camera eye.

**Nilsson and Pelger, 1994.** Their model eye changed shape in steps of 1%, and they counted 1,829 such steps from a flat patch to a focused camera eye with a graded-index lens. The total change is 1.01^1829 = 80,129,540, about 8.0 × 10^7. They took deliberately cautious values: heritability 0.50, variation 1% and selection intensity 0.01, giving a change of 0.005% per generation. Solving 1.00005^n = 1.01^1829 gives n = 363,992 generations, under 364,000. For small water animals with a generation a year, that is under half a million years. Each stage has a living example: the flatworm's eyespot, the limpet's cup, the Nautilus pinhole, and the camera eyes of octopus and vertebrates, which evolved separately.

**Many eyes.** A compound eye is a dome of small units, each with its own tiny lens, looking in one direction, and its picture is a mosaic. Smaller facets give more pieces, but each facet then blurs more through diffraction, so a compound eye improves only slowly with size. In the toy, a compound eye of radius R with the best facet size has blur √(2λ/R). To match a camera eye, it has to be enormous. In 1977 Luitfried Salvini-Plawen and Ernst Mayr argued from anatomy that eyes arose independently at least 40 times. Yet in 1995 Georg Halder, Patrick Callaerts and Walter Gehring switched on the fly gene eyeless, the fly version of Pax6, in the wrong places and grew extra eyes on legs, wings and antennae. The mouse version of the gene can do the same in flies. Gehring took this as a sign of a shared, ancient genetic switch. Others read it more cautiously: the switch may be shared while the optics were built separately. The game notes that both points can hold at once.

### Key numbers

- **50%:** what you can expect when guessing a shadow's direction with a flat patch.
- **180° to 3°:** usable blur from flat patch to the best pinhole in the toy.
- **A²:** how light scales with the opening; halve it and you get a quarter of the light.
- **1,829:** Nilsson and Pelger's count of 1% steps from patch to camera eye; 1.01^1829 is about 8.0 × 10^7.
- **0.005%:** the cautious change per generation they assumed.
- **363,992:** the generations that gives, under 364,000, or under half a million years at a generation a year.
- **About 1,600:** the steps the game's own walk takes.
- **40+:** independent origins of eyes argued by Salvini-Plawen and Mayr.

## What you can try in the game

**Chapter 1, Light patch.** Choose Patch, Flat or Slight dip. Press New hidden shadow, watch only what the cells report, and guess whether the fish moved left to right or right to left. With a flat patch you stay near 50%; with a slight dip you start to do better.

**Chapter 2, Cup to pinhole.** Drag Cup depth, then shrink the Opening. Watch the blur fall and the image grow grainy as the light drops. Compare the Flat, Cup and Pinhole presets and find the best pinhole size.

**Chapter 3, Adding a lens.** Try it by hand: raise Lens strength to 100% of focus, then widen the opening and see the image stay sharp. Or press Let selection walk and step through it with +1 step, +100 or To the end.

**Chapter 4, Many eyes.** Slide the eye diameter or pick Fly-sized, Octopus-ish or Human-sized, and compare how sharp a compound eye and a camera eye of the same size can be.

**Chapter 5, What it means.** A summary of the path from patch to lens, with the small print.

## Common mistakes

- **"Half an eye is useless."** Each step in the game improves acuity: a dip senses direction, a cup and pinhole make an image, a lens makes it bright and sharp.
- **"Darwin said the eye couldn't evolve."** He called it seemingly "absurd in the highest possible degree", then argued the difficulty is not real.
- **"A smaller pinhole is always sharper."** Geometry gets sharper, but light falls with A², and noise and diffraction blur the image, so there is a best size.
- **"Eyes evolved once."** Salvini-Plawen and Mayr argued at least 40 independent origins. Octopus and vertebrate camera eyes evolved separately.
- **"Shared Pax6 settles whether eyes have one origin."** Gehring read it as a shared ancient switch; others say the switch may be shared while the optics were built separately. Both can hold at once.
- **"The game's 1,600 steps confirm Nilsson and Pelger's 1,829."** The closeness says nothing deep; it depends on the starting depth and the limits chosen.

## What we don't know or simplified

- The model is a toy: a 2D cross-section with a flat retina, one blur number for the whole image, and a single made-up noise constant (0.005) standing in for photon noise and diffraction.
- The walk takes the best 1% change each time. Real populations vary at random and many changes fail.
- Nilsson and Pelger modelled geometry and optics, not genes or development. Their time estimate assumes a heritable variation always exists in the right direction.
- The compound-eye sizes come from a simple diffraction formula and ignore real eyes' high-resolution zones.

## Sources

- William Paley, Natural Theology; or, Evidences of the Existence and Attributes of the Deity (1802), chapter III.
- Charles Darwin, On the Origin of Species (1859), chapter VI, "Difficulties on Theory", section on organs of extreme perfection, pp. 186–187.
- D.-E. Nilsson and S. Pelger, "A pessimistic estimate of the time required for an eye to evolve", Proceedings of the Royal Society of London B 256: 53–58 (1994). doi:10.1098/rspb.1994.0048
- L. v. Salvini-Plawen and E. Mayr, "On the evolution of photoreceptors and eyes", Evolutionary Biology 10: 207–263 (1977).
- G. Halder, P. Callaerts and W. J. Gehring, "Induction of ectopic eyes by targeted expression of the eyeless gene in Drosophila", Science 267: 1788–1792 (1995).
- M. F. Land and D.-E. Nilsson, Animal Eyes (Oxford University Press, 2002).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Paley's watch on the heath and Darwin's 1859 reply. Explain the simple version (patch, cup, pinhole, lens, each a bit better) before the advanced one (Nilsson and Pelger's count). Use the key numbers: 50%, 1,829 steps, under 364,000 generations, 40+ origins. Correct the mistakes, especially that half an eye is useless. Give no verdicts on open questions like Pax6. Close by inviting listeners to open the game and try chapter 3, Adding a lens.
