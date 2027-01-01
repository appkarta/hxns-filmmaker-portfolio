import type { L } from "./i18n";

/** Text shown on the site: one string for both languages, or { es: "…", en: "…" } */
export type Text = string | L;

/** The four areas of the Work section */
export type WorkCategory = "vertical" | "horizontal" | "brands" | "events";

export type Aspect = "9:16" | "16:9" | "21:9" | "5:4" | "4:5" | "3:4" | "1:1";

export type Project = {
  /** Unique, URL-friendly id. Also the share link: hxnss.co/#work/<id> */
  id: string;
  title: Text;
  category: WorkCategory;
  /** Client or brand (leave out for personal work) */
  client?: string;
  /** Short label such as "Brand Content / Social Media" */
  tag?: Text;
  year?: string;
  /** What you did, e.g. "Edición" or { es: "Rodaje y edición", en: "Shooting & edit" } */
  role?: Text;
  description?: Text;
  /** Optional line shown large next to the project (brands and artists & events) */
  quote?: Text;
  /**
   * - video: media is an MP4 in /public ("/videos/…"), or "youtube:<ID>" / "vimeo:<ID>"
   * - image: media is an image in /public; add more in `gallery`
   */
  mediaType: "video" | "image";
  media: string;
  gallery?: string[];
  /** Alt text for each `gallery` image, in the same order (falls back to `alt`) */
  galleryAlt?: Text[];
  /** Cover image (poster). Strongly recommended for videos */
  thumbnail?: string;
  /** Behind the scenes: still + short silent loop. The first four also appear on the home page if site.making points here */
  making?: { src: string; clip: string; alt: Text }[];
  /** Short muted loop (3–6 s) that plays on hover / when on screen */
  preview?: string;
  /** Defaults: 9:16 for vertical work, 16:9 for everything else */
  aspect?: Aspect;
  /** Date it went online (YYYY-MM-DD) and length ("PT1M17S" = 1 min 17 s): Google needs them to list videos */
  published?: string;
  duration?: string;
  /** Featured projects are shown first inside their category */
  featured?: boolean;
  /** Description of the cover image for screen readers and search engines */
  alt?: Text;
};

export type Service = {
  id: string;
  /** Last part of the page address in each language. Changing it breaks links already indexed by Google. */
  slug: L;
  title: L;
  /** One or two words, for the panels of the home page */
  short: L;
  cover: { src: string; focus: string };
  /** One sentence for the list on the home page */
  description: L;
  /** Title and summary shown in Google */
  seoTitle: L;
  seoDescription: L;
  h1: L;
  lead: L;
  includes: { title: L; text: L }[];
  faqs: { q: L; a: L }[];
  /** Project ids shown as examples */
  projects: string[];
  /** Every project of these categories is shown as an example too */
  categories: WorkCategory[];
  /** Position in ui.form.types preselected in the contact form */
  formType: number;
};
