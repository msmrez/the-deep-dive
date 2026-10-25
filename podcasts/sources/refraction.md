# Bending Light

## Episode facts

- **Game:** Bending Light, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/MMUW5BedZFXtHMbF8dVFBt
- **One-line idea:** Refraction. Steer rays through water, glass and raindrops, and find the one rule behind broken pencils, lenses, prisms and rainbows.
- **Chapters:** 0 Origins, 1 Snell's law, 2 Why it bends, 3 Lenses, 4 Prisms, 5 Rainbows, 6 What it means.

## Where the idea came from

A straight stick looks bent where it enters water. In the second century CE Ptolemy, working in Alexandria, measured the effect: he set light passing from air into water and glass at angles in steps of ten degrees and wrote the bent angles in tables. He found no simple rule.

In 984 Ibn Sahl, writing in Baghdad on burning mirrors and lenses, used the correct rule in geometric form, to shape a lens that brings sunlight to one point. His treatise was largely forgotten until the historian Roshdi Rashed identified the law in it in 1990.

Around 1304–1310 Theodoric of Freiberg filled a glass globe with water as a giant raindrop and traced the path of light inside it: two refractions and one reflection for the main rainbow, two reflections for the second. Willebrord Snell found the sine law in 1621 but never published it. René Descartes published it in 1637 and used it to compute why the rainbow sits near 42°. Pierre de Fermat showed in 1662 that the law follows if light takes the quickest path. From 1666 Isaac Newton used prisms to show that white light is a mixture of colours, each bent by a different amount.

The timeline the game shows:

- **2nd century CE:** Ptolemy's Optics tabulates measured angles of refraction into water and glass.
- **984:** Ibn Sahl, in Baghdad, uses the sine law to design burning lenses.
- **c. 1304–10:** Theodoric of Freiberg models a raindrop with a water-filled globe.
- **1621 / 1637:** Snell finds the law (unpublished); Descartes publishes it and the rainbow's angle.
- **1662:** Fermat derives the law from the principle of least time.
- **1704:** Newton's Opticks, built on prism experiments begun in 1666.

## The idea, simply

Light goes straight until it crosses from air into water or glass. Then it turns a little, which is why a straw in a glass of water looks broken. People measured that turn for over a thousand years before finding the simple rule behind it, and the rule explains lenses, prisms and rainbows.

When light goes from air into water, it tips toward the line standing straight up from the surface. The more slanted it comes in, the more it turns. Going the other way, a ray that is too slanted cannot get out at all and bounces back inside, like off a mirror.

Why does it bend? Light moves more slowly in water and glass than in air. Picture a lifeguard who runs fast on sand but swims slowly: the quickest way to a swimmer is not a straight line, it uses more sand and less water. Light follows the same kind of quickest path.

White light is a mix of all the colours, and glass bends each a tiny bit differently, violet the most and red the least. So a prism fans the colours out. In a raindrop, much of the sunlight comes back out at nearly the same angle, about 42 degrees from the point opposite the sun, and each colour bunches at a slightly different angle. That is a rainbow.

## The idea, properly

**Snell's law.** Angles are measured from the normal, the line at right angles to the surface. Each material has a refractive index n: air 1.00, water about 1.33, glass about 1.5, diamond 2.42. The law is n₁ sin θ₁ = n₂ sin θ₂. Going into a higher index, the ray bends toward the normal; coming out, it bends away. Since sin θ₂ cannot exceed 1, past the critical angle θc = arcsin(n₂/n₁) there is no refracted ray. For water that is about 48.8°, for diamond only 24.4°. All the light reflects: total internal reflection. Optical fibres and the sparkle of a cut diamond both use this. The faint reflected ray's brightness follows the Fresnel equations, growing quickly near the critical angle.

**Least time.** The straight line is shortest but not fastest. The fastest path obeys sin θ₁ / sin θ₂ = v₁ / v₂. This is Snell's law if the index is n = c/v, the speed of light in a vacuum divided by its speed in the material. Fermat argued in 1662 that light takes the path of least time. In 1850 Fizeau and Foucault, in separate experiments, found that light really is slower in water, as this picture requires. The wave picture gives the same answer: rows of marchers crossing from a road onto mud swing round, because the end of each row that reaches the mud first slows first. Strictly, light takes a path whose time is stationary: a minimum here, but for some mirrors a maximum or a saddle.

**Lenses.** A thin convex lens bends each ray by an amount proportional to how far from the centre it passes. A ray parallel to the axis leaves through the far focal point; one through the centre goes straight on; one through the near focal point leaves parallel. Where they meet is the image. The lens formula is 1/f = 1/d_o + 1/d_i, with magnification m = −d_i/d_o. Beyond f, the image is real and upside down: you could catch it on paper, as a camera or your eye does. Exactly at f, the rays leave parallel and no image forms. Inside f, the rays still spread; traced backwards they meet in an upright, enlarged virtual image. That is a magnifying glass.

**Prisms and dispersion.** The index of glass is a little higher for short wavelengths. Cauchy's formula, n(λ) ≈ A + B/λ², captures that well across visible light. Newton bought a prism in 1666 and found that a narrow beam spread into a long band of colour. He let a single colour through a second prism and it did not split further. He concluded that white light is a mixture and that each colour has its own fixed bending. Flint glass spreads colours more than crown glass, which is why lens makers pair the two to cancel colour fringes. The real fan is narrow, a little over a degree in crown glass.

**Rainbows.** A ray's exit angle from a drop, measured from the direction straight away from the sun, rises and then falls as the ray moves across the drop. At the turning point, the minimum deviation, nearby rays all leave at almost the same angle, so the light piles up there. For water (n ≈ 1.333) that happens at about 42°; the condition is cos² i = (n² − 1)/3. Red has a slightly lower index than violet, so red sits on the outside of the main bow. Rays that bounce twice turn at about 51°, making the fainter secondary bow with its colours reversed. No light from one or two bounces leaves between 42° and 51°, so the sky between the bows is darker. Every drop at 42° from the shadow of your head sends you the bright light, so the bow is a circle around that point.

### Key numbers

- **1.00, 1.33, 1.5, 2.42:** refractive indices of air, water, glass and diamond.
- **n₁ sin θ₁ = n₂ sin θ₂:** Snell's law.
- **48.8° and 24.4°:** the critical angles for water and diamond.
- **1/f = 1/d_o + 1/d_i:** the thin-lens formula.
- **A little over 1 degree:** the width of the colour fan in crown glass.
- **42° and 51°:** the primary and secondary rainbows.

## What you can try in the game

**Chapter 0, Origins.** See a broken stick in water and read the timeline from Ptolemy to Newton.

**Chapter 1, Snell's law.** Choose water, glass or diamond, start the light in air or water, and drag the angle. Starting in water, push past 48.8° and watch the refracted ray vanish.

**Chapter 2, Why it bends.** As the lifeguard, set the run-to-swim speed ratio, slide where you hit the water and watch the time graph; press "Find the fastest path". Or switch to marching wavefronts and change the angle of the incoming wave.

**Chapter 3, Lenses.** Drag the arrow or the focal points, set the focal length and object distance, and switch between forming an image and a parallel beam. Move the object inside f to make a magnifying glass.

**Chapter 4, Prisms.** Choose crown glass, flint glass or water, change the angle of incidence, and use "Widen the fan ×5" to exaggerate the colours.

**Chapter 5, Rainbows.** Switch between one and two bounces, white light, one colour or many rays. Move where the ray hits the drop, or press "Go to the rainbow ray".

**Chapter 6, What it means.** One slowdown, many effects.

## Common mistakes

- **"Light always takes the shortest path."** The straight line is shortest but not fastest. Light takes the quickest path, which bends where its speed changes.
- **"Light going into water always gets out again."** Past the critical angle, about 48.8° for water, it cannot; all of it reflects.
- **"A prism adds colour to white light."** Newton showed white light is already a mixture. A single colour passed through a second prism does not split further.
- **"Red is on the inside of the rainbow."** Red has a slightly lower index, so its turning point is wider: red is on the outside of the main bow. The secondary bow reverses the colours.
- **"A rainbow is in one place in the sky."** It is a circle around the shadow of your head, so each viewer sees their own bow.
- **"Snell was first."** Ibn Sahl used the rule in 984, and Snell never published it. Descartes published it in 1637.

## What we don't know or simplified

- Everything is geometric (ray) optics. Diffraction, interference and polarisation are left out, apart from the Fresnel reflectance in chapter 1.
- Chapter 3 uses the paraxial thin-lens model. Real lenses have thickness, and their edges focus slightly differently from the centre.
- Dispersion uses two-term Cauchy fits to typical indices; real glasses vary. Reflections at the prism faces are not drawn, except total internal reflection.
- The rainbow uses perfect spheres and parallel sunlight, ignores the sun's half-degree width and drop size, and the sky view is a sketch. Faint extra bands inside the bow need the wave theory of light.

## Sources

- A. Mark Smith, Ptolemy's Theory of Visual Perception: An English Translation of the Optics, American Philosophical Society, 1996.
- Roshdi Rashed, "A pioneer in anaclastics: Ibn Sahl on burning mirrors and lenses", Isis 81 (1990).
- Carl B. Boyer, The Rainbow: From Myth to Mathematics, 1959.
- René Descartes, Discourse on Method, Optics, Geometry, and Meteorology, trans. Paul J. Olscamp.
- Isaac Newton, Opticks, 1704.
- Richard Feynman, QED: The Strange Theory of Light and Matter, 1985.
- Eugene Hecht, Optics.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Ptolemy's tables, Ibn Sahl in 984 and Descartes in 1637. Explain the simple version (light slows and turns) before the advanced one (Snell's law, least time, rainbows). Use the key numbers: 1.33, 48.8°, 42° and 51°. Correct the mistakes, especially that light takes the shortest path. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 5, Rainbows.
