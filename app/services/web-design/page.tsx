import type { Metadata } from 'next';
import WDContent from './WDContent';
import { SITE_URL } from '@/app/data/businessInfo';
import { buildService } from '@/app/lib/schema';

const TITLE = 'UI/UX Web Design Services — Conversion-Focused | Kodion';
const DESCRIPTION = 'Professional UI/UX web design — responsive design, brand identity, landing pages & design systems built for conversion. Get a free design audit.';
const PATH = '/services/web-design';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'UI/UX design services, web design company India, responsive web design, brand identity design, landing page design, design systems, Figma design',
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares UI/UX Web Design Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

const serviceSchema = buildService({
  name: 'UI/UX & Web Design Services',
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  serviceType: 'Web Design',
});

export default function WebDesignPage(){
  return (
    <>
      {/* Inline JSON-LD in the SSR HTML — no next/script client runtime. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <WDContent />
    </>
  );
}
