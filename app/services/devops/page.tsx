import DevopsContent from './devopsContent';
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'DevOps Services | CI/CD, Kubernetes & IaC — Kodion Softwares';
const DESCRIPTION = 'DevOps services — CI/CD pipelines, Kubernetes, Terraform & monitoring. Accelerate delivery with automated infrastructure. Get a free assessment.';
const PATH = '/services/devops';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares DevOps Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function DevOpsServicesPage(){
  return <DevopsContent />
}
