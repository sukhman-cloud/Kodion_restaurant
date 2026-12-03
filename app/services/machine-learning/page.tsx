import MLContent from './MLContent';
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Machine Learning Services | Custom ML Solutions — Kodion';
const DESCRIPTION = 'Custom machine learning services — predictive models, MLOps pipelines & deep learning at 96.8% accuracy. Start your ML project today.';
const PATH = '/services/machine-learning';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Machine Learning Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function MachineLearningPage() {
  return <MLContent />
};
