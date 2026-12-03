import MAContent from "./MAContent";
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Marketing Automation & CRM Services | Kodion';
const DESCRIPTION = 'Marketing automation services — lead scoring, email workflows, CRM integration & chatbots. Save 80% of manual time. Get a free automation audit.';
const PATH = '/services/marketing-automation';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Marketing Automation Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function MarketingAutomationPage(){
  return <MAContent />
}
