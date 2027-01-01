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
    primaryCta: { es: "Cuéntame tu proyecto", en: "Tell me about your project" },
    secondaryCta: { es: "Ver mi trabajo", en: "See my work" },
    /** Background of the hero and of the proposal section */
    sky: "/images/home/sky.webp",
    /** Portrait without background (transparent image) */
    portrait: {
      src: "/images/home/york-hans.webp",
      alt: { es: "York Hans, filmmaker en Barranquilla, con gafas de sol oscuras", en: "York Hans, filmmaker in Barranquilla, in dark sunglasses" },
    },
  },

  /** Availability badge (hero, mobile menu and contact). Set `open: false` to hide it. */
  availability: {
    open: true, // TODO: confirm
    label: { es: "Disponible para nuevos proyectos", en: "Available for new projects" },
  },

  about: {
    /** Lines that appear one by one after the hero */
    roles: [
      { es: "Filmmaker", en: "Filmmaker" },
      { es: "Editor de video", en: "Video editor" },
      { es: "Fotógrafo", en: "Photographer" },
    ],
    /** Photo that opens to the full screen behind "Sobre mí" */
    scene: {
      src: "/images/projects/events/en-vivo-el-vega.webp",
      focus: "60% 60%",
      alt: { es: "Concierto de El Vega visto desde el público, entre dos columnas de chispas", en: "El Vega concert seen from the crowd, between two columns of sparks" },
    },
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

  /** Behind the scenes. The clips are the `making` list of that project in data/projects.ts */
  making: {
    project: "danni-navarro-17-12",
    title: { es: "En rodaje", en: "On set" },
    text: {
      es: "Yo con la cámara, el artista enfrente y su gente alrededor. Así grabamos «17/12», de Danni Navarro, en un solo plano.",
      en: "Me on camera, the artist in front and his people around him. This is how we filmed “17/12” by Danni Navarro, in a single shot.",
    },
    cta: { es: "Ver el videoclip", en: "Watch the music video" },
  },

  /** Two moving rows of stills from real work. `clip` is an optional silent loop of 2–3 s. */
  moments: {
    line: { es: "Cada fotograma tiene algo que decir.", en: "Every frame has something to say." },
    items: [
      { src: "/images/rodaje/equipo.webp", clip: "/videos/rodaje/equipo.mp4", focus: "50% 45%", alt: { es: "York Hans grabando un videoclip de noche", en: "York Hans filming a music video at night" } },
      { src: "/images/projects/events/en-vivo-haffit.webp", focus: "50% 36%", alt: { es: "Concierto de Haffit con luces verdes y naranjas", en: "Haffit concert with green and orange lights" } },
      { src: "/images/home/axia-paciente.webp", clip: "/videos/home/clip-2.mp4", focus: "50% 30%", alt: { es: "Paciente con gafas oscuras conversando durante la consulta", en: "Patient in dark glasses talking during the appointment" } },
      { src: "/images/projects/events/en-vivo-el-vega.webp", focus: "45% 50%", alt: { es: "El Vega en tarima entre chispas", en: "El Vega on stage among sparks" } },
      { src: "/images/projects/events/danni-navarro-luz.webp", focus: "60% 35%", alt: { es: "Danni Navarro acomodándose una pañoleta junto a una luz", en: "Danni Navarro adjusting a bandana next to a light" } },
      { src: "/images/projects/events/dj-en-cabina.webp", focus: "50% 30%", alt: { es: "DJ mezclando bajo luces de colores", en: "DJ mixing under colored lights" } },
      { src: "/images/home/axia-doctor.webp", clip: "/videos/home/clip-1.mp4", focus: "40% 30%", alt: { es: "Odontólogo con bata azul y lupas", en: "Dentist in a blue gown and loupes" } },
      { src: "/images/projects/events/en-vivo-el-vega-02.webp", focus: "50% 50%", alt: { es: "El Vega cantando entre humo y luces moradas", en: "El Vega singing among smoke and purple lights" } },
      { src: "/images/projects/events/danni-navarro-grupo-byn.webp", focus: "47% 50%", alt: { es: "Danni Navarro y su grupo en blanco y negro", en: "Danni Navarro and his crew in black and white" } },
      { src: "/images/home/axia-risa.webp", clip: "/videos/home/clip-3.mp4", focus: "50% 20%", alt: { es: "Paciente riendo en la silla de la consulta", en: "Patient laughing in the dentist chair" } },
    ] as { src: string; clip?: string; focus: string; alt: { es: string; en: string } }[],
  },

  /** The two words around the window that opens before the proposal section, and the photos that flash in it */
  quote: {
    words: { es: ["Tu video", "a tu medida"], en: ["Your video", "your way"] },
    photos: [
      { src: "/images/projects/events/dj-en-cabina.webp", focus: "50% 30%" },
      { src: "/images/home/axia-risa.webp", focus: "50% 15%" },
      { src: "/images/projects/events/danni-navarro-luz.webp", focus: "60% 35%" },
    ],
  },

  servicesLead: {
    es: "Desde Barranquilla hago video para marcas, empresas y proyectos personales: del rodaje a la edición final, pensado para el lugar donde se va a ver.",
    en: "From Barranquilla I make video for brands, companies and personal projects — from the shoot to the final edit, made for wherever it will be seen.",
  },

  contact: {
    headline: { es: ["¿Hablamos de tu", "próximo video?"], en: ["Shall we talk about", "your next video?"] },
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
