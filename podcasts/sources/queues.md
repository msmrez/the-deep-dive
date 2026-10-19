# Waiting in Line

## Episode facts

- **Game:** Waiting in Line, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/6S3ZkjnPCXU1QsuvNvuLbT
- **One-line idea:** Queueing theory. Why queues explode near full capacity, and what a single shared line and one simple law tell you about waiting.
- **Chapters:** 0 Origins, 1 One till, 2 The hockey stick, 3 One line or many, 4 Little's law, 5 What it means.

## Where the idea came from

In 1908 the Copenhagen Telephone Company took on Agner Krarup Erlang, a mathematician who had spent years as a schoolteacher. Exchanges faced a hard question. How many lines and operators do you need? Too few and callers wait or get cut off. Too many and expensive equipment sits idle. Planners leaned on experience and rules of thumb.

Erlang treated calls as random events. In a 1909 paper he showed that calls placed independently by many subscribers follow Poisson's law: you cannot predict any single call, yet the pattern of counts is predictable. In 1917 he published formulas for the chance that a call is lost when every line is busy, and for the chance that a caller has to wait. Engineers used them for decades, and in 1946 the unit of telephone traffic was named the erlang.

The ideas grew into queueing theory. In 1953 David Kendall gave queues a compact shorthand of the form A/B/c, which is where labels like M/M/1 come from. In 1961 John Little published a proof that the average number in a system equals the arrival rate times the average time spent there. The change was this: waiting became something you could calculate before building anything.

The timeline the game shows:

- **1908:** Erlang joins the Copenhagen Telephone Company.
- **1909:** He shows that calls made at random follow Poisson's law.
- **1917:** He publishes formulas for lost calls and for calls that must wait.
- **1946:** The unit of telephone traffic is named the erlang.
- **1953:** David Kendall's shorthand for queues, such as M/M/1.
- **1961:** John Little publishes a proof of L = λW.

## The idea, simply

When you phone someone or go to a shop, you sometimes wait for a free line or a free till. About a hundred years ago a Danish mathematician at a telephone company worked out how to predict those waits, even though people turn up at random.

Shoppers turn up at random, and each one takes a different time at the till. Even when the till is fast enough on average, a few people arriving close together make a line. When a till is busy half the time, lines stay short. As it gets close to busy all the time, the line shoots up like the blade of a hockey stick. Going from 80% busy to 90% busy more than doubles the crowd.

With three tills, a line for each till can leave you stuck behind a slow shopper while another till sits empty. With one shared line, the next free till always takes the next person, so waits are shorter and fairer. And one simple law ties it together: the number of people inside on average equals how many arrive each minute times how long each one stays.

## The idea, properly

**One till.** Shoppers arrive at an average rate λ (lambda) per minute, and the busy till serves them at an average rate μ (mu). Arrivals form a Poisson process, so the gaps between them are exponential, and each basket takes an exponential amount of time. In Kendall's shorthand this is M/M/1: memoryless arrivals, memoryless service, one till. The ratio ρ = λ/μ (rho) is the utilisation, the share of time the till is busy. If ρ is 1 or more the till cannot keep up and the line grows without limit. Below 1 a line still forms, because arrivals come in clumps and some baskets are huge.

**The hockey stick.** For M/M/1 the long-run averages are L = ρ / (1 − ρ) shoppers in the shop, and W = 1 / (μ − λ) time in the shop. With the till serving one shopper a minute, W = 1 / (1 − ρ) minutes. At 50% busy, L is 1 and W is 2 minutes; at 80%, 4 and 5 minutes; at 90%, 9 and 10 minutes; at 95%, 19 and 20; at 99%, 99 and 100. From 80% to 90% busy, arrivals rise by one eighth, yet the crowd more than doubles. The reason is spare capacity, 1 − ρ, the only thing that clears a clump of arrivals. Cut it from 20% to 10% and clumps take twice as long to clear, while new clumps keep coming.

**One line or many.** With three separate lines, each is its own M/M/1 till at load ρ. At 80% the average wait in line is 4 minutes. One shared line feeding c tills is M/M/c. Erlang's 1917 delay formula, now called Erlang C, gives the chance P that you wait at all, and the average wait in line is P / (cμ − λ). At 80% with 3 tills, P ≈ 0.65 and the wait is about 1.1 minutes, with a smaller spread. "The other line is faster" is mostly arithmetic: with 3 lines that look alike, yours moves fastest only about 1 time in 3. Picking the shortest line helps, yet still loses to the shared line, because line length tells you nothing about the baskets ahead.

**Little's law.** L = λW. L is the average number in the system, λ the arrival rate, W the average time each arrival spends inside. It holds for long-run averages of almost any stable system, whatever the arrival pattern, the service times, the number of tills or the order of service. A coffee shop serving 30 customers an hour, each staying 6 minutes, has 3 people inside on average. If you count 12 people inside and 40 arrive an hour, each stays about 18 minutes. A ward admitting 12 patients a day with an average stay of 5 days has 60 beds in use on average; kept to 85% full, that needs about 71 beds. A 1999 simulation study in the BMJ found that risks appear when average occupancy goes above about 85%, with regular bed shortages at 90% or more.

**Variability.** Randomness causes the line. J. F. C. Kingman's 1961 heavy-traffic work leads to a rule of thumb: waiting grows with the load factor ρ/(1 − ρ) times how variable arrivals and service are. Booking slots or steadier service times shorten lines.

### Key numbers

- **ρ = λ/μ:** how busy the till is. At 1 or more, the line never settles.
- **4 → 9:** shoppers in the shop on average, going from 80% to 90% busy.
- **2, 5, 10, 20, 100:** average time in the system, in service times, at 50%, 80%, 90%, 95% and 99% busy. A web server taking 10 ms per request answers in 20 ms at half load and in 100 ms at 90%.
- **4.0 → 1.1 minutes:** average wait at 80% load with 3 tills, separate lines against one shared line.
- **1 time in 3:** how often your line moves fastest out of three that look alike.
- **L = λW:** Little's law.
- **85%:** the ward occupancy above which the BMJ study found risks appear.

## What you can try in the game

**Chapter 0, Origins.** A telephone exchange in Copenhagen and the timeline from 1908 to 1961.

**Chapter 1, One till.** Move the arrival and till-speed sliders and watch the line grow and shrink. Push arrivals past the till speed and the line grows without limit.

**Chapter 2, The hockey stick.** Jump between 50%, 80%, 90% and 95% busy and watch the curve. Each red dot is its own seeded simulation.

**Chapter 3, One line or many.** The same shoppers with the same baskets go to 3 lines and to 1 shared line. Let shoppers pick any line or the shortest line, and skip 10,000 shoppers to compare waits.

**Chapter 4, Little's law.** Try odd setups and watch measured L, λ and W agree. Then use the coffee shop and hospital ward calculators.

**Chapter 5, What it means.** Server load, traffic, pooling and variability.

## Common mistakes

- **"If the till is fast enough on average, there will be no line."** Below 100% busy a line still forms, because arrivals come in clumps and some baskets are huge.
- **"90% busy is only a little worse than 80%."** The average crowd goes from 4 to 9 and the time from 5 to 10 minutes.
- **"Separate lines are as good as one shared line."** At 80% load with 3 tills, the average wait drops from 4 minutes to about 1.1.
- **"My line is always the slow one."** With three lines that look alike, some other line beats yours two times in three. That is arithmetic, not bad luck.
- **"Little's law only works for simple queues."** It holds for long-run averages of almost any stable system.
- **"Run beds or servers at 100% to be efficient."** Near full load, waits grow like 1/(1 − ρ), which is why planners keep headroom.

## What we don't know or simplified

- The formulas assume steady state: the shop has run long enough that its starting point is forgotten. Real shops open empty and rush hours come and go.
- M/M/1 and M/M/c assume random arrivals at a steady rate, exponential service times, unlimited patience and space, and first come first served. Real people give up, switch lines, or see a long line and leave.
- Little's law needs only long-run averages that exist, so it survives most of this.
- The simulations use a seeded pseudo-random generator. Short runs are noisy, especially near full load.
- The ward and coffee shop numbers are worked examples, not data from a real hospital or shop.

## Sources

- A. K. Erlang, "Sandsynlighedsregning og Telefonsamtaler" (The theory of probabilities and telephone conversations), Nyt Tidsskrift for Matematik B 20 (1909), 33–39.
- A. K. Erlang, "Løsning af nogle Problemer fra Sandsynlighedsregningen af Betydning for de automatiske Telefoncentraler", Elektroteknikeren 13 (1917).
- D. G. Kendall, "Stochastic Processes Occurring in the Theory of Queues and their Analysis by the Method of the Imbedded Markov Chain", Annals of Mathematical Statistics 24(3) (1953), 338–354.
- J. D. C. Little, "A Proof for the Queuing Formula: L = λW", Operations Research 9(3) (1961), 383–387.
- J. D. C. Little, "Little's Law as Viewed on Its 50th Anniversary", Operations Research 59(3) (2011), 536–549.
- J. F. C. Kingman, "The single server queue in heavy traffic", Proceedings of the Cambridge Philosophical Society 57 (1961), 902–904.
- A. Bagust, M. Place, J. W. Posnett, "Dynamics of bed use in accommodating emergency admissions: stochastic simulation model", BMJ 319 (1999), 155–158.
- M. Harchol-Balter, Performance Modeling and Design of Computer Systems: Queueing Theory in Action, Cambridge University Press (2013).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Erlang at the Copenhagen Telephone Company in 1908. Explain the simple version (random arrivals make lines) before the advanced one (the hockey stick, Little's law). Use the key numbers: 80% to 90% busy, 4 to 9, 4.0 to 1.1 minutes. Correct the mistakes, especially that a fast-enough till means no line. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, One line or many.
