/** funcion que deshace lo que hizo un efecto (listeners, observers…) */
export type Cleanup = () => void;

export const noop: Cleanup = () => {};

/** true si el usuario ha pedido reducir el movimiento en su sistema */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** true si hay un puntero preciso (raton o trackpad), no una pantalla tactil */
export function hasFinePointer(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/** ejecuta `callback` como mucho una vez por frame mientras se hace scroll */
export function onScrollFrame(callback: () => void): Cleanup {
  let ticking = false;
  const handler = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      callback();
      ticking = false;
    });
  };
  callback();
  window.addEventListener("scroll", handler, { passive: true });
  return () => window.removeEventListener("scroll", handler);
}
