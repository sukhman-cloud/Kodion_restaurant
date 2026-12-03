import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import WobbleText from '@/app/components/WobbleText';
import { FaUsers, FaMoneyBillWave, FaClock, FaArrowRight } from 'react-icons/fa';
import { SITE_URL } from '@/app/data/businessInfo';
import { buildItemList } from '@/app/lib/schema';

const TITLE = 'Software Development Engagement Models | Kodion Softwares';
const DESCRIPTION =
  'Flexible engagement models from Kodion Softwares — Dedicated Team, Fixed Price & Time & Material. Choose the right model for your project.';
const PATH = '/business-models';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'software development engagement models, outsourcing models, dedicated team, fixed price, time and material, hiring models for software development',
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_URL}${PATH}`,
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'Kodion Softwares',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Software Development Engagement Models - Kodion Softwares' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

const models = [
  {
    title: 'Dedicated Team Model',
    description: 'Get a fully committed development team that works exclusively on your project. Ideal for long-term engagements requiring deep product knowledge, full control, and seamless scaling.',
    icon: <FaUsers className="text-white text-3xl" />,
    href: '/business-models/dedicated-team',
    bestFor: ['Long-term projects (6+ months)', 'Full control & direct management', 'Scaling without hiring costs'],
  },
  {
    title: 'Fixed Price Model',
    description: 'Know exactly what you pay before the project starts. Perfect for well-defined projects with clear requirements, fixed budgets, and strict timelines — delivered on time and on budget.',
    icon: <FaMoneyBillWave className="text-white text-3xl" />,
    href: '/business-models/fixed-price',
    bestFor: ['Well-defined requirements & scope', 'Predictable budget & timeline', 'Small to medium projects (2–6 months)'],
  },
  {
    title: 'Time & Material Model',
    description: 'Flexible hourly billing with full transparency. Pay only for actual hours worked. Ideal for agile projects with evolving requirements where you need the freedom to adapt and reprioritize.',
    icon: <FaClock className="text-white text-3xl" />,
    href: '/business-models/time-material',
    bestFor: ['Evolving or unclear requirements', 'Agile/Scrum methodology', 'Ongoing iterative development'],
  },
];

const businessModelsSchema = buildItemList({
  name: 'Software Development Engagement Models',
  description: 'Engagement models offered by Kodion Softwares for software development projects.',
  items: models.map((m) => ({
    name: m.title,
    url: `${SITE_URL}${m.href}`,
    description: m.description,
  })),
});

export default function BusinessModelsPage() {
  return (
    <main className="min-h-screen">
      <Script
        id="business-models-itemlist-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessModelsSchema) }}
      />
      <PageHero
        subtitle="HOW WE WORK"
        title="Software Development Engagement Models"
        description="Choose the engagement model that fits your project scope, budget, and timeline. Kodion Softwares offers three proven models to match every business need."
      />

      {/* Introductory Paragraph */}
      <ContentSection background="white" className="opacity-100 dark:opacity-95 !pb-0">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed text-center">
            Every project is different — and the right engagement model can make the difference between a smooth delivery and a costly overrun. Whether you need a dedicated team for ongoing development, a fixed price guarantee for a well-scoped project, or flexible hourly billing for an agile workflow, Kodion Softwares has the model that fits. Explore our options below and find the best fit for your business.
          </p>
        </div>
      </ContentSection>

      <ContentSection
        title={<WobbleText text="Our Engagement Models" className='text-5xl font-bold' />}
        subtitle="CHOOSE YOUR MODEL"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {models.map((model) => (
            <Link
              key={model.title}
              href={model.href}
              aria-label={`Learn more about the ${model.title} engagement model`}
              className="group block p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 dark:border-gray-800"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mb-6 shadow-lg">
                {model.icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{model.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">{model.description}</p>
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-3">Best For:</p>
                <ul className="space-y-2">
                  {model.bestFor.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="inline-flex items-center gap-2 text-primary-500 font-semibold group-hover:gap-3 transition-all">
                Learn More <FaArrowRight className="text-sm" />
              </span>
            </Link>
          ))}
        </div>
      </ContentSection>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-br from-[#232f3e] via-[#1a1000] to-[#0d0d0d]">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Not Sure Which Model Is Right for You?</h2>
          <p className="text-gray-400 mb-10 text-lg">
            Tell us about your project and our team will recommend the engagement model that best fits your goals, timeline, and budget.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
          >
            Get a Free Consultation <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
}
