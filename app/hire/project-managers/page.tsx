import type { Metadata } from 'next';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import ServiceCard from '@/app/components/page/ServiceCard';
import { pmTypes, certifications, pmHiringProcess, benefits } from '@/app/data/hire';
import Link from 'next/link';
import WobbleText from '@/app/components/WobbleText';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import { SITE_URL } from '@/app/data/businessInfo';
import { yearsSinceFounding } from '@/app/utils/companyAge';

const TITLE = 'Hire Certified Project Managers & Scrum Masters | Kodion';
const DESCRIPTION = 'Hire certified project managers & scrum masters (PMP, CSM, SAFe) for software projects. Dedicated PMs from $35/hr. Get started today.';
const PATH = '/hire/project-managers';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'hire project managers, hire scrum masters, hire PMP certified PM, remote project managers India',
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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Hire Certified Project Managers from Kodion Softwares' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

const pmFAQs = [
  {
    question: 'What certifications do your project managers hold?',
    answer: 'Our project managers hold industry-leading certifications including PMP, Certified Scrum Master (CSM), SAFe Agilist, PRINCE2 Practitioner, Agile Certified Practitioner, and Six Sigma Green Belt.',
  },
  {
    question: 'Can your PM manage a distributed or remote team?',
    answer: 'Absolutely. Our PMs are experienced in managing distributed, cross-functional, and remote teams across multiple time zones using tools like Jira, Asana, Slack, and Microsoft Teams.',
  },
  {
    question: 'How quickly can a project manager start?',
    answer: 'We can onboard a certified project manager within 48–72 hours. We share matching profiles, you interview, and once approved, the PM integrates with your team immediately.',
  },
  {
    question: 'Can I switch from hourly to full-time engagement?',
    answer: 'Yes, you can upgrade or change your engagement model at any time based on your project requirements — from hourly to part-time or full-time.',
  },
  {
    question: 'Do you offer Scrum Masters as well?',
    answer: 'Yes. We offer dedicated Certified Scrum Masters (CSM) who can facilitate sprint planning, daily standups, retrospectives, and impediment removal for your agile teams.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: pmFAQs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Hire Certified Project Managers & Scrum Masters',
  description: 'Hire PMP and CSM certified project managers and scrum masters from Kodion Softwares for your software projects.',
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: 'Worldwide',
  serviceType: 'Staff Augmentation',
};

export default function HireProjectManagersPage() {
  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      {/* Inline JSON-LD in the SSR HTML — no next/script client runtime. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <PageHero
        subtitle="HIRE PROJECT MANAGERS"
        title="Hire Certified Project Managers & Scrum Masters"
        description="Hire certified project managers, scrum masters, and team leads who ensure on-time, within-budget delivery. PMP and CSM certified professionals available from $35/hour. Based in Mohali, India."
      />

      <ContentSection
        title={<WobbleText text="Project Managers You Can Hire" className='text-5xl font-bold' />}
        subtitle="EXPERTISE"
        background="white"
        className='opacity-100 dark:opacity-95 flex justify-center'
      >
        <div className='max-w-6xl'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pmTypes.map((pm, index) => (
            <ServiceCard
              key={pm.title}
              title={pm.title}
              description={pm.description}
              icon={pm.icon}
              features={pm.features}
              index={index}
            />
          ))}
        </div>
        </div>
      </ContentSection>

      {/* Benefits Section — was missing on PM page */}
      <ContentSection
        title={<WobbleText text="Why Hire Project Managers From Kodion?" className='text-5xl font-bold' />}
        subtitle="BENEFITS"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-5xl mx-auto text-center mb-10">
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            With {yearsSinceFounding}+ years of delivering{' '}
            <Link href="/services/web-development" className="text-primary-500 hover:text-primary-600 font-medium">software development projects</Link>{' '}
            across 25+ industries, Kodion Softwares provides experienced, certified project managers who integrate
            seamlessly with your team. Based in Mohali, India, our PMs have managed 800+ projects for 100+ clients
            worldwide. Rated 4.9/5 on Upwork.{' '}
            <Link href="/portfolio" className="text-primary-500 hover:text-primary-600 font-medium">View our portfolio</Link>.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="block p-6 bg-white dark:bg-black rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 group"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl transition-all duration-300"
          >
            Hire a PM Now
          </Link>
        </div>

      </ContentSection>

      <ContentSection
        title={<WobbleText text="Certifications Our PMs Hold" className='text-5xl font-bold' />}
        subtitle="QUALIFICATIONS"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 bg-white dark:bg-black rounded-lg shadow-md border border-gray-100 dark:border-gray-800"
            >
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500" />
              <p className="text-gray-800 dark:text-gray-200 font-medium">{cert}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl transition-all duration-300"
          >
            Talk to a Certified PM Today
          </Link>
        </div>
      </ContentSection>

      <ContentSection
        title={<WobbleText text="Hiring Process" className='text-5xl font-bold' />}
        subtitle="HOW IT WORKS"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {pmHiringProcess.map((item, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection
        title={<WobbleText text="Hiring Models" className='text-5xl font-bold' />}
        subtitle="FLEXIBLE OPTIONS"
        background="gradient"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Hourly",
              description:
                "Pay for consultation hours as needed.",
              priceAmount: "$35",
              priceLabel: "/hour",
              pricePrefix: "STARTING AT",
            },
            {
              title: "Part-Time",
              description:
                "4 hours/day for ongoing project oversight.",
              priceAmount: "$1200",
              priceLabel: "/month",
              pricePrefix: "STARTING AT",
            },
            {
              title: "Full-Time",
              description:
                "Dedicated PM fully integrated with your team.",
              priceAmount: "$3500",
              priceLabel: "/month",
              pricePrefix: "STARTING AT",
              popular: true,
            },
          ].map((model, index) => (
            <div
              key={index}
              className={`relative bg-white dark:bg-zinc-900 rounded-2xl p-8 transition-shadow duration-300 hover:shadow-md ${
                model.popular
                  ? "ring-2 ring-orange-400 dark:ring-orange-500"
                  : "ring-1 ring-gray-100 dark:ring-zinc-800"
              }`}
            >
              {model.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-orange-400 to-amber-500 text-white text-[10px] font-bold tracking-widest uppercase">
                  MOST POPULAR
                </span>
              )}

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {model.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {model.description}
              </p>

              <div className="flex flex-col gap-0.5 mt-auto">
                <span className="text-[10px] font-semibold tracking-widest text-gray-500 dark:text-gray-400 uppercase">
                  {model.pricePrefix}
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    <span aria-hidden="true">↗</span> {model.priceAmount}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    {model.priceLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ContentSection>

      {/* FAQ Section */}
      <ContentSection
        title={<WobbleText text="Frequently Asked Questions" className='text-5xl font-bold' />}
        subtitle="FAQ"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-3xl mx-auto space-y-4">
          {pmFAQs.map((faq, index) => (
            <details
              key={index}
              className="group bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden"
            >
              <summary className="flex items-center justify-between cursor-pointer p-6 text-left font-semibold text-gray-900 dark:text-white">
                {faq.question}
                <span className="ml-4 text-primary-500 group-open:rotate-45 transition-transform duration-200 text-xl">+</span>
              </summary>
              <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </ContentSection>

      {/* Explore Other Roles */}
      <ContentSection
        title={<WobbleText text="Explore Other Roles" className='text-5xl font-bold' />}
        subtitle="ALSO LOOKING FOR?"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/hire/developers"
            className="block p-6 bg-white dark:bg-black rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 group"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">Hire Software Developers</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Pre-vetted React, Node.js, Python & full-stack developers — from $25/hr.</p>
          </Link>
          <Link
            href="/hire/designers"
            className="block p-6 bg-white dark:bg-black rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 group"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">Hire UI/UX Designers</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Expert designers skilled in Figma, wireframing & branding — from $30/hr.</p>
          </Link>
        </div>
      </ContentSection>

      <CTASection content={ctaContent['/hire/project-managers']} />
    </main>
  );
}
