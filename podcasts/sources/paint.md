# Mixing Paint

## Episode facts

- **Game:** Mixing Paint, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/3Nh7a7jbYDpWnsqHJw52jz
- **One-line idea:** How two strangers agree on a secret while everyone listens: public-key cryptography through Diffie–Hellman key exchange.
- **Chapters:** 0 Origins, 1 Mixing paint, 2 Clock arithmetic, 3 The real thing, 4 Man in the middle, 5 Where it's used, 6 What it means.

## Where the idea came from

For most of history, two people who wanted to write in secret first had to share a key in private. It seemed obvious that a secret had to be shared in secret before it could be used in public.

In 1976 Whitfield Diffie and Martin Hellman, working at Stanford, published "New Directions in Cryptography". They showed how two people could build a shared key by sending messages that anyone could read, and they described the wider idea of public-key cryptography. Ralph Merkle, then a student at Berkeley, had found a related method, now called Merkle's puzzles, published in 1978. In 1977 Ron Rivest, Adi Shamir and Leonard Adleman at MIT built RSA, a public-key system for encryption and signatures.

Others had been there first in secret. At Britain's GCHQ, James Ellis argued in 1970 that "non-secret encryption" was possible. Clifford Cocks found an RSA-like scheme in 1973, and Malcolm Williamson a Diffie–Hellman-like one in 1974. That work was made public in 1997. Diffie and Hellman received the 2015 ACM Turing Award.

The timeline the game shows:

- **1970:** At GCHQ, James Ellis shows in secret that "non-secret encryption" is possible.
- **1973:** Clifford Cocks, also at GCHQ, finds a scheme much like RSA. It stays classified.
- **1976:** Diffie and Hellman publish "New Directions in Cryptography".
- **1977:** Rivest, Shamir and Adleman at MIT invent RSA.
- **1997:** The British government makes the GCHQ work public.
- **2015:** Diffie and Hellman receive the Turing Award for the idea.

## The idea, simply

For a long time, to share a secret code with someone you had to meet them, or trust a messenger to carry it. In the 1970s a few people found a way for two strangers to make a shared secret while everyone listens, a bit like mixing paint in the street.

Alice and Bob each keep one paint colour secret. They swap mixtures in the street, then each stirs in their own secret colour, and both end up with the same colour. Eve watches the street, but she can't pull the secret colours back out of a mixture.

The real method uses numbers on a clock instead of paint. Picture a clock with 17 hours. Keep multiplying by the same number and only look at where the hand lands. The hand jumps around in a jumbled order, so seeing where it stopped tells you little about how many jumps it made. On a small clock Eve can find the secret by trying every number, but on a real-sized clock there are far too many to try.

The trick keeps out listeners. Against someone who can change messages, Alice still needs to check the reply came from Bob.

## The idea, properly

**The paint analogy.** Alice and Bob agree on a public colour that everyone can see. Each picks a secret colour and mixes one pot of it with one pot of the public colour. They swap those mixtures in the street. Then each adds one pot of their own secret. Both final tins hold one part public, one part Alice's colour and one part Bob's, so the colours match. Eve has seen the public colour and both mixtures. Pouring the two mixtures together gives her two parts public, so her colour comes out wrong. To do better she would have to unmix paint. Computers do not mix paint: the real method swaps paint for numbers and "unmixing" for a maths problem nobody knows how to solve quickly.

**Clock arithmetic.** On a 12-hour clock, 9 o'clock plus 5 hours is 2 o'clock: arithmetic modulo 12, keeping only the remainder. In the game the clock has p hours, numbered 0 to p − 1, and p is a prime. Multiplying by g each time, starting at 1, puts the hand at g^k mod p after k jumps, and the order looks jumbled. Going forward is fast even for huge numbers: by squaring repeatedly, a 2048-bit exponent takes a few thousand multiplications. Going backward, from the final hour to the number of jumps, is the discrete logarithm. On a clock with hundreds of digits of hours, nobody knows a fast way to do it on ordinary computers.

**Diffie–Hellman.** Everyone knows a prime p and a base g. Alice picks a secret a and sends A = g^a mod p. Bob picks b and sends B = g^b mod p. Alice computes B^a mod p and Bob computes A^b mod p. Both equal g^(ab) mod p, so they share a key without ever sending it. Eve sees p, g, A and B. The obvious attack is to find a from A. Real systems use primes of 2048 bits or more, numbers with 617 digits. Cleverer methods such as the number field sieve are far faster than brute force, yet still out of reach at this size as far as anyone publicly knows. A record computation in 2019 managed it for a 240-digit prime. Nobody has proved that no fast method exists; the security rests on decades of failed attempts.

**Man in the middle.** Eve only listens. Mallory can also change what is sent. She catches Alice's share and passes Bob her own instead, and does the same the other way. Alice shares a key with Mallory, and so does Bob, but the two keys differ. Plain Diffie–Hellman says nothing about who is at the other end. The fix is authentication: each side signs its share with a long-term private key whose public half the other side already trusts. On the web, the server signs the handshake, and a certificate from a certificate authority vouches for the server's public key. Mallory can still cut the line. She cannot read the traffic in secret.

**Today.** TLS 1.3, the protocol behind most https connections, makes a fresh key exchange for each connection and throws the secrets away afterwards, so stealing the server's long-term key later does not unlock recorded sessions. This is forward secrecy. Most connections use elliptic-curve Diffie–Hellman, very often X25519, whose key shares are 32 bytes against 256 bytes for 2048-bit clock arithmetic. In 1994 Peter Shor found a quantum algorithm that solves discrete logarithms and factors numbers efficiently, on elliptic curves too. It needs a large, error-corrected quantum computer, and none exists today. The worry is that someone records traffic now and decrypts it later. In August 2024 NIST published FIPS 203, the ML-KEM standard, built on lattice problems that Shor's algorithm is not known to break. Many handshakes now combine X25519 with ML-KEM-768, so the session stays safe if either holds.

### Key numbers

- **g^k mod p:** the one-way step, fast forward and hard backward.
- **(g^a)^b = (g^b)^a:** why both sides reach the same key.
- **2048 bits, 617 digits:** the size of primes in real systems.
- **240 digits, 2019:** the record discrete logarithm computation.
- **32 bytes vs 256 bytes:** an X25519 key share against a 2048-bit one.
- **1976, 1994, 2024:** Diffie–Hellman, Shor's algorithm, and FIPS 203.

## What you can try in the game

**Chapter 0, Origins.** Read how the idea was found in secret at GCHQ, then in public by Diffie, Hellman and Merkle, followed by RSA.

**Chapter 1, Mixing paint.** Press Next step to walk through the paint swap, and see why Eve's mix comes out wrong.

**Chapter 2, Clock arithmetic.** Switch the rule between Add g and Multiply by g, change the hours p and the base g, then take one jump or press Play. Watch which values of g visit every hour.

**Chapter 3, The real thing.** Watch Alice and Bob's secrets, the shares on the wire and the matching keys. Change p, draw new secrets, and press "Eve: try every exponent".

**Chapter 4, Man in the middle.** Put Mallory on the line, then turn on Signed shares and run again to see Alice's check fail.

**Chapter 5, Where it's used.** Compare key share sizes for 2048-bit DH, X25519, and X25519 plus ML-KEM, and switch on a large quantum computer to see which ones it threatens.

**Chapter 6, What it means.** A summary of easy-forward, hard-backward steps, size, signatures and the quantum question.

## Common mistakes

- **"A shared secret must be sent in secret."** Diffie–Hellman builds one from public messages. Listening is not enough to steal it.
- **"Diffie and Hellman were the very first."** They were first in public. At GCHQ, Ellis, Cocks and Williamson had found related ideas in secret, made public in 1997.
- **"Key exchange tells you who you're talking to."** It does not. It protects against listeners, not meddlers; signatures and certificates handle that.
- **"It has been proved unbreakable."** Nobody has proved that no fast method exists. The security rests on decades of failed attempts, and on size: small numbers fall to brute force in seconds.
- **"Quantum computers can read today's traffic."** Shor's algorithm needs a large, error-corrected quantum computer, and none exists today. The worry is recording now and decrypting later, which is why hybrid handshakes are being added.

## What we don't know or simplified

- Paint mixing is an analogy, and the colours come from a simple model of pigment mixing. A lab could analyse real paint.
- The numbers in chapters 2 to 4 are far too small to be secure and are only there so you can watch.
- Strictly, Eve needs g^(ab) from g^a and g^b, which is believed to be about as hard as the discrete logarithm for well-chosen groups.
- Real systems also check that received shares are valid, use carefully chosen groups, and pass the shared number through a key derivation function before use.
- Eve's search speed depends on your device. Secrets are drawn from a seeded generator, so each seed always gives the same numbers.
- The size bars show key shares only. A real handshake also carries certificates, signatures and other fields. ML-KEM is a key encapsulation method rather than Diffie–Hellman, but it does the same job.

## Sources

- W. Diffie and M. E. Hellman, "New Directions in Cryptography", IEEE Transactions on Information Theory 22(6), 1976.
- R. C. Merkle, "Secure Communications over Insecure Channels", Communications of the ACM 21(4), 1978.
- R. L. Rivest, A. Shamir and L. Adleman, "A Method for Obtaining Digital Signatures and Public-Key Cryptosystems", Communications of the ACM 21(2), 1978.
- J. H. Ellis, "The History of Non-Secret Encryption", written 1987, released by CESG/GCHQ in 1997.
- P. W. Shor, "Algorithms for Quantum Computation: Discrete Logarithms and Factoring", FOCS 1994.
- E. Rescorla, RFC 8446, "The Transport Layer Security (TLS) Protocol Version 1.3", 2018.
- A. Langley, M. Hamburg and S. Turner, RFC 7748, "Elliptic Curves for Security", 2016.
- NIST, FIPS 203, "Module-Lattice-Based Key-Encapsulation Mechanism Standard", August 2024.
- ACM, A.M. Turing Award 2015: Whitfield Diffie and Martin E. Hellman.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Diffie and Hellman's 1976 paper and GCHQ's secret head start. Explain the simple version (mixing paint in the street) before the advanced one (g^a mod p and signatures). Use the key numbers: 2048 bits, 617 digits, 32 vs 256 bytes, 2024. Correct the mistakes, especially that key exchange proves who you're talking to. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 4, Man in the middle.
