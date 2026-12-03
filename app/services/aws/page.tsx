import AWSContent from './awsContent';
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'AWS Services | Amazon Web Services Consulting — Kodion';
const DESCRIPTION = 'AWS consulting & managed services — certified architects, cloud migration, cost optimization & 99.9% uptime. Get a free AWS assessment today.';
const PATH = '/services/aws';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares AWS Cloud Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function AWSPage() {
  return <AWSContent />;
}
