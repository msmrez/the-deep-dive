# Two Slits

## Episode facts

- **Game:** Two Slits, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/LjPjq3DnxRxHLFkeHZDcuh
- **One-line idea:** Fire particles one at a time at two slits, watch stripes appear, then find out what makes them go away.
- **Chapters:** 0 Origins, 1 Marbles, 2 Waves, 3 One at a time, 4 Which way?, 5 What it means.

## Where the idea came from

London, 1803. Thomas Young, a physician who studied how the eye and ear work, put a question to the Royal Society: is light a stream of tiny particles, as followers of Isaac Newton held, or a wave, like sound?

He let a thin beam of sunlight into a dark room and split it with a narrow card. In the shadow he saw bright and dark fringes. When he blocked the light on one side of the card, the fringes vanished. Two parts of the beam were adding and cancelling, as waves do.

Many readers resisted. Newton's authority was huge, and Henry Brougham attacked Young's papers in the Edinburgh Review. In 1819 Augustin Fresnel's wave theory of diffraction won the French Academy's prize. In the twentieth century the same stripes turned up with matter. In 1927 Clinton Davisson and Lester Germer saw electrons diffract like waves. In 1965 Richard Feynman's lectures put two slits at the heart of quantum theory. In 1989 Akira Tonomura's team watched single electrons build fringes.

The timeline the game shows:

- **1803:** Young's Bakerian Lecture on interference, published 1804.
- **1819:** Augustin Fresnel's wave theory of diffraction wins the French Academy's prize.
- **1927:** Davisson and Germer see electrons diffract like waves.
- **1965:** Feynman's lectures put two slits at the heart of quantum theory.
- **1989:** Tonomura's team watches single electrons build fringes.

## The idea, simply

Throw marbles at a wall with two gaps. Each marble goes through one gap, so behind the wall you get two piles, one for each gap. Close a gap and its pile simply goes away.

Now send water ripples at the two gaps. Ripples spread out from both gaps and overlap. Where two bumps meet they make a bigger bump, and where a bump meets a dip they cancel, so you get stripes. Long ago this showed that light acts like a wave.

Now send tiny electrons one by one. Each lands as a single dot, like a marble, and you can't say where the next one will land. But after many dots, stripes appear, just like with waves.

Finally, add a gadget that records which gap each electron went through. As soon as that record exists, the stripes go away, even if nobody ever looks at it. A blurry record only makes the stripes fainter.

## The idea, properly

**Marbles add probabilities.** Each marble goes through one slit or the other. With both slits open, the pile you get is the top-slit pile plus the bottom-slit pile: P_both = P_top + P_bottom. Close one slit and its pile disappears while the other stays exactly as it was.

**Waves add heights.** Each slit becomes a new source of circular waves. Where a crest from one slit meets a crest from the other, they add into a bright band. Where a crest meets a trough, they cancel into a dark band. What decides it is the path difference: how much farther a point on the screen is from one slit than from the other. Bright where it is a whole number of wavelengths, 0, 1λ, 2λ and so on. Dark where it is a half number, ½λ, 1½λ and so on. The fringe spacing is roughly λL/d, where λ is the wavelength, L the distance to the screen and d the slit separation. That is the small-angle rule; it drifts from the exact value when the fringes sit at wide angles.

**Electrons add amplitudes.** Each electron lands as a single dot at a single place, and where it lands you cannot predict. The odds come from adding two amplitudes, one for each slit. Think of each amplitude as an arrow. Join the arrows head to tail; the chance of landing is the squared length of the total arrow, |ψ1 + ψ2|². Where the arrows point opposite ways they cancel, and almost no electrons arrive, even though each slit alone would send some there. So electrons arrive like marbles, but their odds follow the wave rule: add amplitudes, then square.

**The real thing.** In 1989 Tonomura's team at Hitachi recorded single electrons arriving one by one and building up fringes. They used an electron biprism, a thin charged wire that splits the electron wave in two and does the job of two slits.

**Which way?** Put a detector at the slits that records which slit each electron passed. The detector ends up in one state for the top route and a different state for the bottom route. Now the electron and the detector are entangled: they share a record. With a perfect record the fringes vanish and you get |ψ1|² + |ψ2|². With a fuzzy record the fringes only fade. Berthold-Georg Englert showed in 1996 that fringe visibility V and which-path information D trade off: V² + D² ≤ 1. An ideal detector sits on the circle; a noisy source pushes you inside it.

What removes the fringes is that the which-path record exists somewhere. Nobody has to read it. A stray photon or an air molecule that bumps the electron can carry the same record. Fringes need the two routes to end in the same final state, so their amplitudes can add. A which-path record removes the cross term between the two amplitudes.

**What happens in between.** This is still argued over. The Copenhagen view, the many-worlds view and pilot-wave theory all predict the same dots and the same fringes. The game shows the predictions and does not pick one.

Light, electrons, neutrons, atoms and even large molecules have all shown this pattern. Feynman called the experiment one that "has in it the heart of quantum mechanics".

### Key numbers

- **P_both = P_top + P_bottom:** the marble rule.
- **0, 1λ, 2λ and ½λ, 1½λ:** path differences for bright and dark bands.
- **λL/d:** the approximate fringe spacing; L = 400 mm in the game's toy ripple tank.
- **|ψ1 + ψ2|²:** the electron rule, add amplitudes then square.
- **V² + D² ≤ 1:** Englert's 1996 trade-off between fringe visibility and which-path information.
- **1803, 1927, 1989:** Young's fringes, electron diffraction, single electrons building fringes.

## What you can try in the game

**Chapter 0, Origins.** An illustrated scene of a beam of light in a dark room, and the timeline from Young to Tonomura.

**Chapter 1, Marbles.** Fire marbles with both slits open, top only or bottom only, and watch two piles build, one per slit.

**Chapter 2, Waves.** Change the wavelength and slit separation, then drag along the screen or use the probe slider to read the path difference. Compare the λL/d estimate with the exact spacing.

**Chapter 3, One at a time.** Fire electrons one by one and watch fringes emerge from random-looking dots. Switch the rule between Add amplitudes and Add probabilities, show the predicted curves, and look at the arrows at any screen position.

**Chapter 4, Which way?** Slide the which-path information D and the source steadiness, and watch fringe visibility V and V² + D² change.

**Chapter 5, What it means.** Marbles, waves and electrons side by side: two piles, stripes, and stripes that vanish when the path is known.

## Common mistakes

- **"Each electron goes through one slit, like a marble."** Its odds come from adding amplitudes for both slits. The theory gives no path, so none is drawn.
- **"The stripes come from many electrons bumping into each other."** Electrons are fired one at a time, with plenty of space between them, and the stripes still build up.
- **"Someone has to look for the stripes to vanish."** What matters is that the which-path record exists. Nobody has to read it.
- **"Any measurement destroys the pattern completely."** A fuzzy record only fades the fringes, with V² + D² ≤ 1.
- **"Physicists agree on what really happens in between."** The Copenhagen, many-worlds and pilot-wave views all predict the same results; which is right is still argued.
- **"With one slit closed, electrons behave like marbles."** With slits this narrow, each slit alone spreads electrons widely, so the single-slit patterns overlap into one smooth band.

## What we don't know or simplified

- Chapters 3 to 5 use an idealised far-field (Fraunhofer) model: two-slit interference times a single-slit diffraction envelope, slit width a quarter of the separation. Real setups add blur, finite source size and detector noise.
- Amplitudes are complex numbers. The arrows draw them as a length and a direction; only the angle between the two arrows matters here.
- The game shows probabilities of where dots land. It does not show what the electron "really does" between source and screen. The faint rings are the calculated wave, which no one can see.
- Dots come from a seeded random generator, so a seed always gives the same screen.
- The ripple tank treats each slit as a point source. The marble chapter is a cartoon of classical particles, and the stage is not to scale.
- The Origins scene is an illustration, not a record of Young's apparatus.

## Sources

- T. Young, Bakerian Lecture, "Experiments and calculations relative to physical optics", read 1803, Philosophical Transactions of the Royal Society (1804).
- H. Brougham, unsigned reviews of Young's papers, Edinburgh Review (1803).
- A. Fresnel, prize memoir on the diffraction of light, French Academy of Sciences (1819).
- C. Davisson & L. H. Germer, "Diffraction of electrons by a crystal of nickel", Physical Review 30, 705 (1927).
- R. P. Feynman, R. B. Leighton & M. Sands, The Feynman Lectures on Physics, Vol. III, ch. 1, "Quantum Behavior" (1965).
- A. Tonomura, J. Endo, T. Matsuda, T. Kawasaki & H. Ezawa, "Demonstration of single-electron buildup of an interference pattern", American Journal of Physics 57, 117 (1989).
- B.-G. Englert, "Fringe visibility and which-way information: an inequality", Physical Review Letters 77, 2154 (1996).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Thomas Young's 1803 fringes and the backlash. Explain the simple version (marbles make piles, waves make stripes) before the advanced one (add amplitudes, then square). Use the key numbers: path difference, λL/d, V² + D² ≤ 1, Tonomura's 1989 electrons. Correct the mistakes, especially that someone must look. Give no verdict between interpretations. Close by inviting listeners to open the game and try chapter 4, Which way?
