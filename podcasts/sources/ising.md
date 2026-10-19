# The Magnet Melts

## Episode facts

- **Game:** The Magnet Melts, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/S1Qd5cTefES6U3rFMupjZQ
- **One-line idea:** The Ising model. Heat a grid of tiny magnets and watch order vanish at one sharp temperature.
- **Chapters:** 0 Origins, 1 Tiny magnets, 2 The critical point, 3 Ice to water and back, 4 One dimension, 5 What it means.

## Where the idea came from

In 1895 Pierre Curie, working in Paris on his doctoral thesis, measured how strongly substances respond to a magnet as he heated them. Iron kept its strong magnetism up to a fairly sharp temperature, then lost it. We now call that the Curie point. For iron it is about 770 °C. Below it, a nail clings to a magnet. Above it, the nail barely notices.

Why should magnetism switch off at one temperature? In 1920 Wilhelm Lenz suggested a stripped-down picture: tiny magnets on a lattice, each pointing only up or down, each preferring to agree with its neighbours. His student Ernst Ising solved the case of a single chain in his 1924 thesis, published in 1925. He found no switch at any temperature, and concluded the model could not explain magnets.

That verdict was too gloomy. Rudolf Peierls argued in 1936 that a flat grid does order when cold. In 1944 Lars Onsager solved the grid exactly. In 1953 Metropolis and colleagues published the Monte Carlo method that the game runs.

The timeline the game shows:

- **1895:** Pierre Curie, in his doctoral thesis, finds that iron loses its strong magnetism above a critical temperature.
- **1920:** Wilhelm Lenz proposes a lattice of tiny magnets that point only up or down.
- **1925:** Ernst Ising publishes his 1924 thesis: the one-dimensional chain never orders.
- **1936:** Rudolf Peierls argues that a two-dimensional grid does order when cold.
- **1944:** Lars Onsager solves the two-dimensional model exactly, critical temperature included.
- **1953:** Metropolis and colleagues publish the Monte Carlo method the game runs.

## The idea, simply

Heat a magnet enough and it stops being a magnet, quite suddenly, at one temperature. To understand why, scientists imagined a grid of tiny magnets that each point up or down and like to match their neighbours, like friends copying each other. Heat jiggles them, so the hotter it is, the more often a magnet flips even when that means disagreeing with its neighbours.

When the grid is cold, one colour takes over almost everywhere. Heat it past one special temperature and the two colours end up about evenly mixed. Right at that temperature you see patches of every size, with big ones holding smaller ones inside.

In a single line of magnets, each one has only two neighbours. Even when it is quite cold, breaks keep popping up and wandering, so the line never settles on one colour. In a flat grid, a patch of the wrong colour needs a border all the way round it, which costs too much when it is cold, so one colour wins. A simple rule, that neighbours like to match, plus heat, is enough to make a sudden change.

## The idea, properly

**The rules.** Each square is one atom's magnet, a spin, pointing up (amber) or down (cobalt). Each spin has four neighbours. Every pair that agrees lowers the energy by one unit, J. Every pair that disagrees raises it by J. Again and again, a random spin is offered a flip. If the flip lowers the energy, it happens. If it costs energy ΔE, it happens with chance e^(−ΔE/T). Temperature T, measured in units of J/k_B, sets how often the grid can afford a costly move. This is the Metropolis method.

**The critical point.** Below the critical temperature the grid picks a colour; above it the colours balance. The measure is |m|, how far one colour outnumbers the other. The change happens at T_c = 2 / ln(1 + √2) ≈ 2.269. Kramers and Wannier located it by a symmetry argument in 1941, and Onsager's exact solution of 1944 confirmed it. The exact magnetisation curve for an infinite grid was announced by Onsager and proved by C. N. Yang in 1952. At T_c there is no typical patch size: islands hold lakes that hold islands. Zooming out, replacing every 2×2 block by its majority colour, the views look alike near T_c and different away from it.

**Hysteresis.** Add an outside field h, a push toward amber when h > 0 and toward cobalt when h < 0. Below T_c the grid resists. It stays cobalt while pushed toward amber, until a seed of amber appears and spreads, and coming back it lags the other way. The loop is the grid's memory of where it has been. Water shows the same kind of lag: it can stay liquid below 0 °C until a seed crystal starts the ice. Above T_c the loop closes up and the grid simply follows the field.

**One dimension never freezes.** A single wall in a chain costs a fixed 2J. But it can sit in any of N − 1 places, and at temperature T that freedom is worth T ln(N − 1). That grows without limit as the chain gets longer, so at any T > 0 a long enough chain breaks up. In a grid, a patch of the wrong colour needs a wall all the way round it, and its cost grows with the length of that border. When it is cold enough, the cost wins. That is the heart of Peierls's 1936 argument.

**Universality.** Near a critical point the details barely matter. Read each amber square as a molecule and each cobalt square as empty space and the same model becomes a lattice gas, a point made by T. D. Lee and C. N. Yang in 1952. Near the critical point of a real fluid, where liquid and gas become one, measured quantities follow the same power laws as the three-dimensional Ising model, with the same exponents. In two dimensions Onsager's solution gives the magnetisation exponent exactly: 1/8.

### Key numbers

- **About 770 °C:** the Curie point of iron.
- **T_c ≈ 2.269:** the critical temperature of the two-dimensional grid, 2 / ln(1 + √2), in units of J/k_B.
- **4 neighbours, ±J:** each spin's neighbours and the energy of each agreeing or disagreeing pair.
- **e^(−ΔE/T):** the chance that a costly flip happens.
- **2J and T ln(N − 1):** the cost of a wall in a chain, and the value of its freedom.
- **1/8:** the exact magnetisation exponent in two dimensions.
- **128 × 128, 64 × 64, 256:** the grid sizes and the chain length in the game.

## What you can try in the game

**Chapter 0, Origins.** The story from Curie in 1895 to Metropolis in 1953.

**Chapter 1, Tiny magnets.** Set the temperature, shake up the grid or set it all amber, and choose slow, medium or fast. Drag on the grid to paint a patch: cold, it survives and its edges smooth out; hot, it dissolves.

**Chapter 2, The critical point.** Heat slowly or cool slowly and watch dots of |m| trace the curve against Onsager's exact answer. Jump to T_c and press Zoom out to see three views that look alike.

**Chapter 3, Ice to water and back.** Run the auto sweep at cold T = 1.5 and at hot T = 3.2, or drag the field yourself, and watch the loop open and close.

**Chapter 4, One dimension.** A ring of 256 spins runs beside a 64 × 64 grid at the same temperature, both starting all amber. Count the walls in the chain and compare the cost of a wall with its freedom.

**Chapter 5, What it means.** Press Read as fluid to see the same grid as a lattice gas near T = 2.27.

## Common mistakes

- **"Ising's model cannot explain magnets."** That was Ising's own conclusion from the one-dimensional chain. In two dimensions the grid does order when cold, as Peierls argued and Onsager proved.
- **"Magnetism fades away gradually as you heat it."** In the model the change is sharp, at one temperature. A finite grid rounds the corner a little.
- **"The game's 2.269 is iron's 770 °C."** T is in units of J/k_B, so the model's number does not translate straight into iron's.
- **"The simulation is a film of real atoms."** Metropolis steps are a way to sample likely states, not a film of real atoms in real time.
- **"Magnets and boiling fluids have nothing in common."** Near critical points, very different systems follow the same power laws with the same exponents. This is universality.

## What we don't know or simplified

- Real atomic magnets are quantum and can point any way. In the game each is only up or down.
- Real magnets are three-dimensional. The three-dimensional model has no known exact solution; its T_c is known from computation.
- Only nearest neighbours interact. Long-range magnetic forces, defects and grains are left out.
- The grids are finite and wrap around at the edges, which slightly blurs the transition. Cooling can leave long stripes that take a very long time to resolve, as happens in real samples too.
- The width of the hysteresis loop depends on how fast the field moves.

## Sources

- E. Ising, "Beitrag zur Theorie des Ferromagnetismus", Zeitschrift für Physik 31, 253 (1925).
- R. Peierls, "On Ising's model of ferromagnetism", Proceedings of the Cambridge Philosophical Society 32, 477 (1936).
- L. Onsager, "Crystal statistics. I. A two-dimensional model with an order-disorder transition", Physical Review 65, 117 (1944).
- N. Metropolis, A. W. Rosenbluth, M. N. Rosenbluth, A. H. Teller, E. Teller, "Equation of state calculations by fast computing machines", Journal of Chemical Physics 21, 1087 (1953).
- S. G. Brush, "History of the Lenz–Ising model", Reviews of Modern Physics 39, 883 (1967).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Pierre Curie heating iron in 1895 and Ising's gloomy verdict. Explain the simple version (neighbours like to match) before the advanced one (T_c, walls, universality). Use the key numbers: 770 °C, 2.269, 2J, 1/8. Correct the mistakes, especially that the model cannot explain magnets. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, The critical point.
