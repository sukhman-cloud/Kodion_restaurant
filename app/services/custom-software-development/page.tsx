import type { Metadata } from 'next';
import CustomSoftwareContent from './CustomSoftwareContent';
import { SITE_URL } from '@/app/data/businessInfo';
import { buildService, buildBreadcrumbList } from '@/app/lib/schema';

const TITLE = 'Custom Software Development Services & Company | Kodion';
const DESCRIPTION =
  'Custom software development services — web, mobile, SaaS & enterprise software built around your workflows. 800+ projects delivered. Free consultation.';
const PATH = '/services/custom-software-development';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Custom Software Development Services' },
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
  name: 'Custom Software Development Services',
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  serviceType: 'Custom Software Development',
});

const breadcrumbSchema = buildBreadcrumbList([
  { name: 'Home', url: `${SITE_URL}/` },
  { name: 'Services', url: `${SITE_URL}/services` },
  { name: 'Custom Software Development', url: `${SITE_URL}${PATH}` },
]);

export default function CustomSoftwareDevelopmentPage() {
  return (
    <>
      {/* Inline JSON-LD in the SSR HTML — no next/script client runtime. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CustomSoftwareContent />
    </>
  );
}
