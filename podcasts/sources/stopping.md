# When to Stop

## Episode facts

- **Game:** When to Stop, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/E2VZmnEj9s7L2KYxaQCxzQ
- **One-line idea:** Candidates arrive one at a time and you can never go back. How long should you look before you leap?
- **Chapters:** 0 Origins, 1 Play, 2 The 37% rule, 3 Variations, 4 Real life, 5 What it means.

## Where the idea came from

In 1611 the astronomer Johannes Kepler lost his first wife, Barbara. Over the next two years he weighed eleven possible matches, and in 1613 he married Susanna Reuttinger, the fifth. He described the search in a long letter. Later writers retold it as an early case of the question: how long should you keep looking?

In 1875 Arthur Cayley posed a related puzzle in the Educational Times: draw lottery tickets one by one and decide when to stop.

The modern puzzle passed between mathematicians by word of mouth in the 1950s. Merrill Flood is often named as an early source. In February 1960 Martin Gardner printed it in his Scientific American column as the game of Googol. Someone writes numbers of any size on slips of paper and turns them over one at a time. You may stop at any slip, and you win if it is the largest of all.

Most people guessed that with many slips the chance of winning must be tiny. It is not: about 37%, however many slips there are. Dennis Lindley published a full solution in 1961. In 1989 Thomas Ferguson's paper "Who Solved the Secretary Problem?" untangled who found what.

The timeline the game shows:

- **1611:** Kepler's first wife dies. Over two years he weighs eleven possible matches.
- **1875:** Cayley poses a lottery puzzle about when to stop drawing tickets.
- **1960:** Martin Gardner's February column introduces the game of Googol.
- **1961:** Dennis Lindley publishes the solution.
- **1966:** John Gilbert and Frederick Mosteller study many versions, including known scores.
- **1989:** Thomas Ferguson asks "Who Solved the Secretary Problem?"

## The idea, simply

Imagine meeting people one at a time, where you must say yes or no on the spot and can never call anyone back. If you say yes too soon, someone better may come later. If you wait too long, the best may already be gone.

Here is a simple plan. Spend the first third or so just looking, and hire nobody. That shows you what "good" looks like. Then hire the first person who beats everyone you have seen. This picks the very best person a bit more than one time in three, even with a huge crowd.

Small changes to the rules change the best plan. If you can see real scores, you can win more often. If every interview costs you something, start hiring sooner. If second best is also fine, you win more often too.

Even the best plan fails more often than it wins, so a miss doesn't mean you chose badly. Real life bends the rules, so treat 37% as a rough guide.

## The idea, properly

**The game.** Candidates arrive in a random order. For each one you see only where they stand among those you have already met: "best so far", or "3rd of 5 so far". You never see a score. Once you pass someone, they are gone. You win only if you hire the best of the whole list. Hire at random and your chance is 1 in n: with 100 candidates, 1%.

Two things are worth noticing. Only a "best so far" candidate can be the overall best, so hiring anyone else is a sure loss. And the first few best-so-fars are cheap: early on, almost anyone is the best so far.

**The cutoff rule.** Skip the first r candidates, then take the first one better than all before. You win exactly when the overall best comes after the skip and nobody between the skip and the best beat the early group. That gives P(win) = (r/n) · Σ 1/(i−1), summed for i from r+1 to n, for r ≥ 1. Skipping nobody means hiring the first candidate, a chance of 1/n. With 10 candidates the best cutoff is 3, which wins with chance 0.3987. The best cutoffs are 2 of 5, 3 of 10 and 7 of 20.

**Why 37%.** For large n, with x = r/n, the chance becomes −x·ln x. Its peak is at x = 1/e ≈ 0.368, and the peak height is also 1/e. So skip about 37% and win about 37% of the time, even for a million candidates. Checking all strategies that use only relative ranks, by working backwards from the last candidate, gives the same answer: a cutoff rule of this kind is optimal.

**Known scores.** Suppose each candidate has a score you can see, drawn from a spread you know in advance, here even between 0 and 1. Then you need no learning phase. Take a best-so-far whose score clears a bar, and lower the bar as fewer candidates remain. With one left you need 0.5; with two left about 0.69. Gilbert and Mosteller worked out these bars in 1966. The chance of hiring the best falls towards about 58% as the list grows, well above 37%.

**Waiting costs.** If every interview costs a fixed slice of the prize, longer searches cost more, so the best cutoff moves earlier. When interviews are expensive enough, the best you can do is hire the first person.

**Top two is fine.** If you win with the best or second best, the best plan has three phases: skip, then take only a best-so-far, then also take a second-best-so-far. For large lists the phases switch at about 35% and 67% of the way through, and the chance of winning stays near 57 to 58%.

**Real life.** The puzzle assumes a lot: you know exactly how many candidates there are, they come in random order, you see only rankings, nobody turns you down, you cannot go back, and only the very best counts. House hunting breaks most of these. Parking on the way to a building is a stopping problem too, but you care about distance, not the single best space, so its best rule is a different threshold. In a lab study by Darryl Seale and Amnon Rapoport (1997), people tended to stop searching earlier than the best rule says. The win-chance curve is flat near its top: skipping anywhere from 25% to 50% still wins about 35% of the time, so stopping a little early costs little, while stopping very early costs a lot. If a candidate may turn you down and you carry on, the best cutoff moves earlier. And if you must hire someone and want a low rank on average, the 37% rule does badly: about a third of the time nobody qualifies and you are stuck with the last candidate. A rule by Chow, Moriguti, Robbins and Samuels (1964) keeps the average rank below 4 however long the list.

### Key numbers

- **1 in n:** your chance hiring at random; 1% with 100 candidates.
- **37%, or 1/e ≈ 0.368:** the share to skip, and the chance of winning, for long lists.
- **3 of 10, winning 0.3987:** the best cutoff for 10 candidates; 2 of 5 and 7 of 20 for the others.
- **−x·ln x:** the win chance for large lists, with x the share skipped.
- **About 58%:** the win chance with known scores; bars of 0.5 with one left and about 0.69 with two.
- **35% and 67%, winning 57–58%:** the phase switches when the top two count.
- **25% to 50% still wins about 35%:** the flat top of the curve.
- **Below 4:** the average rank under the Chow–Moriguti–Robbins–Samuels rule.

## What you can try in the game

**Chapter 0, Origins.** Read Kepler's search, Gardner's game of Googol, and the timeline to Ferguson in 1989.

**Chapter 1, Play.** Choose 5, 10 or 20 candidates and press "Next candidate" or "Hire this one". Watch your win rate, show the 37% mark, compare with blue dots for what the rule would have done, and let the rule play 1,000 rounds.

**Chapter 2, The 37% rule.** Set the number of candidates and how many to skip, press "Use the best cutoff", and simulate 10,000 rounds. Watch the best share settle towards 1/e.

**Chapter 3, Variations.** Try known scores, waiting costs (such as 0.5% of the prize per interview), and "top two is fine". Play a round or run 10,000.

**Chapter 4, Real life.** Explore stopping early, offers that can be refused, and "good, not best", and see how flat the curve is near its top.

**Chapter 5, What it means.** Revisit the four cards, from 1 in n to the flat top.

## Common mistakes

- **"With many candidates your chance of picking the best must be tiny."** With the cutoff rule it stays about 37%, even for a million candidates.
- **"The 37% rule usually succeeds."** It loses more often than it wins. It is the best you can do, which is different from being likely to succeed.
- **"You must skip exactly 37%."** The curve is flat near its top. Skipping anywhere from 25% to 50% still wins about 35% of the time.
- **"A miss means you chose badly."** The win rate is an average over many rounds. Any single round is mostly luck.
- **"The 37% rule is right for every real decision."** Known scores, costs, refusals, or wanting a good rather than the best result all change the best plan, sometimes a lot.
- **"Kepler used the 37% rule."** His search is retold as an early example, but it did not follow the puzzle's rules.

## What we don't know or simplified

- The model assumes a known number of candidates, a random order, no recall, no refusals (except where stated), and that only the very best counts.
- Real decisions also involve uncertainty about yourself, competition and changing tastes.
- The "known scores" chapter uses scores spread evenly between 0 and 1.
- Numbers for the variations come from backward induction and seeded simulation in the game, not from the cited papers.
- The simulation uses a seeded random generator, so the same seed always gives the same rounds.
- The Kepler story is told from his letter as retold by historians.

## Sources

- T. S. Ferguson, "Who Solved the Secretary Problem?", Statistical Science 4(3), 282–296, 1989.
- M. Gardner, "Mathematical Games", Scientific American, February 1960.
- D. V. Lindley, "Dynamic Programming and Decision Theory", Applied Statistics 10, 39–51, 1961.
- J. P. Gilbert and F. Mosteller, "Recognizing the Maximum of a Sequence", Journal of the American Statistical Association 61, 35–73, 1966.
- Y. S. Chow, S. Moriguti, H. Robbins and S. M. Samuels, "Optimal Selection Based on Relative Rank", Israel Journal of Mathematics 2, 81–90, 1964.
- D. A. Seale and A. Rapoport, "Sequential Decision Making with Relative Ranks: An Experimental Investigation of the 'Secretary Problem'", Organizational Behavior and Human Decision Processes 69(3), 221–236, 1997.
- A. Cayley, "Mathematical Questions with Their Solutions", Educational Times 23, 18–19, 1875.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Kepler's search for a wife and Gardner's 1960 game of Googol. Explain the simple version (look first, then take the first who beats everyone) before the advanced one (1/e and the variations). Use the key numbers: 37%, 3 of 10, about 58% with known scores, 25–50% flat top. Correct the mistakes. Give no verdicts on real-life choices. Close by inviting listeners to open the game and try chapter 1, Play.
