---
title: Bday Metagame 26
cover: /articles/covers/Metagame2026.jpg
date: 2026-06-04
description: Über das Metagame am 26. Geburtstag
published: true
tags:
  - Bday
  - Meta
---

---

*OMG ... OMG ... Ich kann es nicht fassen?!?! Ich dachte schon, dieses scheiß Ding wäre kaputt. Endlich kann ich wieder mit jemandem sprechen. Ich laufe hier schon ewig umher und warte auf Antwort auf meinen Hilferuf, doch jetzt endlich meldet sich jemand. Und ich brauche dringend Hilfe!!*

*Ich bin auf diesem scheiß Planeten abgestürzt, mein Flieger ist komplett im Arsch! Und hier ist einfach alles eine riesige weiße Wüste. Meine Vorräte sind langsam aufgebraucht und der ganze Sand macht mich leider nicht satt (glaub mir, ich habe es getestet). Wer bist du und wann kommst du mich retten?*

---

Das ist Tom Taylor, erstklassiger Weltraumpilot (... in Ausbildung). Er wollte seinen heißen Schlitten nur einmal kurz testen, hat die falschen Knöpfe gedrückt und sich mit Warp-Speed auf einen fremden Planeten gehämmert. Seine einzige Verbindung nach draußen ist ein Funkgerät. Das Gegenstück dazu lag auffällig im Raum auf meinem Geburtstag: die **MagicBox**.

Das Vorbild dafür war [Lifeline](https://apps.apple.com/de/app/lifeline/id982354972), ein Textadventure von 2015. Auch dort ist jemand namens Taylor im All abgestürzt, und man hilft per Textnachricht beim Überleben.

## Die MagicBox

Bei den [letzten Metagames](/articles?tag=meta) waren die Rätsel über das ganze Gelände verteilt. Dieses Mal führt eine selbst gebaute Box durch die Geschichte: ein 3D-gedruckter Würfel mit 12 cm Kantenlänge, in dem ein Arduino Mega steckt. Taylors Nachrichten druckt sie mit einem Thermodrucker im Deckel aus, wie einen Kassenbon.

![3D-Modell der MagicBox, links geschlossen, rechts mit abgenommenem Boden](/articles/magicbox/box.webp)

Bedient wird sie über drei Dinge:

- Ein **Tastenfeld** mit 16 Tasten. Mit `A` bis `D` trifft man Entscheidungen, Zahlencodes gibt man zwischen `*` und `#` ein, zum Beispiel `*4269#`
- Eine **LED-Matrix** mit 8×8 Punkten als Karte. Interessante Orte blinken, Hindernisse leuchten dauerhaft
- Ein **Joystick**, mit dem man Taylor über die Karte schickt

Mehr geht über den Funk nicht rüber, worüber sich Taylor auch regelmäßig beschwert: *"Ach stimmt ja, voll vergessen, dein Drecksding kann nur Choices und PINs übertragen."* Er schreibt, was er sieht, und die Spieler müssen daraus schlau werden. Mehr zur Technik findest du bei meinen [Hardwareprojekten](/projects/hardware).

### Spiel es selbst

Für die Box gibt es auch einen Simulator im Browser. Er spielt die originale Geschichte mit derselben Logik wie die echte Box, nur dass der Text auf dem Bildschirm landet statt auf Papier. Den NFC-Leser kannst du ignorieren, diese Geschichte nutzt ihn nicht. Für drei Rätsel brauchte man etwas, das auf dem Geburtstag versteckt war. Diese Fundstücke kannst du dir unten einzeln aufklappen.

<a href="/articles/magicbox/simulator.html"><img src="/articles/magicbox/simulator.webp" alt="Der MagicBox-Simulator mit Text, LED-Matrix, Joystick und Tastenfeld"></a>

**[▶ Taylor antworten](/articles/magicbox/simulator.html)**

### Fundstücke vom Geburtstag

Hier steht nur, was die Gäste vor Ort finden konnten. Knobeln musst du noch selbst.

<details>
<summary>Statuengarten: Der Plan des Königs</summary>

Auf dem Geburtstag stand ein echtes Schachbrett. Darunter lag der Plan des weißen Königs: Er will in drei Zügen matt setzen.

Der Plan erklärte auch, wie man einen Zug in vier Zahlen übersetzt: Reihe und Spalte des Startfelds, dann Reihe und Spalte des Zielfelds. Gezählt wird ab 0, die Reihen von unten und die Spalten von links. Ein Zug von e2 nach e4 wäre also `1434`. Den Code gibst du bei der Figur ein, die ziehen soll.

</details>

<details>
<summary>Antenne: Derselbe Song nochmal</summary>

In der Songliste vom Karaoke gab es einen Eintrag, der in Wahrheit ein versteckter Link war. Er führte zu [diesem Video](https://www.youtube.com/watch?v=0Y1SRQlutq4).

</details>

<details>
<summary>Lichtkugel: Der kurze Stock</summary>

Im Billardtisch lag ein tiptoi-Stift. Auf der Rückseite des Turnierschilds daneben waren Codes dafür gedruckt, und dort fand man das hier:

<img src="/articles/magicbox/pyramid.svg" alt="Turnierbaum. Untere Reihe: Error, 8, 6, Error. Mittlere Reihe: 27, 42. Spitze: Error." width="420">

</details>

Ab hier wird gespoilert!

## Die Rätsel

### Kein Papier

Das erste Rätsel kam noch vor der ersten Nachricht: Im Drucker lag kein Papier. Taylor konnte also funken, so viel er wollte, es kam nichts an. Passendes Thermopapier steckte in der [PhotoBox](/projects/hardware#photobox), die auch auf dem Geburtstag stand. Wer es dort holte und den Drucker befüllte, bekam endlich ein Lebenszeichen:

```
SUCHE ... ... 1 NEUER KNOTEN GEFUNDEN:
- Taylor (Addr. 4269)
```

Mit `*4269#` stand die Verbindung.

### Die Festung

Am Horizont entdeckt Taylor einen schwarzen Fleck im weißen Sand. Der entpuppt sich als riesige Festung mit einem verschlossenen Tor. Darauf sind drei Walzen, auf denen man je eine Ziffer einstellen kann, und darüber ein seltsames Symbol. Auch in die drei übrigen Wände ist etwas eingekerbt. Taylor markiert die Stellen auf der Karte, und man muss ihn einmal um die Mauern herum schicken.

<img src="/articles/magicbox/map-castle.svg" alt="LED-Karte: ein leuchtendes Quadrat in der Mitte, an jeder Seite blinkt ein Punkt" width="260">

Über Funk sehen die Symbole so aus, hier das vom Tor:

```
O X
O X
X X
```

Das ist **Blindenschrift**: `X` ist ein erhabener Punkt, `O` ist keiner. Das Symbol am Tor ist das Zahlenzeichen. Es sagt, dass die folgenden Zeichen als Ziffern zu lesen sind. An jeder Wand stehen dann zwei davon:

| Ort          | Zeichen | Bedeutung       |
| ------------ | ------- | --------------- |
| Tor          | <span style="font-size:2em;line-height:1">⠼</span> | Jetzt kommen Zahlen |
| Rechte Wand  | <span style="font-size:2em;line-height:1">⠁ ⠉</span> | 1 und 3         |
| Linke Wand   | <span style="font-size:2em;line-height:1">⠃ ⠛</span> | 2 und 7         |
| Hintere Wand | <span style="font-size:2em;line-height:1">⠉ ⠊</span> | 3 und 9         |

Die erste Ziffer nennt die Walze, die zweite den Wert: Walze 1 auf 3, Walze 2 auf 7, Walze 3 auf 9. Mit **379** öffnet sich das Tor.

### Der Statuengarten

Hinter dem Tor liegt kein Burghof, sondern ein Garten mit Bäumen und Statuen, "und zwar richtig griechische". Taylor beschreibt jede davon: ein dürrer Sportler, ein wütend trabendes Ross, ein strammer Muskelprotz, eine arme Bettlerin. Dazu zwei gut gekleidete Männer, einer aus Marmor mit selbstsicherem Grinsen, einer aus Obsidian, geschwächt und ängstlich. Vor den meisten Statuen kann man vier Zahlen eingeben.

Die Karte hat 8×8 Felder, und das ist kein Zufall. Der Garten ist ein **Schachbrett**: Die Sportler sind Läufer, das Ross ist der Springer, der Muskelprotz der Turm, die Bettlerin ein Bauer und die beiden Männer die Könige. Die Bäume sind nur Kulisse.

Beim weißen König steht eine Tafel: *"Mein Plan ist gehütet versteckt unter dem realen Abbild."* Gemeint war das echte Schachbrett auf dem Geburtstag. Darunter lag eine Nachricht mit dem Plan des weißen Königs: matt in drei Zügen. Sie erklärte auch, wie man die Züge als Zahlen eingibt.

![Schachstellung mit den drei Lösungszügen](/articles/magicbox/chess.webp)

Die vier Zahlen sind ein Zug in Koordinaten: erst Reihe und Spalte des Startfelds, dann Reihe und Spalte des Zielfelds. Gezählt wird ab 0, die Reihen von unten und die Spalten von links. Der Turm auf e1 steht also in Reihe 0, Spalte 4 und zieht nach e5, das ist Reihe 4, Spalte 4. Zusammen ergibt das `0444`. Eingegeben wird der Code bei der Figur, die ziehen soll.

| Zug             | Code | Was Taylor sieht                                                            |
| --------------- | ---- | --------------------------------------------------------------------------- |
| 1. Te1–e5+ Kd6  | 0444 | Der Muskelprotz erwacht zum Leben und rennt nach vorne                      |
| 2. f7–f8=D+ Kc7 | 6575 | Die Bettlerin humpelt an die Mauer und steht plötzlich in feinen Kleidern da |
| 3. Te5–e6#      | 4454 | Der Obsidianmann zerfällt in kleine Stücke                                  |

Der schwarze König hat dabei jedes Mal nur ein einziges Feld, auf das er ausweichen kann. Der letzte Zug sieht unscheinbar aus, weil der Turm nur ein Feld weiterrückt. Damit gibt er aber die Diagonale für den Läufer auf h2 frei, und der setzt matt.

Danach bebt der Boden, der Garten zerfällt, und aus dem Marmorkönig kommt eine große Sendeantenne zum Vorschein.

### Die Antenne

Auch die Antenne will vier Zahlen. Auf der Bedientafel steht: *"Finde 'Derselbe Song nochmal'"*.

Songs gab es beim Karaoke. In die Liste hatte sich, wie schon beim [Metagame 24](/articles/bday24_meta), ein Eintrag eingeschlichen, der in Wahrheit ein versteckter Link war. Er führte zu [diesem Video](https://www.youtube.com/watch?v=0Y1SRQlutq4), und darin stecken folgende Zahlen:

```
80 73 78 105 115 116 51 57 52 55
```

Das sind ASCII-Werte, also die Nummern, unter denen ein Computer Buchstaben und Ziffern speichert. Übersetzt steht dort `PINist3947`, der Code lautet also **3947**.

### Die vier Tore

Die Antenne strahlt los, und plötzlich ist alles blaues Licht. In jeder der vier Wände ist ein Tor. Egal durch welches Taylor geht, er steht danach wieder vor der Antenne. Nur das Geräusch ändert sich: Bei einem `SURR` wird es heller, bei einem `KLONG` beginnt alles von vorne.

<img src="/articles/magicbox/map-gates.svg" alt="LED-Karte: ein leuchtender Rahmen mit vier blinkenden Toren, in der Mitte die Antenne" width="260">

Hier hilft nur Ausprobieren. Die Reihenfolge ist immer gleich, und das Geräusch verrät sofort, ob man richtig lag. So tastet man sich Tor für Tor vor: **links, rechts, unten, links, oben, oben, rechts**.

### Die Lichtkugel

Taylor steigt in die Antenne und ist in einem Ball aus Licht gefangen. Vor ihm die nächste Schaltfläche und eine letzte Tafel: *"Wo lange Stöcke stoßen, schaue hinter die Kulissen. Einen kurzen Stock musst du finden."*

Lange Stöcke stoßen beim Billard. Im Billardtisch fand sich auch der kurze: ein tiptoi-Stift, mit dem Kinder sonst ihre Bücher antippen. Am Tisch gab es außerdem ein gedrucktes Turnierschild, und *hinter den Kulissen*, also auf der Rückseite, waren Codes für den Stift.

Zusammen ergaben sie eine Rechenpyramide, aufgebaut wie ein Turnierbaum mit erst vier, dann zwei, dann einem Feld. Jedes Feld ist die Summe der beiden Felder darunter, und drei Zahlen fehlten. Wer sie ausrechnete und von links nach rechts hintereinander schrieb, bekam den Code. In der nachgestellten Pyramide oben sind es 19, 69 und 36, also **196936**, und wie sich herausstellt, sind das Taylors Heimatkoordinaten.

## Das Ende

Ein Lichtstrahl schießt in den Himmel und nimmt Taylor mit, immer schneller, bis die Verbindung abbricht. Die Box sucht erneut und findet wieder genau einen Knoten: Taylor, mit neuer Adresse.

> *Hey, du mein Retter, es ist etwas Zeit vergangen, aber du hast es tatsächlich geschafft. Der Lichtstrahl hat mich tatsächlich zu meinem Heimatplaneten geführt. Ich bin dort einfach aus meinem Lichtball rausgeplatzt und war vor meiner Haustür. [...] Ich werde mich jetzt wieder mehr meiner Flugausbildung widmen, damit sowas nicht noch einmal passiert. Tausend Dank noch einmal, ich werde das nie vergessen!*

Auf der LED-Matrix steht dazu in Leuchtpunkten: `DONE`. Und für die Sieger gab es eine Medaille.

## Hinter den Kulissen

Die ersten Zeilen Code sind vom Januar, der Großteil entstand zwischen dem 27. Mai und dem 2. Juni. Die Geschichte besteht aus 56 Knoten, die über Entscheidungen, Codes und Orte auf der Karte zusammenhängen. Von Hand in C++ wird das schnell unübersichtlich, deshalb gibt es einen [Editor](https://eliasschaut.github.io/MagicBox/tools/editor), in dem man die Knoten im Browser verbindet und am Ende fertigen Code für die Box bekommt.

![Ausschnitt aus dem Story-Editor mit den Knoten des Statuengartens](/articles/magicbox/editor.webp)

Zwei technische Details am Rande:

- Die Box merkt sich nach jedem Schritt, wo man ist. Zieht jemand den Stecker, geht es danach an derselben Stelle weiter
- Der Arduino hat nur 8 KB Arbeitsspeicher, Taylors Texte allein sind aber knapp 12 KB groß. Sie liegen deshalb im Programmspeicher

Der Code, der Editor und die 3D-Modelle liegen auf [GitHub](https://github.com/EliasSchaut/MagicBox).

---

Und so kam Taylor wieder nach Hause. 10 bis 15 Leute haben mitgerätselt, und das Metagame kam sehr gut an. Besonders gelungen finde ich den Statuengarten: Dass es dort um Schach geht, hat lange niemand gemerkt, und genau so war es gedacht. Wenn du dich für weitere Metagames interessierst, schau doch mal bei meinen anderen [Metagames](/articles/tags/meta) vorbei.
