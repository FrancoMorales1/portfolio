# portfolio — CV web de Franco Morales

<!-- Fuente de verdad para cualquier agente (Claude Code vía CLAUDE.md, Cursor, Codex). Menos de 120 líneas. -->

## Qué es

Sitio que es directamente el CV, en español (`/es`) e inglés (`/en`), con modo claro/oscuro y descarga del PDF
apto para ATS. Publicado en https://www.francomorales.me (Vercel, deploy automático desde `main`).

## Stack

- Next.js 15 (App Router, Turbopack, SSG por idioma) · React 19 · TypeScript 5
- Tailwind CSS 4 + componentes shadcn/ui (`src/components/ui/`), `next-themes`, `lucide-react`
- PDF: Playwright (Chromium) imprime la propia página · score ATS con `unpdf`
- Tests: `node:test` con `tsx` (`tests/*.test.ts`) · npm (no pnpm)

## Mapa del repo

```
src/data/cv.ts          fuente única del contenido (ambos idiomas): web, PDF y tests salen de acá
src/app/[lang]/         layout (metadata, fuentes, header) y página (JSON-LD + CurriculumVitae)
src/components/cv/      la página del CV (2 columnas en pantalla, 1 en impresión/ATS)
src/middleware.ts       `/` → `/es` o `/en` según el navegador
scripts/                generate-pdf.ts (PDFs) y ats-report.ts (score de cualquier PDF)
tests/                  score ATS de los PDFs (tests/ats/: parser, scorer, avisos de referencia)
public/cv/              PDFs descargables (se commitean)
docs/                   ARCHITECTURE.md, tickets, bitácora, ADRs
```

## Comandos

| Comando                              | Qué hace                                                                    |
| ------------------------------------ | --------------------------------------------------------------------------- |
| `npm run dev`                        | Desarrollo en `:3000`                                                       |
| `npm run verify`                     | Lint, tipos, tests y build: lo mismo que el CI. Tiene que pasar antes de un PR. |
| `npm test`                           | Tests (score ATS ≥ 70 y PDFs al día con `cv.ts`)                            |
| `npm run lint` / `npm run typecheck` | ESLint (config de Next) / TypeScript sin emitir                             |
| `npm run cv:pdf`                     | Build + regenera los PDFs (necesita el Chromium de Playwright)              |
| `npm run ats -- <pdf> [es\|en]`      | Score ATS de cualquier PDF contra los avisos de `tests/ats/job-descriptions` |

## Invariantes

- **`src/data/cv.ts` es la única fuente del contenido**. Cambiar contenido = editar `cv.ts`, correr
  `npm run cv:pdf` y commitear los PDFs en el mismo PR (el test falla si quedan desactualizados).
- **Los dos idiomas cambian juntos**: todo texto nuevo existe en `es` y en `en`.
- **El PDF es lo que lee un ATS**: nada que rompa la extracción de texto (fuentes variables, íconos como texto,
  columnas en impresión). El score ATS no baja de 70.
- **El teléfono nunca va al HTML ni al JS público**: solo lo inyecta `generate-pdf.ts` al imprimir.
- **No se inventan datos del CV** (logros, métricas, fechas): si falta información, se le pregunta a Franco.
- Sitio estático: sin backend, sin base de datos y sin dependencias nuevas sin justificar.

## Reglas de trabajo

En `.claude/rules/`: las de `franco-kit/core/` vienen del kit
([franco-claude-kit](https://github.com/FrancoMorales1/franco-claude-kit)) y no se editan acá (se actualizan con
`/franco-kit:rules update`); las propias de este repo están al lado:

- `flujo.md`: **diferencias de este repo con las reglas del kit** (rama única `main`, npm, `node:test`). Gana sobre `core/`.
- `cv-data.md`: contenido y PDFs (se carga al tocar `src/data/`, `public/cv/`, `scripts/` o `tests/ats/`).
- `ui.md`: componentes y estilos (se carga al tocar `src/components/` o `src/app/`).
- `franco-kit/core/`: TDD, verificación, flujo ticket → worktree → PR, formatos de git, bitácora y tickets.

## Fuera de alcance para el agente

- Merge a `main`: es deploy a producción en Vercel, lo decide Franco.
- Leer o commitear secretos; tocar la configuración del proyecto en Vercel o los DNS.
