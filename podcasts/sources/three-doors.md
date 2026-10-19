# Three Doors

## Episode facts

- **Game:** Three Doors, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/KZEn5GHDhYTFnKWgWXaQuB
- **One-line idea:** The Monty Hall problem. A car, two goats and a host who knows where everything is. Should you switch?
- **Chapters:** 0 Origins, 1 Play, 2 A thousand games, 3 Why, 4 The host matters, 5 What it means.

## Where the idea came from

In 1975 the biostatistician Steve Selvin sent a short letter to the journal The American Statistician. His puzzle borrowed the setting of Let's Make a Deal, the television game show hosted by Monty Hall since 1963. A prize sits behind one of three choices, the host opens an empty one, and you may trade. Selvin showed that trading doubles your chances. Readers objected, so later that year he wrote again, under the title "On the Monty Hall Problem".

The bones of the puzzle were older. Joseph Bertrand set his box paradox in his 1889 book Calcul des probabilités, and Martin Gardner published a puzzle about three prisoners in Scientific American in 1959.

The puzzle became famous in September 1990, when a reader put it to Marilyn vos Savant's "Ask Marilyn" column in Parade magazine. She said: switch. Thousands of letters told her she was wrong, many of them signed by people with PhDs. The mathematician Paul Erdős is reported to have stayed unconvinced until he was shown a computer simulation. In 1991 The New York Times put the argument on its front page.

Most people believed that two closed doors meant even odds. The turn came from asking what the host knows.

The timeline the game shows:

- **1889:** Joseph Bertrand's Calcul des probabilités sets his box paradox.
- **1959:** Martin Gardner's three prisoners puzzle in Scientific American.
- **1963:** Let's Make a Deal first airs, hosted by Monty Hall.
- **1975:** Steve Selvin's two letters to The American Statistician.
- **1990:** Marilyn vos Savant answers "switch" in Parade. The letters pour in.
- **1991:** The New York Times puts the argument on its front page.

## The idea, simply

On a TV game show, a prize car hides behind one of three doors. Goats are behind the other two. You pick a door. The host then opens a different door to show a goat, and you may swap. Almost everyone feels swapping cannot matter, and many clever people argued loudly about it, but swapping really does win more often.

Your first pick is right only 1 time in 3. The host knows where the car is and never opens its door, so whenever your first pick was wrong, the car is behind the one door he leaves shut. That is why swapping wins 2 times in 3.

But seeing a goat only tells you something once you know why that door was opened. If the host knows where the car is and always shows a goat, swapping wins more often. If he opens a door at random, or offers a swap only when you already have the car, the same goat means something different.

## The idea, properly

**The rules.** A car is behind one door and a goat is behind each of the others. You pick a door. The host, who knows where the car is, then opens a different door with a goat behind it. You may stick or switch.

**Why switching wins.** Your first pick is right 1/3 of the time, and nothing the host does can change that. The other 2/3 sat on the two doors you did not pick. The host must keep the car hidden, so he opens a goat and leaves that whole 2/3 on the one door he did not open.

The game walks through it in three steps. Say you pick door 1. The car is equally likely to be behind any door, so there are three setups, each with chance 1/3. In one of them, sticking wins. Next, the host opens a goat door you did not pick. When the car is behind door 2 or door 3, he has no choice: he must leave the car's door shut. Finally, switch in every row. Switching wins in two setups out of three. Sticking wins in one.

**A hundred doors.** The idea is easier to feel with more doors. Now there are 100 doors and one car. You pick one, so you had a 1 in 100 chance of picking the car. The host, who knows, opens 98 of the others, every one a goat. The host's door-opening just points at the car whenever you missed it, which is 99 times in 100.

**The square.** Chapter 5 draws every way the game can go after you pick door 1 as slices of a square. When the host opens door 3, keep only the slices where he could have done that. What remains is 1/6 for your door and 1/3 for door 2: odds of 1 to 2. That is the same answer, 1/3 against 2/3, reached by conditional probability.

**The host matters.** Keep the doors the same and change only the host's rule:

- **The host who knows.** He always opens a goat door you did not pick. Seeing a goat tells you nothing about your own door, so sticking keeps its 1/3 and switching gets 2/3.
- **The random host.** He opens one of the other two doors without knowing. Sometimes he shows the car, which ends the game. In the games where he happens to show a goat, your door and the other door are equally likely: 1/2 each.
- **The tempter.** He offers a trade only when you already picked the car. Otherwise he just opens your door. If he offers, switching always loses.

Same doors, same goat, three different answers. What you learn depends on how the information was produced, not only on what you see.

### Key numbers

- **1/3:** the chance your first pick is right, and the chance sticking wins with the host who knows.
- **2/3:** the chance switching wins with the host who knows. Selvin's "doubles your chances".
- **1 in 100 and 99 in 100:** sticking and switching with 100 doors, after the host opens 98 goats.
- **1/6 and 1/3:** what is left for your door and door 2 once the host opens door 3; odds of 1 to 2.
- **1/2:** each door's chance with the random host, in games where he happens to show a goat.
- **1,000 and 10,000:** how many games you can run in chapter 2; chapter 4 also runs 3,000 seeded games for each host.

## What you can try in the game

**Chapter 1, Play.** Pick a door, watch the host open a goat, then stick or switch. Bars track the share of cars won with each choice. A handful of games tells you little, so play ten or twenty.

**Chapter 2, A thousand games.** Two contestants play the same game over and over: one always sticks, one always switches. Play 10 slowly, run 1,000, or add 10,000 at once. Early on the lines wander. As games pile up they settle near 1/3 and 2/3. The games come from a seeded generator, so the same seed always gives the same shows.

**Chapter 3, Why.** Step through the three setups for three doors, then switch to 100 doors, pick one, and press "Host opens 98".

**Chapter 4, The host matters.** Switch between Knows, Random and Tempter, and read the probability tree. Faded branches are games where you never face the choice, so they drop out of the odds.

**Chapter 5, What it means.** Press "Host opens door 3" and watch the square shrink to the cases that are left.

## Common mistakes

- **"Two doors are left, so it's 50:50."** Intuition treats the host's choice as if it carried no message. It does, because he had to avoid the car. With the host who knows, sticking wins 1/3 and switching 2/3.
- **"The host opening a door changes the chance of my first pick."** It does not. Your first pick is right 1/3 of the time, and nothing the host does can change that.
- **"Switching always wins."** Switching wins 2 times in 3, not every time. One time in three your first pick was the car and switching loses.
- **"The goat means the same thing whatever the host's rule."** It does not. With a random host who happens to show a goat, it is 1/2 each. With the tempter, switching always loses.
- **"A few games will show you the answer."** A handful of games tells you little. The share only settles near 1/3 and 2/3 as games pile up.
- **"Only beginners got this wrong."** Thousands of letter writers, many with PhDs, told vos Savant she was wrong, and Paul Erdős is reported to have stayed unconvinced until he saw a simulation.

## What we don't know or simplified

- The game assumes the car is placed at random, the host always opens a door, and the knowing host picks evenly when both other doors hide goats. The real show did not follow fixed rules like these.
- The tree and the exact odds count every case. The runs use a seeded generator, so they are repeatable and close to the exact values but not equal to them.
- Goats are drawn as a booby prize. Some contestants might prefer the goat.

## Sources

- S. Selvin, "A Problem in Probability" and "On the Monty Hall Problem", letters to the editor, The American Statistician 29 (1975).
- M. vos Savant, "Ask Marilyn", Parade (1990 and 1991).
- J. Rosenhouse, The Monty Hall Problem: The Remarkable Story of Math's Most Contentious Brain Teaser, Oxford University Press (2009).
- R. D. Gill, "The Monty Hall Problem is not a probability puzzle (It's a challenge in mathematical modelling)", Statistica Neerlandica 65 (2011).
- J. Bertrand, Calcul des probabilités (1889).
- M. Gardner, "Mathematical Games", Scientific American (October 1959).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Selvin's 1975 letters and the 1990 Parade column that drew thousands of letters. Explain the simple version (your first pick is right 1 time in 3) before the advanced one (the host's rule changes the odds). Use the key numbers: 1/3, 2/3, 100 doors, 99 in 100. Correct the mistakes, especially 50:50. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, The host matters.
