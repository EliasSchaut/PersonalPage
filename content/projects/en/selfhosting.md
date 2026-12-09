---
title: Self-hosting
summary: Roughly thirty services on a cloud server and a storage box at home, almost all behind one single sign-on. From photos and passwords to chat and a media library, all on schaut.app.
cover: /projects/covers/selfhosting.svg
role: Admin
from: 2021
status: active
kind: tinkering
size: sm
order: 50
tools:
  - docker
  - linux
  - nginx
  - keycloak
  - postgresql
  - redis
  - rustfs
  - dockhand
  - infisical
  - databasus
  - uptimekuma
  - beszel
  - raspberrypi
  - bash
links:
  - label: schaut.app
    href: https://schaut.app
  - label: Wiki
    href: https://wiki.schaut.app
  - label: Deployment setup in the wiki
    href: https://wiki.schaut.app/deploy
highlights:
  - title: schaut.app
    subtitle: Dashboard with every service and its status at a glance
    href: https://schaut.app
  - title: Uptime Kuma
    subtitle: Public status page for all services
    href: https://status.schaut.app/status/default
articles: []
articleTags: []
related:
  - bots
  - web
---

## From a Raspberry Pi to a homelab

It started with a Raspberry Pi running a Discord bot. Today I host everything I would otherwise rent: photo backup, passwords, notes, a wiki, a chat server, a media library, a form builder, a ticket shop for events, and the websites from the other project pages. Roughly thirty services, all as Docker Compose stacks.

## How it is wired

Two machines, one private network: a cloud server at netcup runs the CPU-heavy services and the infrastructure, a CM3588 with 8 TB in RAID 1 at home handles storage and backups. Tailscale connects the two.

- **Domains.** schaut.app for self-hosted services, schaut.media for media, schaut.dev for my own software, and schaut.cloud for internal things that are only reachable through Tailscale.
- **Ingress.** NPMplus terminates TLS on the cloud server and forwards storage services over the VPN to the box at home.
- **Deployment.** Dockhand rolls out the stacks on both machines. Secrets live in Infisical and are only injected at deploy time, so the compose files stay free of secrets.
- **Auth.** Keycloak is the identity provider. Apps that speak OIDC connect directly; the rest sit behind OAuth2 Proxy.
- **Data.** One central PostgreSQL instance and one Redis shared by all services, plus RustFS as S3-compatible storage.
- **Backups.** Databasus backs up the databases, Dockhand the volumes. Both end up on RustFS at home, physically separate from the server.
- **Monitoring.** Uptime Kuma checks every public URL, Beszel collects host and container metrics, and Dashy on schaut.app shows everything at a glance.

The details, including a checklist for new services, are in the [wiki article on the deployment](https://wiki.schaut.app/deploy).

## What I learned

Above all, an appreciation for the work that comes after the setup: updates, broken dependencies, expiring certificates. Getting a service running takes an evening; keeping it running for years is the actual job. On top of that, how much orchestration goes into a service suite of your own for several people: one shared login, permissions per group, and services that feel like one piece even though they are not. And: backups before features.
