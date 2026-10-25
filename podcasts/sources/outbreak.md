# Outbreak

## Episode facts

- **Game:** Outbreak, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/6utPkPwSTvTac9iLPDsP6V
- **One-line idea:** How an epidemic grows, peaks and fades, and the one number that decides whether it starts at all.
- **Chapters:** 0 Origins, 1 A town of dots, 2 R₀, 3 Flatten the curve, 4 Herd immunity, 5 What it means.

This episode is educational. The numbers in the game are illustrations, and none of them describes a particular real disease.

## Where the idea came from

In 1760 Daniel Bernoulli read a paper to the Paris Academy of Sciences. Smallpox killed many children, and inoculation carried its own small risk. Was it worth it? Bernoulli wrote equations for how many people of each age had escaped the disease, and estimated that inoculation would add about three years to life expectancy at birth. The paper was published in 1766.

In 1854, during a cholera outbreak in Soho, London, John Snow traced deaths to one water pump on Broad Street. Many people then blamed bad air. Snow argued that the water carried the disease, and the pump's handle was removed. He later marked the deaths on a street map, and they clustered around that pump.

Ronald Ross, who won the 1902 Nobel Prize for work on how malaria is transmitted, went on to argue with equations that mosquitoes need not be wiped out, only reduced below a critical level.

In 1927 William Ogilvy Kermack and Anderson McKendrick made that idea general. An epidemic grows only if enough people can still catch it, and it ends before everyone has been infected. That threshold is the heart of the game.

The timeline the game shows:

- **1760:** Daniel Bernoulli reads his smallpox inoculation model to the Paris Academy of Sciences.
- **1766:** Bernoulli's paper is published in the Academy's Mémoires.
- **1854:** John Snow maps cholera deaths around the Broad Street pump in Soho, London.
- **1902:** Ronald Ross wins the Nobel Prize for his work on how malaria is transmitted.
- **1927:** Kermack and McKendrick publish A contribution to the mathematical theory of epidemics.
- **1991:** Anderson and May publish Infectious Diseases of Humans.

## The idea, simply

Picture 300 people wandering a field, and one of them is sick. A sick dot that passes close to a healthy one may pass the sickness on, and after a few days it gets better and cannot catch it again. Cases grow slowly, then fast, then slow down as the sick dots keep meeting dots that are already immune.

One number tells you whether an outbreak will grow: how many people one sick person passes it to, on average, when everyone around can still catch it. If that number is more than 1 it spreads; if it is less than 1 it fizzles out. It depends on how often sick people pass it on and how long they stay sick.

If people meet each other less, the sickness spreads more slowly. Fewer people are sick at the same time, so hospitals are less likely to run out of room. And if enough people are vaccinated before a sickness arrives, each sick person meets too few people who can catch it, and the outbreak dies out. This is called herd immunity. The more catching the sickness, the more people need protecting.

## The idea, properly

**The SIR model.** Every person is in one of three states: Susceptible, Infected or Recovered. In the game's town of 300 dots, one starts infected. When an infected dot passes close to a healthy one, there is a small chance it passes the infection on. After 5 days an infected dot recovers and cannot catch it again. Sometimes the first case recovers before passing anything on, and the outbreak never starts. Chance matters most when cases are few.

**R₀.** Say each infected person passes the infection on β times a day while everyone around them can still catch it, and stays infectious for D days. Then one case in a fresh town causes, on average, R₀ = β × D = β / γ, where γ = 1/D is the recovery rate. With the game's starting values, β = 0.4 a day for 5 days, R₀ is 2.0. Below 1, each case is replaced by fewer than one and it fizzles. Right at 1, it neither takes off nor quite dies. Above 1, it spreads. The final share ever infected, z, solves z = 1 − e^(−R₀z), which has only the solution z = 0 when R₀ is 1 or less. The smooth curve in the game solves the SIR equations step by step, with fourth-order Runge–Kutta and 0.1-day steps. The dots meet only neighbours, roll real dice and stay sick for exactly D days, so their curve is lumpier.

**Flatten the curve.** Start with R₀ = 2.5 in a town of 10,000, with one case. From some day on, people cut their contacts. A dashed line marks a made-up hospital capacity. When you start and how much you cut both change the shape of the hill. In the game the cut lasts until the end. If it were lifted while most people are still susceptible, growth would start again.

**Herd immunity.** Vaccinate a share v of the town before the first case arrives. Each case now meets fewer people who can catch it, so it causes R₀ × (1 − v) new cases on average. Once that is below 1, an outbreak shrinks from the start. The threshold is v = 1 − 1/R₀. For R₀ = 2.5 that is 60%.

**The peak and overshoot.** Plot the share still susceptible against the share infected now. Every path peaks by the same rule: when the susceptible share falls to 1/R₀. After that, each case causes less than one new case. An epidemic stops before everyone is infected, but left alone it runs past the herd immunity level. That extra is overshoot. Fewer contacts lower the peak and push it later, and kept up, they can also shrink the total.

### Key numbers

- **1:** the threshold for R₀. Above it, an outbreak grows; below it, it fizzles.
- **R₀ = β × D:** contacts that infect per day times days infectious.
- **300 dots and 5 days:** the town in chapter 1 and how long a dot stays sick.
- **2.0 and 2.5:** R₀ at the start of chapter 2 and in chapters 3 and 4.
- **1 − 1/R₀:** the herd immunity threshold, 60% for R₀ = 2.5.
- **1/R₀:** the susceptible share at which every epidemic peaks.
- **About three years:** Bernoulli's estimate of life expectancy gained from smallpox inoculation.

## What you can try in the game

**Chapter 0, Origins.** See an illustrative version of John Snow's Soho map and the timeline from Bernoulli to Anderson and May.

**Chapter 1, A town of dots.** Watch 300 dots and a stacked chart of S, I and R. Run again or try a new town, and notice that some outbreaks never start.

**Chapter 2, R₀.** Move the sliders for infecting contacts per day and days infectious, and watch R₀, the smooth curve and the dots respond.

**Chapter 3, Flatten the curve.** Choose how much contacts are cut and on which day the cut starts, and compare the hill with the dashed capacity line.

**Chapter 4, Herd immunity.** Set R₀ and the share vaccinated before the start, and find where the outbreak fails to take off.

**Chapter 5, What it means.** See every epidemic path peak where the susceptible share reaches 1/R₀.

## Common mistakes

- **"An epidemic only ends when everyone has caught it."** It stops before everyone is infected, once too few people can still catch it.
- **"An epidemic stops right at the herd immunity level."** Left alone, it overshoots past that level.
- **"R₀ is a fixed property of a germ."** In the model it is β × D, which depends on how often people meet and how long they stay infectious.
- **"Flattening the curve always means fewer people get sick in total."** It lowers the peak and pushes it later. Kept up, it can also shrink the total, but if lifted early, growth can start again.
- **"Every case leads to an outbreak if R₀ is above 1."** Chance matters most when cases are few. Sometimes the first case recovers before passing anything on.

## What we don't know or simplified

- SIR treats everyone alike. Real people differ by age, health and how many people they meet, and contacts run through households, schools and workplaces, not a well-mixed crowd.
- Immunity in the game lasts forever. For many infections it wanes, and people can be infected again.
- The equations follow averages. Real outbreaks, like the dots, are shaped by chance.
- People change what they do as an epidemic unfolds. In the model, β only changes when you change it.
- The hospital capacity line is made up, the Snow map marks are illustrative, and none of the numbers describes a particular real disease.

## Sources

- W. O. Kermack and A. G. McKendrick, A contribution to the mathematical theory of epidemics, Proceedings of the Royal Society A 115 (1927).
- D. Bernoulli, Essai d'une nouvelle analyse de la mortalité causée par la petite vérole et des avantages de l'inoculation pour la prévenir, Mémoires de l'Académie Royale des Sciences, Paris (read 1760, published 1766).
- R. M. Anderson and R. M. May, Infectious Diseases of Humans: Dynamics and Control, Oxford University Press (1991).
- J. Snow, On the Mode of Communication of Cholera, 2nd edition, London (1855).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Bernoulli's 1760 smallpox model and John Snow's 1854 pump map. Explain the simple version (above 1 it spreads, below 1 it fizzles) before the advanced one (SIR, overshoot, 1 − 1/R₀). Use the key numbers: R₀ = β × D, 1, 2.5, 60%. Correct the mistakes, especially that epidemics end when everyone is sick. Keep it educational. No verdicts on open questions. Close by inviting listeners to try chapter 2, R₀.
