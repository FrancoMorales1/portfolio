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

## 2026-12-20 23:20 -0300 · T-003 · cambio

Bullets con métricas reales que pasó Franco (consultoría 700 → 7.000 personas/día, 45 alumnos, equipo de 5 en ~24 h) y datos de la tesis (3 Transformers, 4 vulnerabilidades, dataset de 14.637 funciones, 10 folds, extensión de VS Code). Score ATS ES 75 → 94 y EN → 89, impacto 0 → 10. Para seguir en una página se juntaron bullets y quedó uno por la Game Jam. No se pone el F1 del modelo: en la tesis todavía no está cerrado.

## 2026-12-20 23:55 -0300 · T-003 · cambio

Se agrega Carrot (alwaystrue Hackathon, Cardano, dic. 2026): Franco escribió en Aiken los contratos de plataforma, eventos, lotes y venta primaria en un equipo de 4 (según el README del repo). No entraba en una página: sale TinZip, el proyecto más flojo (universitario, sin usuarios). Score sin cambios (ES 94, EN 89).

## 2026-12-21 00:20 -0300 · T-003 · cambio

Habilidades con respaldo en la tesis, Carrot, el freelance y el server de Franco: Aiken, Hugging Face, scikit-learn, pandas, NumPy, Optuna, NestJS, PostgreSQL, REST APIs, Testing, Linux y Cardano. Bases de datos y herramientas quedan en un solo grupo para seguir en una página. Score ATS ES 94 → 97, EN 89 → 97. Se descartó meter keywords ocultas en el PDF: los ATS lo detectan como keyword stuffing y el texto extraído lo ve el reclutador. Docker, TensorFlow, AWS, CI/CD y Agile no se agregan: no hay evidencia de que Franco los use.
