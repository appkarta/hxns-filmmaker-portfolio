"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/site.config";
import { homeHref } from "@/lib/routes";
import { localeNames, tr, ui, type Locale } from "@/lib/i18n";
import { rememberLanguage } from "./LanguageMemory";

/**
 * Floating pill. Open at the top of the page; further down it shrinks to the logo and
 * opens again on hover or keyboard focus. On phones a button opens it.
 * `alternate` is this same page in the other language.
 */
export default function Header({ locale, alternate }: { locale: Locale; alternate: string }) {
  const t = ui[locale];
  const other: Locale = locale === "es" ? "en" : "es";
  const [top, setTop] = useState(true);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setTop(window.scrollY < 120);
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <header ref={root} className={`head ${top ? "is-top" : ""} ${open ? "is-open" : ""}`}>
      <a href={homeHref(locale)} className="logo" aria-label={`${site.name}, ${t.home}`}>
        HXNS
      </a>
      <button type="button" className="menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
        {open ? t.close : t.menu}
      </button>
      <div className="head-fold" id="menu">
        <nav aria-label={t.primaryNav}>
          {site.nav.map((n) => (
            <a key={n.href} href={homeHref(locale, n.href)} className={`nav-${n.href.slice(1)}`} onClick={() => setOpen(false)}>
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
          <a href="#contact" className="btn btn--blue head-cta" onClick={() => setOpen(false)}>
            {t.letsTalk}
          </a>
        </nav>
      </div>
    </header>
  );
}
