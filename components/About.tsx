import Image from "next/image";
import { site } from "@/site.config";
import { asset } from "@/lib/asset";
import { tr, ui, type Locale } from "@/lib/i18n";

export default function About({ locale }: { locale: Locale }) {
  const { about } = site;
  const photo = about.photos[0];
  return (
    <section id="about" className="sec about" aria-labelledby="about-title">
      <figure data-r="frame" data-parallax="">
        <Image src={asset(photo.src)} alt={tr(photo.alt, locale)} width={1086} height={1448} sizes="(max-width: 820px) 100vw, 40vw" />
      </figure>
      <div>
        <h2 id="about-title" className="sr-only">
          {ui[locale].aboutTitle}
        </h2>
        <p className="lead" data-words="">
          {tr(about.intro, locale)}
        </p>
        <div className="prose" data-r="">
          {about.paragraphs.map((p) => (
            <p key={p.es}>{tr(p, locale)}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
