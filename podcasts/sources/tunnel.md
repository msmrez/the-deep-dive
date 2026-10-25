# Through the Wall

## Episode facts

- **Game:** Through the Wall, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/W6y55GMBQtznnqBkDtDsSv
- **One-line idea:** Quantum tunnelling. A ball can never roll over a hill it lacks the energy to climb. A quantum particle sometimes turns up on the other side.
- **Chapters:** 0 Origins, 1 A ball and a hill, 2 A wave and a wall, 3 How much gets through, 4 Tunnelling at work, 5 What it means.

## Where the idea came from

In 1927 Friedrich Hund was working out the spectra of molecules with the new wave mechanics. His equations let a particle pass between two hollows of energy separated by a ridge it could not climb. A year later the same idea cracked two old puzzles.

Lothar Nordheim and Ralph Fowler explained why a strong electric field pulls electrons out of cold metal, which classical physics could not do.

The bigger puzzle was alpha decay. Heavy nuclei such as uranium throw out alpha particles, yet scattering experiments showed that the electric barrier around the nucleus stands higher than the energy those particles carry. By the old rules they should stay trapped. In 1928 George Gamow, and independently Ronald Gurney and Edward Condon, treated the alpha particle as a wave. A tiny part of the wave leaks through the barrier, so now and then the particle is found outside. Their result also explained a pattern Hans Geiger and John Nuttall had found in 1911: a little more energy means a far shorter half-life.

Before, a barrier taller than your energy was a wall. After, it was a filter that lets a sliver through. Later the idea went to work in Leo Esaki's tunnel diode and in Gerd Binnig and Heinrich Rohrer's tunnelling microscope.

The timeline the game shows:

- **1911:** Geiger and Nuttall link alpha energy to lifetime.
- **1927:** Hund: in molecules, particles cross between two wells.
- **1928:** Fowler and Nordheim explain cold electron emission from metals.
- **1928:** Gamow, and Gurney and Condon: alpha decay as tunnelling.
- **1957:** Esaki's tunnel diode. Published 1958, Nobel 1973.
- **1981:** Binnig and Rohrer's tunnelling microscope. Nobel 1986.

## The idea, simply

Roll a ball at a hill. If it is not moving fast enough to reach the top, it always rolls back, and if it has enough, it always goes over. No luck is involved.

But tiny particles behave partly like waves. Now the ball is a tiny particle, and it spreads out like a ripple. When the ripple hits a wall, most of it bounces back, but a little can slip through to the other side. That little bit is the chance of finding the particle past the wall.

How much slips through depends on how tall and how thick the wall is. Each extra bit of thickness cuts the amount by the same big fraction again and again, so a slightly thicker wall lets through far, far less. Tunnelling is not just a strange idea; it lets atoms break apart, lets a special microscope see single atoms, lets memory chips in phones store data, and helps the Sun shine.

## The idea, properly

**The classical step.** A ball whose energy is less than it takes to reach the top stops and rolls back. With more, it goes over. Below the top, the chance of getting over is exactly zero, so the graph of chance against energy is a sharp step.

**A wave and a wall.** A quantum particle is described by a wave. In chapter 2 the blue hump is the chance of finding the particle at each place, and it runs at a barrier whose height and width you set. The game solves the Schrödinger equation step by step on 1,200 points, with ħ and the mass set to 1, using the Crank–Nicolson time-stepping method. "Through" counts all the probability past the barrier. Most of the wave reflects; a small part comes out the far side.

**Transmission.** For a single energy there is an exact formula for the share that gets through, called the transmission T. Below the top, the wave dies away inside the barrier, so each extra unit of width multiplies T by the same small factor. On a scale where each line down is ten times smaller, T against width is close to a straight line. The leak shrinks exponentially with the barrier's width and with the square root of how far the energy falls short. Above the top, T is not always 1: part of the wave still bounces back, except at resonances where a whole number of half-waves fits inside the barrier.

**Chance and rates.** For one particle you can only give the odds of getting through. For many particles the odds become a steady rate: a half-life, or a current.

**Alpha decay.** For real alpha emitters, the alpha energy changes by about a factor of two across the game's chart, but the half-life changes by more than 20 powers of ten. A little more energy means a lower, thinner stretch of barrier to cross. That is why alpha half-lives span from microseconds to billions of years.

**The microscope.** A scanning tunnelling microscope holds a sharp metal tip a few atom-widths above a surface. Electrons tunnel across the gap. The current falls by roughly ten times for each extra ångström, a tenth of a nanometre, so as the tip passes over an atom the current jumps, and the surface can be mapped atom by atom.

**Flash memory.** A bit is stored as electrons trapped on a tiny "floating gate", walled in by thin insulating glass, thick enough to hold them for years. To write or erase, a strong voltage tilts the barrier so the part the electrons must cross becomes thin enough to tunnel through.

**The Sun.** In the Sun's core, protons must get close enough to fuse, but their electric repulsion makes a barrier hundreds of times higher than their typical thermal energy. Almost none could climb it. They tunnel instead, mostly in a narrow window of energies where enough protons are moving fast and the barrier is thin enough. The Sun also burns slowly for another reason: the first step needs the weak force, which is rare in its own right.

### Key numbers

- **0 or 1:** a classical ball's chance of getting over a hill: back or over, nothing between.
- **1,200 points:** the grid the game uses to solve the Schrödinger equation.
- **About a factor of two against more than 20 powers of ten:** the change in alpha energy against the change in half-life across real emitters.
- **About ten times per ångström:** how fast the microscope's current falls with tip height.
- **Hundreds of times:** how much higher the protons' barrier in the Sun is than their typical thermal energy.
- **1928:** the year tunnelling explained alpha decay and cold electron emission.

## What you can try in the game

**Chapter 0, Origins.** The story from Geiger and Nuttall in 1911 to the tunnelling microscope in 1981.

**Chapter 1, A ball and a hill.** Set the ball's energy as a percentage of the hilltop and roll again as often as you like. The answer never changes.

**Chapter 2, A wave and a wall.** Set the barrier height, barrier width and packet energy, then fire. Read the reflected and through percentages, show the real part of the wave, and magnify the far side twenty times.

**Chapter 3, How much gets through.** Compare the exact transmission with the ball's sharp step, and watch T fall in a near-straight line as the barrier widens.

**Chapter 4, Tunnelling at work.** Choose alpha decay, microscope, flash memory or the Sun, and move the alpha energy, tip height, electric field or core temperature.

**Chapter 5, What it means.** See the exact steady wave for your barrier fade inside it and carry on as a smaller wave.

## Common mistakes

- **"A particle with too little energy can never cross a barrier."** That is true for a ball, not for a quantum particle. A wave leaks into a barrier it cannot classically enter.
- **"Above the top, everything gets through."** Part of the wave still bounces back, except at resonances.
- **"A slightly thicker wall makes little difference."** Each extra unit of width multiplies T by the same small factor, so small changes make enormous differences.
- **"Tunnelling lets you predict when one particle crosses."** For one particle you can only give the odds. For many, the odds become a half-life or a current.
- **"Tunnelling is only a curiosity."** It underlies alpha decay, the tunnelling microscope, flash memory and fusion in the Sun.

## What we don't know or simplified

- The game uses one particle in one dimension, with a perfectly rectangular barrier. Real barriers are 3D and curved, and real electrons interact.
- Units have ħ = m = 1, so energies and widths are in simulation units, not electronvolts and metres.
- The simulation conserves total probability to about one part in a trillion, but the grid slightly changes the wave's speed (about 1% at most). An absorbing strip at each edge removes the wave as it leaves the picture. At the lowest energies it bounces a little of the slow wave back. So "Through" can read up to about a tenth above the formula, or a few points below it when nearly everything gets through.
- The applications in chapter 4 use rounded data and simple formulas. They show the trend, not precise values. The alpha-decay fit lands within a factor of about five of each of its eight nuclei.

## Sources

- G. Gamow, "Zur Quantentheorie des Atomkernes", Zeitschrift für Physik 51, 204 (1928).
- R. W. Gurney and E. U. Condon, "Wave Mechanics and Radioactive Disintegration", Nature 122, 439 (1928).
- R. H. Fowler and L. Nordheim, "Electron Emission in Intense Electric Fields", Proceedings of the Royal Society A 119, 173 (1928).
- L. Esaki, "New Phenomenon in Narrow Germanium p–n Junctions", Physical Review 109, 603 (1958).
- G. Binnig, H. Rohrer, Ch. Gerber and E. Weibel, "Surface Studies by Scanning Tunneling Microscopy", Physical Review Letters 49, 57 (1982).
- H. Geiger and J. M. Nuttall, on the ranges of alpha particles and the periods of radioactive substances, Philosophical Magazine 22 (1911).
- J. Crank and P. Nicolson, the time-stepping method used in the game, Proceedings of the Cambridge Philosophical Society 43 (1947).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Gamow, Gurney and Condon solving alpha decay in 1928. Explain the simple version (a wave leaks through) before the advanced one (exponential transmission, uses). Use the key numbers: 0 or 1, 20 powers of ten, ten times per ångström. Correct the mistakes, especially that low energy means no crossing. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, A wave and a wall.
