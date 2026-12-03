'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CTAContent } from '@/app/data/ctaData';
import SectionBadge from './SectionBadge';

interface CTASectionProps {
  content: CTAContent;
  subtitle?: string;
}

const CTASection = ({ content, subtitle = "LET'S WORK TOGETHER" }: CTASectionProps) => {
  const {
    heading,
    headingHighlight,
    description,
    primaryButtonText,
    primaryButtonHref = '/contact',
    secondaryButtonText,
    secondaryButtonHref = '/portfolio',
  } = content;

  return (
    <section className="relative py-16 bg-white dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-primary-500/15 to-secondary-500/15 dark:from-primary-500/8 dark:to-secondary-500/8 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-gradient-to-br from-accent-500/15 to-secondary-500/15 dark:from-accent-500/8 dark:to-secondary-500/8 rounded-full blur-3xl animate-float-slow-reverse" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <SectionBadge title={subtitle} className="mb-4" />
          {/* Closing CTA heading — semantically an h2, not the page's main heading.
              The page's single h1 lives in its hero (PageHero/Banner/etc.). Styling
              is unchanged so the visual rendering is identical. */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
            {heading}
            {headingHighlight && <span className="gradient-text"> {headingHighlight}</span>}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            {description}
          </p>
          {(primaryButtonText || secondaryButtonText) && (
            <div className="mt-8 relative flex flex-col sm:flex-row gap-4 justify-center">
              {primaryButtonText && (
                <Link
                  href={primaryButtonHref}
                  className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl transition-all duration-300"
                >
                  {primaryButtonText}
                </Link>
              )}
              {secondaryButtonText && (
                <Link
                  href={secondaryButtonHref}
                  className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-500/50 hover:text-primary-500 transition-all duration-300"
                >
                  {secondaryButtonText}
                </Link>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
