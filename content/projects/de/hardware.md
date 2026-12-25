---
title: Hardwareprojekte
summary: MagicBox, eine 3D-gedruckte Arduino-Abenteuerbox mit Keypad, LED-Matrix und NFC-Tags. PhotoBox, eine Kamera- und Druckerstation für Partys. Löten als Abwechslung zum Tippen.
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
    subtitle: Arduino Mega · Keypad, 8×8-LED-Matrix, RC522-NFC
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

Eine 3D-gedruckte Box mit 4×4-Keypad, 8×8-LED-Matrix, Thermodrucker, RFID-Leser und einem Arduino Mega im Inneren. Sie erzählt eine Abenteuergeschichte zum Mitentscheiden: Man liest einen Abschnitt, wählt eine Option auf dem Keypad, gibt manchmal eine PIN ein, steuert manchmal ein kleines Joystick-Minispiel auf der LED-Matrix und hält manchmal einen NFC-Tag an den Deckel, um einen Zweig freizuschalten. Geschichten entstehen in einem Node-Editor im Browser, der direkt nach C++ exportiert, damit die Box ohne Interpreter auskommt.

Ihren ersten großen Auftritt hatte sie beim [Bday Metagame 26](/articles/bday26_meta). Dort kannst du die Geschichte auch im Browser nachspielen.

## PhotoBox

Eine Web-App für eine echte Fotobox: Live-Kamerabild, eine große Taste zum Auslösen, automatischer Druck über CUPS und ein QR-Code auf der Ergebnisseite, mit dem Gäste ihr Foto auf dem Handy herunterladen können. Gebaut mit Nuxt 3, läuft auf einer kleinen Kiste neben dem Drucker und, wie fast alles hier, auf meinem eigenen Server.

## Was ich gelernt habe

Hardware scheitert anders als Software. Ein lockeres Kabel sieht genau wie ein Fehler in der Zustandsmaschine aus. Außerdem: wie man ein Gehäuse für den 3D-Drucker so konstruiert, dass am Ende alles reinpasst, wie viel Strom eine LED-Matrix wirklich zieht, und dass ein Druckertreiber einen Abend ruinieren kann.
