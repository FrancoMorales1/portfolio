---
id: T-001
title: Arquitectura de contexto para agentes (franco-kit)
status: in-progress # open | in-progress | done | cancelled
type: chore # feat | fix | refactor | perf | test | docs | build | ci | chore
created: 2026-12-15 21:48 -0300
updated: 2026-12-15 21:48 -0300
branch: jarvis/chore/T-001-arquitectura-contexto
pr: # URL del PR
---

## Contexto

El repo no tenía instrucciones para agentes, reglas, hooks ni memoria de trabajo. Se aplica la arquitectura de
contexto de franco-kit (skill `context-architecture`), adaptada a este repo (npm, `node:test`, rama única `main`).

## Criterios de aceptación

- [x] `AGENTS.md` con stack, mapa, comandos verificados e invariantes; `CLAUDE.md` lo importa
- [x] `docs/ARCHITECTURE.md` con el estado actual
- [x] Reglas `franco-kit/core` importadas con lock + reglas propias (`flujo`, `cv-data`, `ui`)
- [x] Hooks `guard-bash`, `protect-tests`, `format` y `verify` registrados en `.claude/settings.json`
- [x] `npm run verify` = lo mismo que corre el CI
- [x] Tickets, bitácora y ADRs

## Tests planeados

- Los hooks vienen probados en franco-kit. Acá: `npm run verify` en verde y una corrida manual de cada hook.

## Notas
