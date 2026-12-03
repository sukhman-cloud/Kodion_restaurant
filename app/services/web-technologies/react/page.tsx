import ReactContent from './ReactContent'
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'React.js Development Services — Kodion';
const DESCRIPTION = 'Custom React.js development services by Kodion. We build scalable SPAs, dashboards & enterprise apps with React & TypeScript. Free consultation.';
const PATH = '/services/web-technologies/react';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'react development services, react.js development company, hire react developers for web app development, custom react development, react web application development, react dashboard development, enterprise react apps, scalable react applications, full stack react development, progressive web apps with react, hire dedicated react developers for startup, react components, single page application, frontend development, reactjs developers, react js development, react js development company, hire React developers',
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'React.js Development Services - Kodion Softwares' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function ReactJSPage() {
    return <ReactContent />;
}
