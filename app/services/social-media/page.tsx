import SocialContent from "./SocialContent"
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Social Media Marketing Services | Kodion Softwares';
const DESCRIPTION = 'Full-service social media marketing — Instagram, LinkedIn, Facebook & YouTube. 850% avg follower growth. Get a free social media audit today.';
const PATH = '/services/social-media';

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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Social Media Marketing Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function SocialMediaPage() {
  return <SocialContent />
}
