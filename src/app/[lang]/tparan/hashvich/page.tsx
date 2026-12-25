import type { Metadata } from "next";
import Calculator from "@/components/Calculator";
import { contact, dict, isLocale, locales, type Locale } from "@/lib/i18n";
import { extra } from "@/lib/i18n-extra";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = dict[(isLocale(lang) ? lang : "hy") as Locale];
  return {
    title: t.meta.calcTitle,
    alternates: {
      canonical: `/${lang}/tparan/hashvich/`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/tparan/hashvich/`])),
    },
  };
}

export default async function CalcPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const t = dict[(isLocale(raw) ? raw : "hy") as Locale].calc;
  const f = extra[(isLocale(raw) ? raw : "hy") as Locale].form;
  return (
    <div className="wrap section">
      <h1 className="h1">{t.pageTitle}</h1>
      <p className="muted lead-dark">{t.pageText}</p>
      <p className="muted">{t.spec}</p>
      <Calculator t={t} full>
        <form className="order-form" action="#" aria-label={t.send}>
          <label className="drop">
            <strong>{t.upload}</strong>
            <span className="muted">{t.uploadHint}</span>
            <input type="file" accept=".pdf" multiple />
          </label>
          <fieldset className="opts">
            <legend>{t.contacts}</legend>
            <div className="fields">
              <label>{f.deadline}<input type="date" name="deadline" /></label>
              <label>{t.name}<input type="text" name="name" autoComplete="name" /></label>
              <label>{t.phone}<input type="tel" name="phone" autoComplete="tel" /></label>
              <label>{t.email}<input type="email" name="email" autoComplete="email" /></label>
            </div>
          </fieldset>
          <button type="submit" className="btn red">{t.send}</button>
          <a href={contact.whatsapp} className="more">WhatsApp →</a>
          <p className="note">{t.disclaimer} {t.term}</p>
        </form>
      </Calculator>
    </div>
  );
}
