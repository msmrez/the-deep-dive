# The Popularity Snowball

## Episode facts

- **Game:** The Popularity Snowball, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/CswhdPWYDQZmojjbqNApRr
- **One-line idea:** Why hits and hubs run away: when being popular makes you more popular, a small early lead can grow into a landslide.
- **Chapters:** 0 Origins, 1 The chart, 2 MusicLab, 3 Growing networks, 4 Fighting the snowball, 5 What it means.

## Where the idea came from

In 1925 the statistician Udny Yule tried to explain a pattern in data gathered by the botanist J. C. Willis. Most genera of plants and animals hold one or two species, yet a few hold hundreds. Yule's model was simple: a genus with more species has more chances to give rise to another one, so big groups grow fastest.

In 1955 Herbert Simon showed that the same kind of process produces the same lopsided counts in other places, such as how often words appear in a text and how big cities are.

Derek de Solla Price, a historian of science, counted citations. In 1965 he mapped how papers cite each other and found a few papers cited far more than the rest. In 1976 he modelled this as cumulative advantage: a paper gets cited partly because it is already cited. In 1968 the sociologist Robert Merton had described the social side, where well-known scientists get more credit for similar work. He called it the Matthew effect.

The usual reading had been that a big lead shows big merit. These models showed that a lead can also grow out of a head start plus copying. In 1999 Albert-László Barabási and Réka Albert applied the idea to growing networks and named it preferential attachment.

The timeline the game shows:

- **1925:** Udny Yule models why a few genera hold most species.
- **1955:** Herbert Simon applies the idea to word counts and city sizes.
- **1965:** Derek de Solla Price maps citations between papers.
- **1968:** Robert Merton names the Matthew effect in science.
- **1976:** Price models "cumulative advantage".
- **1999:** Barabási and Albert: preferential attachment in growing networks.

## The idea, simply

Roll a snowball down a hill and the bigger it gets, the more snow it picks up. Scientists kept finding the same thing with species, words, cities and famous papers: things that are already big tend to grow fastest. A few end up huge and most stay small.

Imagine eight music shops with the same 48 new songs. In each shop people can see how many others bought each song, and they tend to try the popular ones. Each shop ends up with a different hit, even though the songs are the same.

So the biggest winner is not always the best, though the very best rarely lose badly. If the snowball comes from copying, you can make copying harder: mix up the order of the list, or hide how many people chose each song. Then quality matters more.

## The idea, properly

**The song market.** In the game's model, each of 48 songs has a hidden quality: the chance that someone who listens to it downloads it. Listeners arrive one at a time, each picks three songs to hear, and downloads each with probability equal to its quality. With influence on, songs are listed by download count with counts shown, and a listener is more likely to pick a song near the top and a song with more downloads; 80% of the pull comes from the counts. With influence off, there are no counts and the list is shuffled, so downloads follow quality. The Gini coefficient measures inequality: 0 if every song gets the same, close to 1 if one song gets everything. In the game's model it is 0.77 with influence on and 0.25 with it off: same songs, same listeners.

**MusicLab.** In 2006 Matthew Salganik, Peter Dodds and Duncan Watts built a website called MusicLab with 48 songs by unknown bands. About 14,000 people, 14,341 in all, could listen and download. Each was randomly placed in one world. In the independent world people saw only band and song names. In each of 8 social influence worlds they also saw download counts, but only from their own world. All worlds started from zero. In experiment 1 the songs appeared in a 16 × 3 grid in random order; in experiment 2, in one column sorted by downloads, a stronger social signal. Inequality was higher in the influence worlds, and higher in experiment 2 than experiment 1. Success was less predictable: the same song did very differently from one influence world to the next. Quality still mattered: the best songs rarely did badly and the worst rarely did well. Anything in between was possible.

**Growing networks.** Each step adds a node that links to m existing nodes. Under preferential attachment a node with k links is chosen with probability k divided by the total of all links; under random attachment every node is equally likely. Old nodes have had longer to collect links, so both rules favour age, but preferential attachment adds feedback: a node's degree grows like the square root of time, and a few early or lucky nodes become hubs. In a 20,000-node network, preferential attachment gives a power-law tail, p(k) ∝ k^−γ with γ = 3 in theory, and a fitted slope near 3. Random attachment gives an exponential tail with no giant hubs. Barabási and Albert showed both growth and preferential choice are needed. Real networks rarely follow a clean power law: a 2019 survey by Broido and Clauset found strong power laws are rare.

**Fighting the snowball.** The game tests four chart designs over the same 48 songs and 8 worlds. Ranked with counts shown is the strongest snowball, like MusicLab's experiment 2. Shuffled order shows counts but in random order, like experiment 1. Counts hidden removes the social signal, so success tracks quality. Flipped once turns the chart upside down after 300 listeners. Salganik and Watts ran a test like this in 2008: many songs then lived up to their false rank, though the best songs tended to climb back over time.

**Rich or fit?** In the Barabási–Albert model only the number of links matters, so the earliest nodes almost always stay on top. In 2001 Ginestra Bianconi and Barabási gave each node a fitness and made the chance of a new link proportional to fitness × degree. Now a fitter latecomer can overtake older hubs. Fitness does not remove luck: in some runs the newcomer stays small because nobody linked to it early. Shuffling and hiding counts also have costs: people lose a useful hint about what others liked.

### Key numbers

- **48 songs, 8 influence worlds plus 1 independent, about 14,000 people (14,341):** the MusicLab design.
- **0.77 against 0.25:** the Gini coefficient of downloads in the game's model with influence on and off.
- **80%:** how much of the pull comes from the counts in the game's model.
- **Exponent near 3:** the power-law tail from preferential attachment.
- **20,000 nodes:** the size of each network grown in chapter 3.
- **300 listeners:** when the chart is flipped in the "Flipped once" design.

## What you can try in the game

**Chapter 0, Origins.** Read how Yule, Simon, Price and Merton found the same snowball in species, words, cities and citations.

**Chapter 1, The chart.** Switch social influence on and off, then watch eight worlds fill up with the same 48 songs. "New songs" deals a fresh set.

**Chapter 2, MusicLab.** Switch the model between experiment 1, the grid, and experiment 2, the ranked list. The chart is illustrative, from the game's model rather than the study's data.

**Chapter 3, Growing networks.** Have newcomers link to the popular or at random, set m to 1, 2 or 3, and compare the degree counts on log-log axes.

**Chapter 4, Fighting the snowball.** In "Test the fixes", compare Ranked, Shuffled order, Counts hidden and Flipped once, and slide how much listeners follow the counts. A table reports inequality, unpredictability, quality match and the best song's worst rank. In "Rich or fit?", race a newcomer of fitness 1 against three founders of fitness 0.5.

**Chapter 5, What it means.** A summary of cumulative advantage, social influence and design choices.

## Common mistakes

- **"The biggest hit must be the best song."** Under social influence, small early luck can grow into a giant hit. Quality sets limits but does not pick the winner.
- **"Popularity is pure luck."** In MusicLab the best songs rarely did badly and the worst rarely did well.
- **"Hubs come from age alone."** Random attachment also favours age but gives no giant hubs. Preferential attachment adds feedback.
- **"Real networks all follow clean power laws."** A 2019 survey found strong power laws are rare.
- **"An early leader can never be caught."** With fitness, a fitter latecomer can overtake, though luck still counts.
- **"Hiding counts is free."** People lose a useful hint about what others liked.

## What we don't know or simplified

- Every simulation uses a seeded pseudo-random generator, so a given seed always gives the same result.
- The song market is a toy: three listens per person, fixed qualities, and an invented pull from counts and list position. Real listeners chose how many songs to hear.
- The MusicLab chart is illustrative, with 2,000 simulated listeners per world. It is not the study's data.
- Network slopes come from one finite run and are noisy. Links never break and nodes never leave.
- Real popularity also depends on marketing, networks of friends and much else left out.

## Sources

- G. U. Yule, "A Mathematical Theory of Evolution, based on the Conclusions of Dr. J. C. Willis, F.R.S.", Philosophical Transactions of the Royal Society B 213 (1925) 21–87.
- H. A. Simon, "On a Class of Skew Distribution Functions", Biometrika 42 (1955) 425–440.
- D. J. de Solla Price, "Networks of Scientific Papers", Science 149 (1965) 510–515.
- R. K. Merton, "The Matthew Effect in Science", Science 159 (1968) 56–63.
- D. de Solla Price, "A General Theory of Bibliometric and Other Cumulative Advantage Processes", Journal of the American Society for Information Science 27 (1976) 292–306.
- A.-L. Barabási and R. Albert, "Emergence of Scaling in Random Networks", Science 286 (1999) 509–512.
- G. Bianconi and A.-L. Barabási, "Competition and Multiscaling in Evolving Networks", Europhysics Letters 54 (2001) 436–442.
- M. J. Salganik, P. S. Dodds and D. J. Watts, "Experimental Study of Inequality and Unpredictability in an Artificial Cultural Market", Science 311 (2006) 854–856.
- M. J. Salganik and D. J. Watts, "Leading the Herd Astray: An Experimental Study of Self-fulfilling Prophecies in an Artificial Cultural Market", Social Psychology Quarterly 71 (2008) 338–355.
- A. D. Broido and A. Clauset, "Scale-free networks are rare", Nature Communications 10 (2019) 1017.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Yule's 1925 species counts and Merton's Matthew effect. Explain the simple version (popular things get more popular) before the advanced one (MusicLab, preferential attachment, fitness). Use the key numbers: 48 songs, about 14,000 people, Gini 0.77 vs 0.25, exponent near 3. Correct the mistakes, especially that the top hit is the best. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 1, The chart.
