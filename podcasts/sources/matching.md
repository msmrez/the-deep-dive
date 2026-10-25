# Stable Matches

## Episode facts

- **Game:** Stable Matches, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/BTBd8bkZkNtSLhv4mA8H7V
- **One-line idea:** Pair applicants with places so that no applicant and place would both rather swap. Gale and Shapley showed it can always be done.
- **Chapters:** 0 Origins, 1 Match by hand, 2 The algorithm, 3 Who gets the better deal, 4 Real markets, 5 What it means.

## Where the idea came from

In 1962 David Gale and Lloyd Shapley published a short paper, College Admissions and the Stability of Marriage, in the American Mathematical Monthly. Colleges rank applicants and applicants rank colleges. Can you pair them so that no applicant and college would both rather be together than with what they got? They called such a pairing stable. They proved one always exists, and gave a simple way to find it: applicants apply, each college holds its best offer so far and turns the rest away, and nobody commits until the end. Marriage was their simplest example. In the game the two sides are applicants and places.

The idea was already at work. In the 1940s American hospitals competed for medical graduates by making offers earlier and earlier. From 1952 a central clearinghouse, now the National Resident Matching Program, made the matches instead. In 1984 Alvin Roth showed its method was equivalent to Gale and Shapley's.

Roth went on to help redesign that match, school admissions in New York and Boston, and kidney exchange. In 2012 he and Shapley shared the Nobel memorial prize in economics, "for the theory of stable allocations and the practice of market design". Gale had died in 2008.

The timeline the game shows:

- **1952:** A central clearinghouse starts matching US medical graduates to hospital posts.
- **1962:** Gale and Shapley, College Admissions and the Stability of Marriage.
- **1984:** Roth shows the medical match had been using the same idea.
- **1999:** Roth and Peranson publish their redesign of the medical match.
- **2003:** New York City high schools adopt deferred acceptance. Boston follows in 2005.
- **2012:** Roth and Shapley share the Nobel memorial prize in economics.

## The idea, simply

Imagine students who each want a school, and schools that each want students. Each student has a list of favourite schools, and each school has a list of favourite students. A pairing is wobbly if a student and a school both like each other more than the partners they ended up with. Two mathematicians showed there is always a way to pair them up so that nobody is left wobbly.

Their method is simple. Students ask their favourite school that has not turned them down yet. Each school keeps the best student who has asked so far, says "maybe", and turns the others away. When nobody is left to ask, the pairs it ends with always hold together.

Sometimes more than one pairing holds together, and whichever side does the asking gets the better one. With this method the askers can never gain by fibbing about what they want. A stable pairing does not make everyone happy. It just means nobody has a better option that also wants them, so nobody has a reason to break away. That simple promise has shaped how young doctors and school children get matched.

## The idea, properly

**Blocking pairs and stability.** A blocking pair is a student and a school who both prefer each other to the partner they have now. They would happily ignore the matching. A matching is stable when it has no blocking pair.

**Deferred acceptance.** The procedure runs in rounds:

1. Every student without a seat asks the best school they have not asked yet.
2. Each school looks at the students who asked plus the one it is holding, keeps its favourite, and turns the rest away.
3. Repeat until nobody is left without a seat to ask for.

A school's yes is only "maybe": it can drop a held student for a better one. That is the "deferred" in the name.

**Why it always works.** It stops, because each round someone crosses a school off a finite list. A school only ever trades up. Now take any student, say Dev, who prefers some school to the one he ends with. He asked that school first and was turned away for someone it liked more, and it has only traded up since. So that school does not want Dev. That leaves no blocking pair.

**Who gets the better deal.** When there is more than one stable matching, Gale and Shapley proved more: when students ask, every student gets the best school they could have in any stable matching. When schools ask, each school does as well as it can. The asking side gets its best stable outcome, the other side its worst. Telling the truth is safe for the side that asks. No stable procedure can stop both sides from gaining by misreporting; under deferred acceptance the receiving side sometimes can.

**The Boston rule.** Under immediate acceptance, in round one every student applies to their first choice and schools fill seats for good. Round two uses second choices for the seats left, and so on. Here a sincere first choice can cost you your second. Deferred acceptance removes that trap, which is part of why Boston dropped the rule in 2005.

**A school district.** The game's toy town has 200 students, 10 schools and 190 seats. Schools give priority to students from their own neighbourhood, then use a lottery. A gaming family knows how many students put each school first and where it stands in each school's priority order, and moves to the top the best school that would take it in round one. Under deferred acceptance this trick cannot help. Boston really does give more first choices, even judged by true lists. The cost falls elsewhere: a sincere family that aims high and misses can slide far down its list, and many students end up with a fair complaint. A "fair complaint" means a student lost a seat they wanted to someone the school ranks lower, or a seat they wanted was left empty.

**Kidney exchange.** A different matching problem. A patient has a willing donor whose kidney does not suit them. Pairs swap donors in a cycle: pair 1's donor gives to pair 2's patient, pair 2's donor to pair 3's, and pair 3's back to pair 1's. The task is to find cycles and chains of compatible swaps, not stable pairs. The New England Program for Kidney Exchange began in 2004.

### Key numbers

- **1962:** Gale and Shapley's paper, American Mathematical Monthly 69, pages 9–15.
- **1952:** the start of the central medical match.
- **4 students, 4 schools:** the hand-matching puzzle, one seat each.
- **200 students, 10 schools, 190 seats:** the toy district.
- **3, 5 or all 10:** choices each student may list in the district.
- **2003 and 2005:** New York and Boston adopt deferred acceptance.
- **2012:** Roth and Shapley's Nobel memorial prize.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from the 1952 medical match to the 2012 prize.

**Chapter 1, Match by hand.** Four students, four schools. Tap a student and then a school, or drag, to re-pin strings; the two students trade places. A flashing amber string marks a blocking pair. Keep going until none is left, or ask to be shown one pair from an answer.

**Chapter 2, The algorithm.** Step through deferred acceptance round by round, or press Play, and watch schools hold and drop offers.

**Chapter 3, Who gets the better deal.** With new preferences there are two stable matchings. Switch between Students ask and Schools ask. Then try lying: pick a person, reorder their reported list, and see how they do by their true list. Try Dev under each rule, then Northfield or Eastgate under deferred acceptance.

**Chapter 4, Real markets.** Run the district under deferred acceptance or the Boston rule, cap the list at 3, 5 or all 10 choices, and set the share of families who game Boston at none, 30% or 60%. Each dot is a student, coloured by where their school sits on their true list.

**Chapter 5, What it means.** Four cards: stable means no one wants to swap, one always exists, whoever asks does best, and rules shape behaviour.

## Common mistakes

- **"A stable matching makes everyone happy."** Stability is a modest promise. It only means nobody has both a better option and a willing partner.
- **"It doesn't matter which side asks."** The asking side gets its best stable outcome and the other side its worst.
- **"Nobody can ever gain by lying under deferred acceptance."** The asking side cannot, but the receiving side sometimes can. And caps on list length mean truth-telling is no longer always the best move, even for the askers.
- **"More first choices means a better system."** Boston does give more first choices, but sincere families who aim high and miss can slide far down their lists, and many students have a fair complaint.
- **"Kidney exchange is the same problem."** It is a different matching problem: finding cycles and chains of compatible swaps, not stable pairs.

## What we don't know or simplified

- Preferences in the game are fixed, strict and known. Real people are unsure, change their minds and tie.
- Real school systems break ties in priority with lotteries, and how they do it matters.
- Caps on list length, like the 5 in chapter 4, mean truth-telling is no longer always the best move, even under deferred acceptance.
- The medical match must place couples together. With couples a stable matching may not exist, which is part of why its redesign needed more than the 1962 procedure.
- The district in chapter 4 is a toy with invented numbers. It shows the direction of the effects, not their real size.

## Sources

- D. Gale and L. S. Shapley, College Admissions and the Stability of Marriage, American Mathematical Monthly 69 (1962), 9–15.
- L. E. Dubins and D. A. Freedman, Machiavelli and the Gale–Shapley Algorithm, American Mathematical Monthly 88 (1981), 485–494.
- A. E. Roth, The Economics of Matching: Stability and Incentives, Mathematics of Operations Research 7 (1982), 617–628.
- A. E. Roth, The Evolution of the Labor Market for Medical Interns and Residents: A Case Study in Game Theory, Journal of Political Economy 92 (1984), 991–1016.
- A. E. Roth and E. Peranson, The Redesign of the Matching Market for American Physicians, American Economic Review 89 (1999), 748–780.
- A. Abdulkadiroğlu, P. A. Pathak and A. E. Roth, The New York City High School Match, American Economic Review Papers and Proceedings 95 (2005), 364–367.
- A. E. Roth, Who Gets What, and Why (2015).
- The Royal Swedish Academy of Sciences, Prize in Economic Sciences in Memory of Alfred Nobel 2012, to Alvin E. Roth and Lloyd S. Shapley.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Gale and Shapley's 1962 paper and the 1952 medical match. Explain the simple version (ask, hold the best offer, turn down the rest) before the advanced one (who asks wins, the Boston rule). Use the key numbers: 1962, 200 students, 10 schools, 2012. Correct the mistakes, especially that stable means happy. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, Match by hand.
