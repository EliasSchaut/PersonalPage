---
title: Bday Metagame 26
cover: /articles/covers/Metagame2026.jpg
date: 2026-06-04
description: About my metagame on my 26th birthday
published: true
tags:
  - Bday
  - Meta
---

---

*OMG ... OMG ... I can't believe it?!?! I was starting to think this damn thing was broken. Finally I can talk to someone again. I've been wandering around here forever, waiting for an answer to my distress call, and now someone is finally picking up. And I need help, badly!!*

*I crashed on this damn planet and my ship is completely wrecked! And everything here is just one huge white desert. My supplies are slowly running out, and all that sand doesn't fill me up (trust me, I tested it). Who are you, and when are you coming to rescue me?*

---

This is Tom Taylor, first-class space pilot (... in training). He only wanted to take his hot ride for a quick spin, pressed the wrong buttons and slammed into an unknown planet at warp speed. His only connection to the outside world is a radio. Its counterpart was lying conspicuously in the room at my birthday party: the **MagicBox**.

The inspiration was [Lifeline](https://apps.apple.com/us/app/lifeline/id982354972), a text adventure from 2015. There, too, someone named Taylor has crashed in space, and you help them survive via text messages.

## The MagicBox

In the [previous metagames](/articles?tag=meta), the riddles were spread all over the venue. This time, a box I built myself tells the story: a 3D-printed cube, 12 cm on each side, with an Arduino Mega inside. It prints Taylor's messages with a thermal printer in its lid, like a receipt.

![3D model of the MagicBox, closed on the left, with its floor removed on the right](/articles/magicbox/box.webp)

You control it with three things:

- A **keypad** with 16 keys. `A` to `D` make decisions, number codes go between `*` and `#`, for example `*4269#`
- An **LED matrix** with 8×8 dots that serves as a map. Places of interest blink, obstacles stay lit
- A **joystick** to send Taylor across the map

Nothing else gets through the radio, which Taylor keeps complaining about: *"Oh right, totally forgot, your piece of junk can only transmit choices and PINs."* He writes what he sees, and the players have to make sense of it. You can find more about the tech in my [hardware projects](/projects/hardware).

### Play it yourself

There is also a simulator of the box for the browser. It plays the original story with the same logic as the real one, except that the text appears on screen instead of on paper. The story itself is in German only. You can ignore the NFC reader, this story does not use it. Three riddles needed something that was hidden at the party. You can unfold each of these finds below.

<a href="/articles/magicbox/simulator.html"><img src="/articles/magicbox/simulator.webp" alt="The MagicBox simulator with text, LED matrix, joystick and keypad"></a>

**[▶ Answer Taylor](/articles/magicbox/simulator.html)**

### Finds from the party

This only tells you what the guests could find on site. You still have to do the puzzling yourself.

<details>
<summary>Statue garden: the king's plan</summary>

There was a real chessboard at the party. Underneath it was the white king's plan: he wants to mate in three moves.

The plan also explained how to turn a move into four numbers: rank and file of the starting square, then rank and file of the target square. Counting starts at 0, ranks from the bottom and files from the left. A move from e2 to e4 would be `1434`. You enter the code at the piece that is supposed to move.

</details>

<details>
<summary>Antenna: the same song again</summary>

The karaoke song list had an entry that was really a hidden link. It led to [this video](https://www.youtube.com/watch?v=0Y1SRQlutq4).

</details>

<details>
<summary>Ball of light: the short stick</summary>

There was a tiptoi pen in the pool table. Codes for it were printed on the back of the tournament sign next to it, and this is what you found there:

<img src="/articles/magicbox/pyramid.svg" alt="Tournament bracket. Bottom row: Error, 8, 6, Error. Middle row: 27, 42. Top: Error." width="420">

</details>

Spoilers from here on!

## The riddles

### Out of paper

The first riddle came before the first message: there was no paper in the printer. Taylor could transmit as much as he liked, nothing came out. The right thermal paper was in the [PhotoBox](/projects/hardware#photobox), which was also at the party. Whoever fetched it and filled the printer finally got a sign of life:

```
SUCHE ... ... 1 NEUER KNOTEN GEFUNDEN:
- Taylor (Addr. 4269)
```

"Searching, 1 new node found." With `*4269#` the connection was up.

### The fortress

Taylor spots a black dot in the white sand on the horizon. It turns out to be a huge fortress with a locked gate. On the gate are three dials, each of which can be set to a digit, and above them a strange symbol. Something is carved into the three other walls as well. Taylor marks the spots on the map, and you have to send him around the walls.

<img src="/articles/magicbox/map-castle.svg" alt="LED map: a lit square in the middle with a blinking dot on each side" width="260">

This is how the symbols look over the radio, here the one from the gate:

```
O X
O X
X X
```

It is **Braille**: `X` is a raised dot, `O` is none. The symbol on the gate is the number sign. It says that the following characters are to be read as digits. Each wall then shows two of them:

| Place      | Characters | Meaning          |
| ---------- | ---------- | ---------------- |
| Gate       | <span style="font-size:2em;line-height:1">⠼</span> | Numbers ahead    |
| Right wall | <span style="font-size:2em;line-height:1">⠁ ⠉</span> | 1 and 3          |
| Left wall  | <span style="font-size:2em;line-height:1">⠃ ⠛</span> | 2 and 7          |
| Back wall  | <span style="font-size:2em;line-height:1">⠉ ⠊</span> | 3 and 9          |

The first digit names the dial, the second its value: dial 1 to 3, dial 2 to 7, dial 3 to 9. **379** opens the gate.

### The statue garden

Behind the gate there is no courtyard but a garden with trees and statues, "proper Greek ones". Taylor describes each of them: a skinny athlete, an angrily trotting steed, a strapping muscleman, a poor beggar woman. And two well-dressed men, one made of marble with a confident grin, one made of obsidian, weakened and afraid. Most statues accept four numbers.

The map has 8×8 cells, and that is no coincidence. The garden is a **chessboard**: the athletes are bishops (*Läufer*, "runner", in German), the steed is the knight, the muscleman the rook, the beggar woman a pawn and the two men are the kings. The trees are just scenery.

There is a plaque next to the white king: *"My plan is safely hidden beneath the real likeness."* It referred to the actual chessboard at the party. Underneath it was a message with the white king's plan: mate in three. It also explained how to enter the moves as numbers.

![Chess position with the three solving moves](/articles/magicbox/chess.webp)

The four numbers are a move in coordinates: first rank and file of the starting square, then rank and file of the target square. Counting starts at 0, ranks from the bottom and files from the left. The rook on e1 is on rank 0, file 4 and moves to e5, which is rank 4, file 4. Together that makes `0444`. The code is entered at the piece that is supposed to move.

| Move            | Code | What Taylor sees                                                              |
| --------------- | ---- | ----------------------------------------------------------------------------- |
| 1. Re1–e5+ Kd6  | 0444 | The muscleman comes to life and runs forward                                  |
| 2. f7–f8=Q+ Kc7 | 6575 | The beggar woman limps to the wall and suddenly stands there in fine clothes |
| 3. Re5–e6#      | 4454 | The obsidian man crumbles to pieces                                           |

Each time, the black king has only a single square left to go to. The last move looks harmless, because the rook only advances by one square. But it opens the diagonal for the bishop on h2, and that is what delivers mate.

Then the ground shakes, the garden falls apart, and a large antenna emerges from the marble king.

### The antenna

The antenna wants four numbers, too. Its control panel says: *"Find 'The same song again'"*.

Songs meant karaoke. Just like in [Metagame 24](/articles/bday24_meta), an entry had sneaked into the song list that was really a hidden link. It led to [this video](https://www.youtube.com/watch?v=0Y1SRQlutq4), which contains the following numbers:

```
80 73 78 105 115 116 51 57 52 55
```

These are ASCII values, the numbers a computer uses to store letters and digits. Translated they read `PINist3947` ("PIN is 3947"), so the code is **3947**.

### The four gates

The antenna starts to beam, and suddenly everything is blue light. There is a gate in each of the four walls. Whichever one Taylor walks through, he ends up in front of the antenna again. Only the sound changes: with a `SURR` it gets brighter, with a `KLONG` everything starts over.

<img src="/articles/magicbox/map-gates.svg" alt="LED map: a lit frame with four blinking gates and the antenna in the middle" width="260">

The only way is trial and error. The order is always the same, and the sound tells you right away whether you were correct. That way you work it out gate by gate: **left, right, down, left, up, up, right**.

### The ball of light

Taylor climbs into the antenna and gets trapped in a ball of light. In front of him is the next panel and one last plaque: *"Where long sticks strike, look behind the scenes. A short stick is what you must find."*

Long sticks strike in billiards. The short one was in the pool table, too: a tiptoi pen, which children normally use to tap on their books. There was also a printed tournament sign at the table, and *behind the scenes*, on its back, were codes for the pen.

Together they formed a number pyramid, built like a tournament bracket with four, then two, then one field. Each field is the sum of the two fields below it, and three numbers were missing. Working them out and writing them down from left to right gave the code. In the recreated pyramid above they are 19, 69 and 36, so **196936**, and as it turns out, those are the coordinates of Taylor's home.

## The end

A beam of light shoots into the sky and takes Taylor with it, faster and faster, until the connection drops. The box searches again and finds exactly one node: Taylor, with a new address.

> *Hey, my saviour, some time has passed, but you actually did it. The beam of light really took me to my home planet. I just popped out of my ball of light and was standing at my front door. [...] I'll focus on my flight training again now, so that something like this doesn't happen twice. A thousand thanks once more, I will never forget this!*

Meanwhile, the LED matrix spells out `DONE`. And the winners received a medal.

## Behind the scenes

The first lines of code are from January, most of the rest was written between May 27 and June 2. The story consists of 56 nodes, connected by decisions, codes and places on the map. Written by hand in C++ that quickly becomes a mess, so there is an [editor](https://eliasschaut.github.io/MagicBox/tools/editor) where you connect the nodes in the browser and get finished code for the box.

![Part of the story editor with the nodes of the statue garden](/articles/magicbox/editor.webp)

Two technical details:

- The box remembers where you are after every step. If someone pulls the plug, it continues at the same spot
- The Arduino has only 8 KB of memory, but Taylor's texts alone take up almost 12 KB. That is why they live in program storage

The code, the editor and the 3D models are on [GitHub](https://github.com/EliasSchaut/MagicBox).

---

And that is how Taylor got back home. 10 to 15 people joined in, and the metagame was very well received. I am especially happy with the statue garden: for a long time nobody noticed that it was about chess, which is exactly what I had in mind. If you’re interested in more Metagames, feel free to check out my other [Metagames](/articles/tags/meta).
