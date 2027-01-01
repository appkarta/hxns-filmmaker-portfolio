import Image from "next/image";
import { site } from "@/site.config";
import { asset } from "@/lib/asset";
import { tr, ui, type Locale } from "@/lib/i18n";

/** What I am, line by line; then a photo opens from the centre to the full screen and "About" appears on it. */
export default function About({ locale }: { locale: Locale }) {
  const { about } = site;
  return (
    <>
      <section className="scene scene--about" data-scene="" aria-labelledby="about-title">
        <span id="about" className="scene-stop" />
        <div className="stage">
          <p className="roles">
            {about.roles.map((r, i) => (
              <span key={r.es} style={{ "--i": i } as React.CSSProperties}>
                <i>{tr(r, locale)} </i>
              </span>
            ))}
          </p>
          <div className="window">
            <Image src={asset(about.scene.src)} alt={tr(about.scene.alt, locale)} fill sizes="100vw" style={{ objectPosition: about.scene.focus }} />
          </div>
          <div className="about-text">
            <h2 id="about-title">{ui[locale].aboutTitle}</h2>
            <p>{tr(about.intro, locale)}</p>
          </div>
        </div>
      </section>
      <div className="about-more">
        {about.paragraphs.map((p) => (
          <p key={p.es} data-r="">
            {tr(p, locale)}
          </p>
        ))}
      </div>
    </>
  );
}
