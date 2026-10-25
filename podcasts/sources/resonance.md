# Push at the Right Time

## Episode facts

- **Game:** Push at the Right Time, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/VFkobcXn7CCTJtwqJp2Uko
- **One-line idea:** Small pushes, big swings: resonance, and why timing beats strength.
- **Chapters:** 0 Origins, 1 The swing, 2 The response curve, 3 Many oscillators, 4 Using and fighting it, 5 What it means.

## Where the idea came from

In 1638 Galileo Galilei, old and under house arrest, published Two New Sciences. In its first day of dialogue he explains why a plucked string makes a matching string sound. His key fact is that a pendulum swings at its own fixed rate, set by its length. You cannot make it keep a different rhythm.

But that rate can be used. Galileo describes setting a heavy pendulum swinging just by blowing on it, as long as each puff comes in time with its swing. A puff out of time works against it. He also notes that a single bell-ringer, pulling in time, can swing a bell far heavier than they could move in one go. The game paraphrases these descriptions rather than quoting them.

The lesson runs against the idea that a big effect needs a big force. Timing matters as much as strength.

Engineers learned it the hard way. In April 1831 the Broughton Suspension Bridge near Manchester failed as a party of soldiers marched over it in step. The famous 1940 Tacoma Narrows collapse is often blamed on resonance too, but that story is a myth, as the game explains.

The timeline the game shows:

- **1638:** Galileo's Two New Sciences: a heavy pendulum set swinging by timed puffs of breath.
- **1831:** Broughton Suspension Bridge near Manchester falls as soldiers march across in step.
- **1940:** The Tacoma Narrows Bridge twists apart in a steady wind, four months after opening.
- **1938:** Rabi detects nuclear magnetic resonance in beams of molecules.
- **1946:** Bloch and Purcell detect nuclear magnetic resonance in liquids and solids, the basis of MRI.
- **2000:** London's Millennium Bridge sways under walkers and closes two days after opening.
- **2004:** Taipei 101 opens with a 660-tonne steel ball hung near its top to calm sway.

## The idea, simply

Everything that can swing has its own beat. If you give it tiny pushes on that beat, the swings add up and get huge. Push off the beat and your pushes cancel out.

Push a swing just as it starts moving away from you and it goes higher. Push while it is coming back at you and it slows down. Small pushes on the beat beat big pushes off it. Shake a springy thing slowly and it just follows your hand; shake it at its own beat and it swings wildly; shake it too fast and it hardly moves. Friction decides how wild the wild part gets.

Hang lots of swings of different lengths from one bar and jiggle the bar, and only the one whose beat matches starts to swing big. Radios and hospital scanners use this on purpose, to pick out one beat from many. Tall towers and bridges try to stop it, with heavy swinging weights and shock absorbers.

## The idea, properly

**The swing.** The energy a shove adds depends on the speed the seat already has. Shove forward while the seat moves forward and you add a lot. Shove while it comes back toward you and you take energy away. At the very end of a swing, when the seat is still, a shove adds only a little. The game's swing is a pendulum 2.4 m long with a child and seat of 25 kg and gentle air drag. At its own period of about 3.1 s every shove lands at the same point in the swing, so they all add up. A little off, and the shoves drift out of step: some help, some fight. Pushing on every second swing, about 6.2 s, still works, more weakly. Pushing twice as often, about 1.55 s, does not, because every other shove lands while the swing comes back toward you.

**The response curve.** A mass on a spring has natural frequency ω₀ and damping rate γ, and a steady force F cos ωt drives it. Once the start-up wobble has died away, it moves at the drive frequency with amplitude A(ω) = (F/m) / √((ω₀² − ω²)² + (γω)²). The peak sits at ω = √(ω₀² − γ²/2), a touch below ω₀. Its height is about Q times the static stretch, with Q = ω₀/γ. The band where the energy is at least half its peak has a width of about γ for light damping, so a sharper peak means a higher Q. The phase lag climbs from 0°, following your hand, through exactly 90° at ω₀, to nearly 180°, moving against your hand. At 90° the force is in step with the velocity, the best timing for feeding in energy. That is the swing push again.

**Barton's pendulums.** A heavy driver pendulum and eight light ones hang from one rod. The driver rocks the rod and shakes every light pendulum at its own rate. The one with the same length as the driver swings far; the others barely move. Pendulums shorter than the driver swing in step with it, longer ones against it, and the matched one lags by a quarter swing.

**The wine glass.** Tap a glass and it rings at its own note, its rim flexing into an oval and back hundreds of times a second. Far from its note a tone does little. On its note the rim flexes more with every wave of sound, and a tone loud enough, steady enough and exactly on the note can crack it. The game fixes its glass at 660 Hz with Q = 60 so the peak is findable; a real glass rings more sharply.

**Radio.** A coil (L) and a capacitor (C) form a circuit that rings at f = 1/(2π√(LC)). Every station reaches the aerial at once; turning the dial changes C, and only the station on the circuit's frequency builds up a strong signal.

**NMR and MRI.** In a strong magnet, hydrogen nuclei wobble, or precess, at about 42.58 MHz per tesla. A radio pulse at exactly that frequency tips them over; a pulse at any other frequency does almost nothing. Felix Bloch and Edward Purcell measured this in ordinary matter in 1946. In MRI the field varies across the body, so each place answers at its own frequency and an image can be built.

**Instruments.** A string or an air column resonates at a set of frequencies, and the body of a guitar or violin resonates with it to push more air.

**Fighting it.** Taipei 101 hangs a steel ball of about 660 tonnes near its top, tuned to the tower's own sway, so when wind rocks the tower the ball swings the opposite way and dampers soak up the energy. London's Millennium Bridge opened on 10 June 2000 and swayed sideways as walkers changed their steps to the sway, and some fell into step with it (how much that matters is still debated); it closed two days later and reopened in 2002 with dampers. After Broughton the British Army told troops to break step on bridges, which spreads the pushes out so they do not add up.

**Tacoma Narrows.** The bridge collapsed on 7 November 1940 in a steady wind of about 40 mph (64 km/h). The wind was not gusting at the bridge's frequency. The deck's twisting motion fed itself energy from the steady wind faster than damping could remove it: aeroelastic flutter, a self-excited instability. K. Y. Billah and R. H. Scanlan set this out for physics teachers in 1991.

### Key numbers

- **About 3.1 s:** the game swing's own period; 6.2 s still works, 1.55 s does not.
- **90°:** the phase lag at the natural frequency, the best timing for pushing.
- **Q = ω₀/γ:** how tall and sharp the peak is.
- **660 Hz and Q = 60:** the game's illustrative wine glass.
- **42.58 MHz per tesla:** the precession rate of hydrogen nuclei.
- **660 tonnes:** the steel ball in Taipei 101.
- **About 40 mph:** the steady wind at Tacoma Narrows.

## What you can try in the game

**Chapter 1, The swing.** Tap the swing, press Push or the space bar, and watch bars show the energy each push added. Switch on Auto-push and change its period around 3.1 s, then try 6.2 s and 1.55 s.

**Chapter 2, The response curve.** Slide the drive frequency and the damping, or press Go to the peak. Watch the peak grow taller and narrower as damping falls, and the phase lag pass 90°.

**Chapter 3, Many oscillators.** On Pendulums, change the driver length and see a different light pendulum wake up. On Wine glass, slide the tone, change the loudness, hear the tone, and try to crack the glass. Press New glass to start again.

**Chapter 4, Using and fighting it.** Five tabs: tune a radio's capacitor; set an MRI magnet's strength and send a radio pulse; see the 1st, 2nd and 3rd resonances of an instrument; switch a tower's damper on and off; and watch a footbridge.

**Chapter 5, What it means.** The four lessons.

## Common mistakes

- **"A big effect needs a big force."** Timing matters as much as strength. Small pushes on the beat add up.
- **"Pushing more often is always better."** Pushing twice as often as the swing's beat fails, because every other shove lands as the swing comes back.
- **"The peak is exactly at the natural frequency."** It sits a touch below, at √(ω₀² − γ²/2). The phase lag is exactly 90° at ω₀.
- **"Tacoma Narrows fell because wind gusts matched its frequency."** The wind was steady. It was aeroelastic flutter, a self-excited instability, not resonance.
- **"Any loud sound can break a glass."** It takes a very loud, pure tone held exactly on the glass's note, usually from an amplifier. Do not try it with your ears unprotected.
- **"Broughton fell only because of marching."** The investigation also pointed to a faulty bolt or chain; marching in step was the trigger on a weak structure.

## What we don't know or simplified

- Every oscillator in the game is linear except the swing, which uses the full pendulum equation. Damping is a simple drag proportional to speed.
- Real children pump their legs, and big swings run slightly slower.
- The wine glass, damper size and footbridge are illustrations with chosen numbers. The damper is 5% of the building's mass, more than a real one.
- Accounts of the Broughton date and numbers vary a little.
- All simulations use fixed time steps and no randomness.

## Sources

- G. Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze, Leiden, 1638, First Day. English: Dialogues Concerning Two New Sciences, trans. H. Crew and A. de Salvio, 1914.
- K. Y. Billah and R. H. Scanlan, "Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks", American Journal of Physics 59 (1991).
- I. I. Rabi, J. R. Zacharias, S. Millman and P. Kusch, "A New Method of Measuring Nuclear Magnetic Moment", Physical Review 53, 318 (1938).
- F. Bloch, W. W. Hansen and M. Packard, "Nuclear Induction", Physical Review 69 (1946); E. M. Purcell, H. C. Torrey and R. V. Pound, "Resonance Absorption by Nuclear Magnetic Moments in a Solid", Physical Review 69 (1946).
- P. C. Lauterbur, "Image Formation by Induced Local Interactions", Nature 242 (1973).
- P. Dallard et al., "The London Millennium Footbridge", The Structural Engineer 79 (2001).
- J. H. G. Macdonald, "Lateral excitation of bridges by balancing pedestrians", Proc. R. Soc. A 465 (2009).
- I. Belykh, R. Jeter, V. Belykh, "Foot force models of crowd dynamics on a wobbly bridge", Science Advances 3 (2017).
- J. P. Den Hartog, Mechanical Vibrations, 4th ed., 1956.
- A. P. French, Vibrations and Waves, 1971.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Galileo's 1638 pendulum set swinging by timed puffs of breath. Explain the simple version (push on the beat) before the advanced one (the response curve, Q, 90° lag). Use the key numbers: 3.1 s, 90°, Q = ω₀/γ, 660 tonnes. Correct the mistakes, especially the Tacoma Narrows myth. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, The swing.
