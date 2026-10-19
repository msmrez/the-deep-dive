# Who Holds the Power

## Episode facts

- **Game:** Who Holds the Power, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/FDg4nCQrzKxPe8ngcMCJ7n
- **One-line idea:** Seats are not the same as influence. Change a council's votes and see who can actually swing a decision.
- **Chapters:** 0 Origins, 1 Seats and swings, 2 Two ways to count, 3 Luxembourg, 1958, 4 Nassau County, 5 The square-root rule, 6 What it means.

## Where the idea came from

In 1946 the British geneticist Lionel Penrose published a short paper on the statistics of majority voting. He asked how often one voter actually decides a result. In a fair vote among many people, that chance shrinks with the square root of their number. So in a council of delegates, he argued, each delegate's weight should grow with the square root of the population behind them, not with the population itself.

His paper went largely unnoticed for decades. In 1954 Lloyd Shapley and Martin Shubik, building on Shapley's 1953 work on sharing the gains of a game, proposed counting how often a member is the one who completes a winning majority. In 1965 the lawyer John F. Banzhaf III counted swings to argue that the weighted vote on the Nassau County board in New York gave some members no say at all. In 1971 the sociologist James S. Coleman proposed related measures.

Before this, people mostly took power to follow seats. The new habit was to list every way a vote could go and count who decides.

The timeline the game shows:

- **1946:** Lionel Penrose publishes a statistical study of majority voting and the square-root rule.
- **1954:** Lloyd Shapley and Martin Shubik propose an index of power in a committee.
- **1958:** The Treaty of Rome takes effect. The EEC Council weights its six members 4, 4, 4, 2, 2, 1.
- **1965:** John F. Banzhaf III argues that weighted voting in Nassau County, New York, does not work as intended.
- **1971:** James S. Coleman proposes measures of the power to start and to stop collective action.
- **2004:** Wojciech Słomczyński and Karol Życzkowski propose square-root weights for the EU Council.

## The idea, simply

When a group votes, some members get more votes than others. It seems obvious that more votes means more say. A few curious people checked by counting how often each member is the one who tips the result, and found that the answer is often very different.

Take three parties sharing 100 seats: 49, 49 and 2. A plan needs 51 votes. Any two parties together can pass it and no party can alone, so the tiny party matters exactly as much as the big ones. In other councils, a member with votes can have no say at all, because its votes can never be the ones that make the difference.

Having more votes does not always mean having more say. What counts is how often you are the one who decides, and small rule changes, like the number of votes needed, can move that a lot.

## The idea, properly

**Swings.** Each party votes as a block. A group of parties that reaches the quota is a winning coalition. A member is a swing in it if the group would lose without them. A party's share of all swings, over every possible line-up, is its Banzhaf power. With 49, 49 and 2 seats and 51 needed, the winning coalitions are AB, AC, BC and ABC. Each party is a swing in exactly two of them, so each has a third of the power. Move one seat to make 50, 49 and 1: now A is needed in every winning coalition and holds 60%. If the quota is half the seats or fewer, two separate groups could both "win", which real bodies avoid.

**Two ways to count.** Banzhaf lists every winning coalition and marks its swing members; a member's index is its share of those marks. Shapley–Shubik lists every order in which members could join, one by one. In each order exactly one member, the pivot, takes the running total to the quota, and a member's index is its share of the pivots. With n members there are n! orders: 6 for three members, 24 for four. With 50, 30 and 20 seats and 51 needed, the big party is a swing in 3 of 5 cases (60%) and the pivot in 4 of 6 orders (67%). They differ because they imagine different things: Banzhaf treats every coalition as equally likely, Shapley–Shubik every order of joining. Neither is the one true measure; each answers its own question. Penrose's 1946 measure is essentially the same count as Banzhaf's, and Coleman's 1971 measures are close relatives.

**Luxembourg, 1958.** Under the Treaty of Rome the Council of the European Economic Community could act by a qualified majority. France, Germany and Italy had 4 votes each, Belgium and the Netherlands 2 each, Luxembourg 1. A qualified majority was 12 of the 17. Luxembourg could swing a grouping of the other five only if their total was exactly 11. But every other country had an even number of votes, so their totals were always even. Of the 32 possible groupings, Luxembourg's vote changed none. Its Banzhaf index and its Shapley–Shubik index were both exactly zero. Change the quota to 11 or 13 and it gains power. In practice the Council often sought agreement among all members, so the zero describes the voting rule, not Luxembourg's influence at the table.

**Nassau County.** The county, on Long Island, was run by a Board of Supervisors with weighted votes meant to reflect the size of the towns and cities they spoke for. The weights usually quoted from Banzhaf's 1965 article "Weighted Voting Doesn't Work" are: the two Hempstead supervisors 9 each, North Hempstead 7, Oyster Bay 3, Glen Cove 1 and Long Beach 1. That is 30 votes, with 16 needed. Any two of the three largest make at least 16. One large member plus all three small ones makes at most 14. So every decision is settled among the three largest, each with a third of the power, and Oyster Bay, Glen Cove and Long Beach are dummies: they can never swing a result. North Hempstead, with 7 votes, has the same power as each Hempstead member with 9. Banzhaf's counting argument was taken up in later court challenges to weighted voting in New York.

**The square-root rule.** In the game, six imaginary states with 1, 4, 9, 16, 25 and 36 million people each send one delegate to a council, who votes the way their state's majority voted. A citizen changes the council's decision only if their vote tips their own state and their state tips the council. Penrose's result says that if voters choose like independent coin tosses, the first chance is about √(2/πN) for N voters, so it shrinks with √N. The second chance is the state's Banzhaf power in the council. Votes by population over-reward big states; one vote each over-rewards small ones. Square-root votes with a well-chosen quota bring citizens close to an equal say. In 2004 Słomczyński and Życzkowski of the Jagiellonian University in Kraków proposed this for the EU Council, with a quota picked to make citizens' power as equal as possible. It became known as the Jagiellonian compromise. It was one proposal among several; the EU later adopted a double majority of member states and population under the Lisbon Treaty. The coin-toss assumption is the model's biggest simplification, and critics argue that real, non-independent voters change the answer.

### Key numbers

- **49 · 49 · 2 with 51 needed:** each party holds a third of the power.
- **50 · 49 · 1:** the big party's power jumps to 60%.
- **60% and 67%:** the 50-seat party's Banzhaf and Shapley–Shubik power with 50 · 30 · 20.
- **n!:** orders of joining; 6 for three members, 24 for four.
- **4, 4, 4, 2, 2, 1 and 12 of 17:** the 1958 EEC Council; Luxembourg swings 0 of 32 groupings.
- **9, 9, 7, 3, 1, 1 and 16 of 30:** Nassau County; 5 votes with zero power, and 7 votes doing as much as 9.
- **4× people, 2× votes:** the square-root rule.
- **√(2/πN):** Penrose's chance that one voter tips a fair vote of N.

## What you can try in the game

**Chapter 1, Seats and swings.** Press Yes or No on each party and watch for the gold outline that marks a swing. Try 49 · 49 · 2, 50 · 49 · 1 and 40 · 30 · 20 · 10, add or remove a party, and change the votes needed.

**Chapter 2, Two ways to count.** Compare Banzhaf's list of coalitions with Shapley–Shubik's list of orders. Try 50 · 30 · 20, 3 · 1 · 1 · 1 and 49 · 49 · 2, or press "Count them one by one".

**Chapter 3, Luxembourg, 1958.** Pick a country by name to see its chart of groupings, then press "Try every grouping" for all 32. Change the quota from the treaty's 12 to 11 or 13 and watch Luxembourg gain power.

**Chapter 4, Nassau County.** Try every grouping under the board's rule of 16, then change the quota and see whether the three smallest members ever matter.

**Chapter 5, The square-root rule.** Give votes one each, by population or by square root, change the share of council votes needed, and press "Find the fairest quota".

**Chapter 6, What it means.** What power indices read, and what they leave out.

## Common mistakes

- **"More votes means more power."** With 49, 49 and 2, the 2-seat party has the same power as each large one. In Nassau County, 7 votes did as much as 9.
- **"Every member with votes has some say."** Luxembourg in 1958 and three Nassau supervisors had votes that could never change a result.
- **"Banzhaf and Shapley–Shubik must give the same number."** They count different things, 60% against 67% in the game's example. Neither is the one true measure.
- **"Weights proportional to population are fairest."** In Penrose's model they over-reward big states; that is why he proposed square-root weights.
- **"Luxembourg had no influence in the EEC."** The zero describes the voting rule. In practice the Council often sought agreement among all members.
- **"The EU adopted the square-root rule."** It was one proposal among several; the EU adopted a double majority under the Lisbon Treaty.

## What we don't know or simplified

- Banzhaf counts every coalition as equally likely; Shapley–Shubik counts every order of joining as equally likely. Real members have views, allies and habits, so some line-ups never happen.
- Members vote as unbroken blocks. Abstention, agenda-setting, persuasion, vetoes and bargaining are left out.
- The square-root rule assumes independent, coin-toss voters and one delegate per state. Critics argue real voters change the answer.
- The six states in chapter 5 are invented. Historical weights are shown as usually reported, and Nassau's weights changed over the years.
- None of this says which rule a real body should use. That depends on what its members want the rule to protect.

## Sources

- L. S. Penrose (1946), "The Elementary Statistics of Majority Voting", Journal of the Royal Statistical Society 109.
- L. S. Shapley and M. Shubik (1954), "A Method for Evaluating the Distribution of Power in a Committee System", American Political Science Review 48.
- J. F. Banzhaf III (1965), "Weighted Voting Doesn't Work: A Mathematical Analysis", Rutgers Law Review 19.
- J. S. Coleman (1971), "Control of Collectivities and the Power of a Collectivity to Act", in B. Lieberman (ed.), Social Choice.
- D. S. Felsenthal and M. Machover (1998), The Measurement of Voting Power.
- W. Słomczyński and K. Życzkowski (2006), "Penrose Voting System and Optimal Quota", Acta Physica Polonica B 37.
- Treaty establishing the European Economic Community (Rome, 1957), Article 148.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Penrose's 1946 paper and Banzhaf's 1965 Nassau County argument. Explain the simple version (49, 49 and 2 seats, equal power) before the advanced one (Banzhaf vs Shapley–Shubik, the square-root rule). Use the key numbers: 60% and 67%, Luxembourg's 0 of 32, 4× people for 2× votes. Correct the mistakes, especially that more votes means more power. Give no verdicts on which rule is best. Close by inviting listeners to open the game and try chapter 3, Luxembourg, 1958.
