import { noop, onScrollFrame, prefersReducedMotion, type Cleanup } from "@/lib/motion";
import { getLenis } from "../smooth-scroll";

const HEADER_OFFSET = 88;

/** desplaza la pagina hasta un ancla, con lenis si esta activo */
function scrollToHash(hash: string): boolean {
  const target = hash === "#top" ? document.body : document.querySelector<HTMLElement>(hash);
  if (!target) return false;
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(hash === "#top" ? 0 : target, { offset: -HEADER_OFFSET + 8 });
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
  history.replaceState(history.state, "", hash === "#top" ? location.pathname : hash);
  // mover el foco al destino (enlace de salto, navegacion por teclado)
  if (target !== document.body) {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
  return true;
}

/**
 * cabecera: fondo y ocultacion al hacer scroll, barra de progreso de lectura,
 * enlace activo segun la seccion visible, menu movil y anclas de la misma pagina.
 */
export function initHeader(): Cleanup {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return noop;

  const progressBar = header.querySelector<HTMLElement>("[data-scroll-progress]");
  const navLinks = [...header.querySelectorAll<HTMLAnchorElement>("[data-nav-link]")];
  const sections = navLinks
    .map((link) => document.getElementById(new URL(link.href).hash.slice(1)))
    .filter((el): el is HTMLElement => el !== null);

  // ----- menu movil -----
  const menu = document.querySelector<HTMLElement>("[data-menu]");
  const toggle = header.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const close = menu?.querySelector<HTMLButtonElement>("[data-menu-close]");
  const menuOpen = () => Boolean(menu && !menu.hidden);

  let lastY = window.scrollY;
  const stopScroll = onScrollFrame(() => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("is-scrolled", y > 16);
    // se esconde al bajar y reaparece al subir (nunca en la parte alta)
    if (Math.abs(y - lastY) > 6) {
      header.classList.toggle("is-hidden", y > lastY && y > 320 && !menuOpen());
      lastY = y;
    }
    if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    const probe = y + window.innerHeight * 0.35;
    let active = "";
    sections.forEach((section) => {
      if (section.offsetTop <= probe && section.offsetTop + section.offsetHeight > probe) {
        active = section.id;
      }
    });
    navLinks.forEach((link) => {
      const isActive = new URL(link.href).hash === `#${active}`;
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  });

  const background = () =>
    [
      header,
      document.querySelector("main"),
      document.querySelector("footer"),
      document.getElementById("whatsapp-float"),
    ].filter((el): el is HTMLElement => el !== null);
  const setInert = (on: boolean) => {
    background().forEach((el) => {
      el.inert = on;
    });
  };

  const setMenu = (open: boolean) => {
    if (!menu || !toggle) return;
    menu.hidden = !open;
    setInert(open);
    toggle.setAttribute("aria-expanded", String(open));
    document.documentElement.style.overflow = open ? "hidden" : "";
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      close?.focus();
    } else {
      lenis?.start();
      toggle.focus({ preventScroll: true });
    }
  };

  const onToggle = () => setMenu(!menuOpen());
  const onClose = () => setMenu(false);
  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Escape" && menuOpen()) setMenu(false);
  };
  const desktop = window.matchMedia("(min-width: 48rem)");
  const onDesktop = (event: MediaQueryListEvent) => {
    if (event.matches && menuOpen()) setMenu(false);
  };
  desktop.addEventListener("change", onDesktop);
  toggle?.addEventListener("click", onToggle);
  close?.addEventListener("click", onClose);
  document.addEventListener("keydown", onKey);

  // ----- anclas de la misma pagina (header, menu, footer, hero) -----
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href*='#']");
    if (!link || link.target === "_blank") return;
    const url = new URL(link.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    if (menu && menuOpen()) {
      menu.hidden = true;
      setInert(false);
      toggle?.setAttribute("aria-expanded", "false");
      document.documentElement.style.overflow = "";
      getLenis()?.start();
    }
    if (scrollToHash(url.hash)) {
      event.preventDefault();
      event.stopPropagation();
    }
  };
  document.addEventListener("click", onClick, true);

  return () => {
    stopScroll();
    toggle?.removeEventListener("click", onToggle);
    close?.removeEventListener("click", onClose);
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("click", onClick, true);
    desktop.removeEventListener("change", onDesktop);
    document.documentElement.style.overflow = "";
    setInert(false);
  };
}
