const whatsappNumber = "34697377586";
export const whatsappMessage = "Hola Sergio, he visto tu contenido y quiero contarte mi caso";

export const siteConfig = {
  name: "Zoi Agency",
  shortName: "Zoi",
  title: "Zoi Agency | Capta clientes con YouTube sin publicidad",
  description:
    "Trabajo con coaches, consultores y agencias que quieren un sistema de captación propio con YouTube: estrategia, guiones, revisión y acompañamiento directo.",
  locale: "es_ES",
  lang: "es",
  author: "Sergio Estellés",
  whatsappMessage,
  handle: "SestikYT",
  themeColor: "#0b0b0c",
  ogImage: "/og-image.png",
  contact: {
    whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
    page: "https://sestikkt.systeme.io/sestikyt/contact",
  },
  social: {
    youtube: "https://www.youtube.com/@SestikYT",
    instagram: "https://www.instagram.com/sestikk/",
  },
} as const;

export type SiteConfig = typeof siteConfig;
