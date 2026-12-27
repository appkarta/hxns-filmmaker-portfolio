import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { site } from "@/site.config";
import { hrefLang, localeRoute, locales, type Locale } from "@/lib/i18n";
import { projectRoute, serviceRoute } from "@/lib/routes";

export const dynamic = "force-static";

const abs = (path: string) => `${site.url}${path}`;

/** Every page in both languages, with its photos. New projects and services are added on their own. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { route: (l: Locale) => string; priority: number; images: string[] }[] = [
    { route: localeRoute, priority: 1, images: [site.about.photos[0].src, ...projects.flatMap((p) => p.thumbnail ?? [])] },
    ...services.map((s) => ({ route: (l: Locale) => serviceRoute(s, l), priority: 0.9, images: [] })),
    ...projects.map((p) => ({
      route: (l: Locale) => projectRoute(p, l),
      priority: 0.7,
      images: p.mediaType === "image" ? [p.media, ...(p.gallery ?? [])] : p.thumbnail ? [p.thumbnail] : [],
    })),
  ];
  return pages.flatMap(({ route, priority, images }) =>
    locales.map((l) => ({
      url: abs(route(l)),
      priority: l === "es" ? priority : Math.round((priority - 0.1) * 10) / 10,
      alternates: { languages: { ...Object.fromEntries(locales.map((x) => [hrefLang[x], abs(route(x))])), "x-default": abs(route("es")) } },
      images: images.map(abs),
    })),
  );
}
