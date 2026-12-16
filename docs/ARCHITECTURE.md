# Arquitectura — portfolio (CV web)

> Estado actual, no historia. La historia está en `docs/decisions/`, la bitácora y git.
> Se actualiza en el mismo PR que cambia la arquitectura.

## Contexto

```mermaid
flowchart LR
  data[src/data/cv.ts] --> web[Next.js SSG /es /en]
  web --> vercel[Vercel · francomorales.me]
  web --> print[generate-pdf.ts · Chromium print]
  print --> pdf[public/cv/*.pdf]
  pdf --> ats[tests: score ATS]
  visitor[Visitante / reclutador] --> vercel
  bot[Buscadores / crawlers] --> vercel
```

Sin backend, base de datos ni APIs externas: todo se resuelve en build.

## Piezas

- **Contenido** (`src/data/cv.ts`): tipos `CV`, `Entry`, `SkillGroup` y el objeto `cv` con `es` y `en`, más
  `contact` (datos compartidos) y helpers (`LANGS`, `isLang`, `pdfPath`). Es la única fuente: web, PDF y tests la leen.
- **Rutas** (`src/app/[lang]/`): `generateStaticParams` genera `/es` y `/en`; `dynamicParams = false` hace 404 en
  cualquier otro idioma. `layout.tsx` arma la metadata (canonical, hreflang, Open Graph) y el header; `page.tsx`
  agrega el JSON-LD (`Person`) y renderiza `CurriculumVitae`.
- **Idioma por defecto** (`src/middleware.ts`): solo para `/`, redirige (307) según `Accept-Language`.
- **Presentación** (`src/components/`): `cv/CurriculumVitae.tsx` (server component; dos columnas en pantalla, una en
  impresión), `layout/Header.tsx` (cliente: idioma, tema, descarga), `ui/` (shadcn).
- **PDF** (`scripts/generate-pdf.ts`): build + `next start` + Chromium imprime cada idioma; inyecta el teléfono solo
  en el PDF.
- **Score ATS** (`tests/ats/`): extrae el texto del PDF (`unpdf`) y lo puntúa contra avisos de referencia (parseo,
  hard/soft skills, título, redacción, impacto). Umbral 70/100.

## Manejo de errores

No hay datos de usuario ni llamadas en runtime. Los errores posibles son de build (tipos, lint) y de contenido
(PDF desactualizado, score bajo): los atrapan `npm run verify` y el CI. Idioma inválido → `notFound()` (404).

## Configuración y secretos

Ninguno en runtime. `metadataBase` fija el dominio de producción. El teléfono está en `cv.ts` pero no se renderiza.

## Testing

- `tests/ats-score.test.ts`: por idioma, el PDF coincide con `cv.ts` y el score supera el umbral.
- Lógica pura nueva → `src/lib/` con su test en `tests/` (`node:test` + `tsx`).
- UI: verificación en navegador (`/franco-kit:ui-verify`) en desktop y 390px, claro y oscuro.

## Decisiones vigentes

| Decisión | Dónde |
|---|---|
| El sitio es el CV (una página por idioma) y el PDF sale de imprimir la web | PR #2 |
| Geist en instancias estáticas para que el PDF sea legible por ATS | `src/app/[lang]/layout.tsx` |
| Flujo con rama única `main` (merge = deploy) | `.claude/rules/flujo.md` |
