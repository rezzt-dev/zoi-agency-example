import Lenis from "lenis";
import { prefersReducedMotion } from "@/lib/motion";

let lenis: Lenis | null = null;

/** activa el scroll suave de lenis (se omite si se pide reducir movimiento) */
export function initSmoothScroll(): void {
  if (lenis || prefersReducedMotion()) return;
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
  });
}

export function destroySmoothScroll(): void {
  lenis?.destroy();
  lenis = null;
}

export function getLenis(): Lenis | null {
  return lenis;
}
