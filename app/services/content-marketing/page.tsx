import CMContent from './CMContent';
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Content Marketing Services — SEO Blogs & Strategy | Kodion';
const DESCRIPTION = 'Strategic content marketing — SEO blogs, videos, whitepapers & email campaigns that generate 6x more leads. Get a free content audit today.';
const PATH = '/services/content-marketing';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Content Marketing Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function ContentMarketingPage() {
  return < CMContent />
}
