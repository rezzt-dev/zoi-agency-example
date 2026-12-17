# INSTRUCCIONES PARA AGENTES

## ESPAÑOL DE ESPAÑA: USO OBLIGATORIO DE Ñ

- todo texto en castellano debe usar español de españa (`es-ES`) y su ortografía, también en commits, changelogs, pull requests, merges y documentación
- escribir siempre `ñ` y `Ñ` donde corresponda; nunca sustituirlas por `n` o `N`
- conservar literalmente rutas, urls, nombres de archivo, identificadores técnicos y texto de otros idiomas

## 1. LEER PRIMERO

1. `.docs/manager.md`: punto de entrada para cualquier petición de git o github (commits, pull requests, merges, releases, changelog, ramas).
2. `.docs/-github-guides/agent-rules.md`: reglas obligatorias; mandan sobre todo lo demás.
3. solo las guías que indique la tabla de intenciones del manager.
4. `.docs/repo-audit-and-fix.md` solo si se pide auditar el repositorio; es un procedimiento futuro, no un hecho ejecutado.

## 2. PROYECTO

web de zoi agency (captación de clientes con youtube): sitio estático con astro 7, tailwind css 4, anime.js y lenis. todo el código vive en `web/`; la raíz solo contiene documentación y gestión.

| ruta | contenido |
| --- | --- |
| `web/src/pages/` | rutas: `index.astro`, páginas legales (`aviso-legal`, `privacidad`, `cookies`, `condiciones`), `404` y endpoints generados (favicon, iconos, `og-image.png`, `robots.txt`, `site.webmanifest`) |
| `web/src/components/` | `layout`, `sections`, `seo`, `ui` y `legal` |
| `web/src/data/content.ts` | textos de la página principal |
| `web/src/config/site.ts` | marca, contacto y redes |
| `web/src/config/legal.ts` | datos legales del titular; contiene datos pendientes entre corchetes |
| `web/src/lib/` | utilidades (`brand-image.ts`, `cn.ts`, `legal.ts`, `motion.ts`) |
| `web/src/scripts/` | cliente: animaciones, efectos y scroll suave |
| `web/src/styles/global.css` | tailwind y tokens de marca |
| `web/dist/`, `web/.astro/`, `web/node_modules/` | generados; no se editan ni se versionan |

## 3. COMANDOS (SIEMPRE DESDE `web/`)

```bash
pnpm install        # instalar
pnpm dev            # desarrollo en http://localhost:4321
pnpm check          # astro check (tipos)
pnpm lint           # eslint
pnpm format:check   # prettier sin escribir
pnpm build          # astro check + astro build
```

requisitos: node `>= 22` y pnpm `>= 10`. no usar npm ni yarn. antes de dar un cambio de código por bueno, ejecutar `pnpm check`, `pnpm lint` y `pnpm build`, e informar solo de lo que se haya ejecutado de verdad.

## 4. CONVENCIONES

- nombres de archivos y carpetas en minúsculas y `kebab-case`: el disco es exfat y no distingue mayúsculas. excepciones por exigencia de herramienta: `package.json`, `pnpm-lock.yaml`, `.github/ISSUE_TEMPLATE/` y los nombres de workflows.
- los textos de la web van en `web/src/data/content.ts` y `web/src/config/site.ts`, no en la maquetación.
- las animaciones se declaran con atributos html (`data-reveal`, `data-enter`, `data-counter`, `data-magnetic`) y deben respetar `prefers-reduced-motion`.
- imágenes de marca: se generan en build (`web/src/lib/brand-image.ts`); no añadir exportaciones manuales.
- exfat: no crear enlaces simbólicos ni duros ni depender de permisos de unix; no tocar `web/pnpm-workspace.yaml` sin motivo.
- variables de entorno: solo `PUBLIC_SITE_URL`. no abrir ni imprimir `.env`; solo `.env.example` se versiona.

## 5. LÍMITES Y PENDIENTES

- `web/src/config/legal.ts` tiene datos de ejemplo entre corchetes (nif, domicilio, correo, apellido, proveedores, jurisdicción). no inventar valores: `TODO(owner)`. no publicar la web mientras queden.
- `license.md` no tiene licencia elegida: `TODO(owner)`. no inventar titular ni condiciones.
- no hay workflows de github actions, `changelog.md` ni plantillas de comunidad en `.github/`; son propuestas, no hechos.
- `.github/modernize/` son scripts de una herramienta externa: no editarlos ni versionarlos como parte de la web.
- el repositorio puede no tener `.git` en local: comprobar con `git status` antes de dar por hecho ningún estado.

## 6. GIT Y GITHUB

- sin rastro de ia: nada de `co-authored-by`, "generated with" ni nombres de modelos o herramientas en commits, pr, merges, releases ni changelog.
- no ejecutar `git push`, abrir o fusionar pr, crear tags ni releases salvo orden expresa; "titulo y descripcion" significa solo entregar el texto.
- conservar los cambios previos del árbol y no incluir en un commit nada ajeno a la tarea.
- formato de entrega: `.docs/manager.md`, sección 6.
