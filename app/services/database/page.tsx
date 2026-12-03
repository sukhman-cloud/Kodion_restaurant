import DBContent from "./DBContent";
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';
import { buildService } from '@/app/lib/schema';

const TITLE = 'Database Design & Optimization Services | Kodion';
const DESCRIPTION = 'Expert database design, migration & optimization for PostgreSQL, MySQL, MongoDB & Redis. 95% migration success, 3x query speedup. Free assessment.';
const PATH = '/services/database';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'database design services, database migration services, database optimization, PostgreSQL development, MongoDB development, MySQL optimization, Redis services',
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Database Services' },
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
  name: 'Database Design & Optimization Services',
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  serviceType: 'Database Services',
});

export default function DatabaseServicesPage() {
  return (
    <>
      {/* Inline JSON-LD in the SSR HTML — no next/script client runtime. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <DBContent />
    </>
  );
}
