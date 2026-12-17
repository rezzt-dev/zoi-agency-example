# CLAUDE.MD

> las instrucciones de este repositorio viven en `agents.md`. este fichero resume lo imprescindible y remite a él; ante cualquier diferencia manda `agents.md`.

## ESPAÑOL DE ESPAÑA: USO OBLIGATORIO DE Ñ

todo texto en castellano va en español de españa con `ñ` y `Ñ`; nunca se sustituyen por `n` o `N`. rutas, urls, identificadores y texto de otros idiomas se conservan literalmente.

## ORDEN DE LECTURA

1. `agents.md` (proyecto, comandos, convenciones, límites).
2. `.docs/manager.md` y `.docs/-github-guides/agent-rules.md` para cualquier tarea de git o github.
3. `.docs/repo-audit-and-fix.md` solo si se pide una auditoría.

## RESUMEN

- web estática de zoi agency (astro 7, tailwind 4, anime.js) en `web/`; la raíz solo tiene documentación y gestión.
- comandos desde `web/` con pnpm: `pnpm dev`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm build`.
- archivos y carpetas en minúsculas y `kebab-case` (disco exfat).
- `web/src/config/legal.ts` y `license.md` tienen datos pendientes: `TODO(owner)`, no inventar.
- sin rastro de ia en commits, pr, merges ni releases; sin `git push`, pr, tags ni releases sin orden expresa.
- no afirmar nada que no se haya ejecutado.
