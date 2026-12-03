import type { Metadata } from 'next';
import Link from 'next/link';
import { GitBranch, RefreshCw, Layers, Sliders } from 'lucide-react';
import { timeMaterialBenefits, timeMaterialFeatures } from '@/app/data/business-models';
import { FaCheckCircle, FaCompass, FaUsers, FaTasks, FaRocket, FaArrowRight } from 'react-icons/fa';
import { SITE_URL } from '@/app/data/businessInfo';

/*
 * Fully server-rendered page — ships ZERO page-level client JavaScript.
 *
 * Previously this route mounted three shared Client Components heavily:
 *   - <PageHero>      — framer-motion (animated glows + entrance fades)
 *   - <ContentSection> ×7 — framer-motion entrance fades
 *   - <WobbleText>    ×7 — split every heading into one <span> PER CHARACTER,
 *                          each with onMouseEnter/onMouseLeave handlers
 * Together they were the entire source of the 21.2s main-thread work, the long
 * tasks, the forced reflow and the oversized DOM (hundreds of heading spans).
 *
 * The hero and section shells are now inlined as plain server markup, the
 * decorative hero glows are static (no infinite JS animation), and headings
 * are plain <h2>s. There is nothing left to hydrate, so there is no page-level
 * client JS, no re-renders and no dynamic-import needed — a Server Component
 * is strictly lighter than any lazily-imported Client Component.
 */

const PATH = '/business-models/time-material';
const TITLE = 'Time & Material Software Development | Kodion Softwares';
const DESCRIPTION =
  'Flexible time & material software development from Kodion Softwares. Pay only for actual hours worked with full transparency. Ideal for agile projects.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords:
  //   'time and material model, T&M software development, flexible billing development, hourly rate software development, agile development model',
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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Time & Material Software Development - Kodion Softwares' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

/* ── Local server-rendered building blocks (replace the shared client comps) ── */

function Badge({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 dark:bg-white/[0.03] ${className}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fb923c"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" />
        <path d="M12 12l9-5M12 12v10M12 12L3 7" />
      </svg>
      <span className="text-primary-700 dark:text-primary-300 font-semibold text-sm uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

function SectionHeading({ badge, title }: { badge: string; title: string }) {
  return (
    <div className="text-center mb-4 md:mb-6">
      <Badge label={badge} className="mb-3" />
      {/* Plain <h2> — matches the size <WobbleText> rendered (text-5xl) with no per-character spans. */}
      <h2 className="text-5xl font-bold text-gray-900 dark:text-white">{title}</h2>
    </div>
  );
}

export default function TimeMaterialPage() {
  const faqItems = [
    {
      question: 'How does the time and material model work?',
      answer:
        'In the time & material model, you pay for the actual hours worked by the development team. Kodion Softwares provides detailed time tracking and regular reports so you have full visibility into how your budget is being spent. Work is organized in agile sprints, allowing you to adjust priorities and scope at the start of each cycle.',
    },
    {
      question: 'How do you ensure transparency in billing?',
      answer:
        'We use industry-standard time tracking tools that provide real-time visibility into hours logged by each team member. You receive detailed weekly or bi-weekly reports breaking down tasks completed, hours spent, and upcoming priorities. All rates are agreed upon upfront with no hidden fees.',
    },
    {
      question: 'Is there a minimum engagement period?',
      answer:
        'While there is no strict minimum, we recommend at least a 1-month initial engagement to allow the team to understand your project and establish a productive workflow. Most T&M engagements run for several months as this model is designed for ongoing, iterative development.',
    },
    {
      question: 'When should I choose time & material over fixed price?',
      answer:
        'Choose time & material when your project requirements are likely to evolve, when you want the flexibility to reprioritize features during development, or when the full scope is difficult to define upfront. If you have clearly defined requirements and a fixed budget, our Fixed Price model may be a better fit.',
    },
  ];

  const processSteps = [
    {
      icon: <FaCompass className="text-white text-2xl" aria-hidden="true" />,
      title: 'Initial Planning',
      description: 'Define project goals, priorities, and initial scope for the first sprint.',
    },
    {
      icon: <FaUsers className="text-white text-2xl" aria-hidden="true" />,
      title: 'Team Assembly',
      description: 'We assign the right team members based on your project requirements.',
    },
    {
      icon: <FaTasks className="text-white text-2xl" aria-hidden="true" />,
      title: 'Agile Development',
      description: 'Work in sprints with regular deliveries and continuous feedback.',
    },
    {
      icon: <FaRocket className="text-white text-2xl" aria-hidden="true" />,
      title: 'Ongoing Support',
      description: 'Continue development, add features, or provide maintenance as needed.',
    },
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Business Models', item: `${SITE_URL}/business-models` },
      { '@type': 'ListItem', position: 3, name: 'Time & Material', item: `${SITE_URL}${PATH}` },
    ],
  };

  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      {/* ── Hero (inlined PageHero — static, server-rendered, LCP-friendly) ── */}
      <section className="relative flex items-center justify-center overflow-hidden pt-20 min-h-[500px] md:min-h-[600px]">
        {/* Decorative glows — static (no infinite JS animation = no main-thread cost). */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-gradient-radial from-primary-500/25 via-primary-500/10 to-transparent rounded-full blur-2xl opacity-70" />
          <div className="absolute -bottom-40 -right-40 w-[700px] h-[700px] bg-gradient-radial from-secondary-500/25 via-secondary-500/10 to-transparent rounded-full blur-2xl opacity-70" />
        </div>

        <div className="relative container mx-auto px-4 lg:px-8 py-12 sm:py-16 md:py-20 text-center">
          <div className="mb-4">
            <Badge label="Business Models" />
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Time &amp; Material Model for Software Development
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-5xl mx-auto mb-8">
            Flexible hourly billing model perfect for projects with evolving requirements. Pay for actual work done with complete transparency and control.
          </p>
        </div>
      </section>

      {/* Hero CTA */}
      <div className="bg-white dark:bg-[#0a0a0a] py-8">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
          >
            Talk to Us About Your Project{' '}
            <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Introductory Paragraph */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a] opacity-100 dark:opacity-95 !pt-8 !pb-0">
        <div className="mx-auto px-3 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              The time &amp; material model is a flexible engagement approach where you pay for the actual hours and resources used on your project. Unlike the fixed price model, T&amp;M allows you to adapt requirements, reprioritize features, and scale the team as your project evolves — making it the go-to choice for agile software development. Kodion Softwares provides full transparency with detailed time tracking, regular progress reports, and sprint-based deliveries, so you always know exactly where your investment is going. This model is ideal for startups, product companies, and enterprises running iterative development cycles.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a] opacity-100 dark:opacity-95 m-auto max-w-7xl cv-auto">
        <div className="mx-auto px-3 lg:px-8">
          <SectionHeading badge="BENEFITS" title="Why Choose the Time & Material Model?" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {timeMaterialBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className="block p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50 dark:bg-[#0a0a0a] opacity-100 dark:opacity-95 cv-auto">
        <div className="mx-auto px-3 lg:px-8">
          <SectionHeading badge="FEATURES" title="What's Included in the Time & Material Model?" />
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 pt-3 md:grid-cols-2 gap-6">
              {timeMaterialFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <FaCheckCircle className="text-primary-500 text-2xl flex-shrink-0 mt-1" aria-hidden="true" />
                  <p className="text-gray-700 dark:text-gray-300 text-lg">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a] opacity-100 dark:opacity-95 cv-auto">
        <div className="mx-auto px-3 lg:px-8">
          <SectionHeading badge="PROCESS" title="How the Time & Material Model Works" />
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {processSteps.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                href="/contact"
                className="text-primary-500 hover:text-primary-600 font-semibold inline-flex items-center gap-2 transition-colors"
              >
                Start Your Project <FaArrowRight className="text-sm" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ideal Projects */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-[#0a0a0a] dark:to-[#111111] opacity-100 dark:opacity-95 cv-auto">
        <div className="mx-auto px-3 lg:px-8">
          <SectionHeading badge="BEST FOR" title="Ideal Projects for Time & Material Engagement" />
          <div className="max-w-5xl mx-auto px-6">
            <ul className="grid md:grid-cols-2 gap-6 mt-10">
              <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
                <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                  <GitBranch className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                  Projects with evolving or unclear requirements
                </p>
              </li>

              <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
                <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                  <RefreshCw className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                  Long-term projects requiring ongoing development
                </p>
              </li>

              <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
                <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                  <Layers className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                  Projects using <span className="text-orange-500">Agile/Scrum</span> methodology
                </p>
              </li>

              <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
                <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                  <Sliders className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                  Need for flexibility in features and priorities
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a] opacity-100 dark:opacity-95 cv-auto">
        <div className="mx-auto px-3 lg:px-8">
          <SectionHeading badge="FAQ" title="Frequently Asked Questions" />
          <div className="max-w-4xl mx-auto space-y-6">
            {faqItems.map((faq, index) => (
              <div key={index} className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{faq.question}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Links to Other Models */}
      <section className="py-16 bg-gray-50 dark:bg-[#0a0a0a] opacity-100 dark:opacity-95 cv-auto">
        <div className="mx-auto px-3 lg:px-8">
          <SectionHeading badge="COMPARE MODELS" title="Explore Our Other Business Models" />
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <Link
              href="/business-models/dedicated-team"
              aria-label="Learn more about the Dedicated Team engagement model"
              className="block p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Dedicated Team Model</h3>
              <p className="text-gray-600 dark:text-gray-400">Get a fully committed development team that works exclusively on your project with full control and team stability.</p>
              <span className="inline-flex items-center gap-2 text-primary-500 font-semibold mt-4">Learn More <FaArrowRight className="text-sm" aria-hidden="true" /></span>
            </Link>
            <Link
              href="/business-models/fixed-price"
              aria-label="Learn more about the Fixed Price engagement model"
              className="block p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Fixed Price Model</h3>
              <p className="text-gray-600 dark:text-gray-400">Perfect for projects with well-defined requirements and predictable budgets. Know exactly what you pay before the project starts.</p>
              <span className="inline-flex items-center gap-2 text-primary-500 font-semibold mt-4">Learn More <FaArrowRight className="text-sm" aria-hidden="true" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-br from-[#232f3e] via-[#1a1000] to-[#0d0d0d] cv-auto">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Start with Time &amp; Material?</h2>
          <p className="text-gray-300 mb-10 text-lg">
            Share your project vision and we&apos;ll help you plan the first sprint — with transparent rates and no long-term commitments required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              Talk to Us Today <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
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

      {/* Breadcrumb Structured Data — emitted statically (the old client
          <Breadcrumbs> inside PageHero rendered hidden and only produced this). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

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
            name: 'Time & Material Software Development',
            provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
            description:
              'Flexible time & material software development from Kodion Softwares. Pay only for actual hours worked with full transparency. Ideal for agile projects.',
            url: 'https://www.kodionsoftwares.com/business-models/time-material',
          }),
        }}
      />
    </main>
  );
}
