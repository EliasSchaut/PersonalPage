---
title: Self-Hosting
summary: Rund dreißig Dienste auf einem Cloud-Server und einem Speicher-Server bei mir zu Hause, fast alle hinter einem Single Sign-on. Von Fotos und Passwörtern bis Chat und Medienbibliothek, zu finden auf schaut.app.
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
  - label: Deployment-Aufbau im Wiki
    href: https://wiki.schaut.app/deploy
highlights:
  - title: schaut.app
    subtitle: Dashboard mit allen Diensten und ihrem Status auf einen Blick
    href: https://schaut.app
  - title: Uptime Kuma
    subtitle: Öffentliche Statusseite für alle Dienste
    href: https://status.schaut.app/status/default
articles: []
articleTags: []
related:
  - bots
  - web
---

## Vom Raspberry Pi zum Homelab

Angefangen hat es mit einem Raspberry Pi, auf dem ein Discord-Bot lief. Heute hoste ich alles, was ich sonst mieten würde: Foto-Backup, Passwörter, Notizen, ein Wiki, einen Chat-Server, eine Medienbibliothek, einen Formular-Builder, einen Ticketshop für Veranstaltungen und die Websites von den anderen Projektseiten. Rund dreißig Dienste, alle als Docker-Compose-Stacks.

## Wie es verkabelt ist

Zwei Maschinen, ein privates Netz: Ein Cloud-Server bei netcup übernimmt die rechenintensiven Dienste und die Infrastruktur, ein CM3588 mit 8 TB RAID 1 bei mir zu Hause den Speicher und die Backups. Tailscale verbindet beide.

- **Domains.** schaut.app für selbst gehostete Dienste, schaut.media für Medien, schaut.dev für eigene Software und schaut.cloud für Interna, die nur über Tailscale erreichbar sind.
- **Ingress.** NPMplus terminiert TLS auf dem Cloud-Server und reicht Speicher-Dienste übers VPN nach Hause weiter.
- **Deployment.** Dockhand rollt die Stacks auf beiden Maschinen aus. Secrets liegen in Infisical und kommen erst beim Deploy dazu, die Compose-Dateien bleiben dadurch frei von Geheimnissen.
- **Auth.** Keycloak ist der Identity Provider. Apps mit OIDC hängen direkt dran, der Rest sitzt hinter OAuth2 Proxy.
- **Daten.** Eine zentrale PostgreSQL-Instanz und ein Redis für alle Dienste, dazu RustFS als S3-kompatibler Speicher.
- **Backups.** Databasus sichert die Datenbanken, Dockhand die Volumes. Beides landet auf RustFS zu Hause, physisch getrennt vom Server.
- **Monitoring.** Uptime Kuma prüft jede öffentliche URL, Beszel sammelt Host- und Container-Metriken, und Dashy auf schaut.app zeigt alles auf einen Blick.

Die Details, inklusive Checkliste für neue Dienste, stehen im [Wiki-Artikel zum Deployment](https://wiki.schaut.app/deploy).

## Was ich gelernt habe

Vor allem Wertschätzung für die Arbeit, die nach dem Aufsetzen kommt: Updates, kaputte Abhängigkeiten, auslaufende Zertifikate. Einen Dienst zum Laufen zu bringen dauert einen Abend, ihn über Jahre am Laufen zu halten ist die eigentliche Arbeit. Dazu kommt, wie viel Orchestrierung in einer eigenen Service-Suite für mehrere Leute steckt: ein gemeinsamer Login, Rechte pro Gruppe und Dienste, die sich wie aus einem Guss anfühlen, obwohl sie es nicht sind. Und: Backups vor Features.
