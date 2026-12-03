import PPCContent from "./PPCContent";
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'PPC Services — Google & Meta Ads | Kodion';
const DESCRIPTION = 'Data-driven PPC marketing — Google Ads, Meta Ads & LinkedIn campaigns. 3.2x avg ROAS, 42% lower CPC. Get a free PPC audit today.';
const PATH = '/services/ppc';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares PPC Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function PPCPage(){
  return <PPCContent />
}
