import { BHC_ORIGIN } from "../site";

/** https://big-head-coach.husnu.dev/robots.txt (husnu.dev'in kendi robots.txt'sinden ayrı). */
export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${BHC_ORIGIN}/sitemap.xml\n`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
