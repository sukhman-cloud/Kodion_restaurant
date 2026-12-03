import { modules, benefits, processSteps } from '@/app/data/services';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import ERPModulesSection from './ERPModulesSection';
import Link from 'next/link';
import ParticleBackground from '@/app/components/ParticleBackground';
import WobbleText from '@/app/components/WobbleText';
import SectionBadge from '@/app/components/SectionBadge';
import BenefitsCarousel from '@/app/components/BenefitsCarousel';
import AnimatedDotBackground from '@/app/components/AnimatedDotBackground';
import FaqSection from '@/app/components/FaqSection';
import { erpFaqs } from '@/app/data/faqs';

/*
 * Server Component.
 *
 * Previously `'use client'` with no state/effects/handlers — it hydrated the
 * whole page for nothing. It now renders on the server. The decorative
 * backgrounds (<ParticleBackground>, <AnimatedDotBackground>) were canvas
 * requestAnimationFrame loops and are now pure CSS; <ERPModulesSection> is a
 * Server Component. The only client island left is <BenefitsCarousel>.
 */
export default function ERPContent() {
  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      <div className="relative h-[70vh] min-h-[600px]">
        <ParticleBackground>
          <PageHero
            subtitle="SERVICES"
            title="Custom ERP Software Development for Growing Businesses"
            description="Custom Enterprise Resource Planning solutions for manufacturing, retail, and logistics. Streamline operations across finance, HR, inventory, sales, and CRM with real-time insights tailored to your workflows."
          />
        </ParticleBackground>
      </div>

      <section className="bg-white dark:bg-[#0a0a0a] pt-16 pb-0">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <SectionBadge title="What We Build" className="mb-3" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Our ERP Software{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500">
              Solutions
            </span>
          </h2>
        </div>
      </section>

      <ERPModulesSection modules={modules} />

      <ContentSection
        title={<WobbleText text="Benefits of Custom ERP" className="text-5xl font-bold" />}
        subtitle="WHY CHOOSE US"
        background="gray"
        className="relative overflow-hidden opacity-100 dark:opacity-95 cv-auto"
      >
        {/* Background */}
        <AnimatedDotBackground className="z-0" />

        {/* Content */}
        <div className="relative z-10">
          <BenefitsCarousel benefits={benefits} />
        </div>
      </ContentSection>

      <ContentSection
        title={<WobbleText text="Our ERP Development Process" className="text-5xl font-bold" />}
        subtitle="HOW WE WORK"
        className="cv-auto"
      >
        <div className="relative max-w-4xl mx-auto">
          {processSteps.map((step, index) => (
            <div key={index} className="flex gap-6 mb-12 group">
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform">
                  <step.icon />
                </div>
                <div className="w-1 flex-1 bg-gray-200 dark:bg-gray-700 mt-2" aria-hidden="true" />
              </div>

              <div className="bg-white/70 dark:bg-black/40 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 w-full hover:-translate-y-1 transition-transform">
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </ContentSection>

      {/* Who It's For */}
      <ContentSection
        title={<WobbleText text="Who Needs Custom ERP Software?" className="text-5xl font-bold" />}
        subtitle="IDEAL FOR"
        background="gray"
        className="opacity-100 dark:opacity-95 cv-auto"
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed mb-6 text-center">
            Our ERP development services are built for mid-size companies and growing enterprises that have outgrown spreadsheets and off-the-shelf tools. Whether you are in manufacturing, retail, logistics, healthcare, or professional services, we build ERP systems tailored to your exact workflows — not the other way around.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed text-center">
            Unlike generic ERP platforms that force you to adapt your processes, our custom-built solutions integrate with your existing tools (accounting software, payment gateways, e-commerce platforms, third-party APIs) and scale as your business grows. Every module is designed around your team&apos;s actual day-to-day operations, with role-based dashboards that give each stakeholder exactly the data they need.
          </p>
        </div>
      </ContentSection>
      <FaqSection faqs={erpFaqs} />

      <ContentSection
        title={<WobbleText text="Ready to Transform Your Business?" className="text-5xl font-bold" />}
        subtitle="GET STARTED"
        background="white"
        className="opacity-100 dark:opacity-95 cv-auto"
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Let&apos;s discuss how a custom ERP solution can streamline your operations and drive growth.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl transition-all duration-300"
            >
              Start Your ERP Project
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-500/50 hover:text-primary-500 transition-all duration-300"
            >
              View Our ERP Case Studies
            </Link>
          </div>
        </div>
      </ContentSection>
    </main>
  );
}
