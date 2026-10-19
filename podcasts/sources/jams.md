# Phantom Jams

## Episode facts

- **Game:** Phantom Jams, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/HpKFMZZD8Kr9kzVJiBLAXX
- **One-line idea:** Traffic can jam with no crash, no roadworks and no junction. Watch a jam appear from nothing and roll backwards.
- **Chapters:** 0 Origins, 1 The ring road, 2 Tap the brakes, 3 Flow and density, 4 Be the smooth driver, 5 What it means.

## Where the idea came from

In 1935 the American engineer Bruce Greenshields published one of the first measured studies of traffic. He photographed a road at fixed time intervals, counted the cars in each frame and worked out their speeds. The more crowded the road, the slower the cars, falling close to a straight line.

In 1955 the mathematicians Michael Lighthill and Gerald Whitham, and in 1956 Paul Richards on his own, treated traffic like a fluid. A change in crowding travels along the road as a wave, and that wave can move backwards while every car in it moves forwards.

Later models built traffic out of single drivers. Kai Nagel and Michael Schreckenberg used cells and four rules in 1992. Martin Treiber and colleagues proposed the Intelligent Driver Model in 2000, the rule the cars in the game follow.

In 2008 Yuki Sugiyama and colleagues tried it with real drivers. 22 cars on a 230 m circle were asked to drive steadily at about 30 km/h. With no crash, junction or hill, a stop-and-go jam formed and travelled backwards round the ring.

The timeline the game shows:

- **1935:** Bruce Greenshields publishes measured speed and density from photographs of a road.
- **1955:** Lighthill and Whitham describe traffic as a kinematic wave.
- **1956:** Paul Richards reaches the same theory on his own.
- **1992:** Nagel and Schreckenberg's cellular automaton makes jams from simple rules.
- **2000:** Treiber, Hennecke and Helbing propose the Intelligent Driver Model.
- **2008:** Sugiyama's team: 22 real cars on a 230 m circle form a jam.

## The idea, simply

Sometimes cars on a busy road slow to a crawl even though nothing is blocking the way. People measured traffic, compared it to flowing water, and finally tested it with real drivers going round a circle. Even there, a jam appeared out of nowhere.

Picture cars on a circular track, all the same distance apart. One driver slows down for just a moment. The car behind brakes a bit more, and the next one a bit more again. With only a few cars the ripple fades away. With lots of cars squeezed onto the road it grows into a jam that crawls backwards round the ring while the cars keep going forwards.

There is a best amount of traffic. When the road is nearly empty, adding cars means more cars get past each hour. Once it gets crowded, cars get in each other's way and fewer get through. And how you drive matters: if you leave a big space in front and hold a steady speed instead of copying every brake, you soak up the stop-and-go like a sponge, and the drivers behind you get a smoother ride.

## The idea, properly

**The ring road.** In the game, 22 cars share a 230 m ring, the size of the 2008 experiment. Every driver follows one rule: speed up toward 54 km/h, keep a safe time gap, and brake when closing in. They start perfectly evenly spaced. Two seconds in, one driver brakes gently for one second. Then nobody does anything unusual again, and still a jam forms.

**Instability.** Above a certain density, even flow is unstable: a small slowdown grows as each driver brakes a little harder than the one ahead. Below it, the ripple fades. In the game's model the threshold is about 21 cars on the ring. Left completely alone, perfectly even traffic stays even forever: the model needs a nudge.

**The jam is a wave.** Cars drive into its back and out of its front, so the jam itself drifts backwards against the traffic. On a chart where time runs left to right and each car leaves a climbing trail, a jam shows up as a red stripe sloping downward.

**Flow and density.** Traffic engineers plot flow, the cars passing a point each hour, against density, the cars on each kilometre. This is the fundamental diagram. On light roads everyone drives near top speed, so more cars means more flow. Flow peaks at the road's capacity. Past it, cars get in each other's way and flow falls. Rings that jam fall below the curve that even traffic would give. Greenshields' idea was that speed falls in a straight line as density rises. In the game the line runs from the model's top speed, 54 km/h, to bumper-to-bumper traffic at about 167 cars per km. In the flow view that straight line becomes a hump.

**The smooth driver.** Ordinary drivers copy every change in front of them. A jam absorber leaves extra room and holds a steady speed, so the gap ahead stretches and shrinks instead of its brakes doing the work. Everyone else keeps a 0.6 s gap; the absorber starts at 1.5 s. Turn the absorber on early and the jam never forms. Turn it on once the jam has formed and it irons out the stop-and-go, though the ring keeps the slow average speed it had settled into. In 2018 Raphael Stern and colleagues reported a field test on a ring track: one automated car, driven to smooth its speed, damped the stop-and-go waves among the human drivers around it. The game's model only echoes the idea.

**The cellular automaton.** Nagel and Schreckenberg's 1992 model cuts the road into cells about 7.5 m long. Every step, each car speeds up by one cell per step, up to 5, slows to fit the gap ahead, slows by one more with probability p, then moves. Set p to 0 with few cars and every car reaches top speed. Raise p and jams start from nothing and drift backwards.

### Key numbers

- **22 cars on 230 m:** the 2008 experiment, driving at about 30 km/h, and the game's ring.
- **54 km/h:** the model's top speed.
- **0.6 s:** the time gap ordinary drivers keep; 4.5 m cars.
- **About 21 cars:** the game model's threshold for jams on the ring.
- **About 167 cars per km:** bumper-to-bumper on Greenshields' line.
- **7.5 m, speed 5, p = 0.20:** cell size, top speed and default slowdown chance in the cellular automaton.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Greenshields' photographs in 1935 to Sugiyama's circle in 2008.

**Chapter 1, The ring road.** Watch 22 evenly spaced cars, one gentle brake two seconds in, and the jam that follows. Speed up time ×3, ×10 or ×30, and read the trail chart beneath the ring.

**Chapter 2, Tap the brakes.** Choose how many cars share the ring, starting from 16, then tap any car to make it brake hard for about a second. Watch the speed spread, the standard deviation of speeds, fade or grow.

**Chapter 3, Flow and density.** Each dot is one ring, run for five minutes after a gentle tap, then averaged over five more. Switch between flow and speed views, and show Greenshields' straight line.

**Chapter 4, Be the smooth driver.** Drive the green car as a jam absorber: set the time gap you keep and hold a steady speed, and watch the others' speed spread and the hardest braking. Or switch to the cellular automaton, set the chance of a random slowdown p and the number of cars on 100 cells, and try the free-flow test with p = 0 and 12 cars.

**Chapter 5, What it means.** Four short lessons: a jam can need no cause, the jam is a wave, flow peaks at capacity, and how you follow matters.

## Common mistakes

- **"Every jam has a cause up ahead."** A jam can need no cause. Above a certain density, one small slowdown is enough.
- **"A jam is a place where cars are stuck."** The jam is a wave. Cars drive into its back and out of its front, and the jam drifts backwards.
- **"More cars on the road always means more cars get through."** Only up to capacity. Past it, flow falls.
- **"Leaving a big gap just lets others cut in and slows everyone."** In the game's single-lane ring, a driver who leaves room and holds a steady speed damps the wave for everyone behind.
- **"The game's numbers describe my motorway."** The threshold and chart numbers belong to the model and predict nothing about any real road.

## What we don't know or simplified

- One lane, no overtaking, and identical drivers who react instantly and never err, except for the taps and random slowdowns you add.
- The driver rule's settings (54 km/h top speed, 0.6 s gap, 4.5 m cars) were picked so jams form on a 230 m ring with 22 cars, as in the experiment.
- The threshold of about 21 cars and the numbers on the charts belong to the model.
- The jam absorber is a simple rule of the game's own, inspired by published controllers.
- Each cellular automaton run uses a fixed random seed, so the same settings replay the same way.
- The Origins scene is a drawing, not a copy of any real photo.

## Sources

- B. D. Greenshields, "A study of traffic capacity", Highway Research Board Proceedings 14 (1935).
- M. J. Lighthill, G. B. Whitham, "On kinematic waves II. A theory of traffic flow on long crowded roads", Proceedings of the Royal Society A 229 (1955).
- P. I. Richards, "Shock waves on the highway", Operations Research 4 (1956).
- K. Nagel, M. Schreckenberg, "A cellular automaton model for freeway traffic", Journal de Physique I 2 (1992).
- M. Treiber, A. Hennecke, D. Helbing, "Congested traffic states in empirical observations and microscopic simulations", Physical Review E 62 (2000).
- Y. Sugiyama et al., "Traffic jams without bottlenecks: experimental evidence for the physical mechanism of the formation of a jam", New Journal of Physics 10 (2008).
- R. E. Stern et al., "Dissipation of stop-and-go waves via control of autonomous vehicles: field experiments", Transportation Research Part C 89 (2018).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Sugiyama's 2008 experiment: 22 cars on a 230 m circle jam with no cause. Explain the simple version (one brake tap grows into a wave) before the advanced one (flow, density, capacity). Use the key numbers: 22 cars, 230 m, 54 km/h, about 21 cars. Correct the mistakes, especially that every jam has a cause. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, Be the smooth driver.
