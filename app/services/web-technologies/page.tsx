import type { Metadata } from 'next';
import Script from 'next/script';
import { frameworks, whyChooseUs } from '@/app/data/services';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import ServiceCard from '@/app/components/page/ServiceCard';
import WobbleText from '@/app/components/WobbleText';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import { SITE_URL } from '@/app/data/businessInfo';
import { techStacks } from '@/app/data/serviceCatalog';
import { buildItemList } from '@/app/lib/schema';

const TITLE = 'Web Technology Development Services | Kodion';
const DESCRIPTION = 'Expert React.js, Next.js, Node.js, WordPress, Flutter & React Native development services. Modern technology solutions built for performance and scale.';
const PATH = '/services/web-technologies';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Web Technology Development Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

const techListSchema = buildItemList({
  name: 'Web Technology Development Services',
  description: DESCRIPTION,
  items: techStacks.map((tech) => ({
    name: tech.name,
    url: `${SITE_URL}${tech.href}`,
  })),
});

export default function WebTechnologiesPage() {
  return (
    <main className="min-h-screen">
      <Script
        id="web-technologies-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techListSchema) }}
      />
      <PageHero
        subtitle="SERVICES"
        title="Web Development Technology Services"
        description="Expert development services using modern web technologies. We build fast, scalable, and maintainable web applications using the latest tools and technologies."
      />

      <ContentSection
          title={<WobbleText text="Technology Expertise" className='text-5xl font-bold' />}

        subtitle="OUR SPECIALIZATIONS"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {frameworks.map((framework, index) => (
            <ServiceCard
              key={framework.title}
              title={framework.title}
              description={framework.description}
              icon={framework.icon}
              href={framework.href}
              features={framework.features}
              index={index}
            />
          ))}
        </div>
      </ContentSection>

      <ContentSection

        title={<WobbleText text="Why Choose Our Technology Services?" className='text-5xl font-bold' />}
        subtitle="OUR ADVANTAGE"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-white dark:bg-black rounded-lg shadow-md border border-gray-100 dark:border-gray-800"
              >
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500" />
                <p className="text-gray-800 dark:text-gray-200 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </ContentSection>

      {/* Additional Info Section */}
      <ContentSection
        title={<WobbleText text="Comprehensive Technology Solutions" className='text-5xl font-bold' />}
        subtitle="TAILORED TO YOUR NEEDS"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-5xl mx-auto">
          <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed mb-8 text-center max-w-3xl mx-auto">
            Choosing the right technology is critical to your project&apos;s success. We help you evaluate trade-offs between development speed, performance, SEO requirements, and long-term maintainability — then build with the technology that fits your business goals, not just what&apos;s trending.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-white dark:bg-black rounded-xl shadow-lg border border-gray-100 dark:border-gray-800">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Technology Consulting & Selection</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Not sure which technology to use? We assess your project scope, team skills, performance needs, and budget to recommend the optimal solution — whether that&apos;s React for complex SPAs, Next.js for SEO-critical sites, or WordPress for content-heavy platforms.
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-black rounded-xl shadow-lg border border-gray-100 dark:border-gray-800">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Dedicated Technology Engineers</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Our teams specialize by framework — React engineers, Node.js backend developers, Flutter mobile specialists. You get developers with 3-7 years of hands-on experience in their specific stack, not generalists learning on the job.
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-black rounded-xl shadow-lg border border-gray-100 dark:border-gray-800">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Enterprise-Grade Scalability</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                From lean MVPs to enterprise applications handling millions of users, our framework implementations are architected for scale from day one — with proper code splitting, caching strategies, and infrastructure automation built in.
              </p>
            </div>
          </div>
        </div>
      </ContentSection>

      <CTASection content={ctaContent['/services/web-technologies']} />
    </main>
  );
}
