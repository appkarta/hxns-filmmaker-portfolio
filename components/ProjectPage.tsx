import { site } from "@/site.config";
import { ArrowUpRight } from "lucide-react";
import { asset, ratio } from "@/lib/asset";
import { aspectOf, orderedProjects, parseMedia } from "@/lib/projects";
import { projectRoute, serviceForProject, serviceRoute, withBase } from "@/lib/routes";
import { projectGraph } from "@/lib/schema";
import { tr, ui, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import Image from "next/image";
import Loop from "./Loop";
import EmbedPlayer from "./player/EmbedPlayer";
import InnerPage, { Crumbs } from "./InnerPage";

export default function ProjectPage({ project, locale }: { project: Project; locale: Locale }) {
  const t = ui[locale];
  const title = tr(project.title, locale);
  const media = parseMedia(project);
  const service = serviceForProject(project);
  const next = orderedProjects[(orderedProjects.indexOf(project) + 1) % orderedProjects.length];
  const alts = [project.alt, ...(project.galleryAlt ?? [])].map((a) => (a ? tr(a, locale) : title));
  const facts = [
    [t.client, project.client],
    [t.role, project.role && tr(project.role, locale)],
    [t.year, project.year],
  ].filter((f) => f[1]);

  return (
    <InnerPage
      locale={locale}
      alternate={withBase(projectRoute(project, locale === "es" ? "en" : "es"))}
      graph={projectGraph(project, locale)}
      formType={service.formType}
    >
      <article className="project">
        <div className="project-text">
          <Crumbs locale={locale} section={{ label: t.workTitle, hash: "#work" }} current={title} />
          <h1>{title}</h1>
          {project.tag && <p className="kicker">{tr(project.tag, locale)}</p>}
          {project.quote && <p className="quote">{tr(project.quote, locale)}</p>}
          {project.description && <p>{tr(project.description, locale)}</p>}
          {facts.length > 0 && (
            <dl>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="project-cta">
            {t.relatedService}{" "}
            <a href={withBase(serviceRoute(service, locale))}>{tr(service.title, locale)}</a>
          </p>
        </div>
        <div className="project-media" style={{ "--ar": ratio(aspectOf(project)) } as React.CSSProperties}>
          {media.kind === "mp4" && (
            <video src={asset(media.src)} poster={project.thumbnail && asset(project.thumbnail)} controls playsInline preload="metadata" aria-label={`${title}, ${t.videoSuffix}`} />
          )}
          {(media.kind === "youtube" || media.kind === "vimeo") && (
            <div className="embed">
              <EmbedPlayer source={{ type: media.kind, id: media.id }} title={title} locale={locale} poster={project.thumbnail && asset(project.thumbnail)} />
            </div>
          )}
          {media.kind === "images" &&
            media.images.map((src, i) => (
              // The real size of each photo isn't known here, so the browser sizes it
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={asset(src)} alt={alts[i] ?? alts[0]} loading={i ? "lazy" : "eager"} fetchPriority={i ? "auto" : "high"} />
            ))}
        </div>
      </article>
      {project.making && (
        <section className="making" aria-labelledby="making-title">
          <div className="making-text">
            <h2 id="making-title">{tr(site.making.title, locale)}</h2>
          </div>
          <ul className="is-five">
            {project.making.map((m) => (
              <li key={m.src}>
                <Image src={asset(m.src)} alt={tr(m.alt, locale)} fill sizes="(max-width: 820px) 48vw, 20vw" />
                <Loop src={asset(m.clip)} />
              </li>
            ))}
          </ul>
        </section>
      )}
      <a className="next" href={withBase(projectRoute(next, locale))}>
        <span>{t.nextProject}</span>
        {tr(next.title, locale)} <ArrowUpRight aria-hidden="true" />
      </a>
    </InnerPage>
  );
}
