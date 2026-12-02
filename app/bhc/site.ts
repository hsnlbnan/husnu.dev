/**
 * Big Head Coach tanıtım ve destek sitesi.
 *
 * Bu sayfalar husnu.dev projesinin içinde yaşar ama ayrı bir alt alan
 * adından servis edilir: https://big-head-coach.husnu.dev
 * Yönlendirme middleware.ts içinde, app-ads.txt / robots.txt / sitemap.xml
 * için yeniden yazmalar next.config.mjs içinde.
 *
 * Mağaza panellerine girilecek adresler:
 *   Pazarlama / geliştirici sitesi : https://big-head-coach.husnu.dev
 *   Gizlilik politikası            : https://big-head-coach.husnu.dev/privacy  (tr: /tr/privacy, de: /de/privacy, ar: /ar/privacy)
 *   Destek                         : https://big-head-coach.husnu.dev/support
 */

export const BHC_HOST = "big-head-coach.husnu.dev";
export const BHC_ORIGIN = `https://${BHC_HOST}`;

/** Uygulamanın içindeki rotalar bu önekin altında durur; dışarıya hiç görünmez. */
export const BHC_PREFIX = "/bhc";

export const bhcLangs = ["en", "tr", "de", "ar"] as const;
export type BhcLang = (typeof bhcLangs)[number];
export const bhcDefaultLang: BhcLang = "en";

export function isBhcLang(value: string): value is BhcLang {
  return (bhcLangs as readonly string[]).includes(value);
}

/** Dışarıya görünen yol: varsayılan dil önek almaz. */
export function bhcPath(lang: BhcLang, page: "" | "privacy" | "support"): string {
  const tail = page ? `/${page}` : "";
  if (lang === bhcDefaultLang) return tail || "/";
  return `/${lang}${tail}`;
}

export const SITE = {
  appName: "Big Head Coach",
  /**
   * Veri sorumlusu ve yayıncı. Apple / Google geliştirici hesabındaki adla
   * birebir aynı olmalı. Tam ticari unvan (ör. "... Ltd. Şti.") ve adres
   * KVKK aydınlatma yükümlülüğü için gereklidir; kesinleşince buraya yaz.
   */
  publisher: "Age Ajans",
  publisherAddress: "",
  /** Gizlilik ve destek talepleri bu adrese gelir. Mağaza panellerinde de aynı adres olmalı. */
  contactEmail: "hi@husnu.dev",
  /** Politika metninin yürürlük tarihi (ISO). Metin değişince güncelle. */
  policyDate: "2026-12-02",
  /**
   * AdMob yayıncı kimliği (pub-XXXXXXXXXXXXXXXX). Sunucuda
   * /opt/stacks/husnu-dev/.env içine BHC_ADMOB_PUBLISHER_ID olarak girilir; boşsa
   * /app-ads.txt 404 döner (yanlış bir dosya yayınlamaktan iyidir).
   */
  publisherIdEnv: "BHC_ADMOB_PUBLISHER_ID",
} as const;

export const langNames: Record<BhcLang, string> = {
  en: "English",
  tr: "Türkçe",
  de: "Deutsch",
  ar: "العربية",
};

export const langDir: Record<BhcLang, "ltr" | "rtl"> = {
  en: "ltr",
  tr: "ltr",
  de: "ltr",
  ar: "rtl",
};
