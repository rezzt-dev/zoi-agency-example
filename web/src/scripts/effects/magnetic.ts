import { createAnimatable } from "animejs";
import { hasFinePointer, noop, type Cleanup } from "@/lib/motion";

const STRENGTH = 0.2;

/**
 * los elementos con `data-magnetic` se desplazan levemente hacia el cursor.
 */
export function initMagnetic(root: ParentNode = document): Cleanup {
  if (!hasFinePointer()) return noop;

  const cleanups = [...root.querySelectorAll<HTMLElement>("[data-magnetic]")].map((el) => {
    const magnet = createAnimatable(el, { x: 500, y: 500, ease: "out(4)" });

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      magnet.x((event.clientX - (rect.left + rect.width / 2)) * STRENGTH);
      magnet.y((event.clientY - (rect.top + rect.height / 2)) * STRENGTH);
    };
    const onLeave = () => {
      magnet.x(0, 700, "outExpo");
      magnet.y(0, 700, "outExpo");
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      magnet.revert();
    };
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}
