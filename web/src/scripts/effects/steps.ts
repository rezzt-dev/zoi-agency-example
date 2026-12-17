import { noop, onScrollFrame, type Cleanup } from "@/lib/motion";

/**
 * "que hacemos juntos": la linea que une los pasos se rellena con el scroll
 * y el paso que cruza el centro de la pantalla queda marcado como activo.
 */
export function initSteps(): Cleanup {
  const list = document.querySelector<HTMLElement>("[data-steps]");
  if (!list) return noop;
  const steps = [...list.querySelectorAll<HTMLElement>("[data-step]")];

  list.style.setProperty("--progress", "0");
  return onScrollFrame(() => {
    const rect = list.getBoundingClientRect();
    const focus = window.innerHeight * 0.55;
    const progress = Math.min(Math.max((focus - rect.top) / rect.height, 0), 1);
    list.style.setProperty("--progress", progress.toFixed(4));

    steps.forEach((step) => {
      const box = step.getBoundingClientRect();
      step.toggleAttribute("data-active", box.top < focus);
    });
  });
}
