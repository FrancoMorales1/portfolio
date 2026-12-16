---
paths:
  - 'src/components/**'
  - 'src/app/**'
---

# UI

- Tailwind + componentes de `src/components/ui/` (shadcn). Colores con las variables del tema (`globals.css`), que
  cubren claro y oscuro: nada de colores fijos que se rompan en uno de los dos.
- La página se imprime para el PDF: revisar las clases `print:` al tocar el layout. En impresión es una sola columna
  en orden de lectura; sin elementos interactivos (header, botones) en el PDF.
- Server Components por defecto; `'use client'` solo donde hace falta interacción (tema, idioma).
- Accesibilidad: un solo `h1`, jerarquía de encabezados sin saltos, nombre accesible en links y botones solo-ícono,
  foco visible, contraste AA en los dos temas.
- Fuentes: Geist en instancias estáticas (`src/fonts/`). No cambiar a la fuente variable: se embebe como Type3 en el
  PDF y rompe la extracción de texto.
- Después de cambiar UI: `/franco-kit:ui-verify` en 1280px y 390px, tema claro y oscuro, sin errores de consola ni
  scroll horizontal.
