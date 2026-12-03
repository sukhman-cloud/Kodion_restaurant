import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

import PageHero from '@/app/components/page/PageHero';
import SectionBadge from '@/app/components/SectionBadge';
import WobbleText from '@/app/components/WobbleText';
import ServicesGrid from '@/app/components/ServicesGrid';
import CTASection from '@/app/components/CTASection';

import { whyChooseSC, trustStatsSC, processStepsSC } from '@/app/data/services';
import { serviceCategories, techStacks } from '@/app/data/serviceCatalog';
import { ctaContent } from '@/app/data/ctaData';

/*
 * Server Component.
 *
 * This page is static marketing content — it carried `framer-motion` purely
 * for entrance animations, which forced the whole tree to hydrate. Those are
 * removed, so the markup renders on the server with no hydration cost. The
 * interactive pieces remain isolated client islands: <PageHero>, <WobbleText>,
 * <ServicesGrid>, and <CTASection>.
 */
export default function ServicesContent() {
  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      {/* ═══════════ HERO (single H1 lives inside PageHero) ═══════════ */}
      <PageHero
        subtitle="OUR SERVICES"
        title="Custom Software Development Services for Startups & Enterprises"
        description="Web apps, mobile apps, AI systems, ERP, cloud infrastructure, and growth marketing — built by senior engineers in Mohali, India. 800+ projects delivered for clients across the US, UK, UAE, and India."
      >
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg hover:shadow-2xl transition-shadow"
          >
            Get a Free Consultation
            <FaArrowRight className="text-xs" aria-hidden="true" />
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 px-7 py-3.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:border-primary-500/50 hover:text-primary-500 transition-colors"
          >
            View Portfolio
          </Link>
        </div>
      </PageHero>

      {/* ═══════════ TRUST STRIP ═══════════ */}
      {/* Solid orange-700 keeps white/orange-100 text above the WCAG AA contrast threshold. */}
      <section aria-label="Track record" className="bg-orange-700">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/25">
            {trustStatsSC.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="flex items-center justify-center gap-3 py-8 px-4 text-center"
                >
                  <Icon className="hidden sm:block text-white/90 text-2xl" aria-hidden="true" />
                  <div>
                    <p className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                      {s.value}
                    </p>
                    <p className="mt-1 text-[11px] md:text-xs font-semibold text-orange-100 uppercase tracking-wider">
                      {s.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ CATEGORIZED SERVICES GRID ═══════════ */}
      {serviceCategories.map((category, idx) => (
        <section
          key={category.id}
          id={category.id}
          aria-labelledby={`${category.id}-heading`}
          className={`py-16 lg:py-24 cv-auto ${
            idx % 2 === 0
              ? 'bg-white dark:bg-[#0a0a0a]'
              : 'bg-gray-50 dark:bg-[#0e0e0e]'
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-12 max-w-3xl">
              <SectionBadge title={category.eyebrow} className="mb-4" />
              <h2
                id={`${category.id}-heading`}
                className="mb-4 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white"
              >
                {category.title}
              </h2>
              <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {category.intro}
              </p>
            </div>

            <ServicesGrid
              services={category.services}
              columns={category.services.length >= 4 ? 4 : 3}
            />
          </div>
        </section>
      ))}

      {/* ═══════════ TECHNOLOGY STACKS STRIP ═══════════ */}
      <section
        aria-labelledby="tech-stacks-heading"
        className="py-16 lg:py-20 bg-white dark:bg-[#0a0a0a] cv-auto"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 text-center">
            <SectionBadge title="TECH STACKS" className="mb-4" />
            <h2
              id="tech-stacks-heading"
              className="mb-3 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white"
            >
              Specialized Technology Practices
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600 dark:text-gray-300">
              Need a team that lives in your specific stack? Each practice is staffed
              by engineers with deep expertise in shipping production systems on it.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {techStacks.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#0e0e0e] px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:border-primary-500/50 hover:text-primary-500 transition-colors"
              >
                {t.icon}
                {t.name}
              </Link>
            ))}
            <Link
              href="/services/web-technologies"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-primary-500/30 px-5 py-3 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:from-primary-500/20 hover:to-secondary-500/20 transition-colors"
            >
              All Web Technologies
              <FaArrowRight className="text-xs" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ WHY CHOOSE KODION ═══════════ */}
      <section
        aria-labelledby="why-choose-heading"
        className="py-16 lg:py-24 bg-gray-50 dark:bg-[#0e0e0e] cv-auto"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 text-center">
            <SectionBadge title="WHY KODION" className="mb-4" />
            <h2
              id="why-choose-heading"
              className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white"
            >
              <WobbleText text="Why teams choose us" className="text-3xl md:text-5xl font-bold" />
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {whyChooseSC.map((w) => (
              <div
                key={w.title}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-black p-7"
              >
                <h3 className="mb-3 text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                  {w.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {w.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PROCESS ═══════════ */}
      <section
        aria-labelledby="process-heading"
        className="py-16 lg:py-24 bg-white dark:bg-[#0a0a0a] cv-auto"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 text-center">
            <SectionBadge title="OUR PROCESS" className="mb-4" />
            <h2
              id="process-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white"
            >
              How we deliver — five clear steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-6">
            {processStepsSC.map((step) => (
              <div
                key={step.n}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#0e0e0e] p-6"
              >
                <span className="mb-3 inline-block bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent text-3xl font-extrabold">
                  {step.n}
                </span>
                <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FINAL CTA ═══════════ */}
      <CTASection content={ctaContent['/services']} />
    </main>
  );
}
