import { createScope, type Scope } from "animejs";
import { prefersReducedMotion, type Cleanup } from "@/lib/motion";
import { initCounters } from "./animations/counter";
import { initReveal } from "./animations/reveal";
import { initHeader } from "./effects/header";
import { initMagnetic } from "./effects/magnetic";
import { initEnterClass } from "./effects/on-enter-class";
import { initPlayer } from "./effects/player";
import { initSteps } from "./effects/steps";
import { initTyper } from "./effects/typer";
import { initWhatsappFloat } from "./effects/whatsapp-float";
import { destroySmoothScroll, initSmoothScroll } from "./smooth-scroll";

/**
 * punto de entrada del cliente. compatible con las view transitions de astro:
 * se inicializa en cada `astro:page-load` y se limpia antes de cada cambio de pagina.
 */
let scope: Scope | null = null;
let cleanups: Cleanup[] = [];

function init(): void {
  initSmoothScroll();
  // estado, navegacion y efectos ligados al scroll: siempre, tambien con movimiento reducido
  cleanups.push(initHeader(), initWhatsappFloat(), initEnterClass(), initSteps(), initPlayer());

  if (prefersReducedMotion()) return;

  scope = createScope({ root: document.body }).add(() => {
    initCounters();
    cleanups.push(initReveal(), initMagnetic(), initTyper());
  });
}

function cleanup(): void {
  cleanups.forEach((fn) => {
    fn();
  });
  cleanups = [];
  scope?.revert();
  scope = null;
  destroySmoothScroll();
}

document.addEventListener("astro:page-load", init);
document.addEventListener("astro:before-swap", cleanup);
