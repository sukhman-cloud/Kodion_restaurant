import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';
import { buildAboutPage, buildFAQPage } from '@/app/lib/schema';
import { aboutPageFAQs } from '@/app/data/company';
import AboutContent from './AboutContent';

const TITLE = 'About Kodion Softwares — Custom Software Company India';
const DESCRIPTION =
  'Kodion Softwares — a custom software development company founded 2017 in Mohali, India. 800+ projects delivered for 100+ global clients. Talk to us.';
const PATH = '/about';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'Best web and Mobile Solutions Designed to grow Your Business, about Kodion Softwares, custom software development company in Punjab, custom software development company in India, custom software development company Mohali, custom software development company in Chandigarh, custom software development company in Mohali, software company India, software company Mohali, software company Punjab, software company near me, software company near Chandigarh, IT company Punjab, IT company Mohali, IT company in Bestech, web app development, mobile app development, AI solutions, Best Company for custom software development in India, top software development company in India, software development company in India for startups, software development company in India for enterprises, custom software development services in India, custom software development solutions in India, custom software development firm in India, custom software development agency in India, custom software development agency in Mohali',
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
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'About Kodion Softwares - Custom Software Development Company in Mohali, India',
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

// Structured data — emitted as plain inline JSON-LD in the SSR HTML so the
// page shell stays a Server Component (no next/script client runtime).
const aboutPageSchema = buildAboutPage();
const aboutFAQSchema = buildFAQPage(aboutPageFAQs);

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutFAQSchema) }}
      />
      <AboutContent />
    </>
  );
}