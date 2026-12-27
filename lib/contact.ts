import { site } from "@/site.config";
import type { Locale } from "./i18n";

/** wa.me link with a first message already written, or "" while no number is configured. */
export function whatsappHref(locale: Locale) {
  const n = site.contact.whatsapp.replace(/\D/g, "");
  if (!n) return "";
  const text = locale === "es" ? "Hola, York. Vi tu página y quiero contarte un proyecto." : "Hi York, I saw your website and want to tell you about a project.";
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}
