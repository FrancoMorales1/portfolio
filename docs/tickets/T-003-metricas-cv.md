---
id: T-003
title: Métricas reales en los bullets del CV
status: done # open | in-progress | done | cancelled
type: feat # feat | fix | refactor | perf | test | docs | build | ci | chore
created: 2026-12-20 23:20 -0300
updated: 2026-12-20 23:20 -0300
branch: jarvis/feat/T-003-metricas-cv
pr: https://github.com/FrancoMorales1/portfolio/pull/5
---

## Contexto

El score ATS daba 0/10 en impacto: ningún bullet tenía números. Franco pasó los datos reales (consultoría,
freelance, ayudantía, Game Jam) y la tesis; TinZip sale de su repo público.

## Criterios de aceptación

- [x] CA1: Los bullets de experiencia y proyectos usan solo datos que dio Franco o que están en la tesis o el repo.
- [x] CA2: Score ATS ≥ 70 en los dos idiomas e impacto cuantificado ≥ 50 % de los bullets.
- [x] CA3: Los PDF siguen en una página y sin palabras pegadas.

## Tests planeados

- `tests/ats-score.test.ts` (existente): PDF al día, score y formato. `CAMEL_ALLOW` suma nombres propios nuevos
  (NestJS, WhatsApp, RoBERTa, CodeBERT), que el detector de palabras pegadas marcaba como falsos positivos.

## Notas

- Se suma Carrot (alwaystrue Hackathon, Cardano): parte de Franco = contratos on-chain L1 en Aiken (README del repo). Para seguir en 1 página sale TinZip.
- Las métricas del modelo (F1) no se ponen: en la tesis todavía figuran como "[Verificar]".
- "1000 %" de Franco = 700 → 7.000 por día, que es 10x (+900 %): se escribe "10x".
- `npm run ats` sobre el PDF no detecta bullets (las viñetas son CSS, no texto); el test sí, porque los toma de `cv.ts`.
