import NodeContent from './NodeContent'
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Node.js Development Services — Kodion';
const DESCRIPTION = 'Custom Node.js development — REST APIs, real-time apps & microservices built with Express, NestJS & Fastify. Free consultation today.';
const PATH = '/services/web-technologies/nodejs';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Node.js Development Services - Kodion Softwares' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function NodeJSPage() {
    return <NodeContent />;
}
