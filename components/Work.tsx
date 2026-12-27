"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { projects } from "@/data/projects";
import { categoriesInDisplayOrder } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/scroll";
import { tr, ui, type Locale } from "@/lib/i18n";
import type { WorkCategory } from "@/lib/types";
import ProjectCard from "./ProjectCard";

const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];

export default function Work({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const [filter, setFilter] = useState<WorkCategory | null>(null);
  const choose = (c: WorkCategory | null) => {
    if (!document.startViewTransition || prefersReducedMotion()) return setFilter(c);
    // Cards slide to their new place
    const cards = Array.from(document.querySelectorAll<HTMLElement>("#work [data-card]"));
    cards.forEach((el) => (el.style.viewTransitionName = `card-${el.dataset.card}`));
    document
      .startViewTransition(() => flushSync(() => setFilter(c)))
      .finished.finally(() => cards.forEach((el) => (el.style.viewTransitionName = "")));
  };

  return (
    <section id="work" className="sec" aria-labelledby="work-title">
      <div className="top">
        <h2 id="work-title" data-r="">
          {t.workTitle}
        </h2>
        <div className="filters" role="group" aria-label={t.workNav}>
          <button type="button" aria-pressed={filter === null} onClick={() => choose(null)}>
            {t.workAll}
          </button>
          {categoriesInDisplayOrder().map((c) => (
            <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => choose(c.id)}>
              {tr(c.label, locale)}
            </button>
          ))}
        </div>
      </div>
      <ul className="grid">
        {ordered.map((p) => (
          <ProjectCard key={p.id} project={p} locale={locale} hidden={filter !== null && p.category !== filter} />
        ))}
      </ul>
    </section>
  );
}
