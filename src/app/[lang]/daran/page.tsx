import type { Metadata } from "next";
import { dict, isLocale, locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = dict[(isLocale(lang) ? lang : "hy") as Locale];
  return {
    title: t.meta.daranTitle,
    alternates: { canonical: `/${lang}/daran/`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/daran/`])) },
  };
}

export default async function DaranPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const t = dict[(isLocale(raw) ? raw : "hy") as Locale].daran;
  const storeLd = {
    "@context": "https://schema.org", "@type": "BookStore", name: "Դարան / Daran",
    address: { "@type": "PostalAddress", streetAddress: "16a Isahakyan St", addressLocality: "Yerevan", addressCountry: "AM" },
    parentOrganization: { "@type": "Organization", name: "Antares Media Holding" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeLd) }} />
      <section className="daran">
        <div className="wrap section">
          <div className="daran-logo">Դարան</div>
          <h1 className="h1">{t.pageTitle}</h1>
          <p>{t.text}</p>
        </div>
      </section>
      <div className="wrap section">
        <p className="kicker">{t.soon}</p>
        <p className="muted">{t.pageText}</p>
      </div>
    </>
  );
}
