import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { site } from "@/site.config";
import { asset } from "@/lib/asset";
import { serviceRoute, withBase } from "@/lib/routes";
import { tr, ui, type Locale } from "@/lib/i18n";
import type { Service } from "@/lib/types";
import ServicePanels from "./ServicePanels";

export function ServiceList({ list, locale }: { list: Service[]; locale: Locale }) {
  return (
    <ul className="rows">
      {list.map((s) => (
        <li key={s.id}>
          <a href={withBase(serviceRoute(s, locale))} data-near="">
            <h3>{tr(s.title, locale)}</h3>
            <p>{tr(s.description, locale)}</p>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Panels side by side: the one you point at (or tap) opens. */
export default function Services({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <section id="services" className="light sec" aria-labelledby="services-title">
      <div className="top">
        <h2 id="services-title" data-r="">
          {t.servicesTitle}
        </h2>
        <p className="top-note" data-r="">
          {tr(site.servicesLead, locale)}
        </p>
      </div>
      <ServicePanels
        seeLabel={t.seeService}
        panels={services.map((s) => ({
          id: s.id,
          title: tr(s.title, locale),
          short: tr(s.short, locale),
          text: tr(s.description, locale),
          points: s.includes.map((i) => tr(i.title, locale)),
          href: withBase(serviceRoute(s, locale)),
          image: asset(s.cover.src),
          focus: s.cover.focus,
        }))}
      />
    </section>
  );
}
