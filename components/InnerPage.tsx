import CtaBar from "@/components/CtaBar";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import StructuredData from "@/components/StructuredData";
import { homeHref } from "@/lib/routes";
import { ui, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  /** This page in the other language */
  alternate: string;
  graph: object[];
  formType: number;
  children: React.ReactNode;
};

/** Shell of the service and project pages: header, content, contact form and footer. */
export default function InnerPage({ locale, alternate, graph, formType, children }: Props) {
  return (
    <>
      <StructuredData graph={graph} />
      <a href="#main" className="skip-link">
        {ui[locale].skip}
      </a>
      <Header locale={locale} alternate={alternate} />
      <main id="main">
        {children}
        <Contact locale={locale} formType={formType} />
      </main>
      <CtaBar locale={locale} />
      <Motion />
    </>
  );
}

export function Crumbs({ locale, section, current }: { locale: Locale; section: { label: string; hash: string }; current: string }) {
  const t = ui[locale];
  return (
    <nav className="crumbs" aria-label={t.breadcrumb}>
      <a href={homeHref(locale)}>{t.home}</a>
      <a href={homeHref(locale, section.hash)}>{section.label}</a>
      <span aria-current="page">{current}</span>
    </nav>
  );
}
