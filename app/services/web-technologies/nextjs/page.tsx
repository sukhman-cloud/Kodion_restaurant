import NextJsContent from './NextContent'
import type { Metadata } from 'next';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Next.js Development Services — Kodion';
const DESCRIPTION = 'Expert Next.js development services. We build full-stack, SEO-optimized web apps with SSR, SSG & App Router. Free consultation today.';
const PATH = '/services/web-technologies/nextjs';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'hire next js developers, next js development company, hire next js developers for ecommerce website, Next.js development services, Next.js development company, server side rendering, seo friendly framework, hire Next.js developers for web app development, custom Next.js development, Next.js web application development, Next.js dashboard development, enterprise Next.js apps, scalable Next.js applications, full stack Next.js development, progressive web apps with Next.js, hire dedicated Next.js developers for startup, React framework, server-side rendering with Next.js, static site generation with Next.js',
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
      { url: '/og-image.png', width: 1200, height: 630, alt: 'Next.js Development Services - Kodion Softwares' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function NextJsPage() {
  return <NextJsContent />;
}
