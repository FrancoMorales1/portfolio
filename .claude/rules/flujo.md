# Flujo de este repo (gana sobre `franco-kit/core/`)

Este repo es chico y se despliega solo desde `main`, así que difiere del flujo estándar del kit:

- **Sin rama `development`**: los worktrees y las branches salen de `origin/main`
  (`git worktree add .worktrees/T-012 -b feat/T-012-slug origin/main`) y los PRs van a `main`
  (`gh pr create --base main`). Donde las reglas del kit dicen `development`, acá es `origin/main`.
- **Merge = deploy a producción** (Vercel). El agente abre el PR y verifica el preview; el merge lo hace Franco.
- **npm, no pnpm**: donde las reglas dicen `pnpm verify`, acá es `npm run verify`.
- **Tests**: `node:test` + `tsx`, en `tests/*.test.ts` (no `*.spec.ts`). Lógica pura que se pueda testear va en
  `src/lib/` y se prueba importándola. No hay tests de integración con contenedores: el sitio no tiene backend.
- **Sin Husky**: la red de seguridad son los hooks de Claude Code y el CI (`.github/workflows/ci.yml`).
