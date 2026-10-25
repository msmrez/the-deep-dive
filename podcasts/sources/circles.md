# Circles All the Way Down

## Episode facts

- **Game:** Circles All the Way Down, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/9i3SamXztA1Wk78N9tVEkz
- **One-line idea:** Spin enough circles on circles and you can draw any loop. This is the Fourier series, one turn at a time.
- **Chapters:** 0 Origins, 1 One circle, 2 Adding circles, 3 Draw anything, 4 Where it shows up, 5 What it means.

## Where the idea came from

The story starts with a practical question about heat. In 1807 Joseph Fourier, who was then prefect of Isère in Grenoble, sent a long memoir to the Institut in Paris. He wanted to know what happens when part of a solid is hot and part is cold: how does the temperature at each point change as the heat spreads out?

His answer was to split the starting temperature into sine and cosine waves. Each of those waves simply fades at its own rate, so one hard problem becomes many easy ones. Then came the bold part. Fourier claimed that any function could be written this way, even one with sudden jumps in it. Lagrange and Laplace, among others, objected that his argument lacked rigour.

Fourier published his book, Théorie analytique de la chaleur (The Analytical Theory of Heat), in 1822. What followed is a timeline worth walking through on air:

- **1829:** Dirichlet gives conditions under which the series really does converge.
- **1848:** Henry Wilbraham notices that the curve overshoots at a jump. J. Willard Gibbs describes the same overshoot again in 1899, and it now carries his name.
- **1965:** James Cooley and John Tukey publish the fast Fourier transform.
- **1992:** The JPEG standard compresses photos with a close cousin of the idea, the discrete cosine transform.

The picture itself is far older than the algebra. Ptolemy's Almagest, written in the 2nd century CE, tracked the planets with circles riding on circles, known as epicycles.

## The idea, simply

Imagine a stick spinning round like a clock hand. If you only watch how high its tip is, it goes up and down in a smooth wave. A bigger circle makes taller waves, and spinning faster makes the waves come quicker.

Now put a small spinning circle on the tip of a bigger one, then another, and another. With the right sizes and speeds, their wiggles add up to a wave with square corners. More circles make the corners sharper, but a little bump always stays at each jump.

Draw any loop you like, and the computer works out a set of spinning circles that traces it. The biggest circles give the rough shape and the tiny ones add the details. Often a handful of circles is enough to recognise your drawing.

This trick is everywhere. A musical note is a mix of simple waves, which is part of why a clarinet and a violin sound different. Pictures can be saved using mostly their biggest ripples, and a sharp click needs lots of waves to build. Spinning circles work like a building kit for wiggles and shapes.

## The idea, properly

**One circle.** Spin an arrow around a circle and watch only its height. Traced over time, that height is a sine wave, the smoothest possible wiggle. The radius of the circle sets how tall the wave is, which is called its amplitude. The speed sets how many waves pass each second, which is called its frequency.

**Circles on circles.** Stack circles so that each one spins on the tip of the one before. Give them speeds 1, 3, 5, 7 and so on, the odd numbers, and sizes 4/π, 4/(3π), 4/(5π) and so on, so each circle's size shrinks in step with its speed. The height of the last tip starts to look like a square wave. Adding more circles sharpens the corners.

Look closely at the jump, though. The curve overshoots the jump. More circles make that bump narrower, and its height settles at about 9% of the jump. It never shrinks away. This is the Gibbs phenomenon. Away from the jump, the sums settle on the true value. Exactly at the jump, they settle on the midpoint.

**Any closed loop.** Any closed drawing can be rebuilt from spinning circles. When you draw on the board, the game samples your loop at 256 evenly spaced points, treats each point as a complex number, and runs a discrete Fourier transform. Each result except the fixed centre is one circle, described by a speed, a size and a starting angle. With 256 samples you get 256 terms: one fixed centre and 255 spinning circles. The circles are sorted biggest first, so the first few carry the rough shape and the later ones add finer and finer detail.

**Sound.** A steady note from an instrument is a stack of frequencies: the base pitch plus whole-number multiples of it, called harmonics. The mix of their sizes is much of what makes two instruments sound different on the same pitch. In the game, odd harmonics only sound hollow, close to a clarinet's low notes. All harmonics at size 1/n sound bright and buzzy. The game plays its tones at 220 Hz. Real instruments also change over the length of a note; the game's tone is steady.

**Pictures.** A picture can be split into flat ripples of many sizes and directions. Keep only the biggest few and the picture survives; the small ripples carry fine detail. The faint ripples you see beside sharp edges are the Gibbs overshoot again. JPEG uses a related idea: it cuts a photo into 8×8 tiles, describes each tile with cosine waves, and stores the weak ones coarsely or not at all.

**Sharp spikes.** A slow, smooth bump needs only a few circles. A sharp spike needs many. When you narrow a pulse, its frequencies spread out. You cannot make a signal both very short in time and very narrow in frequency. The same mathematics appears in quantum physics as the uncertainty principle.

### Key numbers

- **1807:** Fourier's memoir on heat goes to Paris. **1822:** his book is published.
- **Speeds 1, 3, 5, 7…** with sizes **4/π, 4/(3π), 4/(5π)…** build a square wave.
- **About 9%:** the overshoot at a jump, however many circles you add.
- **256:** the number of sample points the game takes from your drawing; it gets back a fixed centre and 255 circles.
- **8×8:** the size of the tiles JPEG cuts a photo into.
- **220 Hz:** the pitch the game uses to play its tones.

## What you can try in the game

**Chapter 1, One circle.** Use the Speed and Radius sliders on a single spinning arrow and watch the wave it traces. A bigger radius makes taller waves; a faster speed packs the waves closer together.

**Chapter 2, Adding circles.** Use the Circles slider to stack more and more circles on top of each other and watch a square wave appear. Keep an eye on the jump: the corners get sharper, the bump gets narrower, but the bump never drops below about 9%.

**Chapter 3, Draw anything.** Draw a loop on the board with your finger or mouse, and watch spinning circles redraw it. Slide the "Circles used" control down to see how few you need before the shape is recognisable, or press "Build up from 1". There are two ready-made examples, a musical note and a star.

**Chapter 4, Where it shows up.** Three tabs. Sound: pick a mix of harmonics (Pure, Odd only, All at 1/n, All at 1/n²), set the highest harmonic and play it at 220 Hz. Pictures: choose how many ripples to keep and watch the picture survive or blur. Sharp spikes: change the pulse width and watch a narrow pulse need far more circles than a wide one.

**Chapter 5, What it means.** A short summary of the whole journey from one circle to any loop.

## Common mistakes

- **"More circles will eventually remove the bump at a jump."** They will not. More circles make the Gibbs overshoot narrower, but it stays at about 9% of the jump however many terms you add.
- **"The circles give an exact copy of the drawing."** Every picture in the game uses a finite number of circles, so every curve is an approximation. In the drawing chapter, the fixed centre and 255 circles match the 256 sample points, and between those samples the curve is a smooth interpolation.
- **"Fourier proved his claim straight away."** He did not. His claim that any function can be written this way was challenged in his own time, by Lagrange and Laplace among others. Making the conditions precise took later mathematicians, including Dirichlet, Riemann and Lebesgue, most of a century.
- **"Circles on circles were a modern invention."** The picture is much older than the algebra. Ptolemy used circles riding on circles in the 2nd century CE.
- **"Fourier was studying sound or music."** His question was about heat: how temperature changes as heat spreads through a solid.
- **"Keeping the biggest ripples is all JPEG does."** The game's picture demo only keeps the largest coefficients. Real image formats also quantize and encode them.

## What we don't know or simplified

- Every picture in the game uses a finite number of circles, so every curve is an approximation.
- At a jump, the partial sums overshoot by about 9% of the jump height however many terms you add. Away from the jump they settle on the true value; exactly at the jump they settle on the midpoint.
- Fourier's claim needed conditions. Making them precise took later mathematicians, including Dirichlet, Riemann and Lebesgue, most of a century.
- The drawing chapter uses the discrete Fourier transform. It works on 256 samples and gives 256 terms: one fixed centre and 255 spinning circles. Between samples the curve is a smooth interpolation.
- The picture demo only keeps the largest coefficients of a 2D transform. Real image formats also quantize and encode them.
- The sound demo plays a steady tone; real instruments change over the length of a note.

## Sources

- Joseph Fourier, Théorie analytique de la chaleur (Paris, 1822).
- J. Willard Gibbs, "Fourier's Series", letter in Nature 59 (1899), on the overshoot near a jump.
- Claudius Ptolemy, Almagest (Alexandria, 2nd century CE), on epicycles.
- P. G. Lejeune Dirichlet, "Sur la convergence des séries trigonométriques qui servent à représenter une fonction arbitraire entre des limites données", Journal für die reine und angewandte Mathematik 4 (1829).
- Henry Wilbraham, "On a certain periodic function", Cambridge and Dublin Mathematical Journal 3 (1848).
- James W. Cooley and John W. Tukey, "An algorithm for the machine calculation of complex Fourier series", Mathematics of Computation 19 (1965).
- ITU-T Recommendation T.81 (1992), the JPEG still-image standard.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Fourier's 1807 question about how heat spreads. Explain the simple version (one spinning circle makes a wave) before the advanced one (any loop as a sum of circles). Use the key numbers: 256 samples, about 9% overshoot, 1822. Correct the common mistakes, especially that more circles remove the bump. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Draw anything.
