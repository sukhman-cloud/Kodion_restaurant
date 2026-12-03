import NLPContent from "./NLPContent";
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'NLP Services | Natural Language Processing — Kodion';
const DESCRIPTION = 'Custom NLP services — sentiment analysis, entity recognition, chatbots & translation. 50+ languages, 94%+ accuracy. Build your NLP solution today.';
const PATH = '/services/nlp';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares NLP Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function NLPPage() {
  return <NLPContent />
}
