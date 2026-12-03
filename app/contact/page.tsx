import ContactContent from './ContactContent'
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';
import { buildContactPage, buildBreadcrumbList } from '@/app/lib/schema';

const TITLE = 'Contact Kodion — Software Development Company India';
const DESCRIPTION =
  'Contact Kodion Softwares to discuss your web, mobile, or AI project. Based in Mohali, India, serving clients worldwide. Get a free quote today.';
const PATH = '/contact';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'contact Kodion Softwares, software development company India, hire developers Mohali, get a quote, free consultation',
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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Contact Kodion Softwares' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

// Structured data, emitted as plain inline JSON-LD in the SSR HTML — no
// next/script runtime and no client-side injection. The breadcrumb schema is
// built here so the page no longer depends on the client <Breadcrumbs>
// component (which rendered hidden and existed only to emit this schema).
const contactPageSchema = buildContactPage();
const breadcrumbSchema = buildBreadcrumbList([
  { name: 'Home', url: `${SITE_URL}/` },
  { name: 'Contact', url: `${SITE_URL}${PATH}` },
]);

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactContent />
    </>
  );
}
