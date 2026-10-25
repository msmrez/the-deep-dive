# The Secret Door

## Episode facts

- **Game:** The Secret Door, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Xwb3Ez9GapRXWUTZHGqUbN
- **One-line idea:** Convince someone you know a secret without telling them one thing about it: the idea behind zero-knowledge proofs.
- **Chapters:** 0 Origins, 1 The cave, 2 Sealed colours, 3 The forger's tape, 4 One message, 5 What it means.

## Where the idea came from

For most of history a proof was a written argument: anyone who reads it can check every step, and anyone who reads it also learns the argument. In the early 1980s Shafi Goldwasser and Silvio Micali, working on how to make encryption provably secure, began asking how much a proof gives away.

With Charles Rackoff they published "The Knowledge Complexity of Interactive Proof Systems" at the 1985 Symposium on Theory of Computing. They changed two things about proof. It became a conversation: a prover answers questions a verifier picks at random. And it became probabilistic: a false claim may slip through, but only with a chance the verifier can make as small as they like. Within that frame they could measure the knowledge a proof leaks, and showed that it can be zero.

In 1986 Oded Goldreich, Micali and Avi Wigderson showed that every statement in the class NP, every claim whose answer can be checked quickly, has a zero-knowledge proof, assuming secure encryption exists; later work showed that one-way functions are enough. That same year Amos Fiat and Adi Shamir showed how to replace the live verifier with a hash function, so a proof could be a single message. Goldwasser and Micali received the 2012 Turing Award for their foundational work in cryptography and interactive proofs.

The best-known picture of the idea came in a 1989 paper by Jean-Jacques Quisquater and Louis Guillou, written with Thomas Berson and crediting both their families: a ring-shaped cave with a magic door.

The timeline the game shows:

- **1985:** Goldwasser, Micali and Rackoff define interactive proofs and "knowledge complexity" at STOC.
- **1986:** Goldreich, Micali and Wigderson: every NP statement has a zero-knowledge proof, given secure encryption. Fiat and Shamir show how to drop the conversation.
- **1989:** Quisquater and colleagues explain it to children with a cave and a magic door.
- **2012:** Goldwasser and Micali receive the Turing Award for foundations of cryptography and interactive proofs.
- **2016:** Zcash launches, using zk-SNARKs to hide who paid whom and how much.
- **2018:** zk-STARKs: proofs with no secret setup, built from hash functions.

## The idea, simply

A cave is shaped like a ring, with a locked door at the back. Peggy says she knows the magic word that opens it. She goes in and picks a side while Victor waits outside. Then Victor shouts which side she must come out of. If she knows the word she can always do it. If she is bluffing, she has to be lucky every time, and each round halves her luck. Victor ends up sure she knows the word, and he never hears it.

## The idea, properly

**The cave.** An honest Peggy passes every round. A bluffing Peggy passes only when Victor's shout matches the side she picked, half the time. After n rounds her chance of passing them all is (1/2) to the power n: about 1 in 1,000 after 10 rounds and about 1 in a million after 20 (exactly 1 in 1,048,576). Victor's shouts must be unpredictable; if Peggy could guess them, a bluffer would always win.

Every zero-knowledge proof needs three properties:

- **Completeness:** if the claim is true and Peggy follows the protocol, she convinces Victor.
- **Soundness:** if the claim is false, she is caught except with a small chance Victor controls.
- **Zero knowledge:** Victor learns nothing except that the claim is true.

The names Peggy and Victor, for prover and verifier, are a later convention. The original story told it with Ali Baba's cave.

**Sealed colours.** Goldreich, Micali and Wigderson's method works for any claim that is easy to check once you see the answer, translated into a 3-colouring puzzle: colour a map with three colours so that no two joined dots match. Each round, Peggy relabels her three colours at random and seals each dot's colour (commit). Victor picks one line at random (challenge). Peggy opens just the two envelopes at its ends (open), and Victor checks they differ. Because of the fresh shuffle, Victor always sees "two different colours" chosen at random, so his notebook fills up with every colour at every dot and says nothing about the real colouring. A guesser has at least one clashing line. In the game's map of 8 dots and 14 lines, a guesser with one clash is caught with chance 1 in 14 each round, survives k rounds with chance (13/14) to the power k, and needs 187 rounds to get down to 1 in a million. Real seals are cryptographic commitments, which must hide the colour and stop Peggy changing it afterwards.

**The forger's tape.** How can anyone be sure Victor learned nothing? If everything Victor saw could have been produced without the secret, seeing it cannot have taught him the secret. A program that produces such fake records is called a simulator. In the game, Mallory does not know the word. For each frame she picks a side, a partner shouts at random, and she keeps the frame only if they match, which happens half the time; she cuts the rest. Her edited tape looks exactly like a real one: same shouts, same exits, same odds. So the real Victor was convinced only because he chose each shout himself, live, after Peggy was inside. The tape convinces nobody else, which is a feature for privacy: the proof is not transferable. Formal definitions distinguish perfect, statistical and computational zero knowledge. The cave is an idealised picture of perfect zero knowledge; the sealed-colours proof is computational, because its seals only resist realistic computers.

**One message.** Fiat and Shamir replaced Victor's random challenges with the output of a hash function applied to everything Peggy has committed to. Because the hash is computed after her moves are fixed, she cannot choose moves to suit challenges she already knows, and anyone can recompute the hash later to check the proof. The game uses real SHA-256: Peggy writes down k sides, hashes them, and reads the first k bits as shouts. Mallory, who cannot pass the door, needs a hash whose shouts match every side she picked, which happens with chance 1 in 2 to the power k per try, so about 2 to the power k tries. At a billion tries a second, 40 bits takes about 18 minutes, 64 bits about 585 years, and 128 bits about 10 to the power 22 years; the universe is about 14 billion years old.

Modern systems go further. zk-SNARKs prove that a whole computation ran correctly with a proof of roughly 100 to 200 bytes that checks in milliseconds; many need a one-time setup whose secret randomness must be destroyed. zk-STARKs avoid that setup and rely only on hash functions, at the cost of larger proofs. Fiat–Shamir is proven secure when the hash is treated as an ideal random function, and implementations must hash everything the prover sent: in 2022 Trail of Bits found several proof libraries, and the original Bulletproofs paper, that left public values out of the hash, which let forgers fake proofs ("Frozen Heart").

**Where it is used.** Zcash (launched 2016) lets a payment prove that it balances and spends real, unspent money without showing sender, receiver or amount on its public ledger. zk-rollups bundle many Ethereum transactions and post one short validity proof that they were processed correctly. Anonymous-credential systems let you prove a statement about a signed document, such as "over 18", without handing over the document.

### Key numbers

- **1 in 2 to the power n:** a bluffer's chance of passing n cave rounds; 20 rounds is 1 in 1,048,576.
- **8 dots, 14 lines, 3 colours:** the game's map.
- **1 in 14 and 187:** a one-clash guesser's chance of being caught per round, and the rounds needed for 1 in a million.
- **About half:** how often you can spot the forged tape, which is pure chance.
- **2 to the power k:** the forger's expected tries with k challenge bits; real systems aim for around 128 bits.
- **1985, 1986, 1989, 2016, 2018:** GMR, GMW and Fiat–Shamir, the cave paper, Zcash, STARKs.

## What you can try in the game

**Chapter 0, Origins.** The 1985 question and the timeline from GMR to STARKs.

**Chapter 1, The cave.** Play Victor. Send Peggy in, shout a side, and watch her come out, through the door if needed. Switch Peggy to "is bluffing" and catch her, or run 20 rounds at once.

**Chapter 2, Sealed colours.** Pick any line on the map to open its two envelopes. Watch the dots beside each node fill with every colour. Switch to "is guessing" and run 50 rounds until the clash turns up.

**Chapter 3, The forger's tape.** Two eight-round tapes, one real and one edited by Mallory. Guess which is real, then see the cutting-room floor.

**Chapter 4, One message.** Make an honest one-message proof with SHA-256, then let Mallory search for a lucky hash and raise the bits to watch the work double.

**Chapter 5, What it means.** Recap cards, real uses, common mistakes, small print, and links to Easy to Check, Hard to Solve; Four Colours; Mixing Paint; and The Endless Tape.

## Common mistakes

- **"The proof encrypts the secret."** Nothing about the secret is sent, encrypted or otherwise.
- **"Zero knowledge means everything is hidden."** The claim itself is public, and so is anything outside the proof, such as timing and who is talking.
- **"It's certain."** Soundness is probabilistic: a cheater's chance is tiny, not zero. Many practical systems are arguments, sound only against cheaters with realistic computing power.
- **"Non-interactive means no assumptions."** One-message proofs rely on a hash behaving like a random function, and many SNARKs on a trusted setup.
- **"It's quantum-safe."** Pairing-based SNARKs are not expected to survive large quantum computers; hash-based STARKs are believed to be safer.
- **"Watching a proof lets you prove it to others."** A recording can be faked by a simulator, so it convinces nobody else.

## What we don't know or simplified

- The cave is a teaching story; Peggy's side choice stands in for a cryptographic commitment.
- The game's map is tiny and easy to solve by hand. Real reductions produce enormous maps, and practical systems use far more efficient proofs than 3-colouring.
- Chapter 4 uses one bit per challenge so the forger's search is visible; real systems draw challenges from huge sets. The billion-tries-a-second rate is an assumption for scale.
- All randomness in the game is seeded. The list of uses is illustrative, not complete.

## Sources

- Goldwasser, S., Micali, S., & Rackoff, C. (1985). The knowledge complexity of interactive proof-systems. Proceedings of the 17th ACM STOC; journal version SIAM Journal on Computing 18(1), 1989.
- Goldreich, O., Micali, S., & Wigderson, A. (1991). Proofs that yield nothing but their validity, or all languages in NP have zero-knowledge proof systems. Journal of the ACM 38(3). First presented at FOCS 1986.
- Fiat, A., & Shamir, A. (1987). How to prove yourself: practical solutions to identification and signature problems. CRYPTO '86, LNCS 263.
- Quisquater, J.-J., Guillou, L. C., & Berson, T. A. (1990). How to explain zero-knowledge protocols to your children. CRYPTO '89, LNCS 435.
- Blum, M., Feldman, P., & Micali, S. (1988). Non-interactive zero-knowledge and its applications. Proceedings of the 20th ACM STOC.
- Ben-Sasson, E., Chiesa, A., Garman, C., Green, M., Miers, I., Tromer, E., & Virza, M. (2014). Zerocash: decentralized anonymous payments from Bitcoin. IEEE Symposium on Security and Privacy.
- Groth, J. (2016). On the size of pairing-based non-interactive arguments. EUROCRYPT 2016.
- Ben-Sasson, E., Bentov, I., Horesh, Y., & Riabzev, M. (2018). Scalable, transparent, and post-quantum secure computational integrity. IACR ePrint 2018/046.
- Goldreich, O. (2001). Foundations of Cryptography, Volume 1: Basic Tools, chapter 4. Cambridge University Press.
- Trail of Bits (2022). Coordinated disclosure of vulnerabilities affecting Girault, Bulletproofs, and PlonK ("Frozen Heart").

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Goldwasser, Micali and Rackoff's 1985 question and Quisquater's 1989 cave with a magic door. Explain the simple version (the cave, 1 in 2 per round) before the advanced one (sealed colours, the simulator, Fiat–Shamir). Use the key numbers: 1 in 1,048,576 after 20 rounds, 14 lines, 187 rounds, 2 to the power k tries. Correct the mistakes, especially that the proof encrypts the secret and that it is certain. Give no verdicts on open questions and no investment talk. Close by inviting listeners to open the game and try chapter 3, The forger's tape.
