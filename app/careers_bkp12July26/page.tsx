import type { Metadata } from 'next';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import Link from 'next/link';
import Script from 'next/script';
import AnimatedBenefitsGrid from './AnimatedBenefitsGrid';
import AnimatedPositionsList from './AnimatedPositionsList';
import WobbleText from '@/app/components/WobbleText';
import { openPositions } from '../data/company';
import { ORG_ID } from '@/app/lib/schema';
import { SITE_URL } from '@/app/data/businessInfo';

const TITLE = 'Careers — Software Development Jobs | Kodion';
const DESCRIPTION =
  "Join Kodion Softwares — we're hiring React, Flutter & Node.js developers, UI/UX designers & QA engineers. Remote-friendly roles. Apply now.";
const PATH = '/careers';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'software development jobs, React developer jobs, Flutter developer jobs, Node.js jobs, UI/UX designer jobs, remote tech jobs India, Kodion careers',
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
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Careers - Open Positions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

const POSTED_DATE = '2026-04-01';
const VALID_THROUGH = '2026-12-31';

const jobPostingsSchema = openPositions.map((position) => ({
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: position.title,
  description: position.description,
  datePosted: POSTED_DATE,
  validThrough: VALID_THROUGH,
  employmentType: position.type === 'Full-time' ? 'FULL_TIME' : 'PART_TIME',
  hiringOrganization: {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Kodion Softwares',
    sameAs: SITE_URL,
    logo: `${SITE_URL}/kodion-softwares-logo-light.png`,
  },
  jobLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'A-614, Bestech Business Tower, Sector 66',
      addressLocality: 'Mohali',
      addressRegion: 'Punjab',
      postalCode: '160055',
      addressCountry: 'IN',
    },
  },
  jobLocationType: position.location.toLowerCase().includes('remote') ? 'TELECOMMUTE' : undefined,
  applicantLocationRequirements: position.location.toLowerCase().includes('remote')
    ? { '@type': 'Country', name: 'IN' }
    : undefined,
  industry: 'Software Development',
  occupationalCategory: position.department,
  directApply: true,
}));

export default function CareersPage() {
  return (
    <main className="min-h-screen">
      {jobPostingsSchema.map((schema, i) => (
        <Script
          key={`job-posting-${i}`}
          id={`job-posting-schema-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <PageHero
        subtitle="CAREERS"
        title="Join Kodion Softwares — Open Software Development Positions"
        description="Be part of a team building the future of custom software. We're hiring React developers, Flutter developers, Node.js engineers, UI/UX designers, and QA engineers — many roles open to remote applicants."
      />

      {/* Why Join Us */}
      <ContentSection
        title={<WobbleText text="Why Work at Kodion?" className='text-5xl font-bold' />}
        subtitle="BENEFITS"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <AnimatedBenefitsGrid />
      </ContentSection>

      {/* Open Positions */}
      <ContentSection
        title={<WobbleText text="Open Positions" className='text-5xl font-bold' />}
        subtitle="JOIN US"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <AnimatedPositionsList positions={openPositions} />
      </ContentSection>

      {/* CTA */}
      <ContentSection
        title={<WobbleText text="Don't See a Fit?" className='text-5xl font-bold' />}
        subtitle="GENERAL APPLICATION"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            We&apos;re always interested in hearing from talented people. Send us your resume and we&apos;ll keep you in mind for future opportunities.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl transition-all duration-300"
          >
            Send General Application
          </Link>
        </div>
      </ContentSection>
    </main>
  );
}
