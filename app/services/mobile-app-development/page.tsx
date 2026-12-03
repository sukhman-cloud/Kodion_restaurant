import type { Metadata } from 'next';
import MobileAppDevContent from "./MobileDevContent";
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Mobile App Development — iOS & Android | Kodion';
const DESCRIPTION = 'Native & cross-platform mobile apps for iOS and Android. Expert Flutter, React Native, Swift & Kotlin developers. MVP in 4–8 weeks. Free quote.';
const PATH = '/services/mobile-app-development';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'mobile app development company, mobile app development services in india, mobile app development cost, mobile app development react native, mobile app development requirements, mobile app development for beginners, mobile app development for healthcare, mobile app development software for android and ios, mobile app development company in india, mobile app development company in mohali, mobile app development company in punjab, mobile app development company in chandigarh, iOS app development, Android app development, Flutter development, React Native development, mobile app development company India, mobile app development course, mobile app development design, how to start mobile app development, cross-platform mobile apps, hire Flutter developers, mobile app development in india, Best platforms for mobile app development in India, Affordable mobile app development packages available, mobile app development company near me, top mobile app development companies, mobile app development services, custom mobile app development, enterprise mobile app development, mobile app design and development, custom mobile app development company, mobile app maintenance services, food delivery app development company, app development company in india for startups, mobile app development company dubai, fintech app development company, healthcare app development company, ecommerce mobile app development company, mobile app development cost in usa, ios and android app development company, on demand app development company, hire mobile app development company for startup uk, mobile app development process, app maintenance, mobile app development trends, mobile app development technologies, mobile app development frameworks, mobile app development tools, mobile app development best practices, cross-platform apps, app developers for hire, ',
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Mobile App Development Services' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function MobileAppDevelopmentPage() {
  return <MobileAppDevContent />
}
