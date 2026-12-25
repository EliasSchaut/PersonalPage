---
title: Hardwareprojekte
summary: MagicBox, eine 3D-gedruckte Arduino-Abenteuerbox mit Thermodrucker, Keypad und LED-Matrix. PhotoBox, eine Kamera- und Druckerstation für Partys. Löten als Abwechslung zum Tippen.
cover: /projects/covers/hardware.svg
role: Bastler
from: 2025
status: active
kind: tinkering
size: sm
order: 30
tools:
  - arduino
  - cpp
  - raspberrypi
  - nuxt
  - typescript
  - python
  - fusion
  - prusaslicer
links:
  - label: MagicBox auf GitHub
    href: https://github.com/EliasSchaut/MagicBox
  - label: MagicBox Story-Editor
    href: https://eliasschaut.github.io/MagicBox/tools/editor
  - label: PhotoBox auf GitHub
    href: https://github.com/EliasSchaut/PhotoBox
highlights:
  - title: MagicBox
    subtitle: Arduino Mega · Thermodrucker, Keypad, 8×8-LED-Matrix, NFC
    href: https://github.com/EliasSchaut/MagicBox
  - title: Story-Editor
    subtitle: Node-Graph im Browser, exportiert C++
    href: https://eliasschaut.github.io/MagicBox/tools/editor
  - title: PhotoBox
    subtitle: Nuxt 3 · Live-Kamera, CUPS-Druck, QR-Download
    href: https://github.com/EliasSchaut/PhotoBox
  - title: ButtonMagic
    subtitle: Python-Skripte für einen großen Knopf am Raspberry Pi
    href: https://github.com/EliasSchaut/ButtonMagic
articles:
  - bday26_meta
articleTags: []
related:
  - web
  - selfhosting
---

## MagicBox

Die [MagicBox](https://github.com/EliasSchaut/MagicBox) ist ein 3D-gedruckter Würfel mit 12 cm Kantenlänge, der Abenteuergeschichten zum Mitentscheiden erzählt. Im Inneren steckt ein Arduino Mega. Den Text druckt ein Thermodrucker aus wie einen Kassenbon, und geantwortet wird direkt an der Box:

- **Keypad:** Damit trifft man Entscheidungen und gibt Zahlencodes ein
- **LED-Matrix und Joystick:** Auf 8×8 Punkten steuert man die Hauptfigur über eine Karte. Wer einen blinkenden Ort erreicht, bekommt dort den nächsten Teil der Geschichte
- **NFC-Leser:** Hält man den richtigen Tag an die Box, geht es weiter. Diese Funktion kam erst nach der ersten Geschichte dazu

Die Geschichten entstehen in einem eigenen [Story-Editor](https://eliasschaut.github.io/MagicBox/tools/editor) im Browser. Dort verbindet man Textabschnitte, Entscheidungen und Orte zu einem Graphen und bekommt am Ende fertigen C++-Code für die Box.

Gebaut habe ich sie für das [Bday Metagame 26](/articles/bday26_meta). Dort haben 10 bis 15 Gäste dem abgestürzten Piloten Tom Taylor zurück nach Hause geholfen. Im Artikel kannst du die Geschichte auch ohne Box im Browser nachspielen.

Code, Editor und 3D-Modelle sind Open Source und liegen auf [GitHub](https://github.com/EliasSchaut/MagicBox).

## PhotoBox

Eine Web-App für eine echte Fotobox: Live-Kamerabild, eine große Taste zum Auslösen, automatischer Druck über CUPS und ein QR-Code auf der Ergebnisseite, mit dem Gäste ihr Foto auf dem Handy herunterladen können. Gebaut mit Nuxt 3, läuft auf einer kleinen Kiste neben dem Drucker und, wie fast alles hier, auf meinem eigenen Server.

## Was ich gelernt habe

Hardware scheitert anders als Software. Ein lockeres Kabel sieht genau wie ein Fehler in der Zustandsmaschine aus. Außerdem: wie man ein Gehäuse für den 3D-Drucker so konstruiert, dass am Ende alles reinpasst, wie viel Strom eine LED-Matrix wirklich zieht, und dass ein Druckertreiber einen Abend ruinieren kann.
