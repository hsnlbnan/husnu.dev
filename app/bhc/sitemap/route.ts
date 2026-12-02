import { BHC_ORIGIN, SITE, bhcLangs, bhcPath } from "../site";

/** https://big-head-coach.husnu.dev/sitemap.xml, hreflang alternatifleriyle. */
export function GET() {
  const pages = ["", "privacy", "support"] as const;
  const urls = pages
    .flatMap((page) =>
      bhcLangs.map((lang) => {
        const alts = bhcLangs
          .map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${BHC_ORIGIN}${bhcPath(l, page)}"/>`)
          .join("");
        return `<url><loc>${BHC_ORIGIN}${bhcPath(lang, page)}</loc><lastmod>${SITE.policyDate}</lastmod>${alts}</url>`;
      })
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
}
