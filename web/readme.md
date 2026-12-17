# zoisagency-web

web de zoisagency construida con astro, tailwind css y anime.js. todos los textos de la web están en español de España (`es-ES`).

## requisitos

- node `>= 22`
- pnpm `>= 10` (el proyecto se instala y se ejecuta solo con pnpm)

## comandos

| comando        | acción                                                        |
| -------------- | ------------------------------------------------------------- |
| `pnpm install` | instala las dependencias                                      |
| `pnpm dev`     | servidor de desarrollo en `http://localhost:4321`             |
| `pnpm build`   | comprueba los tipos (`astro check`) y genera `dist/`          |
| `pnpm preview` | sirve la compilación de `dist/`                               |
| `pnpm check`   | comprobación de tipos de astro y typescript                   |
| `pnpm lint`    | eslint (typescript y astro)                                   |
| `pnpm format`  | formatea con prettier (ordena también las clases de tailwind) |

## disco exfat

el proyecto vive en un disco exfat, que no admite enlaces simbólicos, enlaces duros ni permisos de unix. por eso `pnpm-workspace.yaml` fija:

- `nodeLinker: hoisted`: `node_modules` plano, sin enlaces simbólicos.
- `symlink: false` y `preferSymlinkedExecutables: false`: nada de enlaces en dependencias ni en `.bin`.
- `packageImportMethod: copy`: los paquetes se copian desde el store en lugar de enlazarse (los enlaces duros no funcionan en exfat ni entre discos distintos).

otras precauciones:

- exfat no distingue mayúsculas de minúsculas: todos los archivos y carpetas van en minúsculas y en `kebab-case` para evitar colisiones.
- en git, conviene ejecutar `git config core.fileMode false` para que no aparezcan cambios falsos de permisos.
- si se borra `node_modules`, basta con volver a ejecutar `pnpm install`.

## stack

| área              | paquetes                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| framework         | `astro` (salida estática, view transitions con `ClientRouter`, prefetch)                                                  |
| estilos           | `tailwindcss` v4 (`@tailwindcss/vite`) con tokens propios en `src/styles/global.css`                                      |
| animación         | `animejs` (apariciones, titulares por palabras, contadores, efecto magnético), `lenis` (scroll suave), css para el resto  |
| iconos            | `astro-icon` con `@iconify-json/lucide`, `@iconify-json/simple-icons` (whatsapp, youtube, instagram)                      |
| tipografía        | `@fontsource-variable/fraunces` (eje óptico, normal y cursiva) e `@fontsource-variable/inter`, autoalojadas y precargadas |
| imágenes de marca | `satori` + `@resvg/resvg-js` con `@fontsource/fraunces` e `@fontsource/inter` (solo en build)                             |
| utilidades        | `clsx`, `tailwind-merge`                                                                                                  |
| seo               | `@astrojs/sitemap`, `robots.txt`, open graph, json-ld y `site.webmanifest`                                                |
| calidad           | `typescript`, `@astrojs/check`, `eslint`, `prettier`                                                                      |

## paleta y tipografía

| token         | color     | uso                    |
| ------------- | --------- | ---------------------- |
| `ink`         | `#0b0b0c` | fondo                  |
| `ink-raised`  | `#141311` | tarjetas y superficies |
| `line`        | `#26231d` | bordes y separadores   |
| `gold`        | `#c9a84c` | etiquetas y detalles   |
| `gold-bright` | `#e8c96a` | botones y énfasis      |
| `bone`        | `#edeae2` | texto principal        |
| `dim`         | `#a39c8e` | texto secundario       |
| `faint`       | `#6f695f` | texto decorativo       |

titulares en fraunces (500, cursiva para el énfasis) y texto en inter, como en la web original.

## estructura

```text
web/
├── src/
│   ├── components/
│   │   ├── layout/            cabecera (con menú móvil), pie y botón flotante de whatsapp
│   │   ├── sections/          hero, problema, servicios, revisión, resultados y contacto
│   │   ├── seo/               metadatos del head y json-ld
│   │   └── ui/                logo, reproductor de capítulos del hero y gráfico de la multitud
│   ├── config/site.ts         marca, contacto, redes y enlaces legales
│   ├── data/
│   │   ├── content.ts         todos los textos de la página principal
│   │   └── navigation.ts      menús de cabecera y pie
│   ├── layouts/               plantilla base
│   ├── lib/
│   │   ├── brand-image.ts     genera favicon, iconos e imagen og en build
│   │   ├── cn.ts              combinación de clases de tailwind
│   │   └── motion.ts          utilidades de movimiento y scroll
│   ├── pages/                 rutas, incluidos favicon.ico, favicon.svg, iconos, og-image.png y manifest
│   ├── scripts/
│   │   ├── animations/        reveal, counter (anime.js)
│   │   ├── effects/           cabecera, reproductor, pasos, magnético, chat, botón flotante
│   │   ├── main.ts            punto de entrada del cliente
│   │   └── smooth-scroll.ts   lenis
│   └── styles/global.css      tailwind y tokens de la marca
├── astro.config.mjs
├── pnpm-workspace.yaml        configuración de pnpm para exfat
└── tsconfig.json              alias `@/*` → `src/*`
```

## contenido

- los textos de la página están en `src/data/content.ts` y los datos de contacto en `src/config/site.ts`; se editan ahí sin tocar la maquetación.
- el favicon, los iconos de app y la imagen open graph se generan al compilar desde `src/lib/brand-image.ts` con fraunces e inter; no hay que exportar imágenes a mano.

## animaciones

se declaran con atributos en el html; `src/scripts/main.ts` las activa en cada carga de página y las limpia antes de cada transición. el contenido es visible por defecto: solo se prepara lo que aún está por debajo de la pantalla al cargar.

```astro
<h2 data-reveal="words">titular que sube palabra a palabra</h2>
<p data-reveal>aparece al hacer scroll (sube y se enfoca)</p>
<div data-enter>recibe la clase `is-in` al entrar en pantalla; la transición vive en su css</div>
<span data-counter="268">268</span>
<a data-magnetic>botón magnético</a>
```

si el sistema pide reducir el movimiento, no se ejecutan animaciones ni scroll suave y todo el contenido se muestra en su estado final.

## variables de entorno

copiar `.env.example` a `.env` y ajustar `PUBLIC_SITE_URL` con el dominio final; se usa en el sitemap, `robots.txt`, las urls canónicas y open graph.
