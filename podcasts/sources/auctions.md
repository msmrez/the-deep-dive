# Honest Bids

## Episode facts

- **Game:** Honest Bids, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/7QaN8bdHd94WcSS1srajna
- **One-line idea:** Bid against rivals for maps and jars of coins, and find the auction rule where telling the truth is your best move.
- **Chapters:** 0 Origins, 1 Sealed bids, 2 Second price, 3 Same money, 4 Winner's curse, 5 What it means.

## Where the idea came from

Auctions are very old. The Greek historian Herodotus wrote, around 430 BC, that Babylonian villages once held a yearly auction of brides. Romans sold war booty and estates at public sales, and the English word comes from the Latin auctio, an increase. Roman historians report that in AD 193 the Praetorian Guard sold the throne itself to the highest bidder.

For most of that history nobody asked how bidders should think. The seller wanted a high price and each bidder wanted a bargain, so everyone bluffed. A sealed bid was a guessing game about the other envelopes.

In 1961 William Vickrey, an economist at Columbia University, studied sealed tenders. He showed that if the winner pays the second-highest bid, nobody gains by bidding anything but their true value. He also found that, in simple cases, the main formats raise the same money on average. Twenty years later, in 1981, Roger Myerson, and John Riley with William Samuelson, proved this in general.

Stamp dealers had already run sales like this by post in the 19th century. Since 1994 governments have used auction theory to sell radio spectrum, and search engines run billions of small auctions for ads. Vickrey shared the Nobel prize in economics in 1996 with James Mirrlees. He died on 11 October 1996, three days after the prize was announced. In 2020 Paul Milgrom and Robert Wilson won the Nobel for auction theory and new formats.

The timeline the game shows:

- **c. 430 BC:** Herodotus writes that Babylonian villages once held a yearly marriage auction.
- **1961:** William Vickrey analyses the second-price sealed-bid auction.
- **1981:** Myerson, and Riley and Samuelson, prove revenue equivalence in general.
- **1994:** The US FCC starts selling radio spectrum licences by auction.
- **1996:** Vickrey shares the Nobel prize in economics with James Mirrlees.
- **2020:** Paul Milgrom and Robert Wilson win the Nobel for auction theory and new formats.

## The idea, simply

People have sold things to the highest bidder for thousands of years. In 1961 an economist asked a simple question: can you set the rules so that every bidder's best move is to say what the thing is really worth to them? He found that you can.

Imagine everyone writes a price on a secret note. If the biggest note wins and pays what it says, writing down the full amount the thing is worth to you gains you nothing, so you write less and hope it is still enough. Now change one rule: the winner pays the second-biggest number, not their own. Your note then only decides whether you win, never how much you pay. So the best thing to write is exactly what the thing is worth to you.

Under simple conditions, the two rules earn the seller about the same money on average. And when nobody knows the true worth of what is for sale, the winner is usually the one who guessed highest, so winning often means paying too much. The fix is to bid less than your guess.

## The idea, properly

**First price.** The map for sale is worth a certain amount to you: your value. Three rivals have values of their own, which you cannot see. Each of you seals one bid. The highest bid wins and pays exactly that bid. This is the first-price sealed-bid auction, used for many government tenders and house sales by sealed offer. Your profit is your value minus your bid if you win, and zero if you lose. Bid your full value and you never profit. Bid low and you profit more when you win, but you win less often. The best amount depends on what the rivals do, which you have to guess.

In the game the rivals follow the textbook strategy for four bidders whose values are spread evenly: each bids three quarters of their value. Against them, your average profit peaks when you also bid three quarters of your value. Real rivals do not hand you their strategy.

**Second price.** This is Vickrey's second-price sealed-bid auction. Your price, if you win, is the highest rival bid; call it h. Any bid above h wins and pays h. Any bid below loses. If your value is above h, you want to win, and bidding your value wins; bidding lower can only lose you a profitable sale. If your value is below h, you want to lose, and bidding your value loses; bidding higher can only win you a sale at a loss. Economists say honest bidding is a weakly dominant strategy: it is at least as good whatever the others do, and you do not need to guess their bids.

**Revenue equivalence.** Give every bidder a fresh value between $0 and $100, evenly spread. Under first price each bidder bids (n−1)/n of their value with n bidders. Under second price each bids their value. The two spreads of prices look different, and first-price prices bunch more tightly, but the averages match. Both settle on (n−1)/(n+1) of $100, which is $60 with four bidders. This holds when bidders are alike, care only about expected money, have independent private values, and the highest value always wins.

**The rising-price auction.** In an English auction an asking price climbs and bidders drop out when it passes their value. The last one left pays about the price where the second-to-last gave up, which is the second-highest value. With private values this is the second-price auction played out loud.

**The winner's curse.** Now a jar of coins is worth the same to everyone, a common value, but nobody knows it. Each of six bidders gets an honest estimate that can be up to $30 off either way. Each estimate is right on average, but the winning estimate is not, because the sale picks out the highest one. If you win, you learn that five other people guessed lower than you, which is bad news about the jar. When everybody bids their estimate, the winner loses about $13 a jar on average. Engineers at Atlantic Richfield described this in 1971 for oil leases in the Gulf of Mexico, where companies kept winning tracts that turned out poorer than they had estimated. A sensible bidder asks: what is the jar worth, given that I won?

**Spectrum.** Radio licences are worth similar amounts to each phone company, so the winner's curse is a real risk, and licences fit together in groups. For the FCC's first auctions in 1994, Milgrom and Wilson, with Preston McAfee, proposed the simultaneous multiple-round auction: all licences open at once, with prices rising round by round, so bidders can correct their estimates as the sale goes on. When several European countries sold 3G licences in 2000, similar licences fetched very different prices, and economists have tied part of the gap to how each sale was designed.

**Mechanism design.** Designing rules so that honesty is each player's best move is now a field of its own, mechanism design. Myerson's 1981 paper on the optimal auction is one of its foundations.

### Key numbers

- **3/4:** the share of their value each rival bids in chapter 1, the textbook first-price strategy with four bidders.
- **(n−1)/n:** the first-price textbook bid with n bidders.
- **(n−1)/(n+1):** the seller's average take, as a share of the top possible value, under either rule.
- **$60:** that average with four bidders and values from $0 to $100.
- **$30:** the most a jar estimate can be off, either way.
- **−$13:** the winner's average loss per jar when all six bidders bid their own guess.
- **$15 to $20:** the range of shading the game suggests trying on the jars.

## What you can try in the game

**Chapter 0, Origins.** A saleroom with an easel, a rostrum and paddles, and a timeline from Herodotus to the 2020 Nobel prize.

**Chapter 1, Sealed bids.** Each lot is an old map worth a set amount to you. Set your bid, seal it and see the rivals' envelopes open. Press Show the odds to see your average profit for every bid against the rivals; the peak sits at three quarters of your value. Ties go to the envelope that arrived first, and yours always arrives last.

**Chapter 2, Second price.** Same maps, but the winner pays the top rival bid. Drag a "what if" slider for the rivals' top bid and watch your profit line: a flat line with one step. The bottom chart shows your bid's profit minus an honest bid's for every possible rival top bid, and it never goes above zero. A Bid my value button and a second tally show what honesty would have earned.

**Chapter 3, Same money.** Change the number of bidders and run 100, 1,000 or 10,000 simulated sales under both rules. Watch the two averages meet the theory line. The Rising price tab runs an English auction; make the price step smaller, from $10 down to 10 cents, and the final price gets closer to the second-highest value.

**Chapter 4, Winner's curse.** Bid on jars of coins, set how far below your estimate to bid, or bid on 100 jars at once. Try shading by $15 to $20 and watch your average turn around. You will win far less often.

**Chapter 5, What it means.** A summary of the four lessons, the link to mechanism design, and the small print.

## Common mistakes

- **"Bidding your full value is always honest and safe."** Under first price, bidding your value wins you nothing. You shade, and guess how far.
- **"In a second-price auction you should still bid a bit below your value."** Your bid only decides whether you win, never what you pay. Bidding lower can only lose you a profitable sale; truth is never worse.
- **"The second-price rule must cost the seller money."** Under the textbook conditions both rules raise the same money on average: (n−1)/(n+1) of the top value, $60 with four bidders.
- **"If everyone's estimate is right on average, the winner's is too."** The sale picks out the highest estimate, so the winner's is biased upward. Bidding your guess loses about $13 a jar.
- **"Truth-telling is always best in any second-price sale."** It holds for one item with private values. It can break with several items, with budgets, or when the seller can cheat by inventing a bid.
- **"Ad auctions are Vickrey auctions."** They use a generalised second-price rule for several slots at once, and with more than one slot it does not make truthful bidding dominant.

## What we don't know or simplified

- The bots bid by formula. Real bidders shade inconsistently, bid in round numbers, and sometimes overbid in second-price auctions in lab experiments.
- Revenue equivalence needs alike, risk-neutral bidders with independent private values. With risk-averse bidders first price tends to raise more. With linked values, Milgrom and Weber showed in 1982 that rising and second-price auctions tend to raise more than first price.
- Values are drawn evenly from $0 to $100, rounded to whole dollars in chapters 1 and 2. The jar estimates have evenly spread errors up to $30.
- The part design played in the 2000 3G sales is something economists have tied to "part of the gap", not the whole of it.

## Sources

- W. Vickrey (1961). Counterspeculation, auctions, and competitive sealed tenders. Journal of Finance 16(1), 8–37.
- R. B. Myerson (1981). Optimal auction design. Mathematics of Operations Research 6(1), 58–73.
- J. G. Riley and W. F. Samuelson (1981). Optimal auctions. American Economic Review 71(3), 381–392.
- P. R. Milgrom and R. J. Weber (1982). A theory of auctions and competitive bidding. Econometrica 50(5), 1089–1122.
- E. C. Capen, R. V. Clapp and W. M. Campbell (1971). Competitive bidding in high-risk situations. Journal of Petroleum Technology 23(6), 641–653.
- D. Lucking-Reiley (2000). Vickrey auctions in practice: from nineteenth-century philately to twenty-first-century e-commerce. Journal of Economic Perspectives 14(3), 183–192.
- The Nobel prize in economic sciences 1996 (W. Vickrey, J. Mirrlees) and 2020 (P. Milgrom, R. Wilson), nobelprize.org.
- Herodotus, Histories, book 1.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Vickrey's 1961 paper and his Nobel days before he died. Explain the simple version (pay the second bid and honesty is safe) before the advanced one (revenue equivalence, the winner's curse). Use the key numbers: 3/4, (n−1)/(n+1), $60, −$13. Correct the mistakes, especially that bidding below value is always wise. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, Winner's curse.
