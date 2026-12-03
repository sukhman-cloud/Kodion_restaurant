'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowLeft, FaClock, FaCalendarAlt, FaTag } from 'react-icons/fa';
import type { Blog } from '@/app/data/blogs';
import RelatedPosts from '@/app/components/blog/RelatedPosts';
import SectionBadge from '@/app/components/SectionBadge';
import FaqSection from '@/app/components/FaqSection';

interface BlogDetailContentProps {
  blog: Blog;
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function BlogDetailContent({ blog }: BlogDetailContentProps) {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      {/* ===== HERO WITH FULL-WIDTH IMAGE ===== */}
      <section className="relative pt-24 pb-0 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-br from-primary-500/10 via-secondary-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto max-w-4xl px-4 relative z-10">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors group"
            >
              <FaArrowLeft className="text-xs group-hover:-translate-x-1 transition-transform duration-300" />
              Back to All Blogs
            </Link>
          </motion.div>

          {/* Meta info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap items-center gap-4 mb-6"
          >
            <span className={`text-xs font-semibold text-white px-4 py-1.5 rounded-full ${blog.categoryColor}`}>
              <FaTag className="inline-block text-[10px] mr-1.5 -mt-0.5" />
              {blog.category}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
              <FaCalendarAlt className="text-xs" />
              {blog.date}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
              <FaClock className="text-xs" />
              {blog.readTime}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-8 leading-tight"
          >
            {blog.title}
          </motion.h1>

          {/* Author bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-4 mb-10"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary-500/30">
              <Image
                src={blog.author.avatar}
                alt={`${blog.author.name}, ${blog.author.role} at Kodion Softwares`}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                {blog.author.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {blog.author.role}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Featured image */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="container mx-auto max-w-5xl px-4"
        >
          <div className="relative aspect-[2/1] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl shadow-black/10">
            <Image
              src={blog.image}
              alt={`${blog.title} — ${blog.category} article by Kodion Softwares`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* ===== ARTICLE CONTENT ===== */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.article
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {blog.content.map((section, index) => {
              if (section.type === 'heading') {
                return (
                  <motion.h2
                    key={index}
                    {...fadeUp}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-4 leading-snug"
                  >
                    {section.text}
                  </motion.h2>
                );
              }

              if (section.type === 'paragraph') {
                return (
                  <motion.p
                    key={index}
                    {...fadeUp}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
                  >
                    {section.text}
                  </motion.p>
                );
              }

              if (section.type === 'highlight') {
                return (
                  <motion.blockquote
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative my-10 py-6 px-8 bg-gradient-to-r from-primary-500/5 via-secondary-500/5 to-transparent dark:from-primary-500/10 dark:via-secondary-500/10 rounded-2xl border-l-4 border-primary-500"
                  >
                    <p className="text-lg font-medium text-gray-800 dark:text-gray-200 italic leading-relaxed">
                      &ldquo;{section.text}&rdquo;
                    </p>
                  </motion.blockquote>
                );
              }

              if (section.type === 'list' && section.items) {
                return (
                  <motion.ul
                    key={index}
                    {...fadeUp}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className="space-y-4 my-8"
                  >
                    {section.items.map((item, i) => {
                      const dashIndex = item.indexOf(' — ');
                      const hasTitle = dashIndex !== -1;
                      return (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: i * 0.06 }}
                          className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 dark:bg-[#111] border border-gray-100 dark:border-gray-800 hover:border-primary-500/30 transition-colors duration-300"
                        >
                          <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                            {hasTitle ? (
                              <>
                                <strong className="text-gray-900 dark:text-white font-semibold">
                                  {item.substring(0, dashIndex)}
                                </strong>
                                {' — '}
                                {item.substring(dashIndex + 3)}
                              </>
                            ) : (
                              item
                            )}
                          </span>
                        </motion.li>
                      );
                    })}
                  </motion.ul>
                );
              }

              return null;
            })}
          </motion.article>

          {/* ===== SHARE & AUTHOR CARD ===== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 pt-10 border-t border-gray-200 dark:border-gray-800"
          >
            {/* Author card */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 md:p-8 bg-gray-50 dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-gray-800">
              <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-primary-500/30 flex-shrink-0">
                <Image
                  src={blog.author.avatar}
                  alt={`${blog.author.name}, ${blog.author.role} at Kodion Softwares`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-primary-500 uppercase tracking-wider mb-1">
                  Written By
                </p>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {blog.author.name}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {blog.author.role}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FAQ (renders + emits FAQPage schema only when the post has FAQs) ===== */}
      {blog.faqs && blog.faqs.length > 0 && (
        <FaqSection faqs={blog.faqs} relatedLinks={blog.relatedServices} />
      )}

      {/* ===== RELATED POSTS ===== */}
      <RelatedPosts currentSlug={blog.slug} category={blog.category} />

      {/* ===== CTA SECTION ===== */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-500/10 via-secondary-500/10 to-accent-500/10 dark:from-primary-500/20 dark:via-secondary-500/20 dark:to-accent-500/20 border border-gray-200 dark:border-gray-800 p-12 md:p-16 text-center"
          >
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  'radial-gradient(circle, currentColor 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <div className="relative z-10">
              <SectionBadge title="READY TO TRANSFORM?" className="mb-4" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto">
                Let us help you build scalable, modern solutions that drive
                growth and innovation.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-xl hover:shadow-primary-500/20 transition-all duration-300"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
