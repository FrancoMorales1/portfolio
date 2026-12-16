@AGENTS.md

## Solo para Claude Code

- Hooks en `.claude/settings.json`: `guard-bash` y `protect-tests` (antes de cada comando o edición), `format`
  (ESLint `--fix` sobre lo que editás) y `verify` (corre `KIT_VERIFY_CMD` al terminar; si falla, seguís corrigiendo).
- Skills de franco-kit: `/franco-kit:ui-verify` después de cambiar la UI (desktop y 390px, claro y oscuro),
  `/franco-kit:rules` para las reglas.
- Antes de diseñar algo: `/grill-me`. Revisión antes del PR: subagente `franco-kit:goldfish-reviewer`.
- Textos del CV o del README: `/unslop` para sacar el tono de IA (sin inventar datos).
