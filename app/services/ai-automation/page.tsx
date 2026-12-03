import type { Metadata } from 'next';
import AIAutomationContent from './AIAutomationContent';
import { SITE_URL } from '@/app/data/businessInfo';
import { buildService, buildBreadcrumbList } from '@/app/lib/schema';

const TITLE = 'AI Automation Services — Workflow & Process Automation | Kodion';
const DESCRIPTION =
  'AI automation services that automate workflows, business processes, CRM, and customer support. Save time, cut costs & scale faster. Free automation assessment.';
const PATH = '/services/ai-automation';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares AI Automation Services' },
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
  name: 'AI Automation Services',
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  serviceType: 'AI Automation',
});

const breadcrumbSchema = buildBreadcrumbList([
  { name: 'Home', url: `${SITE_URL}/` },
  { name: 'Services', url: `${SITE_URL}/services` },
  { name: 'AI Automation', url: `${SITE_URL}${PATH}` },
]);

export default function AIAutomationPage() {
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
      <AIAutomationContent />
    </>
  );
}
