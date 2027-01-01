/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  HXNS — PROJECTS
 *  The only file to edit when you add, change or remove work.
 *
 *  Add a project:
 *   1. Put the files in /public (or run `npm run media -- <file> <category> <id>`):
 *        public/videos/<category>/<id>.mp4            ← the video
 *        public/videos/<category>/<id>-preview.mp4    ← optional 3–6 s muted loop
 *        public/images/projects/<category>/<id>.webp  ← cover / poster
 *   2. Copy one of the entries below, change the fields and save.
 *   3. Commit and push → the site updates itself.
 *
 *  Text can be one string (same in both languages) or { es: "…", en: "…" }.
 *  Leave out any field you don't have yet — it simply won't be shown.
 *  Categories: "vertical" | "horizontal" | "brands" | "events"
 *  A category only appears on the page once it has at least one project.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "danni-navarro-17-12",
    title: "17/12, Danni Navarro",
    category: "horizontal",
    tag: { es: "Videoclip one shot", en: "One-shot music video" },
    role: { es: "Realización y producción", en: "Direction and production" },
    description: {
      es: "Videoclip de «17/12», de Danni Navarro, grabado en un solo plano. Publicado en el canal de La Sociedad Anónima.",
      en: "Music video for “17/12” by Danni Navarro, filmed in a single shot. Released on La Sociedad Anónima's channel.",
    },
    mediaType: "video",
    // Plays from YouTube: nothing to upload, and the views count there
    media: "youtube:bMa95F_nmc8",
    thumbnail: "/images/projects/horizontal/danni-navarro-17-12.webp",
    making: [
      { src: "/images/rodaje/camara.webp", clip: "/videos/rodaje/camara.mp4", alt: { es: "York Hans de espaldas grabando al artista con una luz a un lado, de noche", en: "York Hans from behind filming the artist with a light to one side, at night" } },
      { src: "/images/rodaje/york.webp", clip: "/videos/rodaje/york.mp4", alt: { es: "York Hans con gorra clara durante la noche de rodaje", en: "York Hans in a light cap on the night of the shoot" } },
      { src: "/images/rodaje/equipo.webp", clip: "/videos/rodaje/equipo.mp4", alt: { es: "York Hans grabando al artista rodeado de su grupo", en: "York Hans filming the artist surrounded by his crew" } },
      { src: "/images/rodaje/ciudad.webp", clip: "/videos/rodaje/ciudad.mp4", alt: { es: "York Hans grabando al artista con las luces de la ciudad al fondo", en: "York Hans filming the artist with the city lights behind" } },
      { src: "/images/rodaje/luz.webp", clip: "/videos/rodaje/luz.mp4", alt: { es: "El artista canta frente a la cámara junto a una luz de estudio", en: "The artist performs to camera next to a studio light" } },
    ],
    published: "2026-12-17",
    year: "2026",
    aspect: "16:9",
    alt: {
      es: "Mano tatuada con el número 12-25 en una calle de noche, fotograma del videoclip 17/12",
      en: "Hand tattooed with the number 12-25 on a street at night, still from the 17/12 music video",
    },
  },
  {
    id: "axia-odontologia",
    title: "Axia Odontología",
    category: "brands",
    client: "Axia Odontología",
    tag: { es: "Video de marca para redes", en: "Brand video for social media" },
    // TODO: add the year, your role and a short description when you want them shown
    // year: "2026",
    // role: { es: "Rodaje y edición", en: "Shooting & edit" },
    quote: {
      es: "Del primer saludo a la última sonrisa: así se siente una cita en Axia.",
      en: "From the first handshake to the last smile: this is what a visit to Axia feels like.",
    },
    description: {
      es: "Contenido vertical para las redes de Axia Odontología. El paciente llega, se sienta y el procedimiento avanza en planos cerrados y ritmo ágil, hasta terminar riendo junto al doctor frente al logo de la clínica.",
      en: "Vertical social content for Axia Odontología. The patient arrives, takes the chair and the procedure moves forward in close shots and a quick pace, ending with a laugh next to the doctor in front of the clinic logo.",
    },
    mediaType: "video",
    media: "/videos/brands/axia-odontologia.mp4",
    thumbnail: "/images/projects/brands/axia-odontologia.webp",
    preview: "/videos/brands/axia-odontologia-preview.mp4",
    published: "2026-11-03",
    duration: "PT1M17S",
    aspect: "9:16",
    featured: true,
    alt: {
      es: "Odontólogo con lupas y careta trabajando en una consulta de Axia Odontología",
      en: "Dentist wearing loupes and a face shield at work in an Axia Odontología clinic",
    },
  },
  {
    id: "danni-navarro-fotos",
    title: { es: "Danni Navarro y su gente", en: "Danni Navarro and crew" },
    category: "events",
    tag: { es: "Fotografía de artista", en: "Artist photography" },
    year: "2026",
    description: {
      es: "Fotos de la noche en que grabamos el videoclip «17/12»: el artista junto a la luz del rodaje y su grupo, a color y en blanco y negro.",
      en: "Photos from the night we filmed the “17/12” music video: the artist next to the set light and his crew, in color and in black and white.",
    },
    mediaType: "image",
    media: "/images/projects/events/danni-navarro-luz.webp",
    thumbnail: "/images/projects/events/danni-navarro-luz.webp",
    gallery: ["/images/projects/events/danni-navarro-grupo.webp", "/images/projects/events/danni-navarro-grupo-byn.webp"],
    aspect: "4:5",
    alt: {
      es: "Danni Navarro se acomoda una pañoleta sobre la cabeza, de noche, con un tubo de luz blanca detrás",
      en: "Danni Navarro adjusting a bandana over his head at night, with a white light tube behind him",
    },
    galleryAlt: [
      { es: "Danni Navarro con cinco amigos vestidos de negro mirando a la cámara, de noche y con flash", en: "Danni Navarro and five friends dressed in black looking at the camera, at night with flash" },
      { es: "Retrato de grupo en blanco y negro: Danni Navarro al centro con la mano tatuada hacia la cámara", en: "Black-and-white group portrait: Danni Navarro in the middle, tattooed hand towards the camera" },
    ],
  },
  {
    id: "dj-en-cabina",
    title: { es: "DJ en cabina", en: "DJ in the booth" },
    category: "events",
    tag: { es: "Fotografía", en: "Photography" },
    // TODO: add the event, artist or year if you want them shown
    quote: {
      es: "La música no se ve. Pero se nota en las manos, en la luz y en la concentración.",
      en: "You can't see music. But you can see it in the hands, the light and the focus.",
    },
    description: {
      es: "Retrato en cabina bajo luces de escenario: el controlador, las manos y un DJ metido en su set. La misma mirada de los videos, en un solo fotograma.",
      en: "A booth portrait under stage lights: the decks, the hands and a DJ locked into the set. The same eye as the videos, in a single frame.",
    },
    mediaType: "image",
    media: "/images/projects/events/dj-en-cabina.webp",
    thumbnail: "/images/projects/events/dj-en-cabina.webp",
    aspect: "3:4",
    alt: {
      es: "DJ con gorra y gafas oscuras mezclando en un controlador Denon bajo luces de escenario verdes y amarillas",
      en: "DJ in a cap and dark glasses mixing on a Denon controller under green and yellow stage lights",
    },
  },
  {
    id: "en-vivo",
    title: { es: "En vivo", en: "Live" },
    category: "events",
    tag: { es: "Fotografía de conciertos", en: "Concert photography" },
    // TODO: add the events, cities or years if you want them shown
    quote: {
      es: "Desde el público, con la cámara arriba: lo que se vive en un show también se puede guardar en una foto.",
      en: "From the crowd, camera up: what you feel at a show can also live in a photo.",
    },
    description: {
      es: "Fotografía de conciertos: luces, humo, chispas y miles de pantallas encendidas. El Vega y Haffit en tarima.",
      en: "Concert photography: lights, smoke, sparks and thousands of phone screens lit up. El Vega and Haffit on stage.",
    },
    mediaType: "image",
    media: "/images/projects/events/en-vivo-el-vega.webp",
    gallery: ["/images/projects/events/en-vivo-haffit.webp", "/images/projects/events/en-vivo-el-vega-02.webp"],
    thumbnail: "/images/projects/events/en-vivo-el-vega.webp",
    aspect: "5:4",
    featured: true,
    alt: {
      es: "El Vega cantando agachado en tarima entre dos columnas de chispas, con luces azules y el público en primer plano",
      en: "El Vega singing crouched on stage between two columns of sparks, blue lights above and the crowd in the foreground",
    },
    galleryAlt: [
      {
        es: "Concierto de Haffit visto desde lo alto: tarima con luces verdes y naranjas, pantalla gigante con un personaje animado y un público enorme con celulares encendidos",
        en: "Haffit concert seen from above: stage with green and orange lights, a giant screen with an animated character and a huge crowd holding up lit phones",
      },
      {
        es: "El Vega cantando con el micrófono en alto entre humo y luces moradas",
        en: "El Vega singing with the mic raised among smoke and purple lights",
      },
    ],
  },
];
