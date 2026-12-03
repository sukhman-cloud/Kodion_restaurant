'use client';

import { motion } from 'framer-motion';
import { blogs } from '@/app/data/blogs';
import BlogCard from './BlogCard';
import SectionBadge from '../SectionBadge';

interface RelatedPostsProps {
  currentSlug: string;
  category?: string;
}

export default function RelatedPosts({ currentSlug, category }: RelatedPostsProps) {
  let relatedPosts = blogs.filter(
    (blog) => blog.slug !== currentSlug && blog.category === category
  );

  if (relatedPosts.length < 2) {
    const otherPosts = blogs.filter(
      (blog) => blog.slug !== currentSlug && !relatedPosts.some((r) => r.id === blog.id)
    );
    relatedPosts = [...relatedPosts, ...otherPosts].slice(0, 2);
  } else {
    relatedPosts = relatedPosts.slice(0, 2);
  }

  if (relatedPosts.length === 0) return null;

  return (
    <section className="py-16 px-4 bg-gray-50 dark:bg-[#111]/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <SectionBadge title="KEEP READING" className="mb-3" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Related Articles
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {relatedPosts.map((blog, index) => (
            <BlogCard key={blog.id} blog={blog} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
