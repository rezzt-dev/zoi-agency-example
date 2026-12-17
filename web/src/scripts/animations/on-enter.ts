import { onScroll } from "animejs";

interface Playable {
  play(): unknown;
}

/**
 * reproduce una animacion la primera vez que `target` entra en pantalla y la deja terminar.
 * (con `autoplay: onScroll()` anime.js la pausa al salir de pantalla, y con un scroll
 * rapido los elementos se quedarian a medio animar)
 */
export function playOnEnter(target: Element, animation: Playable): void {
  onScroll({
    target,
    repeat: false,
    onEnter: () => {
      animation.play();
    },
  });
}
