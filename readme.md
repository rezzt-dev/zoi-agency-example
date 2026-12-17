<div align="center">

<img src=".docs/resources/readme-banner.svg" alt="Zoi Agency: capta clientes con YouTube, sin publicidad" width="100%">

<br>

**Sitio web de Zoi Agency: un sistema de captación de clientes con YouTube para coaches, consultores y agencias.**

<br>

<p align="center">
<img alt="Astro 7" src="https://img.shields.io/badge/Astro-7-0b0b0c?style=flat-square&logo=astro&logoColor=e8c96a">
<img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-0b0b0c?style=flat-square&logo=tailwindcss&logoColor=e8c96a">
<img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-0b0b0c?style=flat-square&logo=typescript&logoColor=e8c96a">
<img alt="pnpm 10+" src="https://img.shields.io/badge/pnpm-10+-0b0b0c?style=flat-square&logo=pnpm&logoColor=e8c96a">
<img alt="Idioma es-ES" src="https://img.shields.io/badge/idioma-es--ES-0b0b0c?style=flat-square&labelColor=26231d&color=c9a84c">
</p>

[Qué es](#qué-es) · [Qué ofrece](#qué-ofrece) · [Cómo es una revisión](#cómo-es-una-revisión) · [Resultados](#resultados) · [Contacto](#contacto) · [Documentación técnica](#documentación-técnica)

</div>

---

## QUÉ ES

Zoi Agency ayuda a **coaches, consultores y agencias** a conseguir clientes con YouTube, sin pagar publicidad y sin depender de la suerte. La idea de partida es sencilla: el problema casi nunca es el contenido, sino hablarle a todo el mundo en lugar de a tu cliente ideal.

Este repositorio contiene **la web del servicio**: una página de presentación estática, rápida y accesible, con sus páginas legales (aviso legal, privacidad, cookies y condiciones).

<table>
  <tr>
    <td align="center" width="25%"><b>Sin publicidad</b><br><sub>clientes que llegan ya convencidos, buscando lo que resuelves</sub></td>
    <td align="center" width="25%"><b>Contacto directo</b><br><sub>trabajas con Sergio, no con un equipo de soporte</sub></td>
    <td align="center" width="25%"><b>Tu voz</b><br><sub>guiones con estructura que convierte, sin leer un texto ajeno</sub></td>
    <td align="center" width="25%"><b>Cada semana</b><br><sub>seguimiento de tu caso durante todo el proceso</sub></td>
  </tr>
</table>

## QUÉ OFRECE

Cuatro partes de un mismo trabajo, en este orden. La última dura todo el proceso.

```mermaid
flowchart LR
    A["1 · Estrategia<br/>cliente ideal y temas"] --> B["2 · Guiones<br/>estructura que convierte"]
    B --> C["3 · Revisión<br/>título, miniatura y guion"]
    C --> D["4 · Acompañamiento<br/>tu caso, cada semana"]
    D -.->|"siguiente vídeo"| B
```

| Fase | Qué se hace | Resultado |
| --- | --- | --- |
| **Estrategia** | Se define tu cliente ideal y tus temas a partir de los problemas que de verdad te traen clientes. | Temas que atraen a quien ya tiene tu problema |
| **Guiones** | Estructura que convierte, manteniendo tu voz. | Vídeos que suenan a ti |
| **Revisión** | Cada vídeo pasa por revisión antes de publicarse. | Cada disparo cuenta |
| **Acompañamiento** | Contacto directo y seguimiento semanal. | Decisiones con tu caso delante |

## CÓMO ES UNA REVISIÓN

Antes de publicar, cada vídeo se devuelve así: lo que sobra, lo que entra y por qué. *(Ejemplo ilustrativo; no es un cliente real.)*

| Elemento | Antes | Después | Por qué |
| --- | --- | --- | --- |
| **Título** | ~~Cómo conseguir más clientes~~ | **Por qué tus sesiones gratis no acaban en clientes** | Así lo busca alguien que ya tiene tu problema |
| **Miniatura** | ~~Cinco consejos en letra pequeña~~ | **Tu cara y tres palabras que se lean en el móvil** | Se decide en un segundo, en una pantalla pequeña |
| **Guion** | ~~Hola a todos, bienvenidos a mi canal…~~ | **Si haces sesiones gratis y nadie te contrata, mira esto.** | El gancho va en los primeros segundos |

## RESULTADOS

Tres casos reales, ordenados por el tiempo que tardó en llegar el resultado.

```mermaid
timeline
    title Casos reales según el tiempo hasta el resultado
    Día 1 : Un coach de productividad consigue un consultor interesado agendando llamada con el primer vídeo
    Día 14 : Una consultoría de Instagram cierra 2 clientes nuevos desde el contenido publicado
    Día 31 : Un cliente pasa de una base pequeña a 268 leads y cierra 9 clientes nuevos
```

> [!NOTE]
> Son resultados reales de clientes concretos. Cada negocio parte de una situación distinta, así que no garantizan que vayas a obtener los mismos.

## CONTACTO

<p>
  <a href="https://www.youtube.com/@SestikYT"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-@SestikYT-0b0b0c?style=for-the-badge&logo=youtube&logoColor=e8c96a"></a>
  <a href="https://www.instagram.com/sestikk/"><img alt="Instagram" src="https://img.shields.io/badge/Instagram-@sestikk-0b0b0c?style=for-the-badge&logo=instagram&logoColor=e8c96a"></a>
  <a href="https://sestikkt.systeme.io/sestikyt/contact"><img alt="Formulario de contacto" src="https://img.shields.io/badge/Formulario-contacto-0b0b0c?style=for-the-badge&logo=maildotru&logoColor=e8c96a"></a>
</p>

Escríbeme y cuéntame tu caso. Sin compromiso y sin cuestionario: hablamos y vemos si tiene sentido trabajar juntos.

---

# DOCUMENTACIÓN TÉCNICA

> [!TIP]
> Lo que sigue es para quien quiera ejecutar, modificar o auditar la web. Si solo buscabas información del servicio, ya la tienes arriba.

## ÍNDICE TÉCNICO

- [Inicio rápido](#inicio-rápido)
- [Arquitectura](#arquitectura)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Stack](#stack)
- [Marca y diseño](#marca-y-diseño)
- [Animaciones](#animaciones)
- [Contenido y datos legales](#contenido-y-datos-legales)
- [Entorno y disco exfat](#entorno-y-disco-exfat)
- [Documentación de gestión y agentes](#documentación-de-gestión-y-agentes)
- [Estado y pendientes](#estado-y-pendientes)
- [Licencia](#licencia)

## INICIO RÁPIDO

Requisitos: node `>= 22` y pnpm `>= 10` (solo se usa pnpm).

```bash
cd web
cp .env.example .env     # ajustar PUBLIC_SITE_URL con el dominio final
pnpm install
pnpm dev                 # http://localhost:4321
```

| Comando (desde `web/`) | Acción |
| --- | --- |
| `pnpm dev` | servidor de desarrollo |
| `pnpm build` | `astro check` y generación de `dist/` |
| `pnpm preview` | sirve la compilación de `dist/` |
| `pnpm check` | tipos de astro y typescript |
| `pnpm lint` | eslint (typescript y astro) |
| `pnpm format` / `pnpm format:check` | prettier, incluido el orden de clases de tailwind |

## ARQUITECTURA

Sitio estático: los textos y la configuración viven en módulos de typescript, astro los renderiza en build y el resultado es html, css y js listos para servir desde cualquier alojamiento estático.

```mermaid
flowchart TD
    subgraph datos["Datos (se editan aquí)"]
        C["data/content.ts<br/>textos de la página"]
        S["config/site.ts<br/>marca, contacto, redes"]
        L["config/legal.ts<br/>datos del titular"]
    end
    subgraph render["Render (astro)"]
        P["pages/*.astro"]
        K["components/*"]
        Y["layouts/*"]
    end
    subgraph cliente["Cliente"]
        M["scripts/main.ts"]
        A["anime.js · animaciones"]
        W["lenis · scroll suave"]
    end
    B["lib/brand-image.ts<br/>satori + resvg"]
    OUT[("dist/<br/>sitio estático")]
    C --> K
    S --> K
    L --> K
    K --> P
    Y --> P
    P --> OUT
    B -->|"favicon, iconos, og-image"| OUT
    M --> A
    M --> W
    M --> OUT
```

## ESTRUCTURA DEL REPOSITORIO

| Ruta | Contenido |
| --- | --- |
| `web/` | proyecto astro: código, manifiestos, `pnpm-lock.yaml` y configuración |
| `.docs/manager.md` | punto de entrada para git y github: commits, pull requests, merges, releases, changelog y ramas |
| `.docs/-github-guides/` | guías que cita el manager (`agent-rules.md`, `commit-guide.md`, `pr-merge-guide.md`, `release-guide.md`, `changelog-guide.md`, `branching-guide.md`, `index.md`) |
| `.docs/repo-audit-and-fix.md` | procedimiento versionado para auditar el repositorio |
| `.docs/resources/` | material de referencia (`raw-ZoisAgency.html`) e imágenes de este readme |
| `.docs/skills/` | skills de apoyo para agentes |
| `.github/modernize/` | scripts de una herramienta externa; no forman parte de la web |
| `agents.md`, `claude.md` | instrucciones para agentes: comandos, convenciones y límites |
| `license.md` | estado de la licencia |

<details>
<summary><b>Árbol de <code>web/src/</code></b></summary>

```text
web/src/
├── components/
│   ├── layout/        cabecera (con menú móvil), pie y botón flotante de whatsapp
│   ├── legal/         piezas de las páginas legales
│   ├── sections/      hero, problema, servicios, revisión, resultados y contacto
│   ├── seo/           metadatos del head y json-ld
│   └── ui/            logo, reproductor de capítulos y gráfico de la multitud
├── config/            site.ts (marca y contacto) y legal.ts (titular)
├── data/              content.ts (textos) y navigation.ts (menús)
├── layouts/           base-layout.astro y legal-layout.astro
├── lib/               brand-image.ts, cn.ts, legal.ts y motion.ts
├── pages/             rutas, favicon, iconos, og-image.png, robots.txt y manifest
├── scripts/           main.ts, smooth-scroll.ts, animations/ y effects/
└── styles/global.css  tailwind y tokens de marca
```

</details>

## STACK

| Área | Paquetes |
| --- | --- |
| Framework | `astro` (salida estática, view transitions con `ClientRouter`, prefetch) |
| Estilos | `tailwindcss` v4 con `@tailwindcss/vite` y tokens propios en `src/styles/global.css` |
| Animación | `animejs` (apariciones, titulares por palabras, contadores, efecto magnético), `lenis` (scroll suave) |
| Iconos | `astro-icon` con `@iconify-json/lucide` y `@iconify-json/simple-icons` |
| Tipografía | `@fontsource-variable/fraunces` e `@fontsource-variable/inter`, autoalojadas y precargadas |
| Imágenes de marca | `satori` + `@resvg/resvg-js` (solo en build) |
| Utilidades | `clsx`, `tailwind-merge` |
| SEO | `@astrojs/sitemap`, `robots.txt`, open graph, json-ld y `site.webmanifest` |
| Calidad | `typescript`, `@astrojs/check`, `eslint`, `prettier` |

## MARCA Y DISEÑO

Titulares en Fraunces (500, cursiva para el énfasis) y texto en Inter.

| Token | Color | Muestra | Uso |
| --- | --- | --- | --- |
| `ink` | `#0b0b0c` | ![ink](https://img.shields.io/badge/-%20%20%20%20%20%20-0b0b0c) | fondo |
| `ink-raised` | `#141311` | ![ink-raised](https://img.shields.io/badge/-%20%20%20%20%20%20-141311) | tarjetas y superficies |
| `line` | `#26231d` | ![line](https://img.shields.io/badge/-%20%20%20%20%20%20-26231d) | bordes y separadores |
| `gold` | `#c9a84c` | ![gold](https://img.shields.io/badge/-%20%20%20%20%20%20-c9a84c) | etiquetas y detalles |
| `gold-bright` | `#e8c96a` | ![gold-bright](https://img.shields.io/badge/-%20%20%20%20%20%20-e8c96a) | botones y énfasis |
| `bone` | `#edeae2` | ![bone](https://img.shields.io/badge/-%20%20%20%20%20%20-edeae2) | texto principal |
| `dim` | `#a39c8e` | ![dim](https://img.shields.io/badge/-%20%20%20%20%20%20-a39c8e) | texto secundario |
| `faint` | `#6f695f` | ![faint](https://img.shields.io/badge/-%20%20%20%20%20%20-6f695f) | texto decorativo |

El favicon, los iconos de app y la imagen open graph se generan al compilar desde `web/src/lib/brand-image.ts`; no se exportan a mano.

## ANIMACIONES

Se declaran con atributos html; `web/src/scripts/main.ts` las activa en cada carga de página y las limpia antes de cada transición. El contenido es visible por defecto: solo se prepara lo que queda por debajo de la pantalla al cargar.

```astro
<h2 data-reveal="words">titular que sube palabra a palabra</h2>
<p data-reveal>aparece al hacer scroll (sube y se enfoca)</p>
<div data-enter>recibe la clase `is-in` al entrar en pantalla</div>
<span data-counter="268">268</span>
<a data-magnetic>botón magnético</a>
```

Si el sistema pide reducir el movimiento (`prefers-reduced-motion`), no se ejecutan animaciones ni scroll suave y todo se muestra en su estado final.

## CONTENIDO Y DATOS LEGALES

- Los textos de la página están en `web/src/data/content.ts` y los datos de marca y contacto en `web/src/config/site.ts`; se editan ahí sin tocar la maquetación.
- Los datos del titular para aviso legal, privacidad, cookies y condiciones están en `web/src/config/legal.ts`.

> [!WARNING]
> `web/src/config/legal.ts` conserva datos de ejemplo entre corchetes (NIF, domicilio, correo, segundo apellido, proveedores y jurisdicción). El build avisa por consola mientras quede alguno. **No publiques la web con datos pendientes.**

## ENTORNO Y DISCO EXFAT

La única variable de entorno es `PUBLIC_SITE_URL` (dominio final, sin barra final). Se usa en el sitemap, `robots.txt`, las urls canónicas y open graph. Solo se versiona `.env.example`.

El proyecto vive en un disco exfat, que no admite enlaces simbólicos, enlaces duros ni permisos de unix. Por eso `web/pnpm-workspace.yaml` fija:

| Ajuste | Motivo |
| --- | --- |
| `nodeLinker: hoisted` | `node_modules` plano, sin enlaces simbólicos |
| `symlink: false` y `preferSymlinkedExecutables: false` | nada de enlaces en dependencias ni en `.bin` |
| `packageImportMethod: copy` | los paquetes se copian desde el store en lugar de enlazarse |

Además: exfat no distingue mayúsculas de minúsculas, así que archivos y carpetas van en minúsculas y `kebab-case`; en git conviene `git config core.fileMode false` para evitar cambios falsos de permisos; si se borra `node_modules`, basta con `pnpm install`.

## DOCUMENTACIÓN DE GESTIÓN Y AGENTES

- Cualquier tarea de git o github (commits, pull requests, merges, releases, changelog, ramas) parte de [`.docs/manager.md`](.docs/manager.md) y de [`.docs/-github-guides/`](.docs/-github-guides/index.md).
- Las instrucciones para agentes están en [`agents.md`](agents.md) y [`claude.md`](claude.md).
- La auditoría del repositorio sigue [`.docs/repo-audit-and-fix.md`](.docs/repo-audit-and-fix.md).

## ESTADO Y PENDIENTES

| Tema | Estado |
| --- | --- |
| Datos legales del titular | pendiente: `TODO(owner)` en `web/src/config/legal.ts` |
| Licencia | pendiente de decisión del propietario: ver [`license.md`](license.md) |
| `changelog.md` | no existe todavía |
| Integración continua | no hay workflows de github actions |
| Url pública de producción | sin definir; `PUBLIC_SITE_URL` usa un valor de ejemplo |

## LICENCIA

Pendiente de decisión del propietario. Consulta [`license.md`](license.md).
