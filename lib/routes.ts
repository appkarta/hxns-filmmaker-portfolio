import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { localeRoute, type Locale } from "./i18n";
import type { Project, Service } from "./types";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const withBase = (route: string) => `${BASE}${route}`;

/** Site-relative routes (no deploy base path): used for canonicals, the sitemap and structured data. */
export const serviceRoute = (s: Service, l: Locale) => (l === "es" ? `/servicios/${s.slug.es}/` : `/en/services/${s.slug.en}/`);
export const projectRoute = (p: Project, l: Locale) => (l === "es" ? `/trabajo/${p.id}/` : `/en/work/${p.id}/`);

/** Link to a section of the home page from any page. */
export const homeHref = (l: Locale, hash = "") => withBase(localeRoute(l) + hash);

export const routesFor = (f: (l: Locale) => string): Record<Locale, string> => ({ es: f("es"), en: f("en") });

export const serviceBySlug = (slug: string, l: Locale) => services.find((s) => s.slug[l] === slug);
export const projectById = (id: string) => projects.find((p) => p.id === id);

/** Work shown on a service page: the picks in data/services.ts plus every project in its categories. */
export const projectsForService = (s: Service) => projects.filter((p) => s.projects.includes(p.id) || s.categories.includes(p.category));
export const serviceForProject = (p: Project) =>
  services.find((s) => s.categories.includes(p.category)) ?? services.find((s) => s.projects.includes(p.id)) ?? services[0];
