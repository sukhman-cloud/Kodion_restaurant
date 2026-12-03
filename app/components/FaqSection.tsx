'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import Link from 'next/link';
import SectionBadge from './SectionBadge';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RelatedLink {
  label: string;
  href: string;
}

interface FaqSectionProps {
  faqs: FaqItem[];
  /** Optional emphasised word in the heading (defaults to "Questions"). */
  highlight?: string;
  /** Optional lead-in text shown before the highlight (defaults to "Frequently Asked"). */
  heading?: string;
  /**
   * Optional contextual internal links rendered as a single subtle line beneath
   * the FAQ list (e.g. related service/technology pages). Used for cross-cluster
   * internal linking without adding a new section or changing the layout.
   */
  relatedLinks?: RelatedLink[];
}

/**
 * Shared FAQ accordion. Reproduces the existing per-page accordion UI (orange
 * accents, SectionBadge "FAQ", chevron toggle) so pages stay visually identical,
 * and emits FAQPage JSON-LD generated from the SAME `faqs` array it renders —
 * guaranteeing the structured data always matches the visible content.
 */
export default function FaqSection({
  faqs,
  highlight = 'Questions',
  heading = 'Frequently Asked',
  relatedLinks,
}: FaqSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!faqs?.length) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <section className="py-16 bg-white dark:bg-[#0a0a0a]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto px-4 lg:px-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <SectionBadge title="FAQ" />
          <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-4 mb-4">
            {heading}{' '}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              {highlight}
            </span>
          </h2>
        </motion.div>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden border border-orange-100 dark:border-orange-900/30 hover:border-orange-300 dark:hover:border-orange-700/50 transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-orange-50/50 dark:hover:bg-orange-900/10 transition-colors"
              >
                <span className="text-gray-900 dark:text-white font-bold text-sm pr-4">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openFaq === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <FaChevronDown className="text-orange-400" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 text-sm leading-relaxed border-t border-orange-100 dark:border-orange-900/30 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
        {relatedLinks && relatedLinks.length > 0 && (
          <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            Related:{' '}
            {relatedLinks.map((link, i) => (
              <span key={link.href}>
                {i > 0 && <span className="mx-1.5 text-gray-300 dark:text-gray-600">·</span>}
                <Link
                  href={link.href}
                  className="text-orange-500 hover:text-orange-600 font-medium hover:underline"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}