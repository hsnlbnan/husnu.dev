import { SITE } from "../site";

/**
 * https://big-head-coach.husnu.dev/app-ads.txt
 *
 * AdMob, geliştirici sitesi big-head-coach.husnu.dev olduğunda önce bu
 * adrese, sonra husnu.dev/app-ads.txt adresine bakar. Yayıncı kimliği
 * sunucudaki ortam değişkeninden (BHC_ADMOB_PUBLISHER_ID) okunur; tanımlı değilse gerçek bir 404 döner,
 * çünkü yanlış ya da boş bir dosya, hiç dosya olmamasından daha kötüdür.
 *
 * Google'ın resmi satırı: google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
 */
export const dynamic = "force-dynamic";

export function GET() {
  const raw = (process.env[SITE.publisherIdEnv] ?? "").trim();
  const id = raw.startsWith("pub-") ? raw : raw ? `pub-${raw}` : "";
  if (!/^pub-\d{16}$/.test(id)) {
    return new Response("Not found\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  return new Response(`google.com, ${id}, DIRECT, f08c47fec0942fa0\n`, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
