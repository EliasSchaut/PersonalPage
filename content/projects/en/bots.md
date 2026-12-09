---
title: Bots
summary: Discord and Telegram bots for the communities I am part of. A riddle dungeon, speed dating in voice channels, voice channels named after the game being played, and a few smaller ones.
cover: /projects/covers/bots.svg
role: Developer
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
  - label: Bot repositories
    href: https://github.com/EliasSchaut?tab=repositories&q=Bot
  - label: Discord Dungeon
    href: https://discord.gg/4SdzCaenKs
highlights:
  - title: HodorBot · Discord Dungeon
    subtitle: A riddle adventure played entirely inside Discord
    href: https://github.com/EliasSchaut/HodorBot
  - title: CupidoBot
    subtitle: Speed dating rounds in voice channels
    href: https://github.com/EliasSchaut/CupidoBot
  - title: DCTempVoice
    subtitle: Temporary voice channels named after the game being played
    href: https://github.com/EliasSchaut/DCTempVoice
  - title: KeycloakBot
    subtitle: Creates SSO accounts and permissions from Discord
    href: https://github.com/EliasSchaut/KeycloakBot
  - title: DiscordBotTemplate
    subtitle: discord.js starter, my most-starred repository
    href: https://github.com/EliasSchaut/DiscordBotTemplate
  - title: ChannelCountdownBot
    subtitle: Channel names that count down to an event
    href: https://github.com/EliasSchaut/ChannelCountdownBot
articles: []
articleTags: []
related:
  - ophase
  - selfhosting
---

## Why bots

Every group I am in lives in a chat. A bot is the cheapest way to put a tool exactly where people already are: no app to install, no login to remember. The first ones were written for the dorm and the O-Phase.

## The ones worth mentioning

- **[Discord Dungeon](https://discord.gg/4SdzCaenKs)** is an event, not a utility. HodorBot guards a server full of riddles, and a group of players has to search for "the lost documents of the holy Ilias" by solving puzzles across channels. It has run at several birthdays.
- **CupidoBot** brings speed dating to Discord: it runs the rounds in voice channels so nobody has to juggle pairs and timings by hand.
- **DCTempVoice** creates a voice channel of its own as soon as someone joins the lobby and names it after the game being played. Once the channel is empty again, it disappears.
- **Smaller ones** create SSO accounts for my services (KeycloakBot), count down to events in channel names, quiz people on movies, stream Radio Paradise into a voice channel or keep the dorm's drinks list (E4-BiMi, on Telegram). And DiscordBotTemplate is a small discord.js starter that other people reuse too.

## What I learned

Rate limits, permissions models and the fact that a bot that is fun for one evening needs a very different architecture than one that runs for years.
