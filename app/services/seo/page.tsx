import type { Metadata } from 'next';
import SEOContent from "./SEOContent";
import { SITE_URL } from '@/app/data/businessInfo';
import { buildHreflang } from '@/app/lib/hreflang';

const TITLE = 'SEO Services — Rank #1 on Google | Kodion Softwares';
const DESCRIPTION = 'Expert SEO services — technical audits, keyword strategy, on-page optimization & link building. 420% avg organic traffic growth. Get a free audit.';
const PATH = '/services/seo';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords:
  //   'SEO services, search engine optimization, technical SEO audit, keyword research, on-page SEO, link building, local SEO, SEO company India, organic traffic growth',
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
    languages: buildHreflang(PATH),
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_URL}${PATH}`,
    siteName: 'Kodion Softwares',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kodion Softwares SEO Services — Rank #1 on Google',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function SEOPage() {
  return <SEOContent/>
}
