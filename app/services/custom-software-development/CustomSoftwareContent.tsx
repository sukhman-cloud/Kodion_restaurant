import Link from 'next/link';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import ServiceCard from '@/app/components/page/ServiceCard';
import WobbleText from '@/app/components/WobbleText';
import CTASection from '@/app/components/CTASection';
import FaqSection from '@/app/components/FaqSection';
import { FaCheckCircle } from 'react-icons/fa';
import { ctaContent } from '@/app/data/ctaData';
import { customSoftwareFaqs } from '@/app/data/faqs';
import {
  customSoftwareTypes,
  customSoftwareProcess,
  customSoftwareProcessIcons,
  customSoftwareTech,
  customSoftwareIndustries,
  customSoftwareBenefits,
  customSoftwareWhy,
} from '@/app/data/customSoftware';

/*
 * Custom Software Development pillar page (workbook cluster L). Server Component
 * — the only client islands are the shared <CTASection> and <FaqSection>.
 * Composed entirely from existing layout components so it matches the design
 * system, and its "types" cards link out to existing service pages.
 */
export default function CustomSoftwareContent() {
  return (
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      {/* 1. Hero */}
      <PageHero
        subtitle="CUSTOM SOFTWARE DEVELOPMENT"
        title="Custom Software Development Services Built Around Your Business"
        description="From web and mobile apps to SaaS platforms and enterprise systems, we design and build custom software tailored to your exact workflows. 800+ projects delivered for startups and enterprises since 2017 — software you own, built to scale."
      >
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl transition-all duration-300"
          >
            Get a Free Consultation
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-500/50 hover:text-primary-500 transition-all duration-300"
          >
            View Our Portfolio
          </Link>
        </div>
      </PageHero>

      {/* 2. What is custom software development */}
      <ContentSection
        title={<WobbleText text="What Is Custom Software Development?" className="text-5xl font-bold" />}
        subtitle="THE BASICS"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-4xl mx-auto space-y-5 text-center">
          <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
            Custom software development is the design and build of software tailored to one organisation&apos;s
            specific needs — instead of forcing your business to fit generic, off-the-shelf products. It spans
            web and mobile apps, SaaS platforms, enterprise systems, and the integrations that tie them together.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
            The result is software built around your exact workflows, owned outright by you, free of per-seat
            licensing limits, and architected to scale as you grow. When an off-the-shelf tool genuinely fits
            better, we&apos;ll tell you — but when your processes are a competitive advantage, custom software
            turns them into one.
          </p>
        </div>
      </ContentSection>

      {/* 3-8. Types of custom software (web, mobile, SaaS, enterprise, legacy, integrations) */}
      <ContentSection
        title={<WobbleText text="Types of Custom Software We Build" className="text-5xl font-bold" />}
        subtitle="WHAT WE BUILD"
        background="white"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {customSoftwareTypes.map((type, i) => (
            <ServiceCard
              key={type.title}
              title={type.title}
              description={type.description}
              features={type.features}
              icon={type.icon}
              href={type.href}
              index={i}
            />
          ))}
        </div>
      </ContentSection>

      {/* 9. Development process */}
      <ContentSection
        title={<WobbleText text="Our Development Process" className="text-5xl font-bold" />}
        subtitle="HOW WE WORK"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="relative max-w-4xl mx-auto">
          {customSoftwareProcess.map((step, index) => {
            const Icon = customSoftwareProcessIcons[index] ?? customSoftwareProcessIcons[0];
            return (
              <div key={step.title} className="flex gap-6 mb-12 group">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform">
                    <Icon />
                  </div>
                  {index < customSoftwareProcess.length - 1 && (
                    <div className="w-1 flex-1 bg-gray-200 dark:bg-gray-700 mt-2" aria-hidden="true" />
                  )}
                </div>
                <div className="bg-white/70 dark:bg-black/40 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 w-full hover:-translate-y-1 transition-transform">
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </ContentSection>

      {/* 10. Technology stack */}
      <ContentSection
        title={<WobbleText text="Our Technology Stack" className="text-5xl font-bold" />}
        subtitle="TOOLS WE USE"
      >
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-3">
          {customSoftwareTech.map((tech) => (
            <span
              key={tech}
              className="px-5 py-2.5 rounded-xl bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 font-semibold shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
        <p className="text-center text-gray-600 dark:text-gray-400 text-sm mt-6 max-w-2xl mx-auto">
          Explore our{' '}
          <Link href="/services/web-technologies" className="text-primary-500 hover:underline font-medium">technology expertise</Link>{' '}
          across React, Next.js, Node.js, Flutter, and more.
        </p>
      </ContentSection>

      {/* 11. Industries served */}
      <ContentSection
        title={<WobbleText text="Industries We Serve" className="text-5xl font-bold" />}
        subtitle="WHO WE WORK WITH"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-3">
          {customSoftwareIndustries.map((industry) => (
            <span
              key={industry}
              className="px-5 py-2.5 rounded-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 font-medium shadow-sm"
            >
              {industry}
            </span>
          ))}
        </div>
      </ContentSection>

      {/* 12. Benefits */}
      <ContentSection
        title={<WobbleText text="Benefits of Custom Software" className="text-5xl font-bold" />}
        subtitle="WHY GO CUSTOM"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {customSoftwareBenefits.map((b) => (
            <div
              key={b.title}
              className="bg-white dark:bg-black rounded-2xl p-6 text-center shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center mb-4">
                {b.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{b.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>
      </ContentSection>

      {/* 13. Why Kodion */}
      <ContentSection
        title={<WobbleText text="Why Choose Kodion" className="text-5xl font-bold" />}
        subtitle="WHY KODION"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-3xl mx-auto space-y-4">
          {customSoftwareWhy.map((point) => (
            <div key={point} className="flex items-start gap-3">
              <FaCheckCircle className="text-primary-500 mt-1 flex-shrink-0" aria-hidden="true" />
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{point}</p>
            </div>
          ))}
        </div>
      </ContentSection>

      {/* 14. FAQ */}
      <FaqSection
        faqs={customSoftwareFaqs}
        relatedLinks={[
          { label: 'Web Development', href: '/services/web-development' },
          { label: 'Mobile App Development', href: '/services/mobile-app-development' },
          { label: 'ERP Development', href: '/services/erp-development' },
        ]}
      />

      {/* 15. CTA */}
      <CTASection content={ctaContent['/services/custom-software-development']} />
    </main>
  );
}
