import { SITE, bhcLangs, bhcPath, langNames, type BhcLang } from "./site";
import { getContent } from "./content";

type Page = "" | "privacy" | "support";

/**
 * Bağlantılar düz <a>: sayfalar statik, alt alan adında middleware yolları
 * yeniden yazdığı için Next'in istemci tarafı yönlendiricisine gerek yok.
 */

export function Header({ lang }: { lang: BhcLang }) {
  const c = getContent(lang);
  return (
    <header className="bhc-header">
      <nav className="bhc-nav" aria-label="Big Head Coach">
        <a className="bhc-brand" href={bhcPath(lang, "")}>
          <img src="/bhc/icon-192.png" width={40} height={40} alt="" />
          <span>Big Head Coach</span>
        </a>
        <ul className="bhc-links">
          <li>
            <a href={bhcPath(lang, "privacy")}>{c.nav.privacy}</a>
          </li>
          <li>
            <a href={bhcPath(lang, "support")}>{c.nav.support}</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function LangSwitch({ lang, page }: { lang: BhcLang; page: Page }) {
  const c = getContent(lang);
  return (
    <nav className="bhc-langs" aria-label={c.nav.language}>
      {bhcLangs.map((l) => (
        <a
          key={l}
          href={bhcPath(l, page)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "page" : undefined}
        >
          {langNames[l]}
        </a>
      ))}
    </nav>
  );
}

export function Footer({ lang }: { lang: BhcLang }) {
  const c = getContent(lang);
  return (
    <footer className="bhc-footer">
      <div className="bhc-footer-in">
        <ul className="bhc-links bhc-links-footer">
          <li>
            <a href={bhcPath(lang, "")}>{c.nav.home}</a>
          </li>
          <li>
            <a href={bhcPath(lang, "privacy")}>{c.nav.privacy}</a>
          </li>
          <li>
            <a href={bhcPath(lang, "support")}>{c.nav.support}</a>
          </li>
          <li>
            <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
          </li>
        </ul>
        <p>
          © 2026 {SITE.publisher}. {c.footer.rights}
        </p>
      </div>
    </footer>
  );
}
