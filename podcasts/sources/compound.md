# Interest on Interest

## Episode facts

- **Game:** Interest on Interest, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/AQyn6rKRhv56K3ECpDVjNr
- **One-line idea:** Why money left to compound bends upward, how to guess when it doubles, and how a banker's question led to the number e.
- **Chapters:** 0 Origins, 1 Simple vs compound, 2 The rule of 72, 3 More often, 4 Debts grow too, 5 Real vs nominal, 6 What it means.

## Where the idea came from

Lending at interest is very old. In Mesopotamia, school tablets of the Old Babylonian period, roughly 1900 to 1600 BCE, set loan problems for trainee scribes. One well-known tablet asks how long it takes a sum lent at 20% a year to double, if each year's interest is added to the debt. The answer lies between 3 and 4 years, and the scribe had to work it out without logarithms.

In 1202 Leonardo of Pisa, later called Fibonacci, filled his Liber Abaci with merchants' arithmetic, including problems on money left to earn profit. In 1494 the friar Luca Pacioli's Summa de arithmetica gave a quick way to find doubling time: divide 72 by the rate. He gave no proof.

In 1683 Jacob Bernoulli asked a sharper question. If interest is added twice a year, or monthly, or every instant, does the year-end sum grow without limit? He showed it does not, and that the limit lies between 2 and 3. Leonhard Euler later named that limit e, used it widely, and in his Introductio of 1748 gave its value to many decimal places.

The timeline the game shows:

- **c. 1900–1600 BCE:** Old Babylonian scribes set problems on interest, including how long a loan at 20% takes to double.
- **1202:** Fibonacci's Liber Abaci includes problems on interest and investment.
- **1494:** Luca Pacioli's Summa gives the rule of 72 for doubling.
- **1683:** Jacob Bernoulli asks what happens if interest is added ever more often.
- **1748:** Euler's Introductio sets out e and its value to many decimal places.

## The idea, simply

If you lend money and the interest is added to what you are owed, next year you earn interest on that interest too. Simple interest pays you the same amount every year, like a tap dripping at a steady speed. Compound interest adds each year's earnings to the pile, so next year the bigger pile earns more.

To guess how many years it takes money to double, divide 72 by the interest rate. At 8% a year, 72 ÷ 8 is 9 years.

Compounding works against you when you owe money. If you pay only a little on a card, most of your payment goes on interest, and the debt can take many years to clear. And prices go up over time too: if your savings grow by 5% a year but prices grow by 3%, you can only buy about 2% more each year.

## The idea, properly

**Simple versus compound.** Start with $1,000 at a yearly rate r. With simple interest you earn r × $1,000 every year and never reinvest it: A = P(1 + rt), a straight line. With compound interest each year's interest joins the balance: A = P(1 + r)^t. The balance is multiplied by the same factor every year, so it curves upward. At 7% for 30 years, compounded yearly, $1,000 grows to about $7,612. Simple interest gives $3,100. The game splits each year's balance into the starting sum, what simple interest would have paid, and the extra earned by interest on earlier interest. For a few years that extra is a tiny sliver. Over decades it can become the largest part.

**The rule of 72.** Money doubles when (1 + r)^t = 2, so the exact time is t = ln 2 ÷ ln(1 + r). For small r, ln(1 + r) is close to r, so t is about 0.693 ÷ r, or 69.3 divided by the rate in percent. That is exact for continuous compounding. For yearly compounding at ordinary rates a slightly larger number does better, and 72 works best near 8%. At 8% the exact answer is 9.006 years. 72 also divides neatly by 1, 2, 3, 4, 6, 8, 9 and 12, which made it easy to use by hand. The rule works the other way too: at 3% inflation, prices double in about 24 years.

**More often, and e.** Take $1 at 100% a year. Paid once, you get $2. Paid in n equal parts, each compounded, you get (1 + 1/n)^n: $2.25 for twice a year, about $2.613 monthly and $2.7146 daily. As n grows the result keeps rising but levels off. The limit is e = 2.718281828… The gap shrinks roughly like e ÷ (2n), so a million steps a year still falls short by about 0.0000014. Adding interest at every instant is called continuous compounding: at rate r for t years, A = Pe^(rt). Real accounts quote an annual percentage yield, APY or AER, which already includes compounding, so you can compare offers that compound at different frequencies.

**Debts grow too.** Chapter 4 uses a generic card-style balance, not any real lender's terms. Each month interest of APR ÷ 12 is added, then you pay. The minimum is that month's interest plus 1% of the balance, and at least $25, a common shape for minimum-payment rules. Because the minimum shrinks as the balance shrinks, the debt falls slowly at first and the last part takes years. Paying only the minimum on $3,000 at an illustrative 24% APR takes about 15 years. A modest fixed payment can cut the time and interest a great deal. If the payment is not more than the first month's interest, the balance never falls. Everything you pay always equals the original balance plus all the interest charged.

**Real versus nominal.** The nominal rate is what the account pays in money. Inflation compounds as well. The real rate measures growth in what your money can buy. The quick rule is real ≈ nominal − inflation. The exact version is real = (1 + n) ÷ (1 + i) − 1. The two differ by (n − i) × i ÷ (1 + i): tiny at low rates, larger when inflation is high. This relation is often named after the economist Irving Fisher. When inflation beats the nominal rate, the balance grows on paper while it buys less.

### Key numbers

- **$7,612 and $3,100:** $1,000 at 7% for 30 years, compounded yearly and simple.
- **72 ÷ 8 = 9:** the rule of 72 at 8%; the exact answer is 9.006 years.
- **69.3:** the exact constant for continuous compounding.
- **e ≈ 2.71828:** the most that 100% a year can grow $1 to, however often interest is added.
- **$2.25, $2.613, $2.7146:** $1 at 100% compounded twice a year, monthly and daily.
- **15 years:** paying only the minimum on $3,000 at an illustrative 24% APR.
- **5% minus 3%, about 2%:** the real gain when savings grow 5% and prices 3%.

## What you can try in the game

**Chapter 0, Origins.** Read the scribe's doubling problem and the timeline from Babylon to Euler. Folios collect each chapter's headline result as you go.

**Chapter 1, Simple vs compound.** Set the rate and years and press Replay. Watch the gold band of interest on interest grow from a sliver to the largest part.

**Chapter 2, The rule of 72.** Pick a rate, then switch between the rules of 72, 70 and 69.3. A table compares each rule with the exact answer and shows how far off it is.

**Chapter 3, More often.** Step from yearly through twice, quarterly, monthly and daily to continuously, or set the times per year, and watch $1 climb towards e.

**Chapter 4, Debts grow too.** Start from $3,000 at an illustrative 24% APR. Pay the minimum, then switch to a fixed amount such as $150 a month and compare the time and interest.

**Chapter 5, Real vs nominal.** Set a nominal rate and inflation. The purple line shows savings in today's prices, and bends down when inflation wins.

**Chapter 6, What it means.** A summary of the five lessons, with a pointer to The Yard Sale, another game in The Deep Dive, on repeated percentage bets and wealth.

## Common mistakes

- **"Compound interest is just a bit more than simple interest."** For a few years, yes. Over decades interest on interest can become the largest part: $7,612 against $3,100 after 30 years at 7%.
- **"The rule of 72 is exact."** It is a shortcut. It is very close near 8% and drifts for very low or very high rates; 69.3 is exact only for continuous compounding.
- **"Compounding more often makes money grow without limit."** It helps, with diminishing returns. At 100% a year, $1 never passes e, about $2.72.
- **"Paying the minimum steadily clears a debt."** The minimum shrinks with the balance, so most of each payment covers interest and the last part takes years. A payment that does not cover the first month's interest never clears it.
- **"A bigger balance means I'm better off."** Not if inflation is higher than the nominal rate. The balance can grow on paper while it buys less.
- **"Compound interest guarantees investment growth."** Real returns on investments are uncertain and can be negative.

## What we don't know or simplified

- The game is educational and is not financial advice. All rates, balances and payment rules are illustrative and describe no real product or lender.
- The models assume constant rates, no tax, no fees and no new deposits or spending. Card agreements differ.
- Real inflation varies from year to year and from one household's spending to another's.
- Real returns on investments are uncertain and can be negative; compound interest guarantees nothing about them.
- The historical summary is brief, and the Babylonian tablet is described in general terms rather than translated.

## Sources

- Leonardo of Pisa, Liber Abaci, 1202. English translation by L. E. Sigler, Fibonacci's Liber Abaci, Springer, 2002.
- L. Pacioli, Summa de arithmetica, geometria, proportioni et proportionalita, Venice, 1494.
- J. Bernoulli, on the compound-interest question, Acta Eruditorum, 1690.
- L. Euler, Introductio in analysin infinitorum, 1748.
- E. Maor, e: The Story of a Number, Princeton University Press, 1994.
- E. Robson, Mathematics in Ancient Iraq: A Social History, Princeton University Press, 2008.
- I. Fisher, The Theory of Interest, 1930.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with the Babylonian scribes' doubling problem and Bernoulli's 1683 question. Explain the simple version (interest on interest) before the advanced one (e and real rates). Use the key numbers: $7,612 vs $3,100, 72 ÷ 8 = 9, e ≈ 2.718, 15 years of minimums. Correct the mistakes. Keep it educational, not financial advice. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, Debts grow too.
