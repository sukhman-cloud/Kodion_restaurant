import type { Metadata } from 'next';
import ERPContent from './ERPContent'
import { SITE_URL } from '@/app/data/businessInfo';
import { buildService } from '@/app/lib/schema';

const TITLE = 'Custom ERP Software Development | Kodion';
const DESCRIPTION = 'Custom ERP software for manufacturing, retail & logistics — finance, HR, inventory, sales & CRM modules tailored to your workflows. Free consultation.';
const PATH = '/services/erp-development';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'erp software development company, erp development company in india, erp development company in Punjab, erp development company in mohali, erp development company in chandigarh, erp implementation services company, custom erp for small business, custom erp development services, erp development company near me, enterprise resource planning, erp modules, erp integration, cloud erp development services, erp software development cost, custom erp software development for manufacturing ,custom ERP software development, ERP for manufacturing, manufacturing erp, erp implementation, erp customization, cloud ERP, erp development company in mohali, ERP development company India, inventory management ERP, HR ERP software',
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Custom ERP Software Development' },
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
  name: 'Custom ERP Software Development',
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  serviceType: 'ERP Development',
});

export default function ERPDevelopmentPage() {
  return (
    <>
      {/* Inline JSON-LD in the SSR HTML — no next/script client runtime. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <ERPContent />
    </>
  );
}
