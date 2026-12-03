import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          // Standard exclusions
          "/api/",
          "/admin/",
          // NOTE: Do NOT block /_next/ — Googlebot needs JS, CSS, and the
          // /_next/image optimizer to render and index the site correctly.

          // Old WordPress paths (hack remnants)
          "/*.phtml$",
          "/*.php$",
          "/wp-admin/",
          "/wp-content/",
          "/wp-includes/",
          "/wp-json/",
          "/?p=",
          "/?i=",
          "/?id=",
          "/?page_id=",

          // WordPress taxonomy paths from hack
          "/category/",
          "/tag/",
          "/archive/",
          "/author/",
          "/feed/",
          "/comments/",

          // Casino/gambling spam keyword patterns
          "/*casino*",
          "/*gambling*",
          "/*poker*",
          "/*slots*",
          "/*betting*",
          "/*bitcoin*",
          "/*roulette*",
          "/*blackjack*",
          "/*jackpot*",
          "/*mastercard*",

          // Specific spam URL prefixes from the hack
          "/understanding-",
          "/ideal-ranked",
          "/discover-the-",
          "/online-online-",
          "/csr/",

          // Spam injected into your real subpaths
          "/portfolio/reason-funding",
        ],
      },
    ],
    sitemap: "https://www.kodionsoftwares.com/sitemap.xml",
  };
}