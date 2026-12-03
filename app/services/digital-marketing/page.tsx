import type { Metadata } from 'next';
import DMContent from "./DMContent";
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Digital Marketing Services for Tech & SaaS | Kodion';
const DESCRIPTION = 'Data-driven digital marketing for startups & growing businesses — SEO, PPC, content & automation. 3.2x avg ROAS. Get a free marketing audit today.';
const PATH = '/services/digital-marketing';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'digital marketing services, SEO services, PPC management, content marketing, social media marketing, marketing automation, B2B SaaS marketing',
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_URL}${PATH}`,
    siteName: 'Kodion Softwares',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Digital Marketing Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function DigitalMarketingPage() {
  return <DMContent />
}
