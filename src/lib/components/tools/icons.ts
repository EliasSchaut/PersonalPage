/**
 * Simple Icons used by `#lib/data/tools.ts`. unplugin-icons needs static import paths, so every
 * icon is listed here once; `tools.test.ts` checks that each tool's `icon` has an entry.
 * All glyphs render in `currentColor`, so they follow the theme.
 */
import type { Component } from 'svelte';
import Typescript from '~icons/simple-icons/typescript';
import Javascript from '~icons/simple-icons/javascript';
import Openjdk from '~icons/simple-icons/openjdk';
import Python from '~icons/simple-icons/python';
import C from '~icons/simple-icons/c';
import Cplusplus from '~icons/simple-icons/cplusplus';
import Csharp from '~icons/simple-icons/csharp';
import Rust from '~icons/simple-icons/rust';
import Godotengine from '~icons/simple-icons/godotengine';
import Latex from '~icons/simple-icons/latex';
import Html5 from '~icons/simple-icons/html5';
import Css from '~icons/simple-icons/css';
import Svelte from '~icons/simple-icons/svelte';
import Vuedotjs from '~icons/simple-icons/vuedotjs';
import Nuxt from '~icons/simple-icons/nuxt';
import Tailwindcss from '~icons/simple-icons/tailwindcss';
import Bootstrap from '~icons/simple-icons/bootstrap';
import Nodedotjs from '~icons/simple-icons/nodedotjs';
import Nestjs from '~icons/simple-icons/nestjs';
import Express from '~icons/simple-icons/express';
import Graphql from '~icons/simple-icons/graphql';
import Prisma from '~icons/simple-icons/prisma';
import Meilisearch from '~icons/simple-icons/meilisearch';
import Docker from '~icons/simple-icons/docker';
import Nginx from '~icons/simple-icons/nginx';
import Linux from '~icons/simple-icons/linux';
import Postgresql from '~icons/simple-icons/postgresql';
import Sqlite from '~icons/simple-icons/sqlite';
import Redis from '~icons/simple-icons/redis';
import Keycloak from '~icons/simple-icons/keycloak';
import Prometheus from '~icons/simple-icons/prometheus';
import Grafana from '~icons/simple-icons/grafana';
import Uptimekuma from '~icons/simple-icons/uptimekuma';
import Unity from '~icons/simple-icons/unity';
import Aseprite from '~icons/simple-icons/aseprite';
import Arduino from '~icons/simple-icons/arduino';
import Raspberrypi from '~icons/simple-icons/raspberrypi';
import Git from '~icons/simple-icons/git';
import Github from '~icons/simple-icons/github';
import Gitlab from '~icons/simple-icons/gitlab';
import Pnpm from '~icons/simple-icons/pnpm';
import Eslint from '~icons/simple-icons/eslint';
import Prettier from '~icons/simple-icons/prettier';
import Jetbrains from '~icons/simple-icons/jetbrains';
import Gnubash from '~icons/simple-icons/gnubash';
import Discord from '~icons/simple-icons/discord';
import Postman from '~icons/simple-icons/postman';
import Typst from '~icons/simple-icons/typst';
import React from '~icons/simple-icons/react';
import Drizzle from '~icons/simple-icons/drizzle';
import Wikidotjs from '~icons/simple-icons/wikidotjs';
import Rustfs from '~icons/simple-icons/rustfs';
import Blender from '~icons/simple-icons/blender';
import Gimp from '~icons/simple-icons/gimp';
import Audacity from '~icons/simple-icons/audacity';
import Inkscape from '~icons/simple-icons/inkscape';
import Espressif from '~icons/simple-icons/espressif';
import Homeassistant from '~icons/simple-icons/homeassistant';
import Autodesk from '~icons/simple-icons/autodesk';
import Zsh from '~icons/simple-icons/zsh';
import Nextcloud from '~icons/simple-icons/nextcloud';

export const toolIcons: Record<string, Component> = {
  typescript: Typescript,
  javascript: Javascript,
  openjdk: Openjdk,
  python: Python,
  c: C,
  cplusplus: Cplusplus,
  csharp: Csharp,
  rust: Rust,
  godotengine: Godotengine,
  latex: Latex,
  html5: Html5,
  css: Css,
  svelte: Svelte,
  vuedotjs: Vuedotjs,
  nuxt: Nuxt,
  tailwindcss: Tailwindcss,
  bootstrap: Bootstrap,
  nodedotjs: Nodedotjs,
  nestjs: Nestjs,
  express: Express,
  graphql: Graphql,
  prisma: Prisma,
  meilisearch: Meilisearch,
  docker: Docker,
  nginx: Nginx,
  linux: Linux,
  postgresql: Postgresql,
  sqlite: Sqlite,
  redis: Redis,
  keycloak: Keycloak,
  prometheus: Prometheus,
  grafana: Grafana,
  uptimekuma: Uptimekuma,
  unity: Unity,
  aseprite: Aseprite,
  arduino: Arduino,
  raspberrypi: Raspberrypi,
  git: Git,
  github: Github,
  gitlab: Gitlab,
  pnpm: Pnpm,
  eslint: Eslint,
  prettier: Prettier,
  jetbrains: Jetbrains,
  gnubash: Gnubash,
  discord: Discord,
  postman: Postman,
  typst: Typst,
  react: React,
  drizzle: Drizzle,
  wikidotjs: Wikidotjs,
  rustfs: Rustfs,
  blender: Blender,
  gimp: Gimp,
  audacity: Audacity,
  inkscape: Inkscape,
  espressif: Espressif,
  homeassistant: Homeassistant,
  autodesk: Autodesk,
  zsh: Zsh,
  nextcloud: Nextcloud,
};
