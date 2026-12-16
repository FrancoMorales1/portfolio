---
paths:
  - 'src/data/**'
  - 'public/cv/**'
  - 'scripts/**'
  - 'tests/ats/**'
---

# Contenido del CV y PDFs

- Todo el contenido sale de `src/data/cv.ts`. No hay textos del CV en los componentes: los rótulos van en `labels`.
- Cada cambio de texto se hace en `es` y en `en`, con el mismo significado (no traducción literal: inglés natural).
- Bullets: empiezan con verbo de acción en pasado o presente, sin pronombres, de una línea o dos. Las métricas
  ayudan al score ATS pero **solo si Franco las dio**: no inventar números ni logros.
- Después de editar `cv.ts`: `npm run cv:pdf`, revisar el PDF (una página, texto extraíble) y commitear los dos PDFs.
- `npm run ats -- public/cv/Franco-Morales-CV-ES.pdf es` muestra el detalle del score: usarlo para ver qué categoría
  baja antes y después de un cambio.
- El teléfono vive solo en `contact.phone` y se inyecta al imprimir: no renderizarlo en ningún componente.
- Avisos de referencia en `tests/ats/job-descriptions/` (`es-*.txt` / `en-*.txt`, primera línea `Título:`/`Title:`).
