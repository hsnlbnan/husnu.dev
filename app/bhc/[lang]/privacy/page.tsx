import type { Metadata } from "next";
import { Blocks, Rich } from "../../blocks";
import { LangSwitch } from "../../chrome";
import { getContent } from "../../content";
import { SITE, bhcLangs, bhcPath, isBhcLang, type BhcLang } from "../../site";

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isBhcLang(params.lang)) return {};
  const c = getContent(params.lang);
  return {
    title: c.meta.privacyTitle,
    description: c.privacy.summary[0],
    alternates: {
      canonical: bhcPath(params.lang, "privacy"),
      languages: Object.fromEntries(bhcLangs.map((l) => [l, bhcPath(l, "privacy")])),
    },
  };
}

export default function Privacy({ params }: { params: { lang: BhcLang } }) {
  const c = getContent(params.lang);
  const p = c.privacy;
  return (
    <article className="bhc-wrap bhc-doc">
      <LangSwitch lang={params.lang} page="privacy" />
      <h1>{p.title}</h1>
      <p className="bhc-meta">
        <time dateTime={SITE.policyDate}>{p.updated}</time>
      </p>

      <aside className="bhc-summary" aria-labelledby="summary">
        <h2 id="summary">{p.summaryTitle}</h2>
        <ul>
          {p.summary.map((s, i) => (
            <li key={i}>
              <Rich text={s} />
            </li>
          ))}
        </ul>
      </aside>

      <nav className="bhc-toc" aria-label={p.title}>
        <ol>
          {p.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title.replace(/^\d+\.\s*/, "")}</a>
            </li>
          ))}
        </ol>
      </nav>

      {p.sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
          <h2 id={`${s.id}-h`}>{s.title}</h2>
          <Blocks body={s.body} />
        </section>
      ))}
    </article>
  );
}
