# Foucault's Pendulum

## Episode facts

- **Game:** Foucault's Pendulum, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/SesK3gpvKAeRpTx2bKfqfp
- **One-line idea:** A heavy weight on a long wire, a floor that turns beneath it, and a way to watch the Earth spin.
- **Chapters:** 0 Origins, 1 The swing, 2 At the pole, 3 The sine law, 4 Why sine?, 5 What it means.

## Where the idea came from

By 1851 scientists had long accepted that the Earth spins. Copernicus argued it in 1543, and Newton's physics took it for granted. The evidence was indirect, though: the sky, the bulge at the equator, and weights dropped from tall towers and down mine shafts that landed a little to the east. Nobody had watched the ground turn.

Léon Foucault, a Paris physicist, saw a direct test. A swinging pendulum keeps its plane of swing. If the floor turns under it, the swing should seem to creep across the floor.

In January 1851 he tried a short pendulum in his cellar, and it worked. In February he repeated it at the Paris Observatory. Scientists were invited with the words "Vous êtes invités à venir voir tourner la Terre": "You are invited to come and see the Earth turn." In March he hung a 28 kg bob on a 67 m wire under the dome of the Panthéon. A point under the bob cut marks in ridges of sand, and the marks crept round as the hours passed.

Others may have seen the drift earlier. Around 1661 Vincenzo Viviani in Florence is reported to have noticed it, without linking it to the Earth's spin.

The timeline the game shows:

- **1543:** Copernicus, De revolutionibus: the Earth spins once a day.
- **c. 1661:** In Florence, Viviani is reported to see a pendulum's swing drift.
- **January 1851:** Foucault's first pendulum, in his cellar in Paris.
- **February 1851:** Shown at the Paris Observatory; a note to the Academy of Sciences.
- **March 1851:** The Panthéon: 67 m of wire, a 28 kg bob.
- **1852:** Foucault's gyroscope shows the same turning another way.

## The idea, simply

People already knew the Earth spins, but nobody had ever watched the ground turn. Foucault hung a heavy ball on a very long wire and let it swing. Over the hours its swing slowly crept round, because the floor under it was turning with the Earth.

At the North Pole the swing keeps pointing the same way while the Earth turns round under it, like a record turning under a still hand. Stand on the floor and it looks the other way round: the swing seems to turn, once a day.

The farther you are from a pole, the slower the swing creeps round. At the pole it takes a day; in Paris it takes more than a day; at the middle of the Earth it does not turn at all. South of the middle it turns the other way. That is because your floor sits on a spinning ball but is tilted. Only part of the Earth's spin turns your floor round like a merry-go-round; the rest just tips it slowly.

## The idea, properly

**The swing keeps its plane.** Nothing pushes the bob sideways. The pendulum keeps swinging in the same plane, while the floor, fixed to the Earth, turns beneath it. On a 67 m wire, as at the Panthéon, one full swing takes about 16.4 seconds.

**At the pole.** Seen from the stars, the swing keeps its direction while the Earth turns underneath it, once in 23 hours 56 minutes. Seen from the floor, the floor is still and the swing turns the other way, at the same rate. Why 23 h 56 m and not 24 h? A solar day, noon to noon, is a little longer, because the Earth also moves along its orbit and has to turn a bit extra to face the Sun again. Against the stars, one turn takes a sidereal day: 86,164 seconds.

**The sine law.** Away from the poles the swing turns more slowly. Foucault gave the rule in 1851: one turn takes 1 sidereal day divided by sin(latitude). At Paris, latitude about 48.9°, that is about 31.8 hours. At the equator the swing never turns. South of it, it turns the other way: clockwise seen from above in the north, anticlockwise in the south. Near the equator, Quito's swing would take nearly a year to go round.

**Why sine?** The Earth's spin is an arrow along its axis. At your spot on the globe, split that arrow in two. One part points straight up out of the ground. It spins your floor around the vertical, like a turntable, and its size is the spin times sin(latitude). The other part lies along the ground, toward north. It tips the floor over slowly, the way the horizon tips at sunrise, but does not turn the floor about the vertical, so the swing ignores it. Near the poles most of the spin turns the floor; near the equator almost none does.

**The floor's own view.** In the floor's frame, the turning shows up as a sideways Coriolis force. For small swings the game uses the equations x″ = −ω₀²x + 2Ω sin φ y′ and y″ = −ω₀²y − 2Ω sin φ x′, where Ω is the Earth's spin rate and φ the latitude, stepped with fourth-order Runge–Kutta. The turning rate is Ω sin φ.

**A day at the Panthéon.** In 24 hours in Paris, the swing turns about 272°, three quarters of the way round.

### Key numbers

- **67 m and 28 kg:** the Panthéon wire and bob, March 1851.
- **About 16.4 seconds:** one full swing on a 67 m wire.
- **23 h 56 min, or 86,164 seconds:** one sidereal day, the Earth's turn against the stars, and one turn of the swing at a pole.
- **1 sidereal day ÷ sin(latitude):** Foucault's sine law for one turn of the swing.
- **About 31.8 hours:** one turn in Paris.
- **About 272°:** how far the swing turns in 24 hours at the Panthéon.
- **Never:** at the equator; nearly a year at Quito.

## What you can try in the game

**Chapter 0, Origins.** Read Foucault's story and the timeline from Copernicus to his 1852 gyroscope.

**Chapter 1, The swing.** Look down on a floor ringed with pegs. Choose the North Pole, Paris, the Equator or Sydney, speed time up to 10 minutes or 1 hour a second, and watch the swing knock the pegs over one by one. The swing itself stays at a calm pace; only the turning is sped up.

**Chapter 2, At the pole.** Switch between "From the stars" and "From the floor" and watch the same motion as a still swing over a turning Earth, or a turning swing over a still floor.

**Chapter 3, The sine law.** Move the latitude and read the table of places, from Reykjavík and Moscow to Singapore, Quito, São Paulo and the South Pole, with degrees per hour and the time for one turn.

**Chapter 4, Why sine?** Set a latitude and see the Earth's spin arrow split into the upright part and the part along the ground. Then watch the swing computed in the floor's own frame, with the Earth spun up so one day lasts 40 seconds, and press "Release again".

**Chapter 5, What it means.** See a day at the Panthéon drawn as one line every quarter hour, turning about 272° in 24 hours.

## Common mistakes

- **"The pendulum is pushed round by some force."** Nothing pushes the bob sideways. The swing keeps its plane and the floor turns beneath it. The sideways Coriolis force appears only when you describe the motion from the turning floor.
- **"The swing goes round once a day everywhere."** Only at the poles. Elsewhere one turn takes a sidereal day divided by sin(latitude): about 31.8 hours in Paris.
- **"It takes exactly 24 hours at the pole."** It takes one sidereal day, 23 hours 56 minutes. The 24-hour solar day is a little longer because the Earth also moves along its orbit.
- **"At the equator it turns fastest."** At the equator it never turns. The upright part of the Earth's spin is zero there.
- **"It turns the same way in both hemispheres."** It turns clockwise seen from above in the north and anticlockwise in the south.
- **"Foucault proved for the first time that the Earth spins."** Scientists had long accepted the spin, from Copernicus to Newton. Foucault's pendulum let people watch it directly.

## What we don't know or simplified

- The pendulum in the game is ideal: small swings, no air, a suspension that does not twist, a perfectly round Earth.
- Real pendulums lose energy, so museum ones are kept going by a gentle drive, often a magnet that kicks the bob each swing.
- Real pendulums also tend to swing in a thin ellipse, which adds a turning of its own. Builders use careful suspensions and rings that damp the ellipse.
- Chapter 4 speeds the Earth up so you can see the effect in seconds. The equations are the same, and the turning rate stays Ω sin φ.
- The map is a rough sketch; only the latitudes matter.
- Viviani's earlier observation is reported, not certain.

## Sources

- L. Foucault, "Démonstration physique du mouvement de rotation de la Terre au moyen du pendule", Comptes rendus de l'Académie des sciences 32 (1851).
- A. D. Aczel, Pendulum: Léon Foucault and the Triumph of Science (2003).
- W. Tobin, The Life and Science of Léon Foucault: The Man Who Proved the Earth Rotates (2003).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Foucault's 1851 invitation to "come and see the Earth turn" and the Panthéon pendulum. Explain the simple version (the swing keeps its direction as the floor turns) before the advanced one (the sine law). Use the key numbers: 67 m, 28 kg, 23 h 56 min, 31.8 hours in Paris. Correct mistakes. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, The sine law.
