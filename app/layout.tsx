import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import ClientChrome from '@/app/components/ClientChrome';
import MicrosoftClarity from '@/app/components/MicrosoftClarity';
import GoogleAnalyticsLazy from '@/app/components/GoogleAnalyticsLazy';
import Providers from './providers';
import { globalGraph } from '@/app/lib/schema';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  preload: false, // mono is rarely used above the fold
  adjustFontFallback: true,
});

const SITE_URL = 'https://kodionsoftwares.com';
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID; 

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Custom Software Development Company in India | Kodion',
  description:
    'Kodion Softwares builds custom web, mobile & AI software for startups and enterprises. 800+ projects delivered from Mohali, India. Free consultation today.',
  // keywords: "software development company, best software development company, software development firm, software house, IT company, software outsourcing, software consulting, software development agency, software vendor,top software development company for startups in usa, custom software development company, software development company in india, software development company in mohali, software development company for enterprises, web development company, mobile app development company, ai software development company",
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_URL}/`,
    siteName: 'Kodion Softwares',
    title: 'Custom Software Development Company in India | Kodion',
    description:
      'Kodion Softwares builds custom web, mobile & AI software for startups and enterprises. 800+ projects delivered from Mohali, India. Free consultation today.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kodion Softwares - Custom Software Development Company in India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Software Development Company in India | Kodion',
    description:
      'Kodion Softwares builds custom web, mobile & AI software for startups and enterprises. 800+ projects delivered from Mohali, India. Free consultation today.',
    images: ['/og-image.png'],
  },
};

// Inline pre-hydration script — sets the .dark class before paint, so
// dark-mode users don't see a white flash (eliminates a CLS / a11y issue).
const themeInitScript = `(function(){try{var s=localStorage.getItem('darkMode');var d=s==='true'||(!s&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalGraph) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {CLARITY_ID && <MicrosoftClarity clarityId={CLARITY_ID} />}

        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-primary-500 focus:text-white focus:px-4 focus:py-2 focus:rounded-md"
        >
          Skip to main content
        </a>
        <Providers>
          <ClientChrome />
          <Header />
          {children}
          <Footer />
        </Providers>
        {GA_ID && <GoogleAnalyticsLazy gaId={GA_ID} />}
      </body>
    </html>
  );
}
