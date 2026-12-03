'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaClock } from 'react-icons/fa';
import type { Blog } from '@/app/data/blogs';

interface BlogCardProps {
  blog: Blog;
  delay?: number;
}

export default function BlogCard({ blog, delay = 0 }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <Link
        href={`/blog/${blog.slug}`}
        aria-label={`Read full article: ${blog.title}`}
        className="block group"
      >
        <div className="bg-gray-50 dark:bg-[#111] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-primary-500/40 transition-all duration-500 hover:shadow-xl hover:shadow-primary-500/5">
          {/* Image */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={blog.image}
              alt={`${blog.title} — ${blog.category} article by Kodion Softwares`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute top-4 left-4">
              <span className={`text-xs font-semibold text-white px-3 py-1.5 rounded-full ${blog.categoryColor} backdrop-blur-sm`}>
                {blog.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {blog.date}
              </span>
              <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
              <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                <FaClock className="text-[10px]" />
                {blog.readTime}
              </span>
            </div>

            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 leading-snug line-clamp-2 group-hover:text-primary-500 transition-colors duration-300">
              {blog.title}
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-400 mb-5 line-clamp-2 leading-relaxed">
              {blog.excerpt}
            </p>

            {/* Author + Read More */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gray-200 dark:border-gray-700">
                  <Image
                    src={blog.author.avatar}
                    alt={`${blog.author.name}, ${blog.author.role} at Kodion Softwares`}
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </div>
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                  {blog.author.name}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-500 group-hover:gap-2 transition-all duration-300">
                Read More <FaArrowRight className="text-xs" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
