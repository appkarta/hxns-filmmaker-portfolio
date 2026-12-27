import type { Metadata } from "next";
import { fontClasses, securityMeta } from "@/lib/document";
import { localeHref } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "404 | HXNS",
  robots: { index: false },
};

/** One 404 for both languages (the site has an English and a Spanish root layout). */
export default function GlobalNotFound() {
  return (
    <html lang="es" className={fontClasses}>
      <head>{securityMeta}</head>
      <body>
        <main className="nf-page">
          <p className="dim">Error 404</p>
          <h1 className="nf-code">
            404
          </h1>
          <p className="nf-text">
            Este plano no llegó al montaje final.
            <br />
            <span lang="en" className="dim">
              This shot didn&apos;t make the final cut.
            </span>
          </p>
          <div className="nf-links">
            <a href={localeHref("es")} className="btn btn--blue">
              Volver al inicio
            </a>
            <a href={localeHref("en")} className="btn" lang="en">
              Back to the reel
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
