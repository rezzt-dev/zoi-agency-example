import { siteConfig } from "@/config/site";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  icon?: string;
}

export const mainNav: NavItem[] = [
  { label: "El problema", href: "/#problema" },
  { label: "Qué hacemos", href: "/#servicios" },
  { label: "Revisión", href: "/#revision" },
  { label: "Resultados", href: "/#resultados" },
];

export const contactLinks: NavItem[] = [
  {
    label: "WhatsApp",
    href: siteConfig.contact.whatsapp,
    external: true,
    icon: "simple-icons:whatsapp",
  },
  {
    label: "Formulario de contacto",
    href: siteConfig.contact.page,
    external: true,
    icon: "lucide:mail",
  },
];

export const socialLinks: NavItem[] = [
  {
    label: "YouTube",
    href: siteConfig.social.youtube,
    external: true,
    icon: "simple-icons:youtube",
  },
  {
    label: "Instagram",
    href: siteConfig.social.instagram,
    external: true,
    icon: "simple-icons:instagram",
  },
];

/** textos legales obligatorios: deben estar enlazados desde todas las paginas (lssi-ce art. 10) */
export const legalLinks: NavItem[] = [
  { label: "Aviso legal", href: "/aviso-legal" },
  { label: "Política de privacidad", href: "/privacidad" },
  { label: "Política de cookies", href: "/cookies" },
  { label: "Condiciones de contratación", href: "/condiciones" },
];
