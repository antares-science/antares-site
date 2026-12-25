import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../globals.css";
import { contact, dict, isLocale, localeNames, locales } from "@/lib/i18n";
import { extra } from "@/lib/i18n-extra";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const SITE = "https://antares.am";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dict[lang];
  return {
    metadataBase: new URL(SITE),
    title: t.meta.title,
    description: t.meta.description,
    // Preview build: keep out of search engines until launch on antares.am.
    robots: { index: false, follow: false },
  };
}

export default async function LangLayout({ children, params }: {
  children: React.ReactNode; params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict[lang];
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Antares Media Holding",
    url: SITE,
    telephone: contact.phone,
    email: contact.email,
    foundingDate: "1992",
    address: { "@type": "PostalAddress", streetAddress: "50a/1 Mashtots Ave", addressLocality: "Yerevan", addressCountry: "AM" },
  };

  return (
    <html lang={lang}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <header className="site-header">
          <div className="wrap header-row">
            <Link href={`/${lang}/`} className="logo">ANTARES</Link>
            <nav aria-label="Main" className="nav">
              <Link href={`/${lang}/#print`}>{t.nav.print}</Link>
              <Link href={`/${lang}/#print`}>{t.nav.pack}</Link>
              <Link href={`/${lang}/#print`}>{t.nav.gifts}</Link>
              <Link href={`/${lang}/tparan/gner/`}>{extra[lang].navPrices}</Link>
              <Link href={`/${lang}/#publish`}>{t.nav.publish}</Link>
              <Link href={`/${lang}/daran/`} className="daran-link">{t.nav.daran}</Link>
              <Link href={`/${lang}/#science`}>{t.nav.science}</Link>
            </nav>
            <div className="langs">
              {locales.map((l) => (
                <Link key={l} href={`/${l}/`} aria-current={l === lang ? "page" : undefined}>{localeNames[l]}</Link>
              ))}
            </div>
            <a className="btn green small" href={contact.whatsapp}>WhatsApp</a>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div><div className="logo light">ANTARES</div>{t.footer.company}<br />{t.footer.address}</div>
            <div><strong>{t.footer.contact}</strong><br /><a href={contact.phoneHref}>{contact.phone}</a><br /><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
            <div><strong>{t.footer.sections}</strong><br />{t.nav.print} · {t.nav.pack}<br />{t.nav.publish} · {t.nav.daran}</div>
            <div><strong>{t.footer.order}</strong><br /><Link href={`/${lang}/tparan/hashvich/`}>{t.hero.calc}</Link><br /><Link href={`/${lang}/tparan/gner/`}>{extra[lang].navPrices}</Link><br /><a href={contact.whatsapp}>{t.hero.whatsapp}</a></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
