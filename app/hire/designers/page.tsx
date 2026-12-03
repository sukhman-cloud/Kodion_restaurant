import type { Metadata } from 'next';
import { designers, hiringProcess, benefits, faqSchema, serviceSchema, designerFAQs } from '@/app/data/hire';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import ServiceCard from '@/app/components/page/ServiceCard';
import Link from 'next/link';
import WobbleText from '@/app/components/WobbleText';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import { SITE_URL } from '@/app/data/businessInfo';
import { yearsSinceFounding } from '@/app/utils/companyAge';

const TITLE = 'Hire UI/UX & Graphic Designers in India | Kodion Softwares';
const DESCRIPTION = 'Hire expert UI/UX, product & graphic designers skilled in Figma, wireframing & branding. Flexible hiring from $30/hr. Get matched today.';
const PATH = '/hire/designers';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'hire UI/UX designers, hire graphic designers, hire Figma designers, hire product designers, remote designers India',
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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Hire UI/UX & Graphic Designers from Kodion Softwares' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function HireDesignersPage() {
  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      {/* Inline JSON-LD in the SSR HTML — no next/script client runtime. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <PageHero
        subtitle="HIRE DESIGNERS"
        title="Hire Expert UI/UX & Graphic Designers for Your Project"
        description="Hire UI/UX designers, product designers, and graphic designers who bring your vision to life. Choose from flexible engagement models — hourly, part-time, or full-time — starting at $30/hour. Based in Mohali, India."
      />

      <ContentSection
        title={<WobbleText text="Designers You Can Hire" className='text-5xl font-bold' />}
        subtitle="EXPERTISE"
        background="white"
        className='opacity-100 dark:opacity-95 flex justify-center'
      >
        <div className='max-w-6xl'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {designers.map((designer, index) => (
            <ServiceCard
              key={designer.title}
              title={designer.title}
              description={designer.description}
              icon={designer.icon}
              features={designer.features}
              index={index}
            />
          ))}
        </div>
        </div>
        <div className="text-center mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl transition-all duration-300"
          >
            Hire Designers Now
          </Link>
        </div>

      </ContentSection>

      {/* Benefits Section — was missing on designers page */}
      <ContentSection
        title={<WobbleText text="Why Hire Designers From Kodion?" className='text-5xl font-bold' />}
        subtitle="BENEFITS"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-5xl mx-auto text-center mb-10">
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Kodion Softwares has {yearsSinceFounding}+ years of experience delivering stunning{' '}
            <Link href="/services/web-design" className="text-primary-500 hover:text-primary-600 font-medium">UI/UX designs</Link>{' '}
            for web and mobile projects. Based in Mohali, India, our designers have helped 100+ clients worldwide create
            user-centered products that convert. Rated 4.9/5 on Upwork.{' '}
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
        
      </ContentSection>

      <ContentSection
        title={<WobbleText text="Hiring Process" className='text-5xl font-bold' />}
        subtitle="HOW IT WORKS"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {hiringProcess.map((item, index) => (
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
                "Pay for actual hours worked. Great for short projects.",
              priceAmount: "$30",
              priceLabel: "/hour",
              pricePrefix: "STARTING AT",
            },
            {
              title: "Part-Time",
              description:
                "4 hours/day commitment for ongoing design needs.",
              priceAmount: "$1000",
              priceLabel: "/month",
              pricePrefix: "STARTING AT",
            },
            {
              title: "Full-Time",
              description:
                "8 hours/day dedicated designer for your team.",
              priceAmount: "$2500",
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
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-3xl mx-auto space-y-4">
          {designerFAQs.map((faq, index) => (
            <details
              key={index}
              className="group bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden"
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
        background="gray"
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
            href="/hire/project-managers"
            className="block p-6 bg-white dark:bg-black rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 group"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">Hire Project Managers</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">PMP & CSM certified PMs for agile software delivery — from $35/hr.</p>
          </Link>
        </div>
      </ContentSection>

      <CTASection content={ctaContent['/hire/designers']} />
    </main>
  );
}
