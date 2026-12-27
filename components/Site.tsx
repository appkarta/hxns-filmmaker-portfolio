import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Strip from "@/components/Strip";
import Work from "@/components/Work";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import CtaBar from "@/components/CtaBar";
import Motion from "@/components/Motion";
import PlayerProvider from "@/components/player/PlayerProvider";
import LanguageMemory from "@/components/LanguageMemory";
import StructuredData from "@/components/StructuredData";
import { homeGraph } from "@/lib/schema";
import { homeHref } from "@/lib/routes";
import { ui, type Locale } from "@/lib/i18n";

/** The home page, rendered once per language. */
export default function Site({ locale }: { locale: Locale }) {
  return (
    <PlayerProvider locale={locale}>
      <StructuredData graph={homeGraph(locale)} />
      <LanguageMemory locale={locale} />
      <a href="#main" className="skip-link">
        {ui[locale].skip}
      </a>
      <Header locale={locale} alternate={homeHref(locale === "es" ? "en" : "es")} />
      <main id="main">
        <Hero locale={locale} />
        <Strip locale={locale} />
        <Work locale={locale} />
        <About locale={locale} />
        <Services locale={locale} />
        <Contact locale={locale} />
      </main>
      <CtaBar locale={locale} />
      <Motion />
    </PlayerProvider>
  );
}
