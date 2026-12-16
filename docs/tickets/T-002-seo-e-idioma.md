---
id: T-002
title: SEO (robots, sitemap, imagen para compartir) e idioma según preferencias del navegador
status: in-progress # open | in-progress | done | cancelled
type: feat # feat | fix | refactor | perf | test | docs | build | ci | chore
created: 2026-12-15 21:50 -0300
updated: 2026-12-15 21:52 -0300
branch: jarvis/feat/T-002-seo-e-idioma
pr: # URL del PR
---

## Contexto

Revisión del sitio con ui-verify: anda bien (sin errores, sin overflow, ambos temas), pero:

- No hay `robots.txt` ni `sitemap.xml`, y la metadata Open Graph no tiene imagen: al compartir el link en
  LinkedIn o WhatsApp sale sin vista previa.
- El middleware mira solo el primer idioma de `Accept-Language`: `fr-FR,fr;q=0.9,en;q=0.8` va a `/es` aunque el
  visitante lea inglés y no español. Tampoco declara `Vary: Accept-Language`.

## Criterios de aceptación

- [x] CA1 — `/` elige el idioma soportado con mayor `q` (prefijo `es`/`en`); sin coincidencias, `es`.
- [x] CA2 — La redirección de `/` declara `Vary: Accept-Language`.
- [x] CA3 — `/robots.txt` permite todo y apunta al sitemap.
- [x] CA4 — `/sitemap.xml` lista `/es` y `/en` con sus alternates de idioma.
- [x] CA5 — Cada idioma tiene imagen Open Graph (1200×630) con nombre y título, y Twitter card `summary_large_image`.

## Tests planeados

- `tests/lang.test.ts`: `preferredLang` (q-values, prefijos, empates, entrada vacía o rota).
- `tests/seo.test.ts`: `robots()` y `sitemap()`.
- Build + navegador: `/robots.txt`, `/sitemap.xml`, la imagen OG y los meta tags en `/es` y `/en`; redirección y `Vary` con curl.

## Notas
- La imagen OG usa la fuente por defecto de `next/og` (sin negrita): Geist está en woff2 y Satori solo lee
  ttf/otf/woff. Si se quiere la tipografía del sitio, agregar Geist en woff/ttf solo para la imagen.
- Verificado con el sitio corriendo: `/` → `/en` con `fr-FR,fr;q=0.9,en;q=0.8`, `Vary: Accept-Language`,
  robots, sitemap con hreflang, meta `og:image`/`twitter:card` en `/es` y `/en`, imágenes 1200×630, y la página
  sin cambios (desktop y 390px, claro y oscuro, sin errores de consola).
