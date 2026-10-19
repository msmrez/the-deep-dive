# Six Handshakes

## Episode facts

- **Game:** Six Handshakes, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/SDPG4NC4PdVoVXTsC4oHzT
- **One-line idea:** Why a stranger on the other side of the country is only a few friends away from you.
- **Chapters:** 0 Origins, 1 A ring of friends, 2 A few long-range friends, 3 Pass the letter, 4 Why it matters, 5 What it means.

## Where the idea came from

In 1929 the Hungarian writer Frigyes Karinthy published a short story, "Láncszemek" ("Chains"). A character bets that he can link any person on Earth to himself through at most five acquaintances. It was a parlour game, but it caught a feeling that the modern world was shrinking.

In 1967 the social psychologist Stanley Milgram tested the idea. He gave letters to people in Nebraska, and later in Boston, and asked them to get each one to a stockbroker in Boston. The rule: if you do not know him, send it to someone you know on first-name terms who is more likely to. Most chains broke along the way. The ones that arrived had about five people in between, so roughly six steps. John Guare's 1990 play gave the idea its famous name: six degrees of separation.

For decades, mathematicians studied networks as either tidy grids or pure chance. In 1998 Duncan Watts and Steven Strogatz described a third kind: mostly tidy, with a few random shortcuts. It keeps the close friend groups of a grid and gains the short paths of chance. They called it a small world.

The timeline the game shows:

- **1929:** Frigyes Karinthy publishes the short story Láncszemek ("Chains").
- **1967:** Stanley Milgram, "The Small World Problem", Psychology Today.
- **1969:** Travers and Milgram report the letter chains in Sociometry.
- **1990:** John Guare's play Six Degrees of Separation.
- **1998:** Watts and Strogatz, small-world networks, Nature.
- **2016:** Facebook reports about 3.5 degrees between its users.

## The idea, simply

Long ago a scientist asked people in Nebraska to pass a letter, friend to friend, to a man in Boston they had never met. Most letters got lost, but the ones that arrived took only about six hops.

Picture everyone standing in a big circle, knowing only the people right next to them. A message has to go hand to hand around the circle, so it takes many handshakes, though friend groups are tight because your friends also know each other. Now a few people swap one nearby friend for a friend far away. Those few long jumps make almost every trip much shorter, and friend groups stay tight, because only a few links changed.

When everyone is only a few hops apart, news and germs travel fast too. People with a huge number of friends, called hubs, make it faster still. Most of your friends know each other, yet a few far-away friendships pull the whole world close.

## The idea, properly

**Graphs and handshakes.** Each person is a dot and each friendship a line: a graph, the trick Euler used for the bridges of Königsberg. The handshake count is the shortest path from A to B. To find it, A asks all their friends, then all friends of friends, ring by ring, until B turns up. Computer scientists call this breadth-first search.

**The ring.** In a ring where everyone knows their k nearest people, a hop moves you at most k/2 places, so the average trip is about n/(2k) handshakes. Double the ring and every trip doubles. In the game's ring of 40 people with 4 friends each, the average over all pairs is 5.13 handshakes, and people on opposite sides are 10 apart. Clustering asks: of your pairs of friends, what share are friends with each other? In the ring it is exactly 3(k−2)/(4(k−1)): 0 for k = 2, 0.5 for k = 4, 0.6 for k = 6.

**The Watts–Strogatz recipe.** Start with the ring. For each friendship roll a die: with chance p, keep one end and move the other end to a random person who is not already a friend. The number of friendships never changes. At p = 0 you have long paths and tight groups. At p = 1 every link is random: short paths, almost no groups. The surprise is the middle. One shortcut helps every trip that can use it, so the first few cut path length sharply. Each shortcut only breaks a few triangles of friends, so clustering hardly moves. Between roughly p = 0.001 and 0.1 you get both short paths and tight groups. That is a small world. Watts and Strogatz found this pattern in real networks: film actors who appeared together, the western US power grid, and the nerve cells of the worm C. elegans. The game's chart uses 500 people with 10 friends each, averaged over 3 random networks.

**Finding the path.** Milgram's letters showed two things. Short chains exist, and ordinary people can find them using only local knowledge. The second is not obvious. In the game each person knows the four people next door and one person further away, and the rule is to give the letter to the contact who lives closest to the target. In 2000 Jon Kleinberg proved that on a very large grid, a simple local rule finds short chains quickly only when long-range friends become rarer with distance in one particular way: chance proportional to 1/distance² on a flat map. If long ties land anywhere at random, short chains exist, but no local rule can find them quickly. The game's map is far too small to show Kleinberg's effect.

**Spreading.** Every round, everyone who has heard a rumour tells all their friends, so the number of rounds is the handshake count to the farthest person. The game compares three networks of 100 people and about 200 friendships: a ring takes 25 rounds to reach everyone, a ring with shortcuts 10, and a network with hubs 4. Germs spread the same way, except each contact passes it on only by chance, which is why a few long-distance travellers can carry a disease across the world in weeks. The hub network grows the way Albert-László Barabási and Réka Albert described in 1999: each newcomer befriends people who already have many friends. A few hubs collect huge numbers of links, as popular web pages and much-cited papers do. Reach the hubs and you reach most of the network.

### Key numbers

- **About 6:** steps in Milgram's chains that arrived, about five people in between.
- **5:** the most acquaintances in Karinthy's 1929 bet.
- **n/(2k):** the average trip in a ring; 5.13 in the game's ring of 40 with 4 friends each.
- **0.5:** clustering of a ring with 4 friends each.
- **p = 0.001 to 0.1:** the small-world range of rewiring.
- **1/distance²:** Kleinberg's rule for findable short chains on a flat map.
- **25, 10, 4:** rounds for a rumour to reach everyone on a ring, ring with shortcuts, and hub network.
- **About 3.5:** degrees between Facebook users, as Facebook reported in 2016.

## What you can try in the game

**Chapter 0, Origins.** A map with illustrative letter routes, from Karinthy's story to Facebook's figure. The routes are illustrations, not real chains from the study.

**Chapter 1, A ring of friends.** Change how many people stand in the ring and how many friends each has: 2, 4 or 6. Tap two people to set A and B and see the handshakes between them, the average over all pairs, and how many of A's friends know each other.

**Chapter 2, A few long-range friends.** Slide the rewiring chance p on a log scale from none through 1 in 100 and 1 in 10 to all. Watch shortcuts appear and the path-length and clustering charts move apart.

**Chapter 3, Pass the letter.** Hold a letter for a far-away target, see only the current holder's contacts, and pass it on. Change where long-range friends live, from anywhere to close by, and send 300 letters by the rule to see how close it gets to the shortest chain.

**Chapter 4, Why it matters.** Start a rumour from an ordinary person or the best-connected one, on a ring, a ring with shortcuts, and a network with hubs, and compare the rounds.

**Chapter 5, What it means.** Tight groups and short paths at once, and the difference between paths existing and being found.

## Common mistakes

- **"Milgram proved everyone is exactly six steps apart."** His sample was small, his starters were not a random sample of Americans, and most chains never arrived. "Six" is a rough figure for the chains that did.
- **"To shrink the world you need lots of random links."** A small share of long-range links is enough. The first few shortcuts cut path length sharply.
- **"Adding shortcuts destroys close friend groups."** Each shortcut breaks only a few triangles, so clustering hardly moves in the small-world range.
- **"If short chains exist, people can always find them."** Kleinberg showed that local rules find them quickly only in networks where long ties thin out with distance in a particular way.
- **"Facebook's 3.5 degrees applies to everyone on Earth."** It describes links among Facebook users in 2016, as reported by Facebook.
- **"Germs spread like the game's rumour."** The rumour spreads with certainty each round; germs pass on only by chance.

## What we don't know or simplified

- The models are toys. Every friendship is equal, two-way and permanent; real ones are not.
- Real social networks are messier: friendships differ in strength, people belong to many groups at once, and links change.
- The ring and the grid stand in for geography and social circles. Rewiring is uniformly random.
- The rumour spreads with certainty each round, which no real rumour or germ does.
- The letter map is too small to show Kleinberg's effect; there the rule does well with any setting.

## Sources

- Frigyes Karinthy, "Láncszemek" ("Chains"), short story, 1929.
- Stanley Milgram, "The Small World Problem", Psychology Today 1 (1967).
- Jeffrey Travers and Stanley Milgram, "An Experimental Study of the Small World Problem", Sociometry 32 (1969).
- John Guare, Six Degrees of Separation, play, 1990.
- Duncan J. Watts and Steven H. Strogatz, "Collective dynamics of 'small-world' networks", Nature 393 (1998).
- Albert-László Barabási and Réka Albert, "Emergence of scaling in random networks", Science 286 (1999).
- Jon Kleinberg, "Navigation in a small world", Nature 406 (2000).
- Smriti Bhagat et al., "Three and a half degrees of separation", Facebook research blog (2016).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Karinthy's 1929 story and Milgram's 1967 letters. Explain the simple version (a few far-away friends shrink the world) before the advanced one (Watts–Strogatz rewiring, Kleinberg's findable paths, hubs). Use the key numbers: about 6, p = 0.001 to 0.1, 25-10-4 rounds, 3.5. Correct the mistakes, especially that everyone is exactly six apart. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 2, A few long-range friends.
