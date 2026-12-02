import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";
import { BHC_HOST, BHC_PREFIX, bhcDefaultLang, isBhcLang } from "@/app/bhc/site";

/**
 * "as-needed" locale prefix yönlendirmesi.
 *
 *   /            -> app/[locale]/page.tsx        (locale = "en", URL değişmez)
 *   /liked       -> app/[locale]/liked/page.tsx  (locale = "en", URL değişmez)
 *   /tr          -> app/[locale]/page.tsx        (locale = "tr")
 *   /tr/liked    -> app/[locale]/liked/page.tsx  (locale = "tr")
 *   /en/liked    -> 308 -> /liked                (çift içerik oluşmasın)
 *
 * İngilizce kök URL'de kaldığı için mevcut tüm bağlantılar, sıralamalar ve
 * paylaşılmış linkler aynen çalışmaya devam ediyor.
 */

const PUBLIC_FILE = /\.[^/]+$/;

/**
 * big-head-coach.husnu.dev (Big Head Coach oyununun sitesi).
 * Aynı "as-needed" düzen: İngilizce önek almaz, diğer diller /tr, /de, /ar.
 *
 *   /             -> app/bhc/[lang]/page.tsx           (lang = "en")
 *   /privacy      -> app/bhc/[lang]/privacy/page.tsx   (lang = "en")
 *   /tr/support   -> app/bhc/[lang]/support/page.tsx   (lang = "tr")
 *   /en/privacy   -> 308 -> /privacy
 *
 * Yerelde denemek için: http://big-head-coach.localhost:3000
 */
function isBhcHost(host: string): boolean {
  return host === BHC_HOST || host === "big-head-coach.localhost";
}

function bhcMiddleware(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  const [, first = "", ...rest] = pathname.split("/");

  if (first === bhcDefaultLang) {
    const url = request.nextUrl.clone();
    url.pathname = `/${rest.join("/")}`;
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = isBhcLang(first)
    ? `${BHC_PREFIX}${pathname}`
    : `${BHC_PREFIX}/${bhcDefaultLang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();

  if (isBhcHost(host)) {
    return bhcMiddleware(request);
  }

  // İç yol (/bhc/...) ana alan adında görünmesin: alt alan adına yönlendir.
  // Vercel önizleme adreslerinde ise olduğu gibi açılır, böylece birleştirmeden
  // önce sayfalar denenebilir.
  if (pathname === BHC_PREFIX || pathname.startsWith(`${BHC_PREFIX}/`)) {
    if (host === "husnu.dev" || host === "www.husnu.dev") {
      const [, , lang = bhcDefaultLang, ...rest] = pathname.split("/");
      const tail = rest.length ? `/${rest.join("/")}` : "";
      const publicPath = lang === bhcDefaultLang ? tail || "/" : `/${lang}${tail}`;
      return NextResponse.redirect(`https://${BHC_HOST}${publicPath}`, 308);
    }
    return NextResponse.next();
  }

  // Varsayılan dil hiçbir zaman URL'de görünmemeli; görünürse kalıcı olarak
  // prefix'siz sürüme yönlendir.
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const stripped = pathname.slice(`/${defaultLocale}`.length) || "/";
    const url = request.nextUrl.clone();
    url.pathname = stripped;
    return NextResponse.redirect(url, 308);
  }

  const hasLocalePrefix = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (hasLocalePrefix) {
    return NextResponse.next();
  }

  // Prefix yok -> varsayılan dile iç yönlendirme (rewrite: URL değişmez).
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // API route'ları, Next.js iç dosyaları ve uzantılı statik dosyalar hariç
  // her istek middleware'den geçer.
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
