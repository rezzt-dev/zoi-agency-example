# CHANGELOG

## SIN PUBLICAR / UNRELEASED

### CASTELLANO

#### NUEVO

- añadir la web estática de zoi agency en `web/` con astro, tailwind css 4, anime.js y lenis
- añadir la página principal `index.astro` con las secciones `hero`, `problem`, `offer`, `review`, `proof` y `cta`
- añadir el reproductor de capítulos del `hero` y la multitud animada de la sección del problema
- añadir las animaciones declarativas `data-reveal`, `data-enter`, `data-counter` y `data-magnetic` con soporte de `prefers-reduced-motion`
- añadir el scroll suave, la cabecera dinámica y el botón flotante de whatsapp
- añadir las páginas legales `aviso-legal`, `privacidad`, `cookies` y `condiciones` con índice lateral y datos del titular en `web/src/config/legal.ts`
- añadir la página `404` y los endpoints generados en build: `favicon`, `apple-touch-icon`, `icon-192`, `icon-512`, `og-image.png`, `robots.txt` y `site.webmanifest`
- añadir `seo-head.astro` con metadatos, open graph, url canónica y sitemap mediante `PUBLIC_SITE_URL`
- añadir la configuración de `eslint`, `prettier`, `editorconfig` y `tsconfig` junto con los comandos `pnpm check`, `pnpm lint`, `pnpm format:check` y `pnpm build`
- añadir `agents.md`, `readme.md`, `web/readme.md` y `license.md` con las instrucciones y los datos pendientes del proyecto

### ENGLISH

#### ADDED

- add the zoi agency static website in `web/` with astro, tailwind css 4, anime.js and lenis
- add the `index.astro` home page with the `hero`, `problem`, `offer`, `review`, `proof` and `cta` sections
- add the `hero` chapter player and the animated crowd in the problem section
- add the declarative `data-reveal`, `data-enter`, `data-counter` and `data-magnetic` animations with `prefers-reduced-motion` support
- add smooth scrolling, the dynamic header and the floating whatsapp button
- add the `aviso-legal`, `privacidad`, `cookies` and `condiciones` legal pages with a side index and owner data in `web/src/config/legal.ts`
- add the `404` page and the build-generated endpoints: `favicon`, `apple-touch-icon`, `icon-192`, `icon-512`, `og-image.png`, `robots.txt` and `site.webmanifest`
- add `seo-head.astro` with metadata, open graph, canonical url and sitemap driven by `PUBLIC_SITE_URL`
- add the `eslint`, `prettier`, `editorconfig` and `tsconfig` setup together with the `pnpm check`, `pnpm lint`, `pnpm format:check` and `pnpm build` commands
- add `agents.md`, `readme.md`, `web/readme.md` and `license.md` with the project instructions and pending data
