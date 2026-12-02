import type { Metadata } from "next";
import { Rich } from "../../blocks";
import { LangSwitch } from "../../chrome";
import { getContent } from "../../content";
import { SITE, bhcLangs, bhcPath, isBhcLang, type BhcLang } from "../../site";

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isBhcLang(params.lang)) return {};
  const c = getContent(params.lang);
  return {
    title: c.meta.supportTitle,
    description: c.support.lead,
    alternates: {
      canonical: bhcPath(params.lang, "support"),
      languages: Object.fromEntries(bhcLangs.map((l) => [l, bhcPath(l, "support")])),
    },
  };
}

export default function Support({ params }: { params: { lang: BhcLang } }) {
  const c = getContent(params.lang);
  const s = c.support;
  const subject = encodeURIComponent(`Big Head Coach · ${s.title}`);
  return (
    <article className="bhc-wrap bhc-doc">
      <LangSwitch lang={params.lang} page="support" />
      <h1>{s.title}</h1>
      <p className="bhc-lead">{s.lead}</p>

      <div className="bhc-contact">
        <a className="bhc-button" href={`mailto:${SITE.contactEmail}?subject=${subject}`}>
          {s.emailLabel}
        </a>
        <p>
          <a href={`mailto:${SITE.contactEmail}`} dir="ltr">
            {SITE.contactEmail}
          </a>
        </p>
        <p className="bhc-hint">{s.emailHint}</p>
      </div>

      <h2>{s.faqTitle}</h2>
      <div className="bhc-faq">
        {s.faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            {f.a.map((a, i) => (
              <p key={i}>
                <Rich text={a} />
              </p>
            ))}
          </details>
        ))}
      </div>
    </article>
  );
}
