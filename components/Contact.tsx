import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { person, site } from "@/site.config";
import { homeHref, serviceRoute, withBase } from "@/lib/routes";
import { whatsappHref } from "@/lib/contact";
import { tr, ui, type Locale } from "@/lib/i18n";
import ContactForm from "./contact/ContactForm";
import Year from "./Year";

export default function Contact({ locale, formType }: { locale: Locale; formType?: number }) {
  const t = ui[locale];
  const { contact } = site;
  const wa = whatsappHref(locale);
  const channels = [
    { label: contact.email, href: contact.email && `mailto:${contact.email}` },
    { label: "Instagram", href: contact.instagram },
    { label: "TikTok", href: contact.tiktok },
    { label: "Vimeo", href: contact.vimeo },
    { label: "YouTube", href: contact.youtube },
  ].filter((c) => c.href);

  return (
    <div className="end" data-grow="">
      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title" data-r="">
            {tr(contact.headline, locale).map((l) => (
              <span key={l}>{l} </span>
            ))}
          </h2>
          <p className="contact-text">
            {tr(contact.text, locale)}
            {site.availability.open && ` ${tr(site.availability.label, locale)}.`}
          </p>
          {wa && (
            <a href={wa} className="btn btn--white" target="_blank" rel="noopener noreferrer">
              {t.whatsapp} <ArrowUpRight aria-hidden="true" />
            </a>
          )}
          {channels.length > 0 && (
            <ul className="channels">
              {channels.map((c) => (
                <li key={c.href}>
                  <a href={c.href} {...(c.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "me noopener noreferrer" })}>
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <ContactForm locale={locale} initialType={formType} />
      </section>
      <footer className="foot">
        <p className="foot-logo" aria-hidden="true">
          HXNS
        </p>
        <nav aria-label={t.footerNav}>
          {services.map((s) => (
            <a key={s.id} href={withBase(serviceRoute(s, locale))}>
              {tr(s.title, locale)}
            </a>
          ))}
        </nav>
        <p>
          © <Year /> {site.name}, {person.name}. {person.city}, {tr(person.country, locale)}.
        </p>
        <a href={homeHref(locale, "#top")}>{t.backToTop}</a>
      </footer>
    </div>
  );
}
