# Bitácora del proyecto

Decisiones y cambios relevantes, en orden cronológico (lo más nuevo al final).
Hora real con `date '+%Y-%m-%d %H:%M %z'`. Formato:

```
## AAAA-MM-DD HH:MM ±ZZZZ · T-XXX · decisión | cambio | bug | descubrimiento | pendiente
Qué pasó, por qué, y qué alternativas se descartaron (1 a 5 líneas).
```

---

## 2026-12-15 21:48 -0300 · T-001 · decisión

Se aplica la arquitectura de contexto de franco-kit 2.0.0. Diferencias con el kit, en `.claude/rules/flujo.md`: rama única `main` (merge = deploy en Vercel, lo hace Franco), npm en vez de pnpm, `node:test` + `tsx` y sin Husky. No se migra a pnpm ni se agrega `development`: el repo es chico y no lo justifica.

## 2026-12-15 21:52 -0300 · T-002 · cambio

Se agregan robots.txt, sitemap.xml con hreflang e imagen Open Graph por idioma (sin vista previa al compartir el link era el hueco más visible). El idioma de `/` ahora respeta los q-values de Accept-Language (antes solo miraba el primer idioma) y la redirección declara `Vary: Accept-Language`. La negociación vive en `src/lib/lang.ts` con tests; el dominio, en `src/lib/site.ts`.

## 2026-12-15 21:55 -0300 · T-001 · bug

El CI de los PRs fallaba en `npm audit --audit-level=high` por advisories nuevos de dependencias transitivas (`tar` vía `@tailwindcss/oxide`, `cross-spawn`, `semver`, `minimatch`); también afectaba a `main`. `npm audit fix` + Tailwind 4.1.14 → 4.3.5 (dentro de `^4`; la 4.3 ya no usa `tar`). Sin cambios visuales: capturas idénticas byte a byte en desktop y 390px, claro y oscuro.
