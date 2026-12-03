import WDContent from "./WDContent"
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';
import { buildService } from '@/app/lib/schema';

const TITLE = 'Web App Development — React & Next.js | Kodion';
const DESCRIPTION = 'Custom web applications for startups & enterprises with React, Next.js & Node.js. Scalable, SEO-optimized, shipped in 2–4 weeks. Free consultation.';
const PATH = '/services/web-development';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'web application development services, custom web portal development services, enterprise web application development services uk, saas web application development company, How much does web app development cost?, custom web app development company, custom web application development, web app development cost for startup, real estate web application development company,custom web development services dubai, web application development company in india, web app maintenance and support services, full stack web development company, b2b web application development company, scalable web application development for saas, progressive web app development company, hire web app development company for startups in usa, React development, Next.js development, Node.js development, SaaS development, enterprise web apps, web app developers, scalable web applications, full stack web development, progressive web apps, enterprise web portals, SaaS web platform, hire React developers',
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Custom Web Development Services' },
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
  name: 'Custom Web Development Services',
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  serviceType: 'Web Development',
});

export default function WebDevelopmentPage() {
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
