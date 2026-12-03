import CVContent from './CVContent';
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Computer Vision Services | AI Vision Solutions — Kodion';
const DESCRIPTION = 'Custom computer vision services — object detection, image segmentation, OCR & anomaly detection. 99.1% accuracy. Get a free assessment today.';
const PATH = '/services/computer-vision';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Computer Vision Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function ComputerVisionPage() {
  return <CVContent />;
}
