import { webDesignservices } from '@/app/data/services';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import WobbleText from '@/app/components/WobbleText';
import MobileDevProcess from '../mobile-app-development/MobileDevProcess';
import WebDesignHero from './WebDesignHero';
import ScaleSection from './ScaleSection';
import BeforeAfterSection from './BeforeAfterSection';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import FaqSection from '@/app/components/FaqSection';
import { webDesignFaqs } from '@/app/data/faqs';

/*
 * Server Component.
 *
 * This page had `'use client'` but no state/effects/handlers. It now renders
 * on the server; its heavy children (<WebDesignHero>, <ScaleSection>,
 * <BeforeAfterSection>, <MobileDevProcess>) are Server Components too, so the
 * route ships no page-specific JavaScript.
 */
export default function WebDesignPage() {
  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      <PageHero
        subtitle="SERVICES"
        title="Professional UI/UX & Web Design Services That Convert Visitors Into Customers"
        description="Conversion-focused UI/UX design services including responsive web design, brand identity, landing pages, and scalable design systems. We blend aesthetics with functionality for optimal user experience and measurable business results."
      />

      <ContentSection
        title={<WobbleText text="Our Design Services" className="text-5xl font-bold" />}
        subtitle="WHAT WE OFFER"
        background="white"
        className="opacity-100 dark:opacity-95"
      >
        <div className="lg:mx-[150px] border border-gray-200 dark:border-gray-400 rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {webDesignservices.map((service) => (
            <div
              key={service.title}
              className="border border-gray-200 dark:border-gray-400 p-6 bg-white dark:bg-black hover:shadow-md transition-shadow duration-300 -mt-px -ml-px"
            >
              <div className="w-14 h-14 rounded-full bg-primary-100 dark:bg-slate-800 flex items-center justify-center mb-5">
                <span className="text-primary-500 text-2xl">{service.icon}</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900 dark:text-gray-200 mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection
        title={<WobbleText text="Our Design Process" className="text-5xl font-bold" />}
        subtitle="HOW WE WORK"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <MobileDevProcess />
        <WebDesignHero />
        <ScaleSection />
        <BeforeAfterSection />
      </ContentSection>

      <FaqSection faqs={webDesignFaqs} />

      <CTASection content={ctaContent['/services/web-design']} />
    </main>
  );
}
