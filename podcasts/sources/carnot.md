# The Heat Engine

## Episode facts

- **Game:** The Heat Engine, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/97QzJSwj32497hqCWjJmZz
- **One-line idea:** Why no engine can turn all of its heat into work, and how the two temperatures it runs between set the limit.
- **Chapters:** 0 Origins, 1 Piston and gas, 2 The Carnot cycle, 3 Try to beat it, 4 Real engines, 5 What it means.

## Where the idea came from

In 1712 Thomas Newcomen's engine began pumping water from a coal mine near Dudley in England. Steam filled a cylinder, a spray of cold water condensed it, and the air pressed the piston down. It worked, and it burned enormous amounts of coal. In 1769 James Watt patented a separate condenser, so the cylinder could stay hot. That saved much of the fuel.

Nobody could say how far such improvements could go. In 1824 a young French engineer, Sadi Carnot, published a short book, Reflections on the Motive Power of Fire. Like most people then, he thought heat was a fluid called caloric. He compared an engine to a water wheel: power comes from heat falling from a hot body to a cold one, and the height of the fall sets the limit. The book drew little notice, and Carnot died of cholera in 1832, aged 36.

In 1834 Émile Clapeyron redrew the argument as a loop on a pressure–volume diagram. Between 1850 and 1854 Rudolf Clausius and William Thomson, later Lord Kelvin, rebuilt it on the new idea that heat is a form of energy. Carnot's limit survived the change. In 1865 Clausius named the quantity behind it: entropy.

The timeline the game shows:

- **1712:** Newcomen's steam engine pumps water from a coal mine near Dudley, England.
- **1769:** James Watt patents the separate condenser, saving much of the fuel.
- **1824:** Sadi Carnot publishes Réflexions sur la puissance motrice du feu.
- **1834:** Émile Clapeyron redraws Carnot's cycle on a pressure–volume diagram.
- **1850–54:** Clausius and William Thomson (Kelvin) rebuild the theory on energy conservation.
- **1865:** Clausius coins the word "entropy".

## The idea, simply

Early steam engines burned mountains of coal to pump water out of mines. A young French engineer asked how good an engine could ever get. His answer: heat does work only while it flows from something hot to something cold, like water falling onto a mill wheel, and the size of the drop sets the limit.

Hot gas pushes a piston out, and that push is useful work. To go again you have to push the piston back in, which costs work too. Push it back while the gas is cold, when it pushes back more weakly, and you come out ahead.

Carnot's loop is the best engine there can be. The gas takes in heat from the fire while hot, hands some heat to the cold side while cold, and the difference becomes work. Even this perfect engine must give heat away, and the share it keeps depends only on the two temperatures. Draw any other loop between the same hottest and coldest temperatures and it never does better.

Real engines get well under the perfect limit, because of friction, leaks and heat moving too quickly. Run an engine backwards and it becomes a fridge or a heat pump: it spends work to move heat from cold to warm.

## The idea, properly

**The gas and the strokes.** The game's cylinder holds one mole of a monatomic ideal gas, such as helium. On the fire, the gas stays at 600 K while it expands, so the fire feeds it heat. On insulation, no heat flows: expanding cools the gas and compressing heats it. On cold water, the gas stays at 300 K and gives its heat away as you compress it. Work done by the gas is the area under its path on the pressure–volume diagram as it expands; you pay back the area under the path as you compress.

**Carnot's cycle.** It has four strokes. First, expand at the hot temperature touching the fire, taking in heat Qh = R Th ln(VB/VA). Second, expand with no heat flow until the gas cools to the cold temperature. Third, compress at the cold temperature, giving out heat Qc. Fourth, compress with no heat flow back to the hot temperature. The strokes with no heat flow are adiabats; for a monatomic ideal gas they follow PV^γ = constant with γ = 5/3. Because both adiabats span the same two temperatures, they shrink both isotherms by the same volume ratio, so Qc/Qh = Tc/Th.

The net work is the area inside the loop, and energy is conserved: W = Qh − Qc. So the efficiency is W/Qh = 1 − Tc/Th, with temperatures in kelvin. Between 600 K and 300 K that is 50%: at least half the heat must go to the cold side, even in a perfect engine. Change the stroke length and the loop grows or shrinks, and so does the work, but the efficiency does not move. Only the temperatures matter.

**Why you cannot beat it.** Any other loop takes in some heat while the gas is cooler than its hottest point, so that heat crosses a temperature gap. Likewise it gives out heat while warmer than the cold side. The entropy ledger shows the cost. The hot reservoir loses entropy Qin/Th, the cold one gains Qout/Tc, and the gas returns to where it started. Clausius showed the total can never fall: ΔS ≥ 0. Rearranged, that is exactly W/Qin ≤ 1 − Tc/Th. Only the Carnot cycle leaves the total unchanged.

**Real engines.** A petrol car engine typically turns about 25–35% of its fuel's energy into work at its best. A coal-fired steam station typically manages about a third. A modern combined-cycle gas power station, which feeds a gas turbine's hot exhaust to a steam turbine, reaches about 60%. Each sits well below its Carnot mark, which the game works out from rough temperatures: burning gas around 2,300 K in a petrol engine, steam around 840 K, turbine gas around 1,700 K, against about 300 K. Real engines fall short because heat enters across large gaps, hot exhaust leaves before it has cooled, and friction and fast strokes waste more. Raising the hot temperature is the main lever, which is why turbine makers fight for heat-proof metals.

**Backwards.** Put work in and the cycle carries heat uphill. For a heat pump, the best heat delivered per unit of work is Th/(Th − Tc). For a fridge, the best heat removed per unit of work is Tc/(Th − Tc). Small temperature gaps make these large: with a room at 20 °C and outdoors at 0 °C, the limit for a heat pump is about 15. Real heat pumps often reach about 2 to 4.

### Key numbers

- **1 − Tc/Th:** the largest share of heat any engine can turn into work, temperatures in kelvin.
- **600 K and 300 K, 50%:** the game's fire and cold water, and the limit between them.
- **ΔS ≥ 0:** every cycle leaves the reservoirs' total entropy the same or higher.
- **25–35%, about a third, about 60%:** typical petrol engine, coal station and combined-cycle station.
- **Th/(Th − Tc):** the heat pump limit; about 15 between 20 °C and 0 °C, against 2 to 4 for real machines.
- **1824 and 1865:** Carnot's book and Clausius's word "entropy".

## What you can try in the game

**Chapter 0, Origins.** Fire, water and a falling stream, 1824: the story from Newcomen to Clausius, with the timeline.

**Chapter 1, Piston and gas.** Drive the strokes yourself. Set the cylinder on the fire, insulation or cold water and drag the piston. Follow the recipe to close a loop, or press "Run a Carnot cycle for me". Put the gas on a reservoir at a different temperature and watch the entropy meter jump.

**Chapter 2, The Carnot cycle.** Change the fire, the cold side and the stroke length. The loop and the work change; W/Qh stays equal to 1 − Tc/Th.

**Chapter 3, Try to beat it.** Drag the corners of a rectangle or triangle, or pick Otto, Stirling, Carnot or Random, and compare your W/Qin with Carnot between the same extremes, with the entropy bookkeeping beside it.

**Chapter 4, Real engines.** Compare real efficiencies with their Carnot marks, then run the cycle backwards as a heat pump or fridge and change the two temperatures.

**Chapter 5, What it means.** Four plates sum up the limit, the 50% example, the bookkeeping and running backwards.

## Common mistakes

- **"A perfect engine could turn all its heat into work."** Even Carnot's ideal engine must pass heat to the cold side. Between 600 K and 300 K, at least half.
- **"A cleverer loop could beat Carnot."** No loop between the same hottest and coldest temperatures does better; doing so would make total entropy fall.
- **"A bigger engine is more efficient."** A longer stroke means more work, but the share of heat turned into work depends only on the temperatures.
- **"You can use Celsius in the formula."** Temperatures must be in kelvin.
- **"Energy is lost in an engine."** Energy is never lost. Heat at a high temperature can do more work than the same amount at a low one, and processes that let heat cross gaps waste that ability.
- **"Carnot understood heat as energy."** His 1824 book treated heat as a fluid called caloric. Only his private notes, published in 1878, long after his death, began to treat heat as motion. His limit survived when Clausius and Thomson rebuilt the theory.

## What we don't know or simplified

- The gas is one mole of an ideal monatomic gas.
- Strokes are frictionless and slow enough to stay in balance, insulation is perfect, and the reservoirs never change temperature.
- In chapter 1, heat across a gap flows instantly.
- The Stirling cycle is shown without a regenerator, and the Carnot preset is drawn from 1,600 short straight lines, so it lands a fraction of a percent under the limit.
- Real-engine figures are typical ranges, not precise claims, and their Carnot marks use rough temperatures.

## Sources

- Sadi Carnot, Réflexions sur la puissance motrice du feu et sur les machines propres à développer cette puissance, Paris, 1824.
- Émile Clapeyron, "Mémoire sur la puissance motrice de la chaleur", Journal de l'École polytechnique, 1834.
- Rudolf Clausius, "Über die bewegende Kraft der Wärme", Annalen der Physik, 1850; and his 1865 paper introducing entropy in the same journal.
- William Thomson, "On the Dynamical Theory of Heat", Transactions of the Royal Society of Edinburgh, 1851.
- Enrico Fermi, Thermodynamics, 1937 (Dover reprint).
- Richard Feynman, The Feynman Lectures on Physics, Vol. I, chapter 44, "The Laws of Thermodynamics".

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Newcomen's coal-hungry engine and Sadi Carnot's 1824 book. Explain the simple version (heat does work only as it falls from hot to cold) before the advanced one (the Carnot cycle and entropy). Use the key numbers: 1 − Tc/Th, 600 K and 300 K, 50%, ΔS ≥ 0. Correct the mistakes, especially the perfect engine. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, Try to beat it.
