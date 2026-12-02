import type { Metadata } from "next";
import { LangSwitch } from "../chrome";
import { getContent } from "../content";
import { bhcLangs, bhcPath, isBhcLang, type BhcLang } from "../site";

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isBhcLang(params.lang)) return {};
  const c = getContent(params.lang);
  return {
    title: c.meta.homeTitle,
    description: c.meta.homeDescription,
    alternates: {
      canonical: bhcPath(params.lang, ""),
      languages: Object.fromEntries(bhcLangs.map((l) => [l, bhcPath(l, "")])),
    },
  };
}

export default function Home({ params }: { params: { lang: BhcLang } }) {
  const c = getContent(params.lang);
  const h = c.home;
  return (
    <>
      <section className="bhc-hero">
        <div className="bhc-hero-in">
          <img className="bhc-icon" src="/bhc/icon-512.png" width={168} height={168} alt="" />
          <h1 className="bhc-wordmark">
            <img src="/bhc/wordmark.png" width={480} height={198} alt="Big Head Coach" />
          </h1>
          <p className="bhc-tagline">{h.tagline}</p>
          <div className="bhc-stores" aria-label={h.soon}>
            {h.stores.map((s) => (
              <span key={s} className="bhc-store">
                <small>{h.soon}</small>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bhc-wrap bhc-intro">
        {h.intro.map((t, i) => (
          <p key={i} className={i === 0 ? "bhc-lead" : undefined}>
            {t}
          </p>
        ))}
      </section>

      <section className="bhc-wrap">
        <ul className="bhc-features">
          {h.features.map((f) => (
            <li key={f.title}>
              <h2>{f.title}</h2>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="bhc-wrap">
        <LangSwitch lang={params.lang} page="" />
      </div>
    </>
  );
}
