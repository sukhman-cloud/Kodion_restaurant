import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';
import { buildItemList, buildBreadcrumbList } from '@/app/lib/schema';
import { industries } from '@/app/data/industryData';
import IndustriesContent from './IndustriesContent';

const TITLE = 'Industries We Serve | Kodion Softwares';
const DESCRIPTION =
  'Industries we serve — E-Commerce, Education, Healthcare, Real Estate, Finance & more. See our software projects and solutions for every sector.';
const PATH = '/industries';

const industriesSchema = buildItemList({
  name: 'Industries We Serve',
  description: 'Industries served by Kodion Softwares with tailored software solutions.',
  items: industries.map((i) => ({
    name: i.name,
    url: `${SITE_URL}/industries/${i.slug}`,
    description: i.shortDescription,
  })),
});

// Built statically so the page no longer needs the client <Breadcrumbs>
// component (it rendered hidden and existed only to emit this schema).
const breadcrumbSchema = buildBreadcrumbList([
  { name: 'Home', url: `${SITE_URL}/` },
  { name: 'Industries', url: `${SITE_URL}${PATH}` },
]);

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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Industries Served by Kodion Softwares' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function IndustriesPage() {
  return (
    <>
      {/* Inline JSON-LD in the SSR HTML — no next/script runtime, no client injection. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(industriesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <IndustriesContent />
    </>
  );
}
