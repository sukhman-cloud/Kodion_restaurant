import type { Metadata } from 'next';
import AIContent from './aiContent';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'AI & Machine Learning Development Services | Kodion';
const DESCRIPTION = 'Custom AI solutions — ML models, NLP systems, AI chatbots & predictive analytics for healthcare, e-commerce & fintech. Get a free AI audit today.';
const PATH = '/services/ai-development';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: ['ai development services', 'enterprise ai development services', 'ai integration services for saas', 'ai agent development services', 'ai workflow automation for small business', 'ai automation company', 'business process automation with ai', 'ai automation services', 'generative ai consulting services', 'ai mvp development for startups', 'ai software development company india', 'llm integration services for business', 'ai development company in dubai', 'computer vision development company', 'ai chatbot development company', 'machine learning development company', 'custom ai solution development company', 'ai software development company', 'hire ai developers for saas product', 'generative ai development services', 'ai development company', 'custom AI development', 'custom ai software', 'generative ai solutions', 'nlp services', 'computer vision', 'ai model training', 'llm integration', 'machine learning development', 'AI solutions for business', 'NLP development', 'AI chatbot development', 'predictive analytics', 'AI consulting India', 'AI model development'],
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares AI Development Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function AIDevelopmentPage() {
  return <AIContent/>;
}
