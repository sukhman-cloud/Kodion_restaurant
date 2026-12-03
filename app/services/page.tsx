import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';
import { buildItemList } from '@/app/lib/schema';
import { serviceCategories } from '@/app/data/serviceCatalog';
import ServicesContent from './ServicesContent';

const TITLE = 'Software Development Services | Kodion Softwares';
const DESCRIPTION =
  'Custom web apps, mobile apps, AI, ERP, cloud & digital marketing services from Kodion Softwares. 800+ projects delivered worldwide. Get a quote.';
const PATH = '/services';

const allServices = serviceCategories.flatMap((c) => c.services);
const servicesSchema = buildItemList({
  name: 'Software Development Services',
  description: 'Custom software development services offered by Kodion Softwares.',
  items: allServices.map((s) => ({
    name: s.title,
    url: `${SITE_URL}${s.href}`,
    description: s.description,
  })),
});

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'custom software development services, web development, mobile app development, AI development, cloud services, ERP development, digital marketing, hire developers',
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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Software Development Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Inline JSON-LD in the SSR HTML — no next/script client runtime. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <ServicesContent />
    </>
  );
}
