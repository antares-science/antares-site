import type { Metadata } from "next";
import Link from "next/link";
import Calculator from "@/components/Calculator";
import { contact, dict, isLocale, locales, type Locale } from "@/lib/i18n";
import { extra } from "@/lib/i18n-extra";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    alternates: {
      canonical: `/${lang}/`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/`])), "x-default": "/hy/" },
    },
  };
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLocale(raw) ? raw : "hy") as Locale;
  const t = dict[lang];
  const tileLinks = [`/${lang}/#print`, `/${lang}/#print`, `/${lang}/#print`, `/${lang}/#publish`];

  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div className="hero-text">
            <p className="kicker light">{t.hero.kicker}</p>
            <h1>{t.hero.title}</h1>
            <p className="lead">{t.hero.text}</p>
            <div className="btns">
              <Link className="btn red" href={`/${lang}/tparan/hashvich/`}>{t.hero.calc}</Link>
              <a className="btn outline" href={contact.whatsapp}>{t.hero.whatsapp}</a>
            </div>
          </div>
          <div className="hero-media" aria-hidden="true">[video: production]</div>
        </div>
      </section>

      <section id="print" className="wrap section">
        <div className="grid4">
          {t.tiles.map((tile, i) => (
            <Link key={tile.title} href={tileLinks[i]} className="tile">
              <span className="num">0{i + 1}</span>
              <h2>{tile.title}</h2>
              <p>{tile.text}</p>
              <span className="more">{tile.cta} →</span>
            </Link>
          ))}
        </div>
        <div className="stats">
          {t.stats.map((s) => (
            <div key={s.label}><div className="stat">{s.value}</div><div className="muted">{s.label}</div></div>
          ))}
        </div>
        <h2 className="h3" style={{ marginTop: 48 }}>{extra[lang as Locale].byType.title}</h2>
        <div className="type-stats">
          {extra[lang as Locale].byType.items.map((s) => (
            <div key={s.label}><div className="stat">{s.value}</div><div className="muted">{s.label}</div></div>
          ))}
        </div>
        <p className="note">{extra[lang as Locale].byType.note} <Link href={`/${lang}/tparan/gner/`}>{extra[lang as Locale].navPrices} →</Link></p>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <p className="kicker">{t.calc.kicker}</p>
            <h2 className="h2">{t.calc.title}</h2>
            <p className="muted">{t.calc.spec}</p>
            <Link href={`/${lang}/tparan/hashvich/`} className="more">{t.calc.full} →</Link>
          </div>
          <Calculator t={t.calc} />
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2">{t.audiences.title}</h2>
        <div className="grid5">
          {t.audiences.items.map((a) => (
            <div key={a.title} className="aud"><h3>{a.title}</h3><p className="muted">{a.text}</p></div>
          ))}
        </div>
      </section>

      <section id="publish" className="band">
        <div className="wrap">
          <p className="kicker">{t.people.kicker}</p>
          <h2 className="h2">{t.people.title}</h2>
          <div className="grid3">
            {t.people.list.map((p) => (
              <div key={p.name} className="person">
                <div className="portrait" aria-hidden="true" />
                <h3>{p.name}</h3>
                <p className="muted">{p.role}</p>
              </div>
            ))}
          </div>
          <Link href={`/${lang}/daran/`} className="more">{t.people.all} →</Link>
        </div>
      </section>

      <section className="daran">
        <div className="wrap split">
          <div>
            <div className="daran-logo">Դարան</div>
            <h2 className="h2">{t.daran.title}</h2>
            <p>{t.daran.text}</p>
          </div>
          <div className="btns"><Link className="btn white" href={`/${lang}/daran/`}>{t.daran.shop}</Link></div>
        </div>
      </section>

      <section className="wrap section grid2">
        <div id="science" className="card navy">
          <p className="kicker light">{t.science.kicker}</p>
          <h2>{t.science.title}</h2>
          <p>{t.science.text}</p>
        </div>
        <div className="card">
          <p className="kicker muted">{t.group.kicker}</p>
          <h2>{t.group.title}</h2>
          <p className="muted">{t.group.text}</p>
        </div>
      </section>
    </>
  );
}
