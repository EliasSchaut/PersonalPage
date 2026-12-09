---
title: Bots
summary: Discord- und Telegram-Bots für die Communities, in denen ich bin. Ein Rätsel-Dungeon, Speed-Dating in Sprachkanälen, Sprachkanäle, die nach dem gespielten Spiel heißen, und einiges Kleineres.
cover: /projects/covers/bots.svg
role: Entwickler
from: 2019
status: active
kind: building
size: sm
order: 60
tools:
  - typescript
  - node
  - discordjs
  - keycloak
  - docker
  - sqlite
  - python
links:
  - label: Bot-Repositories
    href: https://github.com/EliasSchaut?tab=repositories&q=Bot
  - label: Discord Dungeon
    href: https://discord.gg/4SdzCaenKs
highlights:
  - title: HodorBot · Discord Dungeon
    subtitle: Ein Rätselabenteuer komplett in Discord
    href: https://github.com/EliasSchaut/HodorBot
  - title: CupidoBot
    subtitle: Speed-Dating-Runden in Sprachkanälen
    href: https://github.com/EliasSchaut/CupidoBot
  - title: DCTempVoice
    subtitle: Temporäre Sprachkanäle, benannt nach dem gespielten Spiel
    href: https://github.com/EliasSchaut/DCTempVoice
  - title: KeycloakBot
    subtitle: Legt SSO-Accounts und Rechte aus Discord heraus an
    href: https://github.com/EliasSchaut/KeycloakBot
  - title: DiscordBotTemplate
    subtitle: discord.js-Starter, mein meistgesterntes Repository
    href: https://github.com/EliasSchaut/DiscordBotTemplate
  - title: ChannelCountdownBot
    subtitle: Kanalnamen, die zu einem Event herunterzählen
    href: https://github.com/EliasSchaut/ChannelCountdownBot
articles: []
articleTags: []
related:
  - ophase
  - selfhosting
---

## Warum Bots

Jede Gruppe, in der ich bin, lebt in einem Chat. Ein Bot ist der günstigste Weg, ein Werkzeug genau dorthin zu bringen, wo die Leute schon sind: keine App zum Installieren, kein Login zum Merken. Die ersten Bots sind für das Wohnheim und die O-Phase entstanden.

## Die erwähnenswerten

- **[Discord Dungeon](https://discord.gg/4SdzCaenKs)** ist ein Event, kein Werkzeug. HodorBot bewacht einen Server voller Rätsel, und eine Gruppe von Spielern muss „die verlorenen Dokumente des heiligen Ilias“ suchen, indem sie Aufgaben über Kanäle hinweg löst. Lief schon auf mehreren Geburtstagen.
- **CupidoBot** bringt Speed-Dating auf Discord: Er organisiert die Runden in Sprachkanälen, damit sich niemand von Hand um Paare und Zeiten kümmern muss.
- **DCTempVoice** erstellt einen eigenen Sprachkanal, sobald jemand die Lobby betritt, und benennt ihn nach dem Spiel, das gerade gespielt wird. Ist der Kanal wieder leer, verschwindet er.
- **Kleinere** legen SSO-Accounts für meine Dienste an (KeycloakBot), zählen in Kanalnamen zu Events herunter, stellen Filmquizfragen, streamen Radio Paradise in einen Sprachkanal oder führen die Getränkeliste im Wohnheim (E4-BiMi, auf Telegram). Und mit dem DiscordBotTemplate gibt es einen kleinen discord.js-Starter, den auch andere weiterverwenden.

## Was ich gelernt habe

Rate Limits, Rechtemodelle und die Erkenntnis, dass ein Bot für einen lustigen Abend eine ganz andere Architektur braucht als einer, der jahrelang läuft.
