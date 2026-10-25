# All Ravens Are Black?

## Episode facts

- **Game:** All Ravens Are Black?, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/VCGq6hohP8fFU8aVfQWQrQ
- **One-line idea:** Which sightings count as evidence for a rule? A black raven, a green apple, and a colour word that changes at midnight.
- **Chapters:** 0 Origins, 1 Collecting evidence, 2 The paradox, 3 The Bayesian answer, 4 Grue, 5 What it means.

## Where the idea came from

In 1739 the Scottish philosopher David Hume asked a question that sounds too simple to matter. Every day you remember, the sun rose, bread fed you and dropped things fell. Why expect tomorrow to be the same? Any argument that it will, he noted, already assumes that the future resembles the past. This is the problem of induction.

In the twentieth century, philosophers of science set a smaller goal. Leave aside proving a general law; just say which observations count in its favour. The obvious answer, often called Nicod's criterion after the French philosopher Jean Nicod, was that instances confirm: a black raven supports "all ravens are black".

In 1945 Carl Gustav Hempel, a German-born philosopher working in the United States, set out in Mind how this goes wrong. Add one harmless-looking rule and a green apple confirms that all ravens are black. Janina Hosiasson-Lindenbaum had already sketched a probabilistic reply in 1940. In 1955 Nelson Goodman added a harder puzzle, which he called the new riddle of induction, built on an invented colour word: grue.

The timeline the game shows:

- **1739:** Hume's A Treatise of Human Nature questions how experience can justify expectations.
- **1748:** Hume restates the problem in An Enquiry Concerning Human Understanding.
- **1940:** Janina Hosiasson-Lindenbaum's "On Confirmation" gives a probability-based reply.
- **1945:** Carl Gustav Hempel's "Studies in the Logic of Confirmation" appears in Mind.
- **1955:** Nelson Goodman's Fact, Fiction, and Forecast introduces "grue".
- **1967:** I. J. Good's "The White Shoe Is a Red Herring" shows a black raven can count against the rule.

## The idea, simply

Why do you expect the sun to rise tomorrow? Because it always has, but that only works if tomorrow is like yesterday, and you can't check tomorrow yet.

Later thinkers found a stranger puzzle. "All ravens are black" and "anything that isn't black isn't a raven" say the same thing: both are broken by one thing only, a raven that isn't black. A black raven backs up the first sentence, so a green apple seems to back up the second, and with it the first. That feels wrong, and that is the puzzle.

One answer uses probability. There are few ravens and a huge number of things that aren't black. Checking one raven is like checking a real chunk of all the ravens; checking one apple is like checking one grain of sand on a beach. So the apple helps, but by a tiny amount. Others answer the puzzle in different ways, and the argument is still open.

Then there is "grue": a made-up colour word meaning green for anything looked at before a certain day, and blue for anything else. Every emerald anyone has looked at is green, so every one is also grue. The two words agree about the past and disagree about the future, and the past alone can't tell you which to trust.

## The idea, properly

**Support, not proof.** "Evidence for" means support, which is weaker than proof. No number of black ravens proves the next one will be black. One raven that is not black settles the matter: the claim is false.

**One forbidden box.** Every object lands in one of four boxes: raven or not, black or not. Three statements forbid exactly the same box, the non-black raven: A, "All ravens are black"; B, "All non-black things are non-ravens"; C, "Everything is black or not a raven". Logically they are one claim written three ways. B is the contrapositive of A.

**Hempel's clash.** Three ideas, each plausible on its own, clash:

- **Nicod's criterion.** An instance confirms a generalisation: a black raven confirms A, and a non-black non-raven confirms B.
- **The equivalence condition.** Whatever confirms a claim also confirms any claim that means the same.
- **Intuition.** A green apple tells you nothing about ravens.

The first two together say the green apple confirms A. Push further with C and even a black shoe counts. Goodman joked about the appeal of doing bird science indoors without getting wet. Something has to give, and philosophers disagree about which.

**The Bayesian answer.** Suppose you know how many ravens there are, R, and how many non-black things, N. H says all ravens are black. A rival says k ravens are not black. A random raven turning out black is certain under H and has chance (R − k)/R under the rival, so the likelihood ratio is R/(R − k). A random non-black thing turning out not to be a raven gives a ratio of N/(N − k) = 1 + ε, with ε = k/(N − k). As N grows, ε shrinks toward zero. The apple confirms, by an amount you would never notice. With the game's default world, 1,000 ravens, 1,000,000 non-black things and a rival in which 10% of ravens are not black, one raven is worth roughly a thousand non-black non-ravens. Make ravens as common as non-black things and the two kinds of look become equally useful.

**Other responses.** The game presents several, without choosing:

- **Hempel's own.** He accepted the conclusion. The green apple does confirm; it only seems not to because we smuggle in background knowledge. If you already know the thing is an apple, there is nothing left to learn from its colour.
- **Background knowledge can flip the sign.** I. J. Good (1967) described two worlds. World 1: 100 black ravens, no other ravens, and 1,000,000 other birds. World 2: 1,000 black ravens, 1 white raven, and 1,000,000 other birds. Pick a bird at random: it is a black raven. That draw is about ten times likelier in World 2, where not all ravens are black, so the likelihood ratio for the rule is about 0.10. Here a black raven counts against it.
- **Natural kinds.** W. V. Quine argued in 1969 that "non-black" and "non-raven" do not pick out kinds of thing the way "raven" does, so the contrapositive does not inherit confirmation.
- **A doubt about the Bayesian answer.** Peter Vranas (2004) argued that the standard Bayesian story leans on an assumption that is rarely justified.

**Grue.** Goodman's definition: a thing is grue if it was examined before time t and is green, or was not examined before t and is blue. Pick t in the future. The same record fits "all emeralds are green" and "all emeralds are grue", but for any emerald first examined after t they predict green or blue. Bayesian reasoning does not settle this by itself: both hypotheses give the record a probability of 1, so the prediction depends on which one you trusted more at the start.

Goodman called predicates we are willing to extend to new cases "projectible". The puzzle is to say what makes "green" projectible and "grue" not. "Grue mentions time" fails by symmetry: define bleen as blue if examined before t, otherwise green, and now "green" is the word that mentions t. Goodman's own suggestion was entrenchment: prefer predicates with a long record of successful use. Quine linked projectibility to natural kinds and shared similarity. Some appeal to simplicity or higher starting probability; critics ask what makes a description simple apart from the words chosen.

### Key numbers

- **1 cell:** the single box, a non-black raven, that A, B and C all forbid.
- **R/(R − k) and 1 + ε:** the likelihood ratios for a raven and for a non-black thing.
- **1,000 and 1,000,000:** the default ravens and non-black things; rival 10% pale ravens.
- **About 0.10:** the likelihood ratio for a black raven in Good's two worlds.
- **24 of 24:** emeralds in the game's made-up record that are both green and grue.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Hume in 1739 to Good in 1967.

**Chapter 1, Collecting evidence.** Sort a stream of ten things as Supports it, Says nothing or Refutes it, then compare your choices with Nicod's rule and with Nicod plus equivalence. One rare pale raven shows what refuting looks like.

**Chapter 2, The paradox.** Click through statements A, B and C and watch the same red box light up each time.

**Chapter 3, The Bayesian answer.** Look at a raven or a non-black thing and watch the evidence add up. Change the number of ravens, non-black things and the rival's share of pale ravens. Switch to Good's two worlds to see the sums.

**Chapter 4, Grue.** Move time t, predict with green, grue or both, and switch between speaking green/blue and grue/bleen.

**Chapter 5, What it means.** A summary of Hume, Hempel, the replies and grue.

## Common mistakes

- **"Enough black ravens prove the rule."** No number of instances proves it. They give support. One non-black raven refutes it.
- **"A green apple has nothing to do with ravens, full stop."** Under the usual Bayesian reply it confirms, by an amount that shrinks toward zero. Hempel accepted that it confirms.
- **"A black raven always supports the rule."** With Good's background knowledge, it counts against it.
- **"Probability solves grue."** Both hypotheses fit the record equally. The prediction depends on starting trust.
- **"Grue is just a trick because it mentions time."** With grue and bleen as starting words, green is the one that mentions time.
- **"These replies answer Hume."** Hume's question, why past experience should guide expectations at all, is untouched.

## What we don't know or simplified

- The sorting game treats "raven" and "black" as sharp. Real colours shade into each other.
- The Bayesian model assumes known, fixed class sizes, random sampling from a named class, and a single rival hypothesis. Change how you sample and the numbers change; Vranas's paper is about exactly such assumptions.
- Good's worlds follow his published numbers, with the background knowledge that one of the two worlds is real.
- The emerald record, including the years its emeralds were examined, is made up for illustration.
- The paradox is about confirmation. Which reply is right remains disputed, and the game does not choose.

## Sources

- David Hume, A Treatise of Human Nature (1739), Book 1, Part 3.
- David Hume, An Enquiry Concerning Human Understanding (1748), Section 4.
- Janina Hosiasson-Lindenbaum, "On Confirmation", Journal of Symbolic Logic 5 (1940).
- Carl G. Hempel, "Studies in the Logic of Confirmation", Mind 54 (1945).
- Nelson Goodman, Fact, Fiction, and Forecast (1955).
- I. J. Good, "The White Shoe Is a Red Herring", British Journal for the Philosophy of Science 17 (1967).
- W. V. Quine, "Natural Kinds", in Ontological Relativity and Other Essays (1969).
- Peter B. M. Vranas, "Hempel's Raven Paradox: A Lacuna in the Standard Bayesian Solution", British Journal for the Philosophy of Science 55 (2004).
- Stanford Encyclopedia of Philosophy: "Confirmation" and "The Problem of Induction".

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Hume's 1739 question and Hempel's 1945 green apple. Explain the simple version (one apple is a grain of sand on a beach) before the advanced one (likelihood ratios, Good's worlds, grue). Use the key numbers: 1 forbidden box, 1,000 ravens, 1,000,000 non-black things, 0.10. Correct the mistakes. Present every reply fairly, with no verdict. Close by inviting listeners to open the game and try chapter 4, Grue.
