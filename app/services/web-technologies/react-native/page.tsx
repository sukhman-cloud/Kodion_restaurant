import RNContent from './RNContent'
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'React Native App Development — Kodion';
const DESCRIPTION = 'React Native app development — build iOS & Android apps from one JavaScript codebase. Powered by Expo. 60% cost savings. Free consultation.';
const PATH = '/services/web-technologies/react-native';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'React Native App Development Services - Kodion Softwares' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function ReactNativePage() {
  return <RNContent />
}
