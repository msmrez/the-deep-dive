# Take the Last Stone

## Episode facts

- **Game:** Take the Last Stone, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/Q4mML3mpCrY3bkviqE2K7Y
- **One-line idea:** Nim: how binary arithmetic wins a game of stones every time it can be won.
- **Chapters:** 0 Origins, 1 One pile, 2 Three rows, 3 The secret, 4 Last stone loses, 5 Every game is Nim, 6 What it means.

## Where the idea came from

People have played games of taking counters from piles for a long time, but the early history is poorly recorded. One printed example is a counting race in Claude-Gaspard Bachet's puzzle book of 1612: players take turns adding a number from 1 to 10, and whoever reaches 100 wins. The trick is to land on 89, 78, 67 and so on, steps of 11 apart.

The game with several piles was a harder puzzle. Players had tips, but no one could judge every position. Charles Bouton, a mathematician at Harvard, published a complete solution in the Annals of Mathematics, in the volume dated 1901–02, and proposed the name Nim. His test needs nothing but the pile sizes written in binary.

A rule that simple can be built into wires. Edward Condon's Nimatron, built at Westinghouse, played visitors at the 1940 New York World's Fair. In 1951 Ferranti showed Nimrod, designed by John Bennett, at the Festival of Britain to let the public see what a digital computer could do.

Meanwhile Roland Sprague in 1935 and Patrick Grundy in 1939, working independently, showed that every game of this kind behaves like a single Nim pile.

The timeline the game shows:

- **1612:** Bachet prints a race to 100, adding 1 to 10 each turn.
- **1901–02:** Bouton names Nim and solves it in the Annals of Mathematics.
- **1935:** Sprague shows such games reduce to Nim.
- **1939:** Grundy finds the same result independently.
- **1940:** The Nimatron plays visitors at the New York World's Fair.
- **1951:** Ferranti's Nimrod plays at the Festival of Britain.

## The idea, simply

Two players take turns removing stones from piles, and whoever takes the last stone wins. Over a hundred years ago a mathematician found a sure way to play it perfectly, by counting with only 0s and 1s, the way computers do. The recipe is so simple that some of the first game-playing machines played it.

Start with one pile, taking 1, 2 or 3 each turn. Some pile sizes are traps: whoever has to move there will lose.

With several rows, build each row's size out of 4s, 2s and 1s, and count how many rows use each. If every count is even, whoever has to move is in trouble. The winning move is the one that makes every count even again.

If instead whoever takes the last stone loses, you play just as before until the very end. When only one row has more than one stone, cut that row to 0 or 1 so the other player faces an odd number of single stones.

And many other games, like a tower where each move takes 1, 3 or 4 blocks, secretly play like a Nim row, so the same column trick wins them too. Nim feels like a game of hunches, but one quick sum tells you who will win and how.

## The idea, properly

**One pile.** Work backwards. With 1, 2 or 3 stones left you take them all and win. With 4 left you are stuck: whatever you take, your opponent takes the rest. The same is true of 8, and in general the traps are the multiples of 4. The recipe: if the pile is not a multiple of 4, take the remainder (pile mod 4). After that, whenever your opponent takes k, you take 4 − k. Bachet's race to 100 is the same game with steps of 11.

**Real Nim.** Bouton's Nim has any number of rows, and you take any number from a single row. The multiples-of-4 rule no longer works, and there is no obvious pattern to losing positions. Most starting positions are wins for whoever moves first, if they play perfectly. Some, such as rows of 1, 3, 5 and 7, are lost for the first player.

**The nim-sum.** Write each row size in binary; 5 is 101, one 4, no 2, one 1. Combine the rows column by column with no carrying: a column gives 1 if its count of 1s is odd and 0 if even. This is the nim-sum, or XOR. Bouton proved three facts. The empty board has nim-sum 0. From nim-sum 0, every move makes it non-zero, because a move changes one row and flips at least one bit. From a non-zero nim-sum there is always a move back to 0: take the leftmost odd column, pick a row with a 1 there, and flip that row's bits in every odd column. Its leftmost changed bit goes from 1 to 0, so the row gets smaller, which is a legal move. So the player who hands over nim-sum 0 can keep doing it until the board is empty. Nim-sum 0 means the player to move loses against perfect play.

**Misère Nim.** When the last stone loses: while two or more rows hold 2 or more stones, make the nim-sum 0 as usual. When exactly one row holds 2 or more, reduce it to 0 or 1, whichever leaves an odd number of single-stone rows. With only singles left, leave an odd number. It works because a nim-sum-0 position can never have exactly one big row, so you are always the one who reduces the last big row. The losing positions match normal Nim except when every row holds 0 or 1: then an even number of singles is a win for the player to move, and an odd number is a loss. This neat fix is special to Nim; for sums of other games played misère, the theory gets much harder.

**Sprague–Grundy.** A game is impartial when both players have the same moves from every position. Under normal play, last move wins, Sprague and Grundy showed that every position of such a game, if it must end, is equivalent to one Nim row. Its size is the position's Grundy value: the mex, or minimum excluded number, of the values you can move to. From value g you can reach every smaller value, just like a Nim row of g. You may reach some larger values too, but your opponent can always move straight back. For the 1-3-4 tower, the values repeat 0, 1, 0, 1, 2, 3, 2 every 7 blocks. Heights with value 0, such as 0, 2, 7, 9 and 14, are traps on their own. Put games side by side and the whole position's value is the nim-sum of the parts.

Later work by John Conway and others grew this into combinatorial game theory, which also handles games where the two players have different moves.

### Key numbers

- **4, 8, 12, 16:** the trap piles when you take 1 to 3.
- **89, 78, 67, steps of 11:** the landing spots in Bachet's race to 100.
- **Nim-sum 0:** the player to move loses against perfect play.
- **1, 3, 5, 7:** a starting position lost for the first player.
- **0, 1, 0, 1, 2, 3, 2:** the Grundy values of the 1-3-4 tower, repeating every 7.
- **1901–02, 1935, 1939:** Bouton's solution, Sprague and Grundy.

## What you can try in the game

**Chapter 0, Origins.** A game of piles, solved in 1901: Bachet, Bouton, the Nimatron and Nimrod, with the timeline.

**Chapter 1, One pile.** Take 1, 2 or 3 against the machine, let the machine start, and turn on "Show the trap numbers" once you think you have spotted them.

**Chapter 2, Three rows.** Press a lamp to take it and every lamp to its right. Let the machine start and see how long you last against a perfect player.

**Chapter 3, The secret.** Set your own rows, read their binary columns, and turn on Hint to see the move that restores nim-sum 0.

**Chapter 4, Last stone loses.** Play misère Nim, watching the panel move from middle game to the switch to singles.

**Chapter 5, Every game is Nim.** Pick heights on the 1-3-4 tower to see their moves and the mex, then play the tower plus a Nim row against the machine.

**Chapter 6, What it means.** A guessing game that has no guessing: why every position is won or lost before anyone moves.

## Common mistakes

- **"Nim is a game of luck or hunches."** It has no chance and no hidden information. Every position is already won or lost, and the nim-sum tells you which.
- **"The multiples of 4 work for many piles."** They only work for one pile taking 1 to 3. With several rows, a row of 4 is not a trap.
- **"The machine searches ahead."** It does one short calculation per move.
- **"Last-stone-loses needs a whole new strategy."** You play as in normal Nim until only one row has more than one stone.
- **"Misère play is always this easy."** The neat fix is special to Nim. For sums of other games played misère, the theory gets much harder.
- **"Every game has a simple repeating pattern."** Many games have no simple repeating pattern, and many games scaled up to large boards are known to be much harder.

## What we don't know or simplified

- Rows hold at most 7 stones and there are at most four, so three binary digits are enough. The rule works for any sizes and any number of rows.
- The machine plays a fixed, deterministic rule: a winning move when one exists, otherwise one stone from its largest row, or from the tower in chapter 5. A cleverer loser would try to set traps.
- Sprague–Grundy is given in a light version. The theorem covers any finite impartial game under normal play.
- The early history of pile games is poorly recorded, and details of the early machines' circuits are left out.

## Sources

- C. L. Bouton, "Nim, a game with a complete mathematical theory", Annals of Mathematics, 2nd series, 3 (1901–1902), 35–39.
- R. Sprague, "Über mathematische Kampfspiele", Tôhoku Mathematical Journal 41 (1935–36).
- P. M. Grundy, "Mathematics and games", Eureka 2 (1939).
- C.-G. Bachet, Problèmes plaisants et délectables qui se font par les nombres (Lyon, 1612).
- E. R. Berlekamp, J. H. Conway, R. K. Guy, Winning Ways for Your Mathematical Plays (1982).

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Bouton's 1901–02 solution, the Nimatron and Nimrod. Explain the simple version (traps at multiples of 4) before the advanced one (binary nim-sum, misère play, Sprague–Grundy). Use the key numbers: 4, 8, 12, nim-sum 0, 1-3-5-7, values repeating every 7. Correct the mistakes, especially that Nim is luck. Give no verdicts on open questions. Close by inviting listeners to open the game and try chapter 3, The secret.
