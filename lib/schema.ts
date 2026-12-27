import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { person, site } from "@/site.config";
import { hrefLang, htmlLang, localeRoute, tr, ui, workCategories, type Locale } from "./i18n";
import { projectRoute, projectsForService, serviceRoute } from "./routes";
import type { Project, Service } from "./types";

/**
 * Schema.org data. Only facts that are also visible on the page:
 * no address, phone, prices, awards, reviews or ratings.
 */
const abs = (path: string) => `${site.url}${path}`;
const personId = abs("/#york-hans");
const websiteId = abs("/#website");

function personNode(locale: Locale) {
  const c = site.contact;
  const sameAs = [c.instagram, c.tiktok, c.vimeo, c.youtube].filter(Boolean);
  return {
    "@type": "Person",
    "@id": personId,
    name: person.name,
    alternateName: site.name,
    url: abs("/"),
    image: abs(site.about.photos[0].src),
    jobTitle: locale === "es" ? ["Filmmaker", "Editor de video", "Fotógrafo"] : ["Filmmaker", "Video editor", "Photographer"],
    description: tr(site.about.intro, locale),
    knowsAbout: services.map((s) => tr(s.title, locale)),
    workLocation: {
      "@type": "Place",
      name: `${person.city}, ${person.region}, ${tr(person.country, locale)}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: person.city,
        addressRegion: person.region,
        addressCountry: person.countryCode,
      },
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

const websiteNode = () => ({
  "@type": "WebSite",
  "@id": websiteId,
  url: abs("/"),
  name: site.name,
  alternateName: `${person.name} (${site.name})`,
  inLanguage: [htmlLang.es, hrefLang.en],
  publisher: { "@id": personId },
});

const serviceNode = (s: Service, locale: Locale) => ({
  "@type": "Service",
  "@id": `${abs(serviceRoute(s, locale))}#service`,
  url: abs(serviceRoute(s, locale)),
  name: tr(s.h1, locale),
  serviceType: tr(s.title, locale),
  description: tr(s.seoDescription, locale),
  provider: { "@id": personId },
  areaServed: { "@type": "City", name: person.city, containedInPlace: { "@type": "Country", name: tr(person.country, locale) } },
});

function projectNode(p: Project, locale: Locale) {
  const url = abs(projectRoute(p, locale));
  const isPhoto = p.mediaType === "image";
  return {
    "@type": isPhoto ? "ImageGallery" : "CreativeWork",
    "@id": `${url}#project`,
    url,
    name: tr(p.title, locale),
    ...(p.description ? { description: tr(p.description, locale) } : {}),
    genre: tr(workCategories.find((c) => c.id === p.category)!.label, locale),
    ...(p.thumbnail ? { image: abs(p.thumbnail) } : {}),
    ...(p.year ? { dateCreated: p.year } : {}),
    creator: { "@id": personId },
  };
}

const crumbs = (locale: Locale, items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [[ui[locale].home, localeRoute(locale)] as [string, string], ...items].map(([name, route], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(route),
  })),
});

export function homeGraph(locale: Locale): object[] {
  const url = abs(localeRoute(locale));
  return [
    { ...websiteNode(), description: tr(site.description, locale) },
    {
      "@type": "ProfilePage",
      "@id": `${url}#page`,
      url,
      name: tr(site.title, locale),
      inLanguage: htmlLang[locale],
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    personNode(locale),
    ...services.map((s) => serviceNode(s, locale)),
    ...projects.map((p) => projectNode(p, locale)),
  ];
}

export function serviceGraph(s: Service, locale: Locale): object[] {
  return [
    websiteNode(),
    personNode(locale),
    { ...serviceNode(s, locale), subjectOf: projectsForService(s).map((p) => ({ "@id": `${abs(projectRoute(p, locale))}#project` })) },
    ...projectsForService(s).map((p) => projectNode(p, locale)),
    crumbs(locale, [[tr(s.title, locale), serviceRoute(s, locale)]]),
    {
      "@type": "FAQPage",
      inLanguage: htmlLang[locale],
      mainEntity: s.faqs.map((f) => ({
        "@type": "Question",
        name: tr(f.q, locale),
        acceptedAnswer: { "@type": "Answer", text: tr(f.a, locale) },
      })),
    },
  ];
}

export function projectGraph(p: Project, locale: Locale): object[] {
  const file = p.mediaType === "video" && p.media.startsWith("/");
  const canList = p.mediaType === "video" && p.thumbnail && p.published;
  return [
    websiteNode(),
    personNode(locale),
    projectNode(p, locale),
    ...(canList
      ? [
          {
            "@type": "VideoObject",
            name: `${tr(p.title, locale)}${p.tag ? `, ${tr(p.tag, locale)}` : ""}`,
            description: tr(p.description ?? p.alt ?? p.title, locale),
            thumbnailUrl: abs(p.thumbnail!),
            uploadDate: `${p.published}T00:00:00-05:00`,
            ...(p.duration ? { duration: p.duration } : {}),
            ...(file ? { contentUrl: abs(p.media) } : {}),
            ...(p.media.startsWith("youtube:") ? { embedUrl: `https://www.youtube.com/embed/${p.media.slice(8)}` } : {}),
            ...(p.media.startsWith("vimeo:") ? { embedUrl: `https://player.vimeo.com/video/${p.media.slice(6)}` } : {}),
            creator: { "@id": personId },
          },
        ]
      : []),
    ...(p.mediaType === "image"
      ? [p.media, ...(p.gallery ?? [])].map((src, i) => {
          const alt = i === 0 ? p.alt : (p.galleryAlt?.[i - 1] ?? p.alt);
          return {
            "@type": "ImageObject",
            contentUrl: abs(src),
            caption: alt ? tr(alt, locale) : tr(p.title, locale),
            creator: { "@id": personId },
            creditText: `${person.name}, ${site.name}`,
          };
        })
      : []),
    crumbs(locale, [[tr(p.title, locale), projectRoute(p, locale)]]),
  ];
}
