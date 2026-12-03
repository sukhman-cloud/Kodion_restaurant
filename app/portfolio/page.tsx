
import type { Metadata } from 'next';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import Link from 'next/link';
import PortfolioContent from './PortfolioContent';
import WobbleText from '@/app/components/WobbleText';
// import AboutSection from './AboutSection';
import PlaygroundSection from './PlaygroundSection';
import CtaCardsSection from './CtaCardsSection';
import HeroCarouselSection from './HeroCarouselSection';
import StatsSection from '../components/StatsSection';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import { SITE_URL } from '@/app/data/businessInfo';

const portfolioItems = [
  { name: 'Rhinolister – Full-Stack SaaS Support', url: 'https://www.rhinolister.com/' },
  { name: 'TradeViews – Predictive Dialer Dashboard', url: 'https://tradeviews.net/' },
  { name: 'ClearGive – Long-Term PHP Development', url: 'https://cleargive.com/' },
  { name: 'MyClearPayments – WooCommerce E-commerce', url: 'https://myclearpayments.com/' },
  { name: 'FSanFelipe – Full-Stack WordPress Development', url: 'https://fsanfelipe.org/' },
];

const portfolioSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Kodion Softwares Portfolio',
  description: 'Featured client projects from Kodion Softwares.',
  numberOfItems: portfolioItems.length,
  itemListElement: portfolioItems.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    url: it.url,
  })),
};

const TITLE = 'Portfolio — Web, Mobile & AI Projects | Kodion';
const DESCRIPTION =
  'Explore 800+ successful web, mobile & AI projects delivered by Kodion Softwares. Real case studies with client reviews. Get a free quote today.';
const PATH = '/portfolio';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'software development portfolio, web development projects, mobile app portfolio, client case studies, Kodion Softwares work',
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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Software Development Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function PortfolioPage() {
  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      {/* Inline JSON-LD in the SSR HTML — no next/script client runtime. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }} />

      <PageHero
        subtitle="OUR PORTFOLIO"
        title="Our Software Development Portfolio — 800+ Projects Delivered"
        description="Browse Kodion Software portfolio of 800+ successful software development projects, including custom web apps, mobile applications, AI solutions, and e-commerce platforms built for clients worldwide. Based in Mohali, India — serving clients in the US, Germany, Israel, and beyond."
      />
      <ContentSection background="white" className="opacity-100 dark:opacity-95">
      <StatsSection/>
      </ContentSection>
      {/* <AboutSection /> */}
      <PlaygroundSection />
      <PortfolioContent />
      <CtaCardsSection />
      <HeroCarouselSection />
      {/* Cross-links to Hire pages */}
      <ContentSection
        title={<WobbleText text="Build Your Dream Team" className="text-5xl font-bold" />}
        subtitle="HIRE TALENT"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <p className="text-center text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          Want a developer, designer, or project manager like the ones behind these projects? Hire pre-vetted talent from Kodion.
        </p>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/hire/developers" className="block p-6 bg-white dark:bg-black rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 group text-center">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">Hire Developers</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">React, Node.js, Python & more — from $25/hr</p>
          </Link>
          <Link href="/hire/designers" className="block p-6 bg-white dark:bg-black rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 group text-center">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">Hire Designers</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">UI/UX, product & graphic design — from $30/hr</p>
          </Link>
          <Link href="/hire/project-managers" className="block p-6 bg-white dark:bg-black rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 group text-center">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">Hire Project Managers</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">PMP & CSM certified PMs — from $35/hr</p>
          </Link>
        </div>
      </ContentSection>

      <CTASection content={ctaContent['/portfolio']} />
    </main>
  );
}