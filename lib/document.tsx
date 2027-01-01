import type { Metadata, Viewport } from "next";
import { Anton, Geist } from "next/font/google";
import { person, site } from "@/site.config";
import { hrefLang, htmlLang, localeRoute, locales, ogLocale, tr, type Locale } from "./i18n";
import { projectRoute, routesFor, serviceRoute } from "./routes";
import type { Project, Service } from "./types";
import "@/app/globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
/** Tall, heavy capitals for titles */
const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"], display: "swap" });
export const fontClasses = `${geist.variable} ${anton.variable}`;

/**
 * Content-Security-Policy for the static site (GitHub Pages can't send headers, so it's a <meta>).
 * Scripts and styles must allow 'unsafe-inline' because the static export inlines Next.js bootstrap data;
 * everything else is locked to this origin, the contact worker, YouTube/Vimeo embeds and (optional) Turnstile.
 */
function contentSecurityPolicy() {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || site.contact.formEndpoint;
  let workerOrigin = "";
  try {
    workerOrigin = endpoint ? new URL(endpoint).origin : "";
  } catch {
    /* invalid URL → no extra origin */
  }
  const turnstile = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? "https://challenges.cloudflare.com" : "";
  const join = (...v: string[]) => v.filter(Boolean).join(" ");
  return [
    "default-src 'self'",
    `script-src ${join("'self'", "'unsafe-inline'", turnstile)}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "media-src 'self' blob: https:",
    "font-src 'self' data:",
    `connect-src ${join("'self'", workerOrigin, turnstile)}`,
    `frame-src ${join("https://www.youtube-nocookie.com", "https://player.vimeo.com", turnstile)}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

export const securityMeta =
  process.env.NODE_ENV === "production" ? <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy()} /> : null;

/** <html>/<body> shell shared by the English and Spanish root layouts. */
export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={htmlLang[locale]} className={fontClasses}>
      {/* App Router root layout: a plain <head> is the supported way to add tags (this rule targets the Pages Router) */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>{securityMeta}</head>
      <body>{children}</body>
    </html>
  );
}

export const viewport: Viewport = {
  themeColor: "#07090D",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const abs = (route: string) => `${site.url}${route}`;

type PageInfo = {
  title: string;
  description: string;
  /** This page's address in each language */
  routes: Record<Locale, string>;
  /** Image shown when the link is shared; the general one when left out */
  image?: { src: string; alt: string };
};

function pageMetadata(locale: Locale, { title, description, routes, image }: PageInfo): Metadata {
  const url = abs(routes[locale]);
  const images = image
    ? [{ url: abs(image.src), alt: image.alt }]
    : [{ url: abs("/og-image.png"), width: 1200, height: 630, alt: `HXNS, ${person.name}` }];
  return {
    metadataBase: new URL(`${site.url}/`),
    title,
    description,
    applicationName: site.name,
    authors: [{ name: person.name, url: `${site.url}/` }],
    creator: person.name,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [hrefLang[l], abs(routes[l])])),
        "x-default": abs(routes.es),
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
    // Let Google show large photo and video previews
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    referrer: "strict-origin-when-cross-origin",
    formatDetection: { telephone: false, email: false, address: false },
    ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
  };
}

export const buildMetadata = (locale: Locale) =>
  pageMetadata(locale, { title: tr(site.title, locale), description: tr(site.description, locale), routes: routesFor(localeRoute) });

export const serviceMetadata = (s: Service, locale: Locale) =>
  pageMetadata(locale, {
    title: tr(s.seoTitle, locale),
    description: tr(s.seoDescription, locale),
    routes: routesFor((l) => serviceRoute(s, l)),
  });

export function projectMetadata(p: Project, locale: Locale) {
  const title = tr(p.title, locale);
  return pageMetadata(locale, {
    title: `${title}${p.tag ? `: ${tr(p.tag, locale).toLowerCase()}` : ""} | HXNS, ${person.city}`,
    description: tr(p.description ?? p.quote ?? p.title, locale),
    routes: routesFor((l) => projectRoute(p, l)),
    image: p.thumbnail ? { src: p.thumbnail, alt: p.alt ? tr(p.alt, locale) : title } : undefined,
  });
}
