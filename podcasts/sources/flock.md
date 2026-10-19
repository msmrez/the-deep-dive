# The Flock

## Episode facts

- **Game:** The Flock, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/G83Y6o94Crt4HgdR5HjU5N
- **One-line idea:** Three small rules, followed by every bird, and a flock with no leader turns as one.
- **Chapters:** 0 Origins, 1 Three rules, 2 The flock, 3 Order from nothing, 4 Real starlings, 5 What it means.

## Where the idea came from

People had long wondered how a flock turns as one. In 1931 the naturalist Edmund Selous, puzzled by starling flocks wheeling together, asked in a book called Thought-Transference (or What?) in Birds whether the birds shared thoughts.

In 1987 Craig Reynolds, a graphics researcher at Symbolics, presented a paper at SIGGRAPH called "Flocks, Herds, and Schools: A Distributed Behavioral Model". Animators then had to script the path of every bird by hand. Reynolds tried the opposite. He gave each simulated bird, which he called a boid, three urges: avoid crowding your neighbours, match their velocity, and stay close to them. No boid knew the shape of the flock and none led it. The flock appeared anyway.

Boids went into films. The bat swarms in Batman Returns, in 1992, are reported to use his approach, and in 1998 Reynolds received a Scientific and Technical Academy Award. Physicists took up the idea too: Tamás Vicsek and colleagues in 1995, and in 2008 a team who filmed real starlings over Rome.

The timeline the game shows:

- **1931:** Edmund Selous publishes Thought-Transference (or What?) in Birds.
- **1987:** Craig Reynolds presents boids at SIGGRAPH.
- **1992:** Batman Returns: its bat swarms are reported to use his approach.
- **1995:** Tamás Vicsek and colleagues publish their self-propelled particle model.
- **1998:** Reynolds receives a Scientific and Technical Academy Award.
- **2008:** The STARFLAG team measures real starling flocks over Rome.

## The idea, simply

People used to wonder how a whole flock of birds can turn at the same moment, as if they shared one mind. A computer artist found that you only need three simple habits for each bird, and no leader at all.

Each bird only looks at the birds close around it. It follows three habits: don't bump into your neighbours, fly the same way they fly, and don't drift away from them. Every moment it turns a little to follow all three at once. Make hundreds of pretend birds follow those habits, and nobody is in charge, yet they swoop and turn together like one big shape.

Give each bird a little random wobble in its steering. With small wobbles the birds soon all fly the same way, all by themselves. Turn the wobble up and, once it passes a certain point, they stop agreeing and scatter.

Scientists who filmed real starlings found that each bird keeps an eye on about seven nearby birds, however far apart they are. Simple rules close up can make a shape that no rule ever mentions.

## The idea, properly

**The three rules.** Each boid sees only the birds inside a ring around it. Every step it feels three pulls and turns a little toward their sum.

- **Separation.** Birds inside a small inner ring are too close. The bird turns away from them, more strongly from the nearest. Without this, birds pile into one another.
- **Alignment.** The bird looks at the headings of everyone inside its ring and turns toward their average.
- **Cohesion.** The bird steers toward the centre of the neighbours it can see. This keeps the group from drifting apart.

The three pulls add up, each with its own weight. The bird turns toward the sum, and each turn is capped so it moves smoothly. Every bird does the same thing at the same moment.

**The flock.** With hundreds of birds running the same three rules, the weights change the character of the crowd. Turn off alignment and the birds clump but mill about. Turn off cohesion and small groups drift apart. Turn off separation and they pile into tight knots. Different settings look like a murmuration, a fish school, a buzzing swarm, or chaos.

**Order from nothing.** Vicsek's version strips boids to one rule: move at a fixed speed and copy the average heading of everyone within a radius, plus a random turn. The game measures order as the length of the average heading: 1 when all birds fly the same way, near 0 when their headings cancel out. Noise means each bird turns by a random angle, up to a set amount, every step. In Vicsek's 1995 paper, the order fell to zero beyond a critical noise: a phase transition. The game's scan runs a fresh flock of 300 birds at 13 noise levels and plots the settled order for each. Noise can tip a flock between disorder and collective motion over a narrow range, much as a magnet loses order when it is heated.

**Real starlings.** In 2008 Michele Ballerini and colleagues, the STARFLAG team, filmed starling flocks over Rome with several cameras and rebuilt each bird's position in 3D. They found that each bird responds to its six or seven nearest neighbours, however far away those are. This is called a topological rule, as opposed to a metric rule, where a bird responds to everyone within a fixed distance.

The game runs two flocks with the same start, the same rules and the same hawk. Only the way they choose neighbours differs: everyone within a radius of 30 units, or the nearest seven. When the hawk stretches the flock, gaps open wider than the radius and metric birds lose sight of the rest. A topological bird always has seven neighbours to steer by, so stragglers get pulled back. The game counts pieces, meaning separate groups where birds within 50 units are linked, and strays, meaning birds in groups smaller than five.

**Emergence.** No bird leads and none sees the whole flock. Each one looks at a few neighbours and adjusts. The flock's shape and turns come from those small adjustments added up. This is emergence: simple local rules giving a pattern at a larger scale that no rule mentions.

### Key numbers

- **3:** the rules: separation, alignment, cohesion.
- **1 and 0:** the order score when all birds fly the same way, and when their headings cancel out.
- **13:** the noise levels in the chapter 3 scan, each with a fresh flock of 300 birds.
- **6 or 7:** the nearest neighbours a real starling responds to, in the 2008 study.
- **r = 30 and k = 7:** the metric and topological rules compared in chapter 4.
- **50 units and 5 birds:** what links birds into one piece, and the size below which a group counts as strays.

## What you can try in the game

**Chapter 0, Origins.** The story from Selous's question in 1931 to the starlings over Rome in 2008.

**Chapter 1, Three rules.** Follow the pale bird and switch between Separation, Alignment, Cohesion and All three. Pause, step, or tap any bird to follow it. The arrows are drawn larger than life so you can see them.

**Chapter 2, The flock.** Try the Murmuration, Fish school, Swarm and Chaos presets, move the sliders, or switch a rule off. Move your pointer over the sky, or tap on a touch screen, to be the hawk.

**Chapter 3, Order from nothing.** Switch between Boids and Pure Vicsek, raise the noise, scramble the headings, and press "Scan the noise" to see where order collapses.

**Chapter 4, Real starlings.** Send the hawk at two flocks, "Everyone within r" and "Nearest seven", and compare their pieces and strays.

**Chapter 5, What it means.** Emergence, the noise tipping point, and why the choice of neighbours matters.

## Common mistakes

- **"A flock must have a leader."** No bird leads and none sees the whole flock. Each looks at a few neighbours and adjusts.
- **"The birds share one mind."** That was Selous's question in 1931. The boids show that three local rules are enough to make a flock turn as one.
- **"Each rule makes a flock on its own."** Take any one away and the flock changes: without alignment birds mill about, without cohesion groups drift apart, without separation they pile into knots.
- **"More randomness just makes a flock a bit messier."** Order can collapse over a narrow range of noise, a phase transition like a magnet losing order when heated.
- **"Real birds watch everyone within a set distance."** The 2008 study found each starling responds to its six or seven nearest neighbours, however far away those are.
- **"The game's hawk result is a measurement."** It is a simplified 2D toy, and the size of the effect depends on the settings and the seed.

## What we don't know or simplified

- Everything in the game is flat (2D); real flocks are 3D. The sky wraps around at the edges, which no real sky does.
- The rules are simplified boids with hand-picked weights and speed limits. Real birds also react to wind, roosts, light and fear, and their vision has blind spots.
- Chapter 4 follows the 2008 study's finding in a simplified 2D toy. Treat it as a picture of the idea.
- Every run is seeded, so the same settings replay the same flight.

## Sources

- C. W. Reynolds, "Flocks, Herds, and Schools: A Distributed Behavioral Model", Computer Graphics 21(4), 25–34 (SIGGRAPH 1987).
- T. Vicsek, A. Czirók, E. Ben-Jacob, I. Cohen and O. Shochet, "Novel Type of Phase Transition in a System of Self-Driven Particles", Physical Review Letters 75, 1226 (1995).
- M. Ballerini et al., "Interaction ruling animal collective behavior depends on topological rather than metric distance: Evidence from a field study", PNAS 105(4), 1232–1237 (2008).
- E. Selous, Thought-Transference (or What?) in Birds (1931).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Selous's 1931 question and Reynolds's boids at SIGGRAPH in 1987. Explain the simple version (three habits, no leader) before the advanced one (Vicsek's noise transition and topological neighbours). Use the key numbers: 3 rules, order from 0 to 1, seven nearest neighbours. Correct the mistakes, especially that flocks need a leader. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, Real starlings.
