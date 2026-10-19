# The Light Clock

## Episode facts

- **Game:** The Light Clock, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/UM2vrbuPSeJQrvUowJuarC
- **One-line idea:** Build a clock out of light, set it moving, and watch time stretch. This is time dilation in special relativity.
- **Chapters:** 0 Origins, 1 A clock made of light, 2 Set it moving, 3 Two twins, 4 It's real, 5 What it means.

## Where the idea came from

In the 1860s, James Clerk Maxwell's equations for electricity and magnetism predicted that light travels at one fixed speed. Fixed relative to what? By Newton's rules, speeds add: rush towards a beam and it should reach you faster. Most physicists assumed light was a wave in an invisible "ether", so Earth's motion through it should show up as an ether wind.

In 1887, Albert Michelson and Edward Morley in Cleveland, Ohio, looked for that wind with a very sensitive instrument and found no sign of it. FitzGerald and Lorentz suggested that moving objects shrink just enough to hide it, and Poincaré also worked on the mathematics.

In 1905, Albert Einstein, then a technical expert at the patent office in Bern, took a bolder step: make the speed of light the same for everyone, as a principle. The price was that time itself depends on motion, an idea debated for years. The light clock the game builds is a later teaching device, not Einstein's own picture.

The timeline the game shows:

- **1860s:** Maxwell's equations fix the speed of light.
- **1887:** Michelson and Morley find no ether wind.
- **1889–1892:** FitzGerald, then Lorentz, propose length contraction.
- **1905:** Einstein, "On the Electrodynamics of Moving Bodies".
- **1971:** Hafele and Keating fly atomic clocks around the world.

## The idea, simply

Long ago, scientists worked out that light always travels at one fixed speed. That seemed to break the usual rule that speeds add up. The way out turned out to be that time itself runs differently for things that move.

Picture two mirrors facing each other, with a flash of light bouncing between them. Each trip up and back is one tick. Light always moves at the same speed, so every tick takes exactly the same time. Now put the light clock on a fast train. Seen from the platform, the light has to zig-zag to keep up with the moving mirrors, so each trip is longer. Light cannot speed up to make up for it, so the moving clock ticks more slowly.

One twin stays home while the other flies to a nearby star and back, very fast. When they meet again, the traveller really is younger. This is not just an idea on paper: tiny particles made high in the sky reach the ground because their clocks run slow, and navigation satellite clocks are adjusted so your map stays right. At everyday speeds the stretch is far too small to notice. But it is real, and it has been measured.

## The idea, properly

**The light clock.** Two mirrors face each other and a pulse of light bounces between them. Each trip up and back is one tick. Light always travels at the same speed, c, about 300,000 km every second, so every tick lasts exactly as long as the last.

**One right triangle.** A second, identical clock rides past on a train. From the platform, its light has to chase the moving mirror, so it travels along a slant. A slant is longer, and light is no faster for you, so each tick takes longer. Half a tick on the resting clock takes t₀, and the mirror gap is d = c·t₀. From the platform, half a tick of the moving clock takes t. In that time the light goes ct along the slant while the clock slides vt. Pythagoras gives (ct)² = (vt)² + (ct₀)². Solve for t: t = t₀ / √(1 − v²/c²) = γ·t₀. At 0.6c, γ is 1.25. γ stays close to 1 until you get near light speed, then climbs without limit.

Every kind of clock slows by this same γ, including atoms and heartbeats. If one kind didn't, a rider could compare two clocks and tell they were moving, and relativity says no experiment can do that. The rider sees your clock run slow by the same amount. Both views are correct, because they disagree about which distant events happen "at the same time".

**Two twins.** One twin stays on Earth. The other flies to Proxima Centauri, 4.24 light-years away, turns around at once and flies straight back. At the game's default cruising speed of 0.8c, the Earth twin ages 10.6 years and the traveller about 6.36 years, so the traveller returns about 4.24 years younger. During the cruise, each twin sees the other's clock run slow. What breaks the tie is that only the traveller changes frames. Her idea of "now on Earth" belongs to her frame, and at the turnaround it swings. Acceleration is not the cause: the turn could be as short as you like and the result would not change. The age difference comes from the shape of the two paths through spacetime: the bent path holds less time.

**Muons.** Cosmic rays hit the top of the air and make muons, about 15 km up. A muon at rest lives about 2.2 microseconds on average before it decays. At 0.995c, without time dilation it would travel only about 0.66 km on average, and almost none would reach the ground. With dilation, γ is about 10, the average distance is about 6.6 km, and about 1 in 10 arrive. Detectors on the ground do catch plenty of muons. Bruno Rossi and David Hall counted them at different altitudes in 1941 and found the decay slowed by the amount relativity predicts.

**GPS.** GPS satellites orbit about 20,200 km up at about 3.9 km/s. In the game's simple estimate, their speed makes their clocks lose about 7.2 microseconds a day, while sitting higher up, where gravity is weaker, makes them gain about 45.7. Net: about +38.5 microseconds a day. Light travels about 12 km in that time, so without the correction positions would drift by kilometres within a day. The clocks are set to run slightly slow before launch to cancel the gain.

### Key numbers

- **About 300,000 km per second:** the speed of light, c.
- **γ = 1/√(1 − v²/c²):** how much a moving clock slows; 1.25 at 0.6c, about 10 at 0.995c.
- **4.24 light-years:** the distance to Proxima Centauri.
- **10.6 and about 6.36 years:** the twins' ages on the trip at 0.8c.
- **15 km and 2.2 microseconds:** where muons are made and how long they live at rest.
- **20,200 km and 3.9 km/s:** the GPS orbit.
- **−7.2, +45.7 and +38.5 microseconds a day:** the GPS clocks' drift from speed, from gravity, and net.

## What you can try in the game

**Chapter 0, Origins.** Follow the timeline from Maxwell to Hafele and Keating's flying clocks.

**Chapter 1, A clock made of light.** Watch the pulse bounce between the mirrors and count the ticks.

**Chapter 2, Set it moving.** Set the speed of the moving clock from 0 to 0.99c and compare its ticks with the resting clock's, with the right triangle drawn beside it.

**Chapter 3, Two twins.** Set the cruising speed from 0.4c to 0.99c, replay the trip on the spacetime diagram, and turn on "Show the traveller's 'now'" to see it swing at the turnaround.

**Chapter 4, It's real.** Set the muon speed from 0.9c to 0.999c and compare how many reach the ground with and without dilation, then read the GPS clock drift.

**Chapter 5, What it means.** A summary of the four main points.

## Common mistakes

- **"Speeds always add, so light should be faster if you run towards it."** Light's speed is the same for everyone. That is the principle Einstein adopted in 1905.
- **"Only light clocks slow down."** Every kind of clock slows by the same γ, including atoms and heartbeats.
- **"If each sees the other's clock slow, one of them must be wrong."** Both views are correct; they disagree about which distant events happen at the same time.
- **"Acceleration makes the travelling twin younger."** The turn could be as short as you like. The difference comes from the shape of the two paths through spacetime.
- **"It's only theory."** Muons reaching the ground and GPS clock corrections are measured effects.
- **"GPS clocks drift only because of speed."** Speed makes them lose time, but weaker gravity higher up makes them gain more. That gravity part is general relativity.

## What we don't know or simplified

- The game covers special relativity: flat spacetime, no gravity, and constant speeds except the twin's instant turnaround.
- The light clock is an idealised thought experiment. Real atomic clocks work differently but slow by the same factor.
- Gravity also changes clock rates. That is general relativity, which only appears in the GPS numbers.
- The twins' speed-up, turn and slow-down are treated as instant, and their ages count only the time of the trip.
- Every muon starts at 15 km and moves at exactly the set speed. Real muons are made at many heights and speeds.
- The GPS estimate ignores Earth's rotation and the slight shape of the orbit.
- The animations run hugely slowed down so you can watch the light.

## Sources

- J. C. Maxwell, "A Dynamical Theory of the Electromagnetic Field", Philosophical Transactions of the Royal Society (1865).
- A. A. Michelson & E. W. Morley, "On the Relative Motion of the Earth and the Luminiferous Ether", American Journal of Science (1887).
- A. Einstein, "On the Electrodynamics of Moving Bodies", Annalen der Physik (1905).
- B. Rossi & D. B. Hall, "Variation of the Rate of Decay of Mesotrons with Momentum", Physical Review (1941).
- J. C. Hafele & R. E. Keating, "Around-the-World Atomic Clocks", Science (1972). Atomic clocks flown on airliners.
- N. Ashby, "Relativity in the Global Positioning System", Living Reviews in Relativity (2003).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Michelson and Morley's 1887 search for the ether wind and Einstein's 1905 paper. Explain the simple version (a moving light clock ticks slower) before the advanced one (γ from one right triangle, the twins). Use the key numbers: γ = 1.25 at 0.6c, 4.24 light-years, 2.2 microseconds, 38.5 μs a day. Correct the mistakes. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Two twins.
