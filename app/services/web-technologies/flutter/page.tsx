import FlutterContent from './FlutterContent'
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Flutter App Development Services — Kodion';
const DESCRIPTION = 'Flutter app development services — one codebase for iOS, Android, Web & Desktop. Build cross-platform apps with expert Dart developers. Start free.';
const PATH = '/services/web-technologies/flutter';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'flutter app development company, hire flutter developers, hire flutter developers for cross platform app',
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Flutter App Development Services - Kodion Softwares' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function FlutterPage() {
  return <FlutterContent />;
}
