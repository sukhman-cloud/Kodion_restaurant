import { SITE_URL } from "@/app/data/businessInfo";

/**
 * Locale → URL strategy for hreflang.
 *
 * Today the site is single-locale English. We still emit hreflang because:
 *   1. Google uses it to disambiguate when the same URL targets multiple
 *      English-speaking markets (US, GB, AE, IN, AU).
 *   2. It establishes the URL pattern we'll switch to once locale-prefixed
 *      routes (e.g. `/en-gb/services/...`) ship — change `urlBuilder` only.
 *
 * When real locale subpaths land, swap `urlBuilder` to e.g.:
 *   urlBuilder: (path, locale) => `${SITE_URL}/${locale}${path}`
 */

type SupportedLocale = "en" | "en-US" | "en-GB" | "en-AE" | "en-IN" | "en-AU";

interface LocaleConfig {
  hreflang: SupportedLocale | "x-default";
  urlBuilder: (path: string) => string;
}

// Until per-locale routes exist, every variant points at the canonical English URL.
// Google treats this as a valid declaration of regional targeting.
const sameUrl = (path: string) => `${SITE_URL}${path}`;

const LOCALES: LocaleConfig[] = [
  { hreflang: "x-default", urlBuilder: sameUrl },
  { hreflang: "en", urlBuilder: sameUrl },
  { hreflang: "en-US", urlBuilder: sameUrl },
  { hreflang: "en-GB", urlBuilder: sameUrl },
  { hreflang: "en-AE", urlBuilder: sameUrl },
  { hreflang: "en-IN", urlBuilder: sameUrl },
];

/**
 * Build the `alternates.languages` map for a given path.
 *
 * Usage in any `page.tsx`:
 *   export const metadata: Metadata = {
 *     alternates: {
 *       canonical: `${SITE_URL}/services/web-development`,
 *       languages: buildHreflang('/services/web-development'),
 *     },
 *   };
 */
export function buildHreflang(path: string): Record<string, string> {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return LOCALES.reduce<Record<string, string>>((acc, { hreflang, urlBuilder }) => {
    acc[hreflang] = urlBuilder(normalized);
    return acc;
  }, {});
}
