import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../bhc.css";
import { BHC_ORIGIN, bhcLangs, isBhcLang, langDir } from "../site";
import { getContent } from "../content";
import { Footer, Header } from "../chrome";

/**
 * Big Head Coach sitesinin kök yerleşimi. husnu.dev'in [locale] yerleşiminden
 * tamamen ayrıdır: kendi <html>'i, kendi stili, analiz yok, dış betik yok.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return bhcLangs.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#1C46BE",
  width: "device-width",
  initialScale: 1,
};

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isBhcLang(params.lang)) return {};
  const c = getContent(params.lang);
  return {
    metadataBase: new URL(BHC_ORIGIN),
    title: c.meta.homeTitle,
    description: c.meta.homeDescription,
    icons: {
      icon: [{ url: "/bhc/icon-32.png", sizes: "32x32", type: "image/png" }, { url: "/bhc/icon-192.png", sizes: "192x192", type: "image/png" }],
      apple: [{ url: "/bhc/icon-180.png", sizes: "180x180" }],
    },
    openGraph: {
      siteName: "Big Head Coach",
      images: [{ url: "/bhc/og.jpg", width: 1200, height: 630 }],
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}

export default function BhcLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isBhcLang(params.lang)) notFound();
  const lang = params.lang;
  const c = getContent(lang);

  return (
    <html lang={lang} dir={langDir[lang]}>
      <body className="bhc">
        <a className="bhc-skip" href="#main">
          {c.nav.skip}
        </a>
        <Header lang={lang} />
        <main id="main" className="bhc-main">
          {children}
        </main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
