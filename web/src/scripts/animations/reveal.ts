import { animate, splitText, stagger, utils } from "animejs";
import type { Cleanup } from "@/lib/motion";

/**
 * apariciones al hacer scroll.
 *
 *   data-reveal           el bloque sube y aparece
 *   data-reveal="words"   el titular se divide en palabras que suben en cascada
 *
 * el contenido se ve siempre por defecto: solo se prepara (se oculta) lo que aun
 * esta por debajo de la pantalla al cargar, y se anima la primera vez que entra.
 */
export function initReveal(root: ParentNode = document): Cleanup {
  const fold = window.innerHeight * 0.95;
  const pending = [...root.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
    (el) => el.getBoundingClientRect().top > fold,
  );
  if (!pending.length) return () => {};

  const splits: { revert(): unknown }[] = [];
  const play = new Map<Element, () => void>();

  pending.forEach((el) => {
    if (el.dataset.reveal === "words") {
      const split = splitText(el, { words: { wrap: "clip" } });
      splits.push(split);
      utils.set(split.words, { translateY: "105%" });
      play.set(el, () => {
        animate(split.words, {
          translateY: "0%",
          duration: 1100,
          delay: stagger(55),
          ease: "outExpo",
        });
      });
      return;
    }

    utils.set(el, { opacity: 0, translateY: 22 });
    play.set(el, () => {
      animate(el, {
        opacity: 1,
        translateY: 0,
        duration: 1000,
        delay: Number(el.dataset.delay ?? 80),
        ease: "outExpo",
      });
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        play.get(entry.target)?.();
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  pending.forEach((el) => {
    observer.observe(el);
  });

  return () => {
    observer.disconnect();
    splits.forEach((split) => {
      split.revert();
    });
  };
}
