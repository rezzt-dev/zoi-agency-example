import { noop, type Cleanup } from "@/lib/motion";

/** muestra el boton flotante de whatsapp cuando no hay otro boton de contacto a la vista */
export function initWhatsappFloat(): Cleanup {
  const button = document.getElementById("whatsapp-float");
  const hero = document.getElementById("hero");
  const contact = document.getElementById("contacto");
  if (!button || !hero) {
    button?.removeAttribute("data-visible");
    return noop;
  }

  const visible = new Map<Element, boolean>();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => visible.set(entry.target, entry.isIntersecting));
    const anyCtaVisible = [...visible.values()].some(Boolean);
    button.toggleAttribute("data-visible", !anyCtaVisible);
  });

  observer.observe(hero);
  if (contact) observer.observe(contact);
  return () => observer.disconnect();
}
