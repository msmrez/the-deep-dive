# Evolving Resistance

## Episode facts

- **Game:** Evolving Resistance, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/SC2XnWqesFpG25KbQGkoHv
- **One-line idea:** Dose a dish of bacteria and watch the rare survivors take over: natural selection fast enough to see.
- **Chapters:** 0 Origins, 1 A dish of bacteria, 2 Already there, 3 Dose matters, 4 The MEGA-plate, 5 Costs and combinations, 6 What it means.
- **Note:** The game is an educational model with illustrative numbers. It is not medical advice, and neither is this episode.

## Where the idea came from

In September 1928 Alexander Fleming, a bacteriologist at St Mary's Hospital in London, noticed that a mould had landed on a plate of Staphylococcus. Around it the colonies had died back. He called the substance it made penicillin and published in 1929, but he could not purify it.

At Oxford, a team led by Howard Florey and Ernst Chain did. In 1940 they showed it protected mice from a deadly infection. The same year Edward Abraham and Chain described an enzyme, made by some bacteria, that destroys penicillin. Resistance was on record before the drug was in wide use.

How do bacteria become resistant? Many thought the challenge itself changed them. In 1943 Salvador Luria and Max Delbrück grew many separate cultures, exposed them to a virus that kills bacteria, and counted survivors. The counts were wildly uneven, which fits random mutations that arose before the exposure.

Fleming, Florey and Chain shared the 1945 Nobel Prize. In his lecture Fleming warned that "the ignorant man may easily underdose himself and by exposing his microbes to non-lethal quantities of the drug make them resistant."

The timeline the game shows:

- **1928:** Fleming sees colonies dying around a stray mould on a culture plate.
- **1940:** An Oxford team shows penicillin protects infected mice. Abraham and Chain report a bacterial enzyme that destroys it.
- **1943:** Luria and Delbrück's fluctuation test: resistance mutations arise before selection.
- **1945:** Fleming, Florey and Chain share the Nobel Prize. Fleming warns about underdosing.
- **1952:** Joshua and Esther Lederberg's replica plating finds resistant mutants that never met the drug.
- **2016:** The MEGA-plate films E. coli evolving across bands of rising antibiotic.

## The idea, simply

A dish fills up with about a billion germs. Once in a long while, one is born slightly different, so the medicine barely hurts it. Add the medicine: the normal germs die, and the odd few get the whole dish to themselves.

The medicine did not teach the germs to resist. The tough ones appeared by chance, before any medicine arrived. The medicine cleared away the normal ones, and the tough few took over. That is natural selection, happening fast enough to watch.

A middle amount of medicine can be the worst: it stops the normal germs while the tough ones keep growing. Being tough against two medicines at once is very rare, like winning two lotteries on the same day. And being tough often costs a germ something, so without the medicine the normal germs can slowly win back.

## The idea, properly

**A dish of bacteria.** The dish starts with 10,000 normal cells. Each divides about once an hour until the dish holds a billion. Every division has a small chance, here 1 in 100 million, of making a resistant mutant. A few mutants usually appear before you do anything. Doses are measured against the MIC, the minimum inhibitory concentration: the lowest drug level that stops normal cells growing. Mutants in the game have an MIC 16 times higher and divide 10% slower. Each dose fades by half every 4 hours. Give an 8× dose and two more as each one fades, and normal cells collapse. The mutants were there all along, and now they have the room.

**Already there.** Luria and Delbrück tested two ideas about E. coli that survive a bacteria-killing virus. If resistance is made by exposure, every cell has the same small chance of turning resistant when the virus arrives, and counts across cultures scatter evenly: the variance is about equal to the average. If mutations are already there, happening at random during growth, one that happens early leaves a huge family, a "jackpot". Most cultures have few resistant cells and a few have very many, so the variance is far larger than the average. Their counts showed the jackpots. In the game each run grows 20 cultures from 100 cells through 17 doublings, about 13 million cells each, with a mutation chance of 1 in 10 million per division. In 1952 the Lederbergs reached the same conclusion with replica plating, tracing resistant bacteria back to colonies that had never touched the drug.

**Dose matters.** Here the drug is held steady for 24 hours on a dish that starts with 1% resistant cells. Three levels matter. The MIC is where normal cells stop growing. The MPC, the mutant prevention concentration, is the level that also stops the least susceptible single-step mutants. Between the two lies the mutant selection window, an idea set out by Xilin Zhao and Karl Drlica. The MSC, the minimal selective concentration, sits below the MIC: there, mutants still grow faster than normal cells. Dan Andersson's group measured such sub-MIC selection in 2011. Below the MSC the cost of resistance wins and mutants lose ground; inside the window they win fastest; above the MPC both die in the model.

**The MEGA-plate.** In 2016 Michael Baym, Roy Kishony and colleagues described the MEGA-plate, a 120 by 60 cm rectangle of agar. Bands of antibiotic rose in steps from the two ends toward the middle, and a camera filmed E. coli spreading. The bacteria paused at each border until a mutant able to grow in the next band appeared, then fanned out. With trimethoprim, lineages reached the central band in under two weeks, at concentrations on the order of a thousand times what stops the starting strain. The most resistant mutants did not always lead: some were trapped behind less resistant neighbours that had already taken the space. The game's toy version is a 160 by 48 grid with five bands, where a daughter gains one resistance step with chance 1 in 2,000.

**Combinations and costs.** If resistance to drug A arises with chance p_A and to drug B with chance p_B, independently, a cell resists both with chance p_A × p_B. With 10^10 cells, p_A = 10^−8 and p_B = 10^−9, the expected number of double mutants is 10^−7: almost certainly none. This reasoning is part of why tuberculosis and HIV are treated with several drugs together. The product rule breaks when one change resists both drugs, such as a pump that expels many drugs, when resistance genes travel together on plasmids, or when one drug is present without the other. Many resistance mutations also slow growth when no drug is around, so normal cells slowly outcompete them, but costs vary from large to none, and compensatory mutations can reduce them, so resistance can linger.

### Key numbers

- **1 in 100 million:** the chance per division of a resistant mutant in chapter 1.
- **10,000 to a billion:** how the dish fills.
- **16 times and 10%:** the mutants' higher MIC and slower division in chapter 1.
- **Variance far larger than the mean:** the jackpot signature of the fluctuation test.
- **MIC, MPC and MSC:** the levels that bound the selection window and sub-MIC selection.
- **120 by 60 cm, under two weeks, about a thousand times:** the MEGA-plate.
- **p_A × p_B, 10^−7:** the chance of double resistance, and the expected count in 10^10 cells.

## What you can try in the game

**Chapter 0, Origins.** Follow the story from Fleming's mould to the MEGA-plate.

**Chapter 1, A dish of bacteria.** Let the dish fill, then give a dose from 0.5× to 40× the MIC. Try an 8× dose and two more as each fades, and change the mutation rate between 10^−7, 10^−8 and 10^−9.

**Chapter 2, Already there.** Run the fluctuation test again and again and compare the uneven jackpot counts with the even counts under the other idea.

**Chapter 3, Dose matters.** Hold the drug at 0.1×, 0.5×, 4× or 40× the MIC and see which kind wins over 24 hours.

**Chapter 4, The MEGA-plate.** Watch cells cross five bands step by step, at 1× or 4× speed, and switch the cost per step between 10% and none.

**Chapter 5, Costs and combinations.** Set the number of cells, the mutation chances for drugs A and B, and the cost of resistance.

**Chapter 6, What it means.** Review the five findings, from a rare mutant taking the dish to the product rule.

## Common mistakes

- **"The drug teaches bacteria to resist."** The fluctuation test showed resistance mutations arise before the drug. The drug supplies the selection.
- **"Any amount of drug helps."** A dose that stops normal cells but spares mutants enriches the mutants fastest, and even levels below the MIC can favour them.
- **"Big resistance needs one giant leap."** On the MEGA-plate, large jumps built from small steps, each crossed by a mutant at the edge of the population.
- **"The most resistant mutant always wins."** Some were trapped behind less resistant neighbours that had already taken the space.
- **"Stop the drug and resistance vanishes."** Fitness costs push back, but often weakly, and compensatory mutations can let resistance linger.
- **"This tells you how to take antibiotics."** The game explains a mechanism. Questions about your own treatment belong with a doctor or pharmacist.

## What we don't know or simplified

- Public advice about antibiotic courses has itself been debated: in 2017 Martin Llewelyn and colleagues argued in the BMJ that the evidence behind the message to always finish the course is weak, and others have responded. The game takes no side.
- Every model is a toy with illustrative numbers. Real mutation rates vary widely between drugs, genes and species.
- Real infections involve the immune system, changing drug levels, tissues the drug reaches poorly, many mutants with different MICs, persister cells that survive without being resistant, and resistance genes that move between bacteria on plasmids.
- Some drugs and stresses can raise mutation rates, which the model leaves out.
- Chapter 1 uses logistic growth with a standard dose-response curve (Regoes and colleagues, 2004). Chance runs come from a seeded generator.

## Sources

- A. Fleming, "On the antibacterial action of cultures of a penicillium, with special reference to their use in the isolation of B. influenzae", Br. J. Exp. Pathol. 10 (1929).
- E. Chain, H. W. Florey et al., "Penicillin as a chemotherapeutic agent", The Lancet (1940).
- E. P. Abraham and E. Chain, "An enzyme from bacteria able to destroy penicillin", Nature 146 (1940).
- S. E. Luria and M. Delbrück, "Mutations of bacteria from virus sensitivity to virus resistance", Genetics 28 (1943).
- A. Fleming, "Penicillin", Nobel Lecture, December 1945.
- J. Lederberg and E. M. Lederberg, "Replica plating and indirect selection of bacterial mutants", J. Bacteriol. 63 (1952).
- X. Zhao and K. Drlica, "Restricting the selection of antibiotic-resistant mutants: a general strategy derived from fluoroquinolone studies", Clin. Infect. Dis. 33 (2001).
- R. R. Regoes et al., "Pharmacodynamic functions: a multiparameter approach to the design of antibiotic treatment regimens", Antimicrob. Agents Chemother. 48 (2004).
- D. I. Andersson and D. Hughes, "Antibiotic resistance and its cost: is it possible to reverse resistance?", Nat. Rev. Microbiol. 8 (2010).
- E. Gullberg et al., "Selection of resistant bacteria at very low antibiotic concentrations", PLoS Pathog. 7 (2011).
- M. Baym et al., "Spatiotemporal microbial evolution on antibiotic landscapes", Science 353 (2016).
- M. J. Llewelyn et al., "The antibiotic course has had its day", BMJ 358 (2017).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Fleming's 1928 mould and Luria and Delbrück's 1943 test. Explain the simple version (rare survivors take over) before the advanced one (selection window, MEGA-plate, combinations). Use the key numbers: 1 in 100 million, MIC, p_A × p_B. Correct the mistakes. Keep it educational, not medical advice, and give no verdict on the finish-the-course debate. Close by inviting listeners to open the game and try chapter 1, A dish of bacteria.
