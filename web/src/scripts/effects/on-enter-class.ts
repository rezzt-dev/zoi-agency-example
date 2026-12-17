import type { Cleanup } from "@/lib/motion";

/**
 * añade la clase `is-in` a los elementos con `data-enter` la primera vez que
 * entran en pantalla. las transiciones viven en el css de cada componente;
 * sin js el componente ya se ve en su estado final.
 */
export function initEnterClass(root: ParentNode = document): Cleanup {
  const targets = [...root.querySelectorAll<HTMLElement>("[data-enter]")];
  if (!targets.length) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.3, rootMargin: "0px 0px -8% 0px" },
  );

  targets.forEach((target) => {
    observer.observe(target);
  });
  return () => observer.disconnect();
}
