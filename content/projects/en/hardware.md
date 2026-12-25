---
title: Hardware projects
summary: MagicBox, a 3D-printed Arduino choose-your-own-adventure box with keypad, LED matrix and NFC tags. PhotoBox, a camera and printer station for parties. Soldering as a change from typing.
cover: /projects/covers/hardware.svg
role: Tinkerer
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
  - label: MagicBox on GitHub
    href: https://github.com/EliasSchaut/MagicBox
  - label: MagicBox story editor
    href: https://eliasschaut.github.io/MagicBox/tools/editor
  - label: PhotoBox on GitHub
    href: https://github.com/EliasSchaut/PhotoBox
highlights:
  - title: MagicBox
    subtitle: Arduino Mega · keypad, 8×8 LED matrix, RC522 NFC
    href: https://github.com/EliasSchaut/MagicBox
  - title: Story editor
    subtitle: Node graph in the browser, exports C++
    href: https://eliasschaut.github.io/MagicBox/tools/editor
  - title: PhotoBox
    subtitle: Nuxt 3 · live camera, CUPS printing, QR download
    href: https://github.com/EliasSchaut/PhotoBox
  - title: ButtonMagic
    subtitle: Python scripts for a big button on a Raspberry Pi
    href: https://github.com/EliasSchaut/ButtonMagic
articles:
  - bday26_meta
articleTags: []
related:
  - web
  - selfhosting
---

## MagicBox

A 3D-printed box with a 4×4 keypad, an 8×8 LED matrix, a thermal printer, an RFID reader and an Arduino Mega inside. It tells a choose-your-own-adventure story: you read a passage, pick an option on the keypad, sometimes enter a PIN, sometimes steer a tiny joystick minigame on the LED matrix, and sometimes hold an NFC tag against the lid to unlock a branch. Stories are written in a browser-based node editor that exports straight to C++ so the box stays free of any runtime interpreter.

Its first big appearance was at the [Bday Metagame 26](/articles/bday26_meta), where you can also play the story in your browser.

## PhotoBox

A web app for a physical photo booth: a live camera view, a big key to capture, automatic printing through CUPS and a QR code on the result page so guests can download their photo on the phone. Built with Nuxt 3, runs on a small box next to the printer and, like most things here, on my own server.

## What I learned

Hardware fails in ways software doesn't. A loose wire looks exactly like a bug in the state machine. Also: how to design a case for the 3D printer so everything actually fits in the end, how much current an LED matrix really pulls, and that a printer driver can ruin an evening.
