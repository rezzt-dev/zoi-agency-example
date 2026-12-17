import { animate } from "animejs";
import { playOnEnter } from "./on-enter";

/**
 * cuenta de 0 al valor final cuando el numero entra en pantalla.
 * el html ya trae el valor final, asi que sin js se ve la cifra correcta.
 *
 * uso en el html: <span data-counter="268">268</span>
 */
export function initCounters(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>("[data-counter]").forEach((el) => {
    const target = Number(el.dataset.counter);
    if (!Number.isFinite(target)) return;
    // si ya esta a la vista o se ha pasado de largo, se deja la cifra final
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const state = { value: 0 };
    el.textContent = "0";
    playOnEnter(
      el,
      animate(state, {
        value: target,
        duration: 2000,
        ease: "outExpo",
        onUpdate: () => {
          el.textContent = String(Math.round(state.value));
        },
        autoplay: false,
      }),
    );
  });
}
