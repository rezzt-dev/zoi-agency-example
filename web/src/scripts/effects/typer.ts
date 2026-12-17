import { noop, type Cleanup } from "@/lib/motion";

const CHAR_MS = 32;

/**
 * escribe letra a letra el mensaje de la burbuja de chat cuando entra en pantalla.
 * el html ya trae el texto completo (y una copia para lectores de pantalla).
 */
export function initTyper(): Cleanup {
  const bubble = document.querySelector<HTMLElement>("[data-typer]");
  const text = bubble?.querySelector<HTMLElement>("[data-typer-text]");
  const caret = bubble?.querySelector<HTMLElement>("[data-typer-caret]");
  if (!bubble || !text) return noop;

  const full = text.textContent ?? "";
  text.textContent = "";
  if (caret) caret.hidden = false;

  let timer = 0;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      let i = 0;
      const tick = () => {
        i += 1;
        text.textContent = full.slice(0, i);
        if (i < full.length) {
          // pausa algo mas larga tras las comas, como al escribir de verdad
          timer = window.setTimeout(tick, full[i - 1] === "," ? CHAR_MS * 8 : CHAR_MS);
        } else if (caret) {
          timer = window.setTimeout(() => (caret.hidden = true), 1400);
        }
      };
      timer = window.setTimeout(tick, 500);
    },
    { threshold: 0.6 },
  );
  observer.observe(bubble);

  return () => {
    observer.disconnect();
    window.clearTimeout(timer);
    text.textContent = full;
  };
}
