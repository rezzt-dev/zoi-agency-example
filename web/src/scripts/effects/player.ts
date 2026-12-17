import { hasFinePointer, noop, prefersReducedMotion, type Cleanup } from "@/lib/motion";

/** duracion ficticia del video (12:48) y tiempo real que tarda en recorrerse */
const VIDEO_SECONDS = 12 * 60 + 48;
const CYCLE_MS = 16_000;

interface Chapter {
  fill: HTMLElement | null;
  start: number;
  end: number;
  label: string;
  line: string;
}

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);
const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");

/**
 * reproductor del hero: la barra recorre los capitulos (solo mientras se ve en pantalla)
 * y el marco se inclina y se ilumina siguiendo al cursor.
 */
export function initPlayer(): Cleanup {
  const player = document.querySelector<HTMLElement>("[data-player]");
  if (!player) return noop;

  const label = player.querySelector<HTMLElement>("[data-player-label]");
  const line = player.querySelector<HTMLElement>("[data-player-line]");
  const time = player.querySelector<HTMLElement>("[data-player-time]");
  const chapters: Chapter[] = [...player.querySelectorAll<HTMLElement>("[data-chapter]")].map(
    (el) => ({
      fill: el.querySelector<HTMLElement>("[data-chapter-fill]"),
      start: Number(el.dataset.start),
      end: Number(el.dataset.end),
      label: el.dataset.label ?? "",
      line: el.dataset.line ?? "",
    }),
  );

  let current = -1;
  const render = (progress: number) => {
    chapters.forEach((chapter, i) => {
      const local = clamp01((progress - chapter.start) / (chapter.end - chapter.start));
      if (chapter.fill) chapter.fill.style.transform = `scaleX(${local})`;
      if (progress >= chapter.start && progress < chapter.end && i !== current) {
        current = i;
        if (label) label.textContent = chapter.label;
        if (line) line.textContent = ` · ${chapter.line}`;
      }
    });
    if (time) {
      const seconds = progress * VIDEO_SECONDS;
      time.textContent = `${pad(seconds / 60)}:${pad(seconds % 60)}`;
    }
  };

  if (prefersReducedMotion()) {
    render(0.12);
    return noop;
  }

  // ----- avance de la barra -----
  let raf = 0;
  let elapsed = 0;
  let last = 0;
  let visible = false;

  const tick = (now: number) => {
    elapsed += Math.min(now - last, 100);
    last = now;
    render((elapsed % CYCLE_MS) / CYCLE_MS);
    raf = requestAnimationFrame(tick);
  };
  const start = () => {
    if (raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible) start();
    else stop();
  });
  observer.observe(player);
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVisibility);

  // ----- inclinacion y luz con el cursor -----
  const tilt = player.querySelector<HTMLElement>("[data-tilt]");
  const glow = player.querySelector<HTMLElement>(".player-glow");
  const onMove = (event: PointerEvent) => {
    const rect = player.getBoundingClientRect();
    const x = clamp01((event.clientX - rect.left) / rect.width);
    const y = clamp01((event.clientY - rect.top) / rect.height);
    tilt?.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
    tilt?.style.setProperty("--rx", `${((0.5 - y) * 5).toFixed(2)}deg`);
    glow?.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    glow?.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    tilt?.style.setProperty("--ry", "0deg");
    tilt?.style.setProperty("--rx", "0deg");
  };
  const fine = hasFinePointer();
  if (fine) {
    player.addEventListener("pointermove", onMove);
    player.addEventListener("pointerleave", onLeave);
  }

  return () => {
    stop();
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    if (fine) {
      player.removeEventListener("pointermove", onMove);
      player.removeEventListener("pointerleave", onLeave);
    }
  };
}
