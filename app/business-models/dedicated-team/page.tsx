import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import WobbleText from '@/app/components/WobbleText';
import { benefits, features } from '@/app/data/business-models';
import { FaCheckCircle, FaUsers, FaHandshake, FaRocket, FaStar, FaArrowRight } from 'react-icons/fa';
import { Clock, Users, Settings, TrendingUp } from "lucide-react";
import { SITE_URL } from '@/app/data/businessInfo';

const PATH = "/business-models/dedicated-team";
const TITLE = 'Hire Offshore Developers & Dedicated Teams | Kodion';
const DESCRIPTION = 'Hire a dedicated software development team from Kodion Softwares. Full control, transparent billing & seamless scaling for long-term projects.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'hire dedicated developers, dedicated development team services, hire dedicated developers for startup mvp, dedicated team model, hire dedicated development team, dedicated software team, outsource development team, staff augmentation',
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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Hire a Dedicated Development Team - Kodion Softwares' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function DedicatedTeamPage() {
  const faqItems = [
    {
      question: 'How does the dedicated team model work?',
      answer: 'With the dedicated team model, Kodion Softwares assembles a team of developers, designers, and QA engineers who work exclusively on your project. You manage the team directly, set priorities, and have full visibility into progress — just like an in-house team, but without the overhead of hiring and HR management.',
    },
    {
      question: 'What is the minimum contract duration for a dedicated team?',
      answer: 'We typically recommend a minimum engagement of 3 months to allow the team to fully onboard and deliver meaningful results. However, most dedicated team engagements run for 6–12+ months, as this model is designed for long-term collaboration and deep product knowledge.',
    },
    {
      question: 'Can I scale the team up or down?',
      answer: 'Absolutely. One of the key advantages of the dedicated team model is flexibility. You can add specialists (e.g., a DevOps engineer or UI designer) when needed and scale down during quieter phases — all without the complexities of traditional hiring.',
    },
    {
      question: 'How is the dedicated team model different from staff augmentation?',
      answer: 'Staff augmentation adds individual contractors to your existing team, whereas a dedicated team is a self-contained unit managed by Kodion Softwares. The dedicated model provides team stability, shared knowledge, and a cohesive workflow — ideal for complex, evolving projects.',
    },
  ];

  return (
    <main className="min-h-screen">
      <PageHero
        subtitle="BUSINESS MODELS"
        title="Dedicated Team Model for Software Development"
        description="Get your own dedicated development team that works exclusively on your project. Full control, transparency, and seamless integration with your workflow."
      />

      {/* Hero CTA */}
      <div className="bg-white dark:bg-[#0a0a0a] py-8">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
          >
            Start Your Project <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Introductory Paragraph */}
      <ContentSection background="white" className="opacity-100 dark:opacity-95 !pt-8 !pb-0">
        <div className="max-w-5xl mx-auto">
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            The dedicated team model is an engagement approach where Kodion Softwares provides a fully committed group of software professionals — developers, designers, QA engineers, and project managers — who work exclusively on your project. Unlike freelance contractors or staff augmentation, a dedicated team operates as a seamless extension of your organization, fully aligned with your goals, culture, and workflows. This model is ideal for businesses that need long-term development support, want full control over the team, and value deep product knowledge and consistency across the project lifecycle.
          </p>
        </div>
      </ContentSection>

      <ContentSection
        title={<WobbleText text="Why Choose a Dedicated Team?" className='text-5xl font-bold' />}
        subtitle="BENEFITS"
        background="white"
        className='opacity-100 dark:opacity-95 m-auto max-w-7xl'
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  {benefits.map((benefit) => (
    <div
      key={benefit.title}
      className="block p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
    >
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
        {benefit.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        {benefit.description}
      </p>
    </div>
  ))}
</div>
      </ContentSection>

      <ContentSection
        title={<WobbleText text="What's Included in the Dedicated Team Model?" className='text-5xl font-bold' />}
        subtitle="FEATURES"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <FaCheckCircle className="text-primary-500 text-2xl flex-shrink-0 mt-1" />
                <p className="text-gray-700 dark:text-gray-300 text-lg">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </ContentSection>

      <ContentSection
        title={<WobbleText text="How the Dedicated Team Model Works" className='text-5xl font-bold' />}
        subtitle="PROCESS"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: <FaUsers className="text-white text-2xl" />,
                title: 'Team Selection',
                description: 'We help you select the perfect team members based on your requirements.',
              },
              {
                icon: <FaHandshake className="text-white text-2xl" />,
                title: 'Onboarding',
                description: 'Team gets familiar with your project, tools, and processes.',
              },
              {
                icon: <FaRocket className="text-white text-2xl" />,
                title: 'Development',
                description: 'Your dedicated team works exclusively on your project under your guidance.',
              },
              {
                icon: <FaStar className="text-white text-2xl" />,
                title: 'Continuous Growth',
                description: 'Scale team size and evolve capabilities as your project grows.',
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/contact" className="text-primary-500 hover:text-primary-600 font-semibold inline-flex items-center gap-2 transition-colors">
              Start Your Project <FaArrowRight className="text-sm" />
            </Link>
          </div>
        </div>
      </ContentSection>

      <ContentSection
        title={<WobbleText text="Ideal Projects for Dedicated Team Engagement" className="text-5xl font-bold text-center" />}
        subtitle="BEST FOR"
        background="gradient"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-5xl mx-auto px-6">
          <ul className="grid md:grid-cols-2 gap-6 mt-10">
            <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
              <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                <Clock className="w-6 h-6" />
              </span>
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                Long-term projects <span className="text-primary-500">(6+ months)</span>
              </p>
            </li>

            <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
              <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                <Users className="w-6 h-6" />
              </span>
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                Need for consistent team and deep product knowledge
              </p>
            </li>

            <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
              <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                <Settings className="w-6 h-6" />
              </span>
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                Projects requiring full control and direct management
              </p>
            </li>

            <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
              <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                <TrendingUp className="w-6 h-6" />
              </span>
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                Companies looking to scale without hiring costs
              </p>
            </li>
          </ul>
        </div>
      </ContentSection>

      {/* FAQ Section */}
      <ContentSection
        title={<WobbleText text="Frequently Asked Questions" className='text-5xl font-bold' />}
        subtitle="FAQ"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-4xl mx-auto space-y-6">
          {faqItems.map((faq, index) => (
            <div key={index} className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{faq.question}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </ContentSection>

      {/* Cross-Links to Other Models */}
      <ContentSection
        title={<WobbleText text="Explore Our Other Business Models" className='text-5xl font-bold' />}
        subtitle="COMPARE MODELS"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <Link
            href="/business-models/fixed-price"
            aria-label="Learn more about the Fixed Price engagement model"
            className="block p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Fixed Price Model</h3>
            <p className="text-gray-600 dark:text-gray-400">Perfect for projects with well-defined requirements and predictable budgets. Know exactly what you pay before the project starts.</p>
            <span className="inline-flex items-center gap-2 text-primary-500 font-semibold mt-4">Learn More <FaArrowRight className="text-sm" /></span>
          </Link>
          <Link
            href="/business-models/time-material"
            aria-label="Learn more about the Time & Material engagement model"
            className="block p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Time & Material Model</h3>
            <p className="text-gray-600 dark:text-gray-400">Flexible hourly billing model ideal for agile projects with evolving requirements. Pay only for actual work done.</p>
            <span className="inline-flex items-center gap-2 text-primary-500 font-semibold mt-4">Learn More <FaArrowRight className="text-sm" /></span>
          </Link>
        </div>
      </ContentSection>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-br from-[#232f3e] via-[#1a1000] to-[#0d0d0d]">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Build Your Dedicated Team?</h2>
          <p className="text-gray-400 mb-10 text-lg">
            Tell us about your project and we&apos;ll help you assemble the perfect team — tailored to your tech stack, timeline, and goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              Start Your Project <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              View Our Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqItems.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      {/* Service Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Dedicated Team Model',
            provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
            description: 'Hire a dedicated software development team from Kodion Softwares. Full control, transparent billing, and seamless scaling for long-term projects.',
            url: 'https://www.kodionsoftwares.com/business-models/dedicated-team',
          }),
        }}
      />
    </main>
  );
}
