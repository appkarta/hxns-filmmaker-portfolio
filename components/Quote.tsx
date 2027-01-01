"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { site } from "@/site.config";
import { asset } from "@/lib/asset";
import { serviceRoute, withBase } from "@/lib/routes";
import { tr, ui, type Locale } from "@/lib/i18n";

/** A small window between two words opens to the whole sky; there, pick a service and ask for a proposal. */
export default function Quote({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const { quote, hero } = site;
  const [sel, setSel] = useState(0);
  const s = services[sel];
  return (
    <section className="light scene scene--quote" data-scene="" data-open="0.62" aria-labelledby="quote-title">
      <div className="stage">
        <p className="split-words" aria-hidden="true">
          <span>{tr(quote.words, locale)[0]}</span>{" "}
          <span>{tr(quote.words, locale)[1]}</span>
        </p>
        <div className="window" aria-hidden="true">
          <Image src={asset(hero.sky)} alt="" fill sizes="100vw" />
          {quote.photos.map((p, i) => (
            <Image key={p.src} className="flick" src={asset(p.src)} alt="" fill sizes="40vw" style={{ objectPosition: p.focus, "--i": i } as React.CSSProperties} />
          ))}
        </div>
        <div className="offer">
          <h2 id="quote-title">{t.quoteTitle}</h2>
          <div className="quote-tabs" role="group" aria-label={t.servicesTitle}>
            {services.map((x, i) => (
              <button key={x.id} type="button" aria-pressed={i === sel} onClick={() => setSel(i)}>
                {tr(x.short, locale)}
              </button>
            ))}
          </div>
          <div className="quote-card" key={s.id}>
            <div>
              <h3>{t.tailored}</h3>
              <p>{t.quoteNote}</p>
              <a
                href="#contact"
                className="btn btn--blue"
                onClick={() => window.dispatchEvent(new CustomEvent("hxns:service", { detail: s.formType }))}
              >
                {t.askQuote} <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div>
              <p>{tr(s.title, locale)}</p>
              <ul>
                {s.includes.map((i) => (
                  <li key={i.title.es}>
                    <Check aria-hidden="true" /> {tr(i.title, locale)}
                  </li>
                ))}
              </ul>
              <a href={withBase(serviceRoute(s, locale))}>{t.seeService}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
