"use client";

import { useEffect, useState } from "react";
import { site } from "@/site.config";
import { homeHref } from "@/lib/routes";
import { localeNames, tr, ui, type Locale } from "@/lib/i18n";
import { rememberLanguage } from "./LanguageMemory";

/** `alternate` is this same page in the other language. */
export default function Header({ locale, alternate }: { locale: Locale; alternate: string }) {
  const t = ui[locale];
  const other: Locale = locale === "es" ? "en" : "es";
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  // Hide on scroll down, reveal on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > window.innerHeight * 0.7);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 260);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`head ${hidden ? "is-up" : ""} ${solid ? "is-solid" : ""}`}>
      <a href={homeHref(locale)} className="logo" aria-label={`${site.name}, ${t.home}`}>
        HXNS
      </a>
      <nav aria-label={t.primaryNav}>
        {site.nav.map((n) => (
          <a key={n.href} href={homeHref(locale, n.href)} className={`nav-${n.href.slice(1)}`}>
            {tr(n.label, locale)}
          </a>
        ))}
        <a
          href={alternate}
          hrefLang={other}
          lang={other}
          className="lang"
          aria-label={localeNames[other]}
          onClick={(e) => {
            rememberLanguage(other);
            // keep the current section or open project
            if (window.location.hash) {
              e.preventDefault();
              window.location.href = alternate + window.location.hash;
            }
          }}
        >
          {other.toUpperCase()}
        </a>
        <a href="#contact" className="btn btn--blue head-cta">
          {t.letsTalk}
        </a>
      </nav>
    </header>
  );
}
