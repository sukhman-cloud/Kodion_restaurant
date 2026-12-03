import type { Metadata } from "next";
import { Anton, Bodoni_Moda, Instrument_Serif } from "next/font/google";
import { SITE_URL } from "@/app/data/businessInfo";
import { faqItems } from "./data";
import Experience from "./_components/Experience";
import "./restaurant.css";

// The page itself is set in the site's own typeface (Geist, loaded by the root
// layout), the same as every other page.
//
// The three faces below are used only inside the sample restaurant websites,
// because a restaurant's website carries its own brand. Nothing outside those
// previews uses them.
const serif = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--rst-serif",
  display: "swap",
});
const poster = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--rst-poster",
  display: "swap",
  preload: false,
});
const cafe = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--rst-cafe",
  display: "swap",
  preload: false,
});

const PATH = "/industries/restaurant";
const TITLE = "Restaurant Website Design & Development | Kodion Softwares";
const DESCRIPTION =
  "Kodion Softwares designs and builds restaurant websites with online menus, table booking and direct online ordering. See the websites and pick the one you need.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  // A showcase page for sharing with clients. Kept out of search for now.
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}${PATH}`,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Kodion Softwares",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Restaurant Website Design & Development - Kodion Softwares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function RestaurantPage() {
  return (
    <main
      id="home"
      className={`rst ${serif.variable} ${poster.variable} ${cafe.variable}`}
    >
      <Experience />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Restaurant Website Design and Development",
            provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
            description:
              "Website design and development for restaurants, cafés, bars and cloud kitchens, with online menus, table booking and direct online ordering.",
            url: `${SITE_URL}${PATH}`,
          }),
        }}
      />
    </main>
  );
}
