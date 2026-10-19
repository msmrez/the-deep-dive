# Simpson's Reversal

## Episode facts

- **Game:** Simpson's Reversal, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/GibmWFijTXr5hruiZY7RKg
- **One-line idea:** A trend that holds inside every group and flips when you add the groups together.
- **Chapters:** 0 Origins, 1 Two treatments, 2 Why it flips, 3 Berkeley, 4 Which table?, 5 What it means.

## Where the idea came from

Around 1900, statisticians were learning to measure association from tables of counts. In 1899 Karl Pearson and colleagues warned that mixing separate groups could produce a correlation that none of the groups showed alone. In 1903 George Udny Yule found the same trap in tables of yes-or-no counts: an association could appear in a pooled table and vanish inside each part, or the reverse.

The common belief, then and now, is simple. If something is true in every part, it is true of the whole. For rates, it need not be.

In 1951 Edward H. Simpson wrote a four-page paper on reading three-way tables. He gave two examples with the same counts and argued that the sensible reading differed between them. The arithmetic could not choose for you.

In 1972 Colin Blyth called the effect "Simpson's paradox", and the name stuck. Nothing in it breaks arithmetic. It is a warning about what totals hide, and about which table answers your question.

The timeline the game shows:

- **1899:** Karl Pearson and colleagues warn that mixing distinct groups can create a correlation that no single group shows.
- **1903:** George Udny Yule, in Biometrika, shows associations in tables of counts appearing or vanishing when groups are pooled.
- **1951:** Edward H. Simpson's paper on three-way tables appears in the Journal of the Royal Statistical Society, Series B.
- **1972:** Colin Blyth, in the Journal of the American Statistical Association, calls it "Simpson's paradox".
- **1975:** Bickel, Hammel and O'Connell use it to read UC Berkeley's graduate admissions in Science.
- **2000:** Judea Pearl's book Causality ties the choice of table to the causal story behind the data.

## The idea, simply

You might think that if something is true for every part of a group, it must be true for the whole group too. For scores like "how many got better", that is not always so. People spotted this over a hundred years ago, and it still fools people today.

A hospital tried two treatments for kidney stones on the same number of patients. Look at the totals and one treatment wins. Split the patients into small stones and big stones, and the other treatment wins in both.

Think of each treatment's total as a see-saw with two buckets: easy cases and hard cases. The bucket with more patients pulls the balance its way. Give one treatment mostly easy cases and its total looks better, even if it does worse in each bucket.

The same numbers can tell two different stories. If the groups were there before anyone was treated, compare inside the groups. If the treatment itself made the groups, look at the total instead.

## The idea, properly

**The kidney table.** Two treatments, A and B, were each given to 350 patients. In total, A cleared 273 of 350, 78%, and B cleared 289 of 350, 83%. B looks better. Split by stone size and it reverses. Small stones: A 81 of 87, 93%; B 234 of 270, 87%. Large stones: A 192 of 263, 73%; B 55 of 80, 69%. A wins in both groups. The reason is who got which treatment. A went mostly to large stones, 263 of its 350, the hard cases. B went mostly to small stones, 270 of 350, the easy ones. These numbers are the widely reproduced summary of an observational study by Charig and colleagues in the BMJ in 1986, where A was open surgery and B a keyhole procedure, percutaneous nephrolithotomy. They are historical study data, shown to teach reasoning, not medical advice.

**Why it flips.** A treatment's overall rate is an average of its groups' rates, weighted by how many patients are in each group. When both treatments see the same mix of easy and hard cases, A must come out ahead, because it wins each group. A reversal needs the mixes to differ.

**Berkeley.** In fall 1973, about 44% of men who applied to graduate study at UC Berkeley were admitted, against about 35% of women. Peter Bickel, Eugene Hammel and J. William O'Connell looked department by department. In the six largest departments, men were admitted at 45% and women at 30% in total. Yet women had the higher rate in four of the six. The lurking variable was department choice. Most men applied to departments A and B, which admitted most applicants. Most women applied to C to F, which turned most applicants away, men and women alike. The paper answers a narrow question: within a department, were women admitted at lower rates? It cannot say why women applied where they did, or whether the departments they chose had fewer places for reasons worth their own scrutiny. The authors themselves suggested that earlier schooling and expectations steered women toward more crowded fields.

**Which table?** Judea Pearl's answer is that the numbers alone cannot decide; you need to know how the data came about. In story 1, the split is by stone size. Doctors see the stone before choosing, large stones push them toward A, and large stones are also harder to clear. Size causes both the choice and the outcome, so compare like with like: use the split table, and A is better. Pearl calls a path like Treatment ← Stone size → Recovery a back-door path, and splitting on stone size blocks it.

In story 2, the same counts are split by blood pressure measured after treatment. The treatment changes blood pressure, and blood pressure affects recovery, so it is one of the routes by which the treatment acts. Splitting on it hides part of the treatment's own effect: use the totals, and B is better. Story 2 also assumes treatments were handed out without regard to anything that affects recovery, for example at random.

The rule of thumb: split on things that shaped who got what. Leave unsplit the things the treatment itself changes.

### Key numbers

- **350 patients each:** the two kidney treatments.
- **78% against 83%:** A and B in total; B looks better.
- **93% against 87%, 73% against 69%:** small and large stones; A wins both.
- **263 of 350 and 270 of 350:** A's large stones and B's small stones, the uneven mixes.
- **About 44% against 35%:** Berkeley men and women admitted, fall 1973.
- **45% against 30%, four of six:** the six largest departments in total, and how many favoured women.

## What you can try in the game

**Chapter 0, Origins.** A page of tallies where each row favours one remedy and the total favours the other, with the timeline from Pearson to Pearl.

**Chapter 1, Two treatments.** Choose A or B from the totals, then switch from "All patients" to "Split by stone size" and watch 700 dots, one per patient, rearrange.

**Chapter 2, Why it flips.** Drag the bins on each treatment's balance beam to change group sizes, or press "The study's mix", "Same mix for both" and "Swap the mixes".

**Chapter 3, Berkeley.** Compare the six largest departments, then press "Women apply like men" or "Men apply like women".

**Chapter 4, Which table?** Switch between stone size and blood pressure, and tap the arrow in the diagram to flip which way cause runs.

**Chapter 5, What it means.** Type counts into your own ledger, deal random tables, or press "Deal until one flips".

## Common mistakes

- **"If it's true in every group, it's true overall."** For rates, it need not be. A wins both stone sizes and loses in total.
- **"The paradox breaks arithmetic."** Nothing breaks. A total is a weighted average, and different weights can flip the ranking.
- **"Always trust the split table."** It depends on how the data came about. Split on what shaped who got what, not on what the treatment changes.
- **"Berkeley proved there was no bias."** The paper answers a narrow question about rates within departments. It cannot say why women applied where they did.
- **"The kidney table tells you which surgery to have."** It is a summary of an observational study, shown to teach reasoning. None of it is medical advice.

## What we don't know or simplified

- The kidney table is the widely reproduced summary of an observational study. Doctors chose treatments, and stone size is only one thing that may have shaped their choices.
- Chapter 2 keeps each group's recovery rate fixed and rounds recoveries to whole patients, so rates wobble slightly as you drag. Each ball stands for about ten patients.
- Berkeley figures cover only the six largest departments. A full analysis also asks whether differences are larger than chance.
- The ledger counts a reversal only when every group strictly favours one side and the total strictly favours the other. Ties count as no reversal.
- How often random tables flip depends on how they are drawn. Here each group size is 1 to 100 and each success count is uniform from 0 to that size, from a fixed seed.

## Sources

- G. U. Yule, "Notes on the theory of association of attributes in statistics", Biometrika 2 (1903).
- E. H. Simpson, "The interpretation of interaction in contingency tables", Journal of the Royal Statistical Society, Series B 13 (1951).
- C. R. Blyth, "On Simpson's paradox and the sure-thing principle", Journal of the American Statistical Association 67 (1972).
- P. J. Bickel, E. A. Hammel and J. W. O'Connell, "Sex bias in graduate admissions: data from Berkeley", Science 187 (1975).
- C. R. Charig and colleagues, "Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy", BMJ 292 (1986).
- S. A. Julious and M. A. Mullee, "Confounding and Simpson's paradox", BMJ 309 (1994), which popularised the kidney table.
- J. Pearl, Causality: Models, Reasoning, and Inference, Cambridge University Press (2000; 2nd edition 2009).
- J. Pearl, "Comment: Understanding Simpson's paradox", The American Statistician 68 (2014).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Yule's 1903 tables, Simpson's 1951 paper and Blyth's 1972 name. Explain the simple version (a see-saw of easy and hard cases) before the advanced one (Berkeley, and Pearl on which table to trust). Use the key numbers: 78% vs 83%, 93% vs 87%, 73% vs 69%, 44% vs 35%. Correct the mistakes. Keep medical content educational; give no verdicts. Close by inviting listeners to open the game and try chapter 2, Why it flips.
