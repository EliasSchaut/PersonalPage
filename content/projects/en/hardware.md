---
title: Hardware projects
summary: MagicBox, a 3D-printed Arduino choose-your-own-adventure box with thermal printer, keypad and LED matrix. PhotoBox, a camera and printer station for parties. Soldering as a change from typing.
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
    subtitle: Arduino Mega · thermal printer, keypad, 8×8 LED matrix, NFC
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

The [MagicBox](https://github.com/EliasSchaut/MagicBox) is a 3D-printed cube, 12 cm on each side, that tells choose-your-own-adventure stories. Inside is an Arduino Mega. A thermal printer prints the text like a receipt, and you answer directly on the box:

- **Keypad:** for making decisions and entering number codes
- **LED matrix and joystick:** you steer the main character across a map of 8×8 dots. Reach a blinking place and you get the next part of the story there
- **NFC reader:** hold the right tag against the box and the story continues. This feature was only added after the first story

The stories are written in a [story editor](https://eliasschaut.github.io/MagicBox/tools/editor) I built for the browser. You connect passages, decisions and places into a graph and get finished C++ code for the box at the end.

I built it for the [Bday Metagame 26](/articles/bday26_meta), where 10 to 15 guests helped the crashed pilot Tom Taylor find a way back home. In the article you can also play the story in your browser, no box needed.

The code, the editor and the 3D models are open source and available on [GitHub](https://github.com/EliasSchaut/MagicBox).

## PhotoBox

A web app for a physical photo booth: a live camera view, a big key to capture, automatic printing through CUPS and a QR code on the result page so guests can download their photo on the phone. Built with Nuxt 3, runs on a small box next to the printer and, like most things here, on my own server.

## What I learned

Hardware fails in ways software doesn't. A loose wire looks exactly like a bug in the state machine. Also: how to design a case for the 3D printer so everything actually fits in the end, how much current an LED matrix really pulls, and that a printer driver can ruin an evening.
