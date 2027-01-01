/**
 * HXNS — SERVICES
 * Each service has its own page (/servicios/<slug>/ and /en/services/<slug>/) so that people
 * searching for that service can land on it. Write for the client first; keep every claim true.
 */
import type { Service } from "@/lib/types";

export const services: Service[] = [
  {
    id: "filmmaker",
    slug: { es: "filmmaker-barranquilla", en: "filmmaker-barranquilla" },
    title: { es: "Filmmaking y videografía", en: "Filmmaking & videography" },
    short: { es: "Filmmaking", en: "Filmmaking" },
    cover: { src: "/images/rodaje/camara.webp", focus: "50% 45%" },
    description: {
      es: "Rodaje para marcas, empresas y proyectos personales: encuadre, luz y movimiento al servicio de la historia.",
      en: "Shooting for brands, companies and personal projects: framing, light and movement in service of the story.",
    },
    seoTitle: { es: "Filmmaker y videógrafo en Barranquilla | HXNS", en: "Filmmaker & Videographer in Barranquilla | HXNS" },
    seoDescription: {
      es: "¿Buscas un filmmaker en Barranquilla? York Hans graba videos para marcas, empresas, artistas y proyectos personales, del rodaje a la edición. Cuéntame tu proyecto.",
      en: "Looking for a filmmaker in Barranquilla, Colombia? York Hans shoots video for brands, companies, artists and personal projects, from the shoot to the edit.",
    },
    h1: { es: "Filmmaker y videógrafo en Barranquilla", en: "Filmmaker and videographer in Barranquilla" },
    lead: {
      es: "Grabo tu historia con intención: qué se muestra, desde dónde y con qué luz. Tú pones la idea o el problema; yo lo convierto en imágenes que se entienden y se recuerdan.",
      en: "I shoot your story with intention: what we show, from where and in what light. You bring the idea or the problem; I turn it into images people understand and remember.",
    },
    includes: [
      { title: { es: "Idea y guion visual", en: "Idea and visual plan" }, text: { es: "Definimos qué quieres contar, a quién y qué planos hacen falta antes de grabar.", en: "We define what you want to say, to whom, and which shots we need before filming." } },
      { title: { es: "Rodaje", en: "The shoot" }, text: { es: "Encuadre, luz y movimiento pensados para la historia, en tu negocio, en exteriores o en un evento.", en: "Framing, light and movement built around the story, at your business, outdoors or at an event." } },
      { title: { es: "Edición final", en: "Final edit" }, text: { es: "Corte, ritmo, sonido y color. La misma persona que graba es la que edita.", en: "Cut, pace, sound and color. The person who shoots is the person who edits." } },
      { title: { es: "Formato según el destino", en: "Format for where it lives" }, text: { es: "Vertical para redes u horizontal para web y presentaciones, decidido desde el rodaje.", en: "Vertical for social or horizontal for web and presentations, decided before the shoot." } },
    ],
    faqs: [
      { q: { es: "¿Cuánto cuesta contratar un filmmaker en Barranquilla?", en: "How much does it cost to hire a filmmaker in Barranquilla?" }, a: { es: "Depende de la duración del rodaje, las locaciones, la cantidad de piezas y la edición. Cuéntame qué necesitas en el formulario y te respondo con una propuesta para tu caso.", en: "It depends on the length of the shoot, the locations, the number of pieces and the edit. Tell me what you need in the form and I'll reply with a proposal for your case." } },
      { q: { es: "¿Qué hace un filmmaker y en qué se diferencia de un videógrafo?", en: "What's the difference between a filmmaker and a videographer?" }, a: { es: "El videógrafo registra lo que pasa. El filmmaker, además, piensa la historia: qué se cuenta, cómo se ilumina, cómo se mueve la cámara y cómo se edita. En la práctica, muchas personas buscan lo mismo con las dos palabras.", en: "A videographer records what happens. A filmmaker also shapes the story: what is told, how it is lit, how the camera moves and how it is edited. In practice, many people use both words for the same service." } },
      { q: { es: "¿Puedo escribirte si todavía no tengo clara la idea?", en: "Can I write if my idea isn't clear yet?" }, a: { es: "Sí. Con saber qué quieres lograr y dónde se va a publicar ya podemos empezar a darle forma.", en: "Yes. Knowing what you want to achieve and where it will be published is enough to start shaping it." } },
    ],
    projects: ["danni-navarro-17-12", "axia-odontologia", "en-vivo"],
    categories: ["horizontal"],
    formType: 5,
  },
  {
    id: "edicion",
    slug: { es: "edicion-de-video", en: "video-editing" },
    title: { es: "Edición de video y postproducción", en: "Video editing & post-production" },
    short: { es: "Edición", en: "Editing" },
    cover: { src: "/images/home/edicion.webp", focus: "50% 50%" },
    description: {
      es: "Estructura, ritmo, sonido y color. Del material en bruto a una pieza que se sostiene de principio a fin.",
      en: "Structure, pacing, sound and color. From raw footage to a piece that holds from start to finish.",
    },
    seoTitle: { es: "Edición de video en Barranquilla | Editor de video HXNS", en: "Video Editing in Barranquilla | HXNS Video Editor" },
    seoDescription: {
      es: "Editor de video en Barranquilla: corte, ritmo, sonido y color para reels, videos de marca y proyectos personales. Envíame tu material y cuéntame qué necesitas.",
      en: "Video editor in Barranquilla, Colombia: cut, pacing, sound and color for reels, brand videos and personal projects. Send your footage and tell me what you need.",
    },
    h1: { es: "Edición de video y postproducción en Barranquilla", en: "Video editing and post-production in Barranquilla" },
    lead: {
      es: "¿Ya tienes el material grabado? Lo ordeno, encuentro el ritmo y lo dejo listo para publicar. Una buena edición decide qué se queda, qué sobra y en qué momento exacto cortar.",
      en: "Already have the footage? I organize it, find the rhythm and get it ready to publish. A good edit decides what stays, what goes and the exact moment to cut.",
    },
    includes: [
      { title: { es: "Selección y estructura", en: "Selection and structure" }, text: { es: "Reviso el material y armo un orden que se entienda y mantenga la atención.", en: "I go through the footage and build an order that makes sense and holds attention." } },
      { title: { es: "Corte y ritmo", en: "Cut and pace" }, text: { es: "Cada plano dura lo que tiene que durar, con la música y la acción.", en: "Every shot lasts as long as it should, working with music and action." } },
      { title: { es: "Sonido", en: "Sound" }, text: { es: "Música, ambiente y niveles equilibrados para que se escuche bien en el celular.", en: "Music, ambience and balanced levels so it sounds right on a phone." } },
      { title: { es: "Color", en: "Color" }, text: { es: "Corrección y tono coherentes entre planos y con tu marca.", en: "Correction and a consistent look across shots and with your brand." } },
    ],
    faqs: [
      { q: { es: "¿Puedes editar videos que grabé con mi celular?", en: "Can you edit videos I shot on my phone?" }, a: { es: "Sí. Envíame los archivos originales, sin pasar por WhatsApp, para que no pierdan calidad.", en: "Yes. Send me the original files rather than through WhatsApp so they don't lose quality." } },
      { q: { es: "¿Trabajas la edición a distancia?", en: "Can we work on an edit remotely?" }, a: { es: "Sí. La edición se puede hacer completamente en línea: compartes el material por la nube y revisas los avances desde donde estés.", en: "Yes. Editing can be done entirely online: share the footage through the cloud and review progress from wherever you are." } },
      { q: { es: "¿Qué debo enviar para pedir una propuesta?", en: "What should I send to get a proposal?" }, a: { es: "Cuánto material tienes, cuánto debe durar el video final, dónde se va a publicar y una o dos referencias que te gusten.", en: "How much footage you have, how long the final video should be, where it will be published and one or two references you like." } },
    ],
    projects: ["axia-odontologia"],
    categories: ["vertical", "horizontal"],
    formType: 3,
  },
  {
    id: "reels",
    slug: { es: "reels-y-contenido-para-redes", en: "reels-social-media-content" },
    title: { es: "Reels y contenido para redes", en: "Reels & social media content" },
    short: { es: "Reels", en: "Reels" },
    cover: { src: "/images/home/axia-risa.webp", focus: "50% 12%" },
    description: {
      es: "Videos verticales para Instagram, TikTok y Shorts, hechos para marcas y negocios que quieren comunicar con su propio estilo.",
      en: "Vertical videos for Instagram, TikTok and Shorts, made for brands and businesses that want to speak in their own style.",
    },
    seoTitle: { es: "Reels y videos para redes en Barranquilla | HXNS", en: "Reels & Social Media Video in Barranquilla | HXNS" },
    seoDescription: {
      es: "Creación de reels, TikToks y contenido vertical para marcas y negocios en Barranquilla. Grabación y edición con ritmo y estilo propio. Mira el trabajo y escríbeme.",
      en: "Reels, TikToks and vertical content for brands and businesses in Barranquilla, Colombia. Filming and editing with pace and a style of your own.",
    },
    h1: { es: "Reels y contenido para redes en Barranquilla", en: "Reels and social media content in Barranquilla" },
    lead: {
      es: "Contenido vertical para Instagram, TikTok y Shorts que se parece a tu marca y no a una plantilla. Pensado para el celular desde el primer plano.",
      en: "Vertical content for Instagram, TikTok and Shorts that looks like your brand and not like a template. Made for the phone from the very first shot.",
    },
    includes: [
      { title: { es: "Un inicio que detiene", en: "An opening that stops the scroll" }, text: { es: "Los primeros segundos deciden si alguien se queda. Los planeamos antes de grabar.", en: "The first seconds decide whether someone stays. We plan them before filming." } },
      { title: { es: "Grabación en vertical", en: "Shot vertically" }, text: { es: "Encuadres hechos para 9:16, no recortes de un video horizontal.", en: "Framing made for 9:16, not crops from a horizontal video." } },
      { title: { es: "Edición con ritmo", en: "Paced editing" }, text: { es: "Cortes ágiles, música y detalles que mantienen la atención.", en: "Agile cuts, music and details that hold attention." } },
      { title: { es: "Listo para publicar", en: "Ready to publish" }, text: { es: "Archivo en el formato de la red donde lo vas a subir.", en: "A file in the format of the platform where you'll post it." } },
    ],
    faqs: [
      { q: { es: "¿Haces reels para negocios pequeños?", en: "Do you make reels for small businesses?" }, a: { es: "Sí. Consultorios, restaurantes, tiendas, marcas personales: lo importante es tener algo claro que mostrar.", en: "Yes. Clinics, restaurants, shops, personal brands: what matters is having something clear to show." } },
      { q: { es: "¿Se pueden grabar varios reels el mismo día?", en: "Can we shoot several reels in one day?" }, a: { es: "Sí, si se planean juntos. Dime cuántas piezas necesitas y organizamos el rodaje para aprovechar la jornada.", en: "Yes, if we plan them together. Tell me how many pieces you need and we'll organize the shoot to make the most of the day." } },
      { q: { es: "¿El mismo video sirve para Instagram y TikTok?", en: "Does the same video work for Instagram and TikTok?" }, a: { es: "Sí. El formato vertical 9:16 funciona en Instagram Reels, TikTok y YouTube Shorts.", en: "Yes. The vertical 9:16 format works on Instagram Reels, TikTok and YouTube Shorts." } },
    ],
    projects: ["axia-odontologia"],
    categories: ["vertical"],
    formType: 0,
  },
  {
    id: "empresas",
    slug: { es: "videos-para-empresas", en: "corporate-brand-videos" },
    title: { es: "Videos para empresas y marcas", en: "Videos for companies & brands" },
    short: { es: "Empresas", en: "Companies" },
    cover: { src: "/images/home/axia-equipo.webp", focus: "50% 30%" },
    description: {
      es: "Contenido de marca, videos comerciales y corporativos que presentan un negocio con claridad y personalidad.",
      en: "Brand content, commercial and corporate videos that present a business with clarity and personality.",
    },
    seoTitle: { es: "Videos para empresas en Barranquilla | HXNS", en: "Corporate & Brand Videos in Barranquilla | HXNS" },
    seoDescription: {
      es: "Videos corporativos, comerciales y contenido de marca para empresas en Barranquilla. Muestra tu negocio con claridad y personalidad. Pide tu propuesta.",
      en: "Corporate, commercial and brand videos for companies in Barranquilla, Colombia. Show your business with clarity and personality. Ask for a proposal.",
    },
    h1: { es: "Videos para empresas y marcas en Barranquilla", en: "Videos for companies and brands in Barranquilla" },
    lead: {
      es: "Un buen video le muestra a tu cliente cómo es trabajar contigo antes de que te escriba. Hago videos corporativos, comerciales y contenido de marca que presentan tu negocio tal como es, en su mejor versión.",
      en: "A good video shows your clients what it's like to work with you before they write. I make corporate, commercial and brand videos that present your business as it is, at its best.",
    },
    includes: [
      { title: { es: "Video institucional", en: "Company video" }, text: { es: "Quiénes son, qué hacen y por qué elegirlos, para tu web o presentaciones.", en: "Who you are, what you do and why choose you, for your website or presentations." } },
      { title: { es: "Video comercial", en: "Commercial" }, text: { es: "Una pieza corta con un mensaje claro para presentar un producto o servicio.", en: "A short piece with one clear message to present a product or service." } },
      { title: { es: "Contenido de marca", en: "Brand content" }, text: { es: "Tu equipo, tu espacio y tu proceso contados con naturalidad.", en: "Your team, your space and your process, told naturally." } },
      { title: { es: "Versiones para redes", en: "Versions for social" }, text: { es: "Planeamos desde el rodaje los cortes verticales que vas a necesitar.", en: "We plan the vertical cuts you'll need from the shoot itself." } },
    ],
    faqs: [
      { q: { es: "¿Cuánto cuesta un video corporativo en Barranquilla?", en: "How much does a corporate video cost in Barranquilla?" }, a: { es: "Depende de los días de rodaje, las locaciones y la cantidad de versiones finales. Escríbeme con esos datos, aunque sean aproximados, y te paso una propuesta.", en: "It depends on shooting days, locations and the number of final versions. Write to me with those details, even roughly, and I'll send you a proposal." } },
      { q: { es: "¿Grabas en las instalaciones de la empresa?", en: "Do you film at the company's premises?" }, a: { es: "Sí. Casi siempre es lo mejor: tu espacio y tu equipo dicen más que un set.", en: "Yes. It's almost always the best choice: your space and your team say more than a set." } },
      { q: { es: "¿Qué necesita preparar mi empresa?", en: "What does my company need to prepare?" }, a: { es: "Un objetivo claro, una persona de contacto y los permisos de quienes aparezcan en cámara. Lo demás lo planeamos juntos.", en: "A clear goal, one contact person and permission from the people on camera. We plan the rest together." } },
    ],
    projects: ["axia-odontologia"],
    categories: ["brands"],
    formType: 1,
  },
  {
    id: "fotografia",
    slug: { es: "fotografia-de-eventos-y-conciertos", en: "event-concert-photography" },
    title: { es: "Fotografía", en: "Photography" },
    short: { es: "Fotografía", en: "Photography" },
    cover: { src: "/images/projects/events/danni-navarro-luz.webp", focus: "55% 32%" },
    description: {
      es: "Retrato y fotografía para contenido visual de marcas, artistas y proyectos.",
      en: "Portrait and photography for the visual content of brands, artists and projects.",
    },
    seoTitle: { es: "Fotógrafo de eventos y conciertos en Barranquilla | HXNS", en: "Event & Concert Photographer in Barranquilla | HXNS" },
    seoDescription: {
      es: "Fotografía de conciertos, eventos, artistas y marcas en Barranquilla. Luces, energía y retratos con mirada de cine. Mira las fotos y cuéntame de tu evento.",
      en: "Concert, event, artist and brand photography in Barranquilla, Colombia. Light, energy and portraits with a filmmaker's eye. See the photos and tell me about your event.",
    },
    h1: { es: "Fotografía de eventos, conciertos y artistas en Barranquilla", en: "Event, concert and artist photography in Barranquilla" },
    lead: {
      es: "Lo que se vive en un show dura segundos. Mi trabajo es estar en el lugar correcto cuando pasa: la luz, el gesto, el público entero con las manos arriba.",
      en: "What you feel at a show lasts seconds. My job is to be in the right place when it happens: the light, the gesture, the whole crowd with their hands up.",
    },
    includes: [
      { title: { es: "Conciertos y artistas", en: "Concerts and artists" }, text: { es: "Tarima, público y ambiente, con las luces reales del show.", en: "Stage, crowd and atmosphere, in the real light of the show." } },
      { title: { es: "Eventos", en: "Events" }, text: { es: "Los momentos que importan y los detalles que casi nadie ve.", en: "The moments that matter and the details almost no one sees." } },
      { title: { es: "Retrato", en: "Portrait" }, text: { es: "Fotos de artistas, DJs y profesionales para prensa, redes y portadas.", en: "Photos of artists, DJs and professionals for press, social media and covers." } },
      { title: { es: "Fotos para marcas", en: "Photos for brands" }, text: { es: "Imágenes de tu negocio que combinan con tus videos y tus redes.", en: "Images of your business that match your videos and social media." } },
    ],
    faqs: [
      { q: { es: "¿Puedes hacer fotos y video del mismo evento?", en: "Can you do photos and video at the same event?" }, a: { es: "Se puede planear. Cuéntame cuánto dura el evento y qué es más importante para ti, y te digo cómo cubrirlo bien.", en: "It can be planned. Tell me how long the event is and what matters most to you, and I'll tell you how to cover it well." } },
      { q: { es: "¿Con cuánta anticipación debo reservar?", en: "How far in advance should I book?" }, a: { es: "Apenas tengas la fecha. Escríbeme con el día, el lugar y el horario y te confirmo disponibilidad.", en: "As soon as you have the date. Write to me with the day, place and schedule and I'll confirm availability." } },
      { q: { es: "¿Haces sesiones de fotos para artistas?", en: "Do you do photo sessions for artists?" }, a: { es: "Sí, tanto en tarima como en retrato. Cuéntame para qué son las fotos y buscamos el estilo.", en: "Yes, both on stage and as portraits. Tell me what the photos are for and we'll find the style." } },
    ],
    projects: ["danni-navarro-fotos", "en-vivo", "dj-en-cabina"],
    categories: ["events"],
    formType: 4,
  },
];
