import type { Metadata } from "next";
import Link from "next/link";
import OrderForm from "@/components/OrderForm";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { extra } from "@/lib/i18n-extra";
import { BOOK_PRICES, PAGE_OPTIONS, RUN_OPTIONS, formatAmd } from "@/lib/prices";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const path = "/tparan/gner/";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = extra[(isLocale(lang) ? lang : "hy") as Locale].prices;
  return {
    title: t.metaTitle,
    description: t.lead,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/hy${path}` },
    },
  };
}

export default async function PricesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLocale(raw) ? raw : "hy") as Locale;
  const { prices: t, form } = extra[lang];
  return (
    <div className="wrap section">
      <h1 className="h1">{t.title}</h1>
      <p className="muted lead-dark">{t.lead}</p>

      <section className="price-block">
        <h2 className="h3">{t.bookTitle}</h2>
        <p className="muted small">{t.bookNote}</p>
        <div className="table-scroll">
          <table className="price-table">
            <thead>
              <tr><th>{t.pagesCol}</th>{RUN_OPTIONS.map((r) => <th key={r}>{r} {t.copies}</th>)}</tr>
            </thead>
            <tbody>
              {PAGE_OPTIONS.map((p) => (
                <tr key={p}><th>{p}</th>{RUN_OPTIONS.map((r) => <td key={r}>{formatAmd(BOOK_PRICES[p][r])}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link href={`/${lang}/tparan/hashvich/`} className="more">→ {lang === "ru" ? "Калькулятор книги" : lang === "en" ? "Book price calculator" : "Գրքի հաշվիչ"}</Link>
      </section>

      <section className="price-block">
        <h2 className="h3">{t.othersTitle}</h2>
        <p className="muted small">{t.othersLead}</p>
        <div className="table-scroll">
          <table className="price-table wide">
            <thead><tr><th>{t.colProduct}</th><th>{t.colIncludes}</th><th>{t.colPrice}</th></tr></thead>
            <tbody>
              {t.products.map((p) => (
                <tr key={p.name}><th>{p.name}</th><td>{p.includes}</td><td><a href="#order">{t.onRequest}</a></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="price-block factors">
        <h2 className="h3">{t.factorsTitle}</h2>
        <ul>{t.factors.map((f) => <li key={f}>{f}</li>)}</ul>
        <p className="note">{t.disclaimer}</p>
      </section>

      <OrderForm f={form} />
    </div>
  );
}
