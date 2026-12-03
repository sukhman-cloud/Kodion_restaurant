import Link from 'next/link';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import ServiceCard from '@/app/components/page/ServiceCard';
import WobbleText from '@/app/components/WobbleText';
import CTASection from '@/app/components/CTASection';
import FaqSection from '@/app/components/FaqSection';
import { FaCheckCircle } from 'react-icons/fa';
import { ctaContent } from '@/app/data/ctaData';
import { aiAutomationFaqs } from '@/app/data/faqs';
import {
  aiAutomationSolutions,
  aiAutomationProblems,
  aiAutomationBenefits,
  aiAutomationProcess,
  aiAutomationProcessIcons,
  aiAutomationIndustries,
  aiAutomationWhy,
} from '@/app/data/aiAutomation';

/*
 * AI Automation pillar page (workbook cluster D). Server Component — the only
 * client islands are the shared <CTASection> and <FaqSection>. Built entirely
 * from existing layout components (PageHero, ContentSection, ServiceCard) so it
 * matches the site's design system with no new UI patterns.
 */
export default function AIAutomationContent() {
  return (
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      {/* 1. Hero */}
      <PageHero
        subtitle="AI AUTOMATION"
        title="AI Automation Services for Smarter, Faster Business Operations"
        description="Automate repetitive work, connect your tools, and put AI agents to work across your business. We design AI automation that saves your team hours every week, cuts operating costs, and scales without adding headcount."
      >
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl transition-all duration-300"
          >
            Get a Free Automation Assessment
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-500/50 hover:text-primary-500 transition-all duration-300"
          >
            View Our Work
          </Link>
        </div>
      </PageHero>

      {/* 2. Business problems solved */}
      <ContentSection
        title={<WobbleText text="Business Problems We Solve" className="text-5xl font-bold" />}
        subtitle="WHY AUTOMATE"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {aiAutomationProblems.map((item) => (
            <div
              key={item.problem}
              className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <p className="font-bold text-gray-900 dark:text-white mb-2">{item.problem}</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                <span className="text-primary-500 font-semibold">Our fix: </span>
                {item.solution}
              </p>
            </div>
          ))}
        </div>
      </ContentSection>

      {/* 3-9. AI automation solutions (workflow, BPA, AI agents, CRM, support, operations) */}
      <ContentSection
        title={<WobbleText text="Our AI Automation Solutions" className="text-5xl font-bold" />}
        subtitle="WHAT WE AUTOMATE"
        background="white"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aiAutomationSolutions.map((sol, i) => (
            <ServiceCard
              key={sol.title}
              title={sol.title}
              description={sol.description}
              features={sol.features}
              icon={sol.icon}
              href={sol.href}
              index={i}
            />
          ))}
        </div>
      </ContentSection>

      {/* 11. Benefits */}
      <ContentSection
        title={<WobbleText text="The Benefits of AI Automation" className="text-5xl font-bold" />}
        subtitle="BUSINESS IMPACT"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aiAutomationBenefits.map((b) => (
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

      {/* 12. Process */}
      <ContentSection
        title={<WobbleText text="Our AI Automation Process" className="text-5xl font-bold" />}
        subtitle="HOW WE WORK"
      >
        <div className="relative max-w-4xl mx-auto">
          {aiAutomationProcess.map((step, index) => {
            const Icon = aiAutomationProcessIcons[index] ?? aiAutomationProcessIcons[0];
            return (
              <div key={step.title} className="flex gap-6 mb-12 group">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform">
                    <Icon />
                  </div>
                  {index < aiAutomationProcess.length - 1 && (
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

      {/* 10. Industries served */}
      <ContentSection
        title={<WobbleText text="Industries We Serve" className="text-5xl font-bold" />}
        subtitle="WHERE WE AUTOMATE"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-3">
          {aiAutomationIndustries.map((industry) => (
            <span
              key={industry}
              className="px-5 py-2.5 rounded-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 font-medium shadow-sm"
            >
              {industry}
            </span>
          ))}
        </div>
      </ContentSection>

      {/* 13. Why Kodion */}
      <ContentSection
        title={<WobbleText text="Why Choose Kodion for AI Automation" className="text-5xl font-bold" />}
        subtitle="WHY KODION"
      >
        <div className="max-w-3xl mx-auto space-y-4">
          {aiAutomationWhy.map((point) => (
            <div key={point} className="flex items-start gap-3">
              <FaCheckCircle className="text-primary-500 mt-1 flex-shrink-0" aria-hidden="true" />
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{point}</p>
            </div>
          ))}
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed pt-4">
            Our AI automation work builds on our{' '}
            <Link href="/services/ai-development" className="text-primary-500 hover:underline font-medium">AI development</Link>,{' '}
            <Link href="/services/machine-learning" className="text-primary-500 hover:underline font-medium">machine learning</Link>, and{' '}
            <Link href="/services/nlp" className="text-primary-500 hover:underline font-medium">NLP</Link> expertise — so your automation is built on production-grade AI, not off-the-shelf scripts.
          </p>
        </div>
      </ContentSection>

      {/* 14. FAQ */}
      <FaqSection
        faqs={aiAutomationFaqs}
        relatedLinks={[
          { label: 'AI Development', href: '/services/ai-development' },
          { label: 'Marketing Automation', href: '/services/marketing-automation' },
          { label: 'NLP Services', href: '/services/nlp' },
        ]}
      />

      {/* 15. CTA */}
      <CTASection content={ctaContent['/services/ai-automation']} />
    </main>
  );
}
