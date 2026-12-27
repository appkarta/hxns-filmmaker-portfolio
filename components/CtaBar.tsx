"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/site.config";
import { whatsappHref } from "@/lib/contact";
import { tr, type Locale } from "@/lib/i18n";

/** Phones: a contact button that stays at hand between the hero and the contact form. */
export default function CtaBar({ locale }: { locale: Locale }) {
  const [on, setOn] = useState(false);
  const wa = whatsappHref(locale);

  useEffect(() => {
    const check = () => {
      const end = document.getElementById("contact")?.getBoundingClientRect().top ?? Infinity;
      setOn(window.scrollY > window.innerHeight * 0.75 && end > window.innerHeight * 0.85);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <div className={`cta-bar ${on ? "is-on" : ""}`} inert={!on}>
      <a href="#contact" className="btn btn--blue">
        {tr(site.hero.primaryCta, locale)} <ArrowUpRight aria-hidden="true" />
      </a>
      {wa && (
        <a href={wa} className="btn btn--white" target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      )}
    </div>
  );
}
