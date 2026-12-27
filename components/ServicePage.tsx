import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { site } from "@/site.config";
import { asset } from "@/lib/asset";
import { projectsForService, serviceRoute, withBase } from "@/lib/routes";
import { serviceGraph } from "@/lib/schema";
import { tr, ui, type Locale } from "@/lib/i18n";
import type { Service } from "@/lib/types";
import InnerPage, { Crumbs } from "./InnerPage";
import ProjectCard from "./ProjectCard";
import { ServiceList } from "./Services";

export default function ServicePage({ service, locale }: { service: Service; locale: Locale }) {
  const t = ui[locale];
  const work = projectsForService(service);
  const cover = work.find((p) => p.thumbnail);
  return (
    <InnerPage
      locale={locale}
      alternate={withBase(serviceRoute(service, locale === "es" ? "en" : "es"))}
      graph={serviceGraph(service, locale)}
      formType={service.formType}
    >
      <section className="intro">
        <div>
          <Crumbs locale={locale} section={{ label: t.servicesTitle, hash: "#services" }} current={tr(service.title, locale)} />
          <h1>{tr(service.h1, locale)}</h1>
          <p>{tr(service.lead, locale)}</p>
          <div className="ctas">
            <a href="#contact" className="btn btn--white">
              {tr(site.hero.primaryCta, locale)} <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="#examples" className="btn">
              {tr(site.hero.secondaryCta, locale)}
            </a>
          </div>
        </div>
        {cover?.thumbnail && (
          <figure>
            <Image src={asset(cover.thumbnail)} alt={cover.alt ? tr(cover.alt, locale) : ""} fill sizes="(max-width: 820px) 100vw, 45vw" preload />
          </figure>
        )}
      </section>

      <section className="sec" aria-labelledby="inc">
        <h2 id="inc" data-r="">
          {t.includes}
        </h2>
        <ul className="facts">
          {service.includes.map((i) => (
            <li key={i.title.es} data-r="">
              <h3>{tr(i.title, locale)}</h3>
              <p>{tr(i.text, locale)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec" id="examples" aria-labelledby="ex">
        <h2 id="ex" data-r="">
          {t.examples}
        </h2>
        <ul className="grid">
          {work.map((p) => (
            <ProjectCard key={p.id} project={p} locale={locale} />
          ))}
        </ul>
      </section>

      <section className="sec" aria-labelledby="how">
        <h2 id="how" data-r="">
          {t.processTitle}
        </h2>
        <ol className="steps">
          {t.process.map(([a, b]) => (
            <li key={a} data-r="">
              <h3>{a}</h3>
              <p>{b}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec split" aria-labelledby="faq">
        <h2 id="faq" data-r="">
          {t.faqTitle}
        </h2>
        <div className="faq">
          {service.faqs.map((f, i) => (
            <details key={f.q.es} open={i === 0}>
              <summary>
                <h3>{tr(f.q, locale)}</h3>
              </summary>
              <p>{tr(f.a, locale)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="sec" aria-labelledby="more">
        <h2 id="more" data-r="">
          {t.otherServices}
        </h2>
        <ServiceList list={services.filter((s) => s !== service)} locale={locale} />
      </section>
    </InnerPage>
  );
}
