/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  HXNS — central site configuration
 *  Copy for the hero, About and contact, plus contact details.
 *  Projects live in data/projects.ts, services in data/services.ts.
 *  Text is written per language: { es: "Español", en: "English" }
 *  Spanish lives at /   ·   English lives at /en/
 *  Anything marked  TODO  is waiting for your real information.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const person = {
  name: "York Hans",
  age: 21,
  city: "Barranquilla",
  region: "Atlántico",
  country: { es: "Colombia", en: "Colombia" },
  countryCode: "CO",
};

export const site = {
  name: "HXNS",
  concept: { es: "La identidad creativa de York Hans", en: "The creative identity of York Hans" },
  /** Public URL of the deployed site (used for SEO, sitemap and Open Graph) */
  url: "https://hxnss.co",
  title: {
    es: "Filmmaker y editor de video en Barranquilla | York Hans, HXNS",
    en: "Filmmaker & Video Editor in Barranquilla | York Hans, HXNS",
  },
  description: {
    es: "Filmmaker en Barranquilla: videos para empresas y marcas, reels para redes, edición de video y fotografía de conciertos y eventos. Mira el trabajo de York Hans y cuéntame tu proyecto.",
    en: "Filmmaker in Barranquilla, Colombia: videos for companies and brands, reels, video editing, and concert and event photography. See York Hans's work and tell me about your project.",
  },

  /** Google Search Console: paste the code of the "HTML tag" method here to verify the site. Empty = not shown. */
  googleVerification: "",

  hero: {
    /** The one H1 of the home page */
    h1: { es: "Filmmaker y editor de video en Barranquilla", en: "Filmmaker and video editor in Barranquilla" },
    headline: { es: ["Cada fotograma", "tiene algo que decir."], en: ["Every frame has", "something to say."] },
    primaryCta: { es: "Cuéntame tu proyecto", en: "Tell me about your project" },
    secondaryCta: { es: "Ver mi trabajo", en: "See my work" },
    /** Full-screen photos. The first one loads first. focus = the part of the photo that must stay visible. */
    slides: [
      { src: "/images/projects/events/en-vivo-el-vega.webp", focus: "50% 60%", label: { es: "El Vega, en vivo", en: "El Vega, live" } },
      { src: "/images/projects/events/en-vivo-haffit.webp", focus: "50% 36%", label: { es: "Haffit, en vivo", en: "Haffit, live" } },
      { src: "/images/projects/events/dj-en-cabina.webp", focus: "50% 30%", label: { es: "DJ en cabina", en: "DJ in the booth" } },
      { src: "/images/projects/events/en-vivo-el-vega-02.webp", focus: "50% 42%", label: { es: "El Vega, en vivo", en: "El Vega, live" } },
    ],
    /** Seconds each photo stays on screen */
    slideSeconds: 6,
  },

  /** Availability badge (hero, mobile menu and contact). Set `open: false` to hide it. */
  availability: {
    open: true, // TODO: confirm
    label: { es: "Disponible para nuevos proyectos", en: "Available for new projects" },
  },

  about: {
    photos: [
      {
        src: "/images/about/york-hans-02.webp",
        alt: {
          es: "Retrato en blanco y negro de York Hans con gafas de sol oscuras sobre fondo gris",
          en: "Black-and-white portrait of York Hans in dark sunglasses against a grey background",
        },
      },
      {
        src: "/images/about/york-hans-01.webp",
        alt: {
          es: "Retrato en blanco y negro de York Hans con gafas de sol sobre fondo blanco",
          en: "Black-and-white portrait of York Hans in sunglasses against a white background",
        },
      },
    ],
    intro: {
      es: "Soy York Hans, tengo 21 años y estoy construyendo mi camino detrás de una cámara y frente a una línea de tiempo.",
      en: "I'm York Hans. I'm 21, and I'm building my path behind a camera and in front of a timeline.",
    },
    paragraphs: [
      {
        es: "Me interesa todo lo que hace que una imagen se sienta distinta: una historia bien contada, un corte en el momento exacto, una canción, una luz o esos pequeños detalles que casi siempre pasan desapercibidos.",
        en: "I'm drawn to anything that makes an image feel different: a story told well, a cut at the exact moment, a song, a light, or the small details that usually go unnoticed.",
      },
      {
        es: "No tengo todas las respuestas y mi trabajo no está terminado. Espero que nunca lo esté. Lo que ves aquí es lo que hago hoy, y también el punto de partida de todo lo que quiero seguir aprendiendo y creando.",
        en: "I don't have all the answers, and my work isn't finished. I hope it never is. What you see here is what I make today — and the starting point for everything I still want to learn and create.",
      },
      {
        es: "HXNS es la forma en que reúno ese proceso. Trabajo desde Barranquilla, Colombia.",
        en: "HXNS is how I bring that process together. I work from Barranquilla, Colombia.",
      },
    ],
  },

  servicesLead: {
    es: "Desde Barranquilla hago video para marcas, empresas y proyectos personales: del rodaje a la edición final, pensado para el lugar donde se va a ver.",
    en: "From Barranquilla I make video for brands, companies and personal projects — from the shoot to the final edit, made for wherever it will be seen.",
  },

  contact: {
    headline: { es: ["Creemos algo", "que valga la pena ver."], en: ["Let's create something", "worth watching."] },
    text: {
      es: "¿Tienes una idea, una historia o un proyecto en mente? Hablemos.",
      en: "Have an idea, a story or a project in mind? Let's talk.",
    },
    /**
     * Contact form → Resend worker (see worker/README.md).
     * Can be overridden at build time with the CONTACT_ENDPOINT repository variable.
     */
    formEndpoint: "https://hxns-contact.hxnss-info.workers.dev",
    // TODO: fill in your real details. Empty values are hidden on the site.
    email: "",
    /** Digits only, with country code, e.g. "573001234567". Adds WhatsApp buttons across the site. */
    whatsapp: "",
    instagram: "", // e.g. "https://www.instagram.com/yourhandle"
    tiktok: "", // e.g. "https://www.tiktok.com/@yourhandle"
    vimeo: "", // e.g. "https://vimeo.com/yourhandle"
    youtube: "", // e.g. "https://www.youtube.com/@yourhandle"
  },

  nav: [
    { label: { es: "Trabajo", en: "Work" }, href: "#work" },
    { label: { es: "Servicios", en: "Services" }, href: "#services" },
    { label: { es: "Sobre mí", en: "About" }, href: "#about" },
    { label: { es: "Contacto", en: "Contact" }, href: "#contact" },
  ],
};
