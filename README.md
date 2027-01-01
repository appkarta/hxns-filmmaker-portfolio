# HXNS — York Hans · Filmmaker y editor de video en Barranquilla

**HXNS** es la identidad creativa de **York Hans**: filmmaker, editor de video y creativo audiovisual de 21 años en Barranquilla, Colombia. Este repositorio es su portafolio: un sitio vivo pensado para crecer con cada proyecto nuevo.

🔗 **Sitio:** https://hxnss.co (español) · https://hxnss.co/en/ (English)

---

## Qué hay en el sitio

| Página | Contenido |
| --- | --- |
| **Inicio** (`/`, `/en/`) | Portada con retrato sobre cielo, escena «Sobre mí» que se abre con el scroll, carrusel de trabajo, tira de fotogramas, servicios, proceso, propuesta a medida y contacto |
| **Un servicio por página** (`/servicios/<slug>/`, `/en/services/<slug>/`) | Qué incluye, trabajo relacionado, cómo trabajamos, preguntas frecuentes y formulario |
| **Un proyecto por página** (`/trabajo/<id>/`, `/en/work/<id>/`) | Video o fotos, descripción y enlace al servicio. Se crean solas al añadir un proyecto |

En la página de inicio, los proyectos se abren en un reproductor a pantalla completa con enlace compartible: `hxnss.co/#work/<id>`.

## Stack

Next.js 16 (export estático) · React 19 · TypeScript · CSS · animaciones propias, sin librerías · GitHub Pages · Cloudflare Worker + Resend para el formulario.

## Estructura

```
data/projects.ts        ← ✏️ TUS PROYECTOS (el único archivo que tocas para añadir trabajo)
data/services.ts        ← ✏️ SERVICIOS: textos, preguntas frecuentes y SEO de cada página
site.config.ts          ← ✏️ textos de portada, Sobre mí, contacto (WhatsApp, redes) y Search Console
lib/schema.ts           ← datos estructurados para Google
lib/i18n.ts             ← etiquetas de interfaz y categorías de Trabajo (ES / EN)
lib/types.ts            ← tipo Project (qué campos admite cada proyecto)
scripts/optimize-media.mjs ← prepara videos e imágenes para la web (npm run media)
public/
├── images/
│   ├── about/          york-hans-01.webp, york-hans-02.webp
│   └── projects/{vertical,horizontal,brands,events}/   portadas
└── videos/
    └── {vertical,horizontal,brands,events}/     video + preview
media/originals/        ← originales sin comprimir (NO se suben a git)
worker/                 ← formulario de contacto → Resend
app/(es)/  → /          app/(en)/en/ → /en/          app/(es)/es/ → redirige /es/ a /
```

## Añadir tu próximo proyecto (3 pasos)

**1. Prepara los archivos** (necesitas [ffmpeg](https://ffmpeg.org/) instalado):

```bash
npm run media -- "C:\ruta\a\mi video.mp4" vertical reel-cafe-luna
```

- Categorías: `vertical`, `horizontal`, `brands`, `events` (artistas y eventos). Una categoría aparece en la página en cuanto tiene un proyecto.
- El id (`reel-cafe-luna`) va en minúsculas, con guiones.
- El script crea el video web (720p, con audio), un *preview* de 5 s sin audio y la portada; guarda el original en `media/originals/` y te imprime un bloque listo para pegar.
- Opcional: `--poster-at 4.2` (segundo de la portada) y `--preview-at 10` (inicio del preview).
- También funciona con imágenes (`.jpg`, `.png`…).

**2. Pega el bloque en `data/projects.ts`** y completa lo que tengas:

```ts
{
  id: "reel-cafe-luna",
  title: "Café Luna",
  category: "vertical",
  client: "Café Luna",
  tag: "Reel / Instagram",
  year: "2026",
  role: { es: "Rodaje y edición", en: "Shooting & edit" },
  description: { es: "Reel de lanzamiento para…", en: "Launch reel for…" },
  mediaType: "video",
  media: "/videos/vertical/reel-cafe-luna.mp4",       // o "youtube:ID" / "vimeo:ID"
  thumbnail: "/images/projects/vertical/reel-cafe-luna.webp",
  preview: "/videos/vertical/reel-cafe-luna-preview.mp4",
  aspect: "9:16",                                       // 9:16 · 16:9 · 21:9 · 4:5 · 1:1
  published: "2026-12-27",                              // fecha y duración: Google las pide para mostrar el video
  duration: "PT45S",                                    // PT1M17S = 1 min 17 s
  featured: true,                                       // sale primero en su categoría
  alt: { es: "Qué se ve en la portada", en: "What the cover shows" },
},
```

Los textos pueden ser un solo texto (igual en ambos idiomas) o `{ es, en }`. Cualquier campo que omitas simplemente no se muestra.

**3. Publica:**

```bash
git add .
git commit -m "Add Café Luna reel"
git push
```

GitHub Actions compila y publica en 2–3 minutos.

> **Videos largos o pesados** (más de ~50 MB tras optimizar): súbelos a YouTube o Vimeo y usa `media: "youtube:ID"` o `media: "vimeo:ID"`. GitHub no acepta archivos de más de 100 MB.

## Peso de los videos actuales

| Video | Original | Versión web |
| --- | --- | --- |
| Axia Odontología (77 s) | 116 MB · 1080×1920 | 16 MB · 720×1280 + preview 0,17 MB |

Nada pesado se descarga al abrir la página: la portada carga una sola foto WebP (≈0,1 MB) y las demás después; los previews solo al pasar el cursor o al entrar en pantalla; los videos completos solo al abrir el proyecto (`preload="metadata"`, *fast start*). Recomendación: si Axia crece en duración, súbelo a YouTube/Vimeo.

## Idiomas

Español en `/` (idioma principal, pensado para clientes en Barranquilla) e inglés en `/en/`. El selector ES / EN conserva la sección o el proyecto abierto y recuerda la elección. La antigua dirección `/es/` redirige a `/`.

## Imágenes y efectos de la portada

- Las imágenes de la página de inicio están en `public/images/home/` y se eligen en `site.config.ts` (`hero`, `about.scene`, `moments`, `quote`). `york-hans.webp` es el retrato sin fondo; `sky.webp` es un fondo generado con IA: úsalo solo como ambiente, nunca como trabajo propio.
- Un video de YouTube se agrega en `data/projects.ts` con `media: "youtube:<ID>"` y una portada en `thumbnail`.
- **En rodaje**: los clips detrás de cámaras son la lista `making` de un proyecto (`public/videos/rodaje/`, 480 px de ancho, sin sonido, 3–4 s). `site.making.project` decide cuál sale en el inicio.
- `components/Motion.tsx` mide el scroll y el CSS anima: cada escena usa `--p` de 0 a 1. Con «reducir movimiento» o sin JavaScript todo queda visible y quieto.

## SEO

- **Una página por servicio y por proyecto**, con título, descripción, H1, canonical y `hreflang` propios. Los de servicios se editan en `data/services.ts`.
- **Búsquedas objetivo:** filmmaker en Barranquilla · videógrafo · edición de video · reels para negocios · videos para empresas / video corporativo · fotógrafo de eventos y conciertos.
- **Datos estructurados** (`lib/schema.ts`): persona, servicios, proyectos, video, fotos, preguntas y rutas. Solo datos visibles: sin dirección, precios, premios ni reseñas.
- **`sitemap.xml`** con todas las páginas, idiomas y fotos; se actualiza solo.
- No cambies el `slug` de un servicio ni el `id` de un proyecto ya publicado: rompe los enlaces que Google ya conoce.
- **Por hacer fuera del código:** verificar el sitio en Google Search Console (pega el código en `googleVerification`), enviar el sitemap, crear el Perfil de Empresa en Google y enlazar el sitio desde las redes.

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # genera /out (sitio estático)
```

El proyecto no depende de rutas locales: tras clonar el repositorio funciona en cualquier computador (los originales de `media/originals/` no hacen falta para ejecutar la web).

## Dominio (hxnss.co)

GitHub Pages con dominio propio (*Settings → Pages*), HTTPS forzado. DNS en Namecheap: cuatro registros A de `@` a `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` y CNAME `www` → `appkarta.github.io`. Si cambias de dominio, actualiza `site.url` en `site.config.ts`.

## Seguridad

- Content-Security-Policy en `<meta>` (solo el propio sitio, el worker de contacto, YouTube/Vimeo y, si se activa, Turnstile) y Referrer-Policy.
- Formulario: límites exactos por IP y diarios, validación estricta y antispam → [`worker/README.md`](worker/README.md#seguridad).
- Sin claves en el código; secret scanning y push protection activos; Dependabot semanal.

## Accesibilidad

`prefers-reduced-motion` (sin animaciones), navegación por teclado, *skip link*, foco visible, reproductor con atajos (`Espacio`/`K`, `←/→`, `M`, `F`, `Shift+←/→`, `Esc`) y textos alternativos en todas las imágenes.

## Pendiente de completar

- `site.config.ts → contact`: WhatsApp, correo, Instagram, TikTok, Vimeo, YouTube (vacíos = ocultos).
- `data/projects.ts → axia-odontologia`: año, rol y descripción final.
- `site.config.ts → availability`: confirmar si estás disponible para nuevos proyectos.
- Proyectos para **Vertical** y **Horizontal** (aparecen con el primer proyecto).
