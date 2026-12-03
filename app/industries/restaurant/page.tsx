import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_URL } from "@/app/data/businessInfo";
import Landing from "./_components/Landing";
import { faq } from "./demos";
import { detailHtml, landingHtml } from "./markup";
import "./landing.css";
import "./kinetic.css";

// Geist, the same typeface as the rest of the site. The root layout loads only
// its regular and bold weights; this page's design also uses the weights in
// between, so it brings the variable font, under a name of its own so no
// other page is affected.
const geist = localFont({
  src: "./geist-variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--rst-geist",
  // No stand-in font: characters Geist lacks (arrows) should come from the
  // system font, as the design expects.
  adjustFontFallback: false,
});

const PATH = "/industries/restaurant";
const TITLE = "Restaurant websites — Kodion Softwares";
const DESCRIPTION =
  "See your restaurant's website before you pay anything. Kodion Softwares builds restaurant websites with menus, bookings and direct online ordering, from $349.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  // A page for sharing with clients. Kept out of search for now.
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
        alt: "Restaurant websites by Kodion Softwares",
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function RestaurantPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Landing className={`kdl ${geist.variable}`} landing={landingHtml} detail={detailHtml} />
    </>
  );
}
