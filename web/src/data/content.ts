/** textos de la pagina principal (copia de la web original), separados de la maquetacion */

export const hero = {
  kicker: "Zoi Agency",
  /** cada linea se revela por separado; `em` va en cursiva dorada */
  titleLines: [
    { text: "Capta clientes" },
    { text: "con YouTube," },
    { text: "sin publicidad", em: true },
    { text: "y sin depender" },
    { text: "de la suerte." },
  ],
  lede: "Trabajo con coaches, consultores y agencias que quieren un sistema de captación propio, y no otro reel más que nadie recuerda al día siguiente.",
  audience: ["Coaches", "Consultores", "Agencias"],
  secondary: { label: "Ver qué hacemos", href: "#servicios" },
};

/** capitulos del reproductor del hero: el servicio contado como un video */
export const player = {
  title: "Cómo captar clientes con YouTube sin publicidad",
  channel: "Sergio Estellés",
  duration: "12:48",
  chapters: [
    { label: "Estrategia", line: "Tu cliente ideal y tus temas", weight: 3 },
    { label: "Guiones", line: "Una estructura que convierte", weight: 3 },
    { label: "Revisión", line: "Título, miniatura y guion", weight: 2 },
    { label: "Acompañamiento", line: "Tu caso, cada semana", weight: 4 },
  ],
};

export const problem = {
  title: "El problema no es tu contenido",
  before: "Puedes tener la mejor oferta del mercado y aun así no captar nada, porque ",
  highlight: "le hablas a todo el mundo en vez de a tu cliente ideal",
  after: ".",
  closing:
    "YouTube hecho bien no te da más ruido: te da clientes que llegan ya convencidos, buscando lo que tú resuelves.",
  crowdLabel: "Tu cliente ideal",
  crowdCaption: "Un vídeo para todos no le habla a nadie. Uno para tu cliente ideal, sí.",
};

export const offer = {
  title: "Qué hacemos juntos",
  intro:
    "Cuatro partes de un mismo trabajo. Las hacemos en este orden y la última dura todo el proceso.",
  items: [
    {
      label: "Estrategia",
      icon: "lucide:compass",
      strong: "Definimos tu cliente ideal y tus temas",
      text: " a partir de los problemas que de verdad te traen clientes, no de lo que se te ocurre grabar.",
    },
    {
      label: "Guiones",
      icon: "lucide:pen-line",
      strong: "Te doy una estructura que convierte",
      text: " manteniendo tu voz. Nada de leer un guion ajeno frente a la cámara.",
    },
    {
      label: "Revisión",
      icon: "lucide:scan-eye",
      strong: "Reviso cada vídeo antes de publicarlo",
      text: ": título, miniatura y guion, para que cada disparo cuente.",
    },
    {
      label: "Acompañamiento",
      icon: "lucide:handshake",
      strong: "Contacto directo conmigo",
      text: ", no con un equipo de soporte. Vemos tu caso cada semana.",
    },
  ],
};

/** ejemplo ilustrativo de revision (no es un cliente real) */
export const review = {
  title: "Así se ve una revisión",
  text: "Antes de publicar, cada vídeo pasa por mí. Así lo devuelvo: lo que sobra, lo que entra y por qué.",
  note: "Ejemplo ilustrativo",
  rows: [
    {
      field: "Título",
      removed: "Cómo conseguir más clientes",
      added: "Por qué tus sesiones gratis no acaban en clientes",
      comment: "Así lo busca alguien que ya tiene tu problema.",
    },
    {
      field: "Miniatura",
      removed: "Cinco consejos en letra pequeña",
      added: "Tu cara y tres palabras que se lean en el móvil",
      comment: "Se decide en un segundo, en una pantalla pequeña.",
    },
    {
      field: "Guion",
      removed: "Hola a todos, bienvenidos a mi canal…",
      added: "Si haces sesiones gratis y nadie te contrata, mira esto.",
      comment: "El gancho va en los primeros segundos.",
    },
  ],
};

export const proof = {
  title: "Lo que ya ha pasado",
  intro: "Tres casos reales, ordenados por el tiempo que tardó en llegar el resultado.",
  /** aclaracion obligatoria para no inducir a error (ley 3/1991 de competencia desleal) */
  disclaimer:
    "Resultados reales de clientes concretos. Cada negocio parte de una situación distinta, así que no garantizan que vayas a obtener los mismos.",
  events: [
    {
      mark: "Primer vídeo",
      day: 1,
      before: "Un coach de productividad consiguió ",
      strong: "un consultor interesado agendando llamada",
      after: " a raíz del primer vídeo que subimos juntos.",
      figure: { value: "1.º", label: "vídeo publicado" },
    },
    {
      mark: "2 semanas",
      day: 14,
      before: "Una consultoría de Instagram ",
      strong: "cerró 2 clientes nuevos",
      after: " directamente desde el contenido publicado en dos semanas.",
      figure: { value: "2", label: "clientes nuevos" },
    },
    {
      mark: "31 días",
      day: 31,
      before: "Un cliente pasó de una base pequeña a ",
      strong: "268 leads en 31 días",
      after: ", de los que cerró 9 clientes nuevos.",
      figure: { value: "268", label: "leads en 31 días", count: true },
    },
  ],
};

export const cta = {
  title: "¿Encaja contigo?",
  text: "Escríbeme y cuéntame tu caso. Sin compromiso y sin cuestionario: hablamos y vemos si tiene sentido trabajar juntos.",
  chatHint: "Este es el mensaje que se abre en tu WhatsApp. Puedes cambiarlo antes de enviarlo.",
  /** primera capa de informacion de privacidad (rgpd art. 13), junto al punto de contacto */
  privacy:
    "Usaré los datos que me envíes solo para responderte y valorar si trabajamos juntos. Puedes pedirme verlos, corregirlos o borrarlos cuando quieras.",
};

export const footer = {
  tagline: "Sistemas de captación con YouTube para coaches, consultores y agencias.",
  signature: "Zoi Agency · Sergio Estellés",
};
