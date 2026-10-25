# Why the Sky Is Blue

## Episode facts

- **Game:** Why the Sky Is Blue, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/WGRS25XQLMDvea9vRMNmxs
- **One-line idea:** Short waves bounce more. Follow sunlight through the air and watch one rule paint the noon sky, the sunset and the clouds.
- **Chapters:** 0 Origins, 1 Many colours, 2 Tiny scatterers, 3 Why not violet?, 4 Sunsets, 5 Clouds and glare, 6 What it means.

## Where the idea came from

In notebooks written around 1506–1510, Leonardo da Vinci suggested that the blue of the air comes from tiny sunlit particles of moisture seen against the darkness beyond. He noticed that thin wood smoke looks blue against a dark background.

In 1809 François Arago found that light from the clear sky is partly polarized, a clue that it is sunlight bounced off something. In 1869 John Tyndall shone a beam through glass tubes in which very fine particles formed. The new cloud glowed blue from the side, and that blue light was polarized, just like skylight. Scattering by fine particles is still called the Tyndall effect.

Many people thought dust or water droplets coloured the sky. In 1871 John William Strutt, later Lord Rayleigh, showed that particles much smaller than a wavelength scatter in proportion to 1/λ⁴, so blue scatters several times more than red. In 1899 he argued that the air's own molecules are enough.

In 1908 Gustav Mie solved scattering by spheres of any size, which covers haze and clouds. In 1910 Albert Einstein linked scattering to tiny random changes in density, which also explains why fluids turn milky near their critical point.

The timeline the game shows:

- **1506–1510:** Leonardo da Vinci's notebooks, the Codex Leicester, link the blue of the air to sunlit specks seen against dark space.
- **1809:** François Arago finds that light from the clear sky is partly polarized.
- **1869:** John Tyndall makes a blue, polarized haze in a glass tube from very fine particles.
- **1871:** John William Strutt, later Lord Rayleigh, derives scattering that grows as 1/λ⁴.
- **1908:** Gustav Mie publishes the theory of scattering by spheres of any size.
- **1910:** Albert Einstein ties scattering to tiny density fluctuations, explaining critical opalescence.

## The idea, simply

Sunlight looks white, but it is a mix of all the rainbow's colours. Air is made of tiny bits, far too small to see. Blue light has shorter waves than red, and short waves get bounced around by those bits much more. The bounced blue light reaches you from every part of the sky.

Violet bounces even more than blue, so why isn't the sky violet? The Sun sends a bit less violet, and your eyes are much less sensitive to it. Mix everything the sky sends and your eyes see sky blue.

When the Sun is low, its light has to cross much more air to reach you. On that long trip most of the blue gets bounced away to the side, and what is left is orange and red. Cloud drops are huge next to air's tiny bits, and big drops bounce every colour about the same, so clouds look white.

## The idea, properly

**Many colours.** Light is a wave, and its colour goes with its wavelength. People can see from about 380 nm, violet, to about 750 nm, deep red. A nanometre is a millionth of a millimetre. Glass bends short waves a little more than long ones, so a prism fans sunlight out into a spectrum. Mix all the bands and the result looks white. Remove blue and violet and the rest looks yellow. That matters later: if the air takes blue out of the sunbeam, what is left looks warmer.

**Tiny scatterers.** Air molecules are about a thousand times smaller than a wavelength of light. When a light wave passes, it shakes each molecule's electrons, and they send out a little light of their own in all directions. Rayleigh found that for such tiny scatterers the strength goes as 1/λ⁴. Halving the wavelength gives 16 times more scattering. Blue at 450 nm against red at 700 nm gives (700/450)⁴ = 5.855, so blue scatters nearly six times more.

**Why not violet?** The game builds the answer in three steps. First, the Sun's light, modelled as a body glowing at 5772 K, peaks near 500 nm and has less violet than blue. Second, multiplying by the λ⁻⁴ rule makes the scattered light rise all the way to the violet end: by power, 44% of it lies below 450 nm. Third, your eyes add it up with three kinds of colour sensors, which respond weakly below 450 nm, so that light makes up only about 1% of the brightness you see. The result is a light blue, not violet, and paler than a pure spectral blue because the sky's light is a broad mix. Some writers add that violet is absorbed high in the air. Ozone does absorb strongly, but in the ultraviolet well below violet, mostly below about 320 nm.

**Sunsets.** Air mass measures the path: 1 when the Sun is straight overhead. For moderate angles it is close to 1/cos z, where z is the Sun's angle from overhead. Near the horizon that formula blows up, so the model uses Kasten and Young's 1989 fit, which reaches about 38 at the horizon. Each colour fades along the way by the Beer–Lambert law, T = e^(−τ·m), where τ is about 0.097 at 550 nm for clean air, scaled by λ⁻⁴. Blue fades first, so the blue-to-red ratio of the direct sunlight falls as the Sun sinks. Haze makes sunsets duller and redder near the horizon. Ozone high up also absorbs a little orange light, the Chappuis band, which at twilight helps keep the sky overhead blue.

**Clouds and glare.** The λ⁻⁴ rule holds only for particles much smaller than the wavelength. Once particles are about as big as the wavelength, as in smoke and haze, the colour preference weakens. Cloud droplets, around ten micrometres across, scatter all colours nearly equally and mostly forward, so clouds are white and haze looks pale. Light scattered at 90° by tiny particles is strongly polarized: its waves shake mostly in one direction. Polarized sunglasses block that wiggle, so a band of sky 90° from the Sun turns darker through a filter. Real clear skies stay well below full polarization, because of multiple scattering, haze and light from the ground, so the model caps it at 75%.

### Key numbers

- **About 380 nm to 750 nm:** the range of wavelengths people can see.
- **1/λ⁴:** Rayleigh's rule for tiny scatterers, from 1871. Halving the wavelength gives 16 times more scattering.
- **5.86 times:** how much more 450 nm blue scatters than 700 nm red, (700/450)⁴.
- **5772 K:** the temperature of the glowing body that models the Sun.
- **44% and 1%:** the share of scattered power below 450 nm, and its share of the brightness your eyes see.
- **1 and about 38:** air masses for the Sun overhead and at the horizon.
- **About ten micrometres:** the size of cloud droplets, which scatter all colours nearly equally.
- **90° and 75%:** where sky light is most polarized, and the model's cap.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Leonardo's notebooks to Einstein in 1910.

**Chapter 1, Many colours.** Switch the six colour bands on and off, and take out blue and violet to see the rest turn yellow.

**Chapter 2, Tiny scatterers.** Set a shorter and a longer wavelength to see how much more strongly the shorter one scatters, then send 400 photons in eight colours through the air and see how many of each colour scatter.

**Chapter 3, Why not violet?** Step through sunlight, scattering and your eyes, and watch a violet-heavy spectrum turn into sky blue.

**Chapter 4, Sunsets.** Move the Sun's height above the horizon, add haze, and press Set the sun to watch the blue run out.

**Chapter 5, Clouds and glare.** Grow the particle size and watch the colour preference fade, then switch to the polarized sky and turn the filter to move the dark band.

**Chapter 6, What it means.** Revisit the headline numbers from each chapter.

## Common mistakes

- **"The sky is blue because it reflects the sea."** The game's account is scattering by the air itself: Rayleigh argued in 1899 that the air's own molecules are enough.
- **"Dust or water droplets colour the sky."** Many people thought so before Rayleigh. Bigger particles actually weaken the colour preference and make haze pale.
- **"Air scatters only blue."** It scatters every colour, just short waves much more: blue nearly six times more than red.
- **"If short waves scatter most, the sky should be violet."** The Sun sends less violet, and your eyes respond weakly below 450 nm, so the mix looks light blue.
- **"Ozone absorbing violet is why the sky isn't violet."** Ozone absorbs mostly in the ultraviolet, well below violet; the game leaves that out.
- **"Clouds are white because they are made of something different."** They are made of drops big enough to scatter all colours nearly equally.

## What we don't know or simplified

- The Sun is modelled as a 5772 K blackbody, without its dark absorption lines.
- The λ⁻⁴ exponent is exact for ideal tiny scatterers. For real air the exponent is slightly above 4, because air's refractive index changes with wavelength.
- In chapter 2 a photon scatters at most once, in a random direction, from a fixed seed.
- The sky picture uses one bounce on a flat Earth with an exponential atmosphere and fixed exposure. Ozone is a rough bump near 600 nm.
- The particle-size curve is illustrative, not Mie theory; real Mie scattering has ripples and glories it does not show. Haze uses a typical Ångström exponent of 1.3.
- Screen colours come from a fitted colour-matching model and are approximate.

## Sources

- J. W. Strutt (Lord Rayleigh), "On the light from the sky, its polarization and colour", Philosophical Magazine 41 (1871).
- J. Tyndall, "On the blue colour of the sky, the polarization of skylight, and on the polarization of light by cloudy matter generally", Proceedings of the Royal Society 17 (1869).
- G. Mie, "Beiträge zur Optik trüber Medien, speziell kolloidaler Metallösungen", Annalen der Physik 25 (1908).
- A. Einstein, "Theorie der Opaleszenz von homogenen Flüssigkeiten und Flüssigkeitsgemischen in der Nähe des kritischen Zustandes", Annalen der Physik 33 (1910).
- F. Kasten and A. T. Young, "Revised optical air mass tables and approximation formula", Applied Optics 28 (1989).
- C. Wyman, P.-P. Sloan and P. Shirley, "Simple analytic approximations to the CIE XYZ color matching functions", Journal of Computer Graphics Techniques 2 (2013).
- C. F. Bohren and D. R. Huffman, Absorption and Scattering of Light by Small Particles, Wiley (1983).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Tyndall's blue glass tube in 1869 and Rayleigh's 1871 rule. Explain the simple version (short waves bounce more) before the advanced one (why not violet, sunsets, clouds, polarization). Use the key numbers: 1/λ⁴, 5.86 times, 44% and 1%, 38 air masses. Correct the mistakes, especially about violet. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Why not violet?
