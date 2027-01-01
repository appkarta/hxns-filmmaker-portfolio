"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { site } from "@/site.config";
import { orderedProjects } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { projectRoute, withBase } from "@/lib/routes";
import { tr, type Locale } from "@/lib/i18n";
import { usePlayer } from "./player/PlayerProvider";
import Loop from "./Loop";

/** Behind the scenes: York filming. The four clips rise at different speeds. */
export default function Making({ locale }: { locale: Locale }) {
  const { making } = site;
  const open = usePlayer();
  const project = orderedProjects.find((p) => p.id === making.project);
  if (!project?.making) return null;
  return (
    <section className="making" aria-labelledby="making-title">
      <div className="making-text">
        <h2 id="making-title" data-r="">
          {tr(making.title, locale)}
        </h2>
        <div data-r="">
          <p>{tr(making.text, locale)}</p>
          <a
            className="btn btn--blue"
            href={withBase(projectRoute(project, locale))}
            onClick={(e) => {
              if (!open || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              open(project.id);
            }}
          >
            <Play aria-hidden="true" fill="currentColor" /> {tr(making.cta, locale)}
          </a>
        </div>
      </div>
      <ul data-fill="">
        {project.making.slice(0, 4).map((m) => (
          <li key={m.src}>
            <Image src={asset(m.src)} alt={tr(m.alt, locale)} fill sizes="(max-width: 820px) 48vw, 25vw" />
            <Loop src={asset(m.clip)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
