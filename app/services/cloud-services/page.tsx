import type { Metadata } from 'next';
import CloudContent from './cloudContent';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Managed Cloud Services — AWS, Azure & GCP | Kodion';
const DESCRIPTION = 'Managed cloud services on AWS, Azure & GCP — cloud migration, DevOps CI/CD, Kubernetes & infrastructure automation. Get a free assessment today.';
const PATH = '/services/cloud-services';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'cloud and devops services, devops consulting services company, aws devops services for startups, managed cloud services, AWS migration, Azure cloud services, GCP cloud services, DevOps services, cloud infrastructure, Kubernetes, CI/CD pipelines',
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Managed Cloud Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function CloudServicesPage() {
  return <CloudContent />;
}
