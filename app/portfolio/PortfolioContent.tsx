'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  FaGlobe,
  FaMobileAlt,
  FaBrain,
  FaShoppingCart,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import ContentSection from '@/app/components/page/ContentSection';
import Link from 'next/link';
import WobbleText from '@/app/components/WobbleText';
import { categories, projects } from '../data/portfolio';

/*
 * Client Component — only because of the category filter (genuine UI state).
 *
 * framer-motion (`motion` + `AnimatePresence`) has been removed: the card
 * entrance is now a GPU-composited CSS animation (opacity + transform only),
 * which re-plays naturally on filter change because the keyed cards remount.
 * This eliminates per-card motion hydration and the long main-thread tasks it
 * caused, while keeping the same visual effect.
 */
export default function PortfolioContent() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <ContentSection
      title={<WobbleText text="Our Projects" className="text-5xl font-bold" />}
      subtitle="FEATURED WORK"
      background="gray"
      className="opacity-100 dark:opacity-95"
      id="projects"
    >
      <style>{`
        @keyframes portfolioCardIn {
          from { opacity: 0; transform: scale(0.96); }
          to   { opacity: 1; transform: none; }
        }
        .portfolio-card-in { animation: portfolioCardIn 0.35s ease-out both; }
      `}</style>

      <p className="text-center text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto">
        Our software development portfolio showcases projects across{' '}
        <Link href="/services/web-development" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium">web development</Link>,{' '}
        <Link href="/services/mobile-app-development" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium">mobile app development</Link>, and e-commerce — all delivered with 5-star client ratings.
      </p>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setActiveFilter(category.id)}
            aria-pressed={activeFilter === category.id}
            className={`px-6 py-3 rounded-full font-semibold transition-colors duration-300 ${
              activeFilter === category.id
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:bg-primary-50 dark:hover:bg-gray-800 hover:text-primary-600 shadow-md'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {filteredProjects.map((project, index) => (
          <div
            key={`${project.id}-${index}`}
            className="portfolio-card-in group relative bg-white dark:bg-black rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-transparent dark:border-gray-800"
            style={{ animationDelay: `${Math.min(index * 0.04, 0.32)}s` }}
          >
            {/* Image */}
            <div className="relative h-64 bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/50 dark:to-accent-900/50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-200 via-primary-300 to-accent-300 dark:from-primary-800/40 dark:via-primary-700/30 dark:to-accent-800/40 opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.category === 'mobile' ? 'mobile app' : project.category === 'ecommerce' ? 'e-commerce platform' : 'web application'} built by Kodion Softwares`}
                    width={550}
                    height={550}
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
                    quality={70}
                    loading="lazy"
                    className="max-h-90 object-contain"
                  />
                ) : (
                  <>
                    {project.category === 'mobile' && <FaMobileAlt className="text-6xl text-white/60" aria-hidden="true" />}
                    {project.category === 'web' && <FaGlobe className="text-6xl text-white/60" aria-hidden="true" />}
                    {project.category === 'ai' && <FaBrain className="text-6xl text-white/60" aria-hidden="true" />}
                    {project.category === 'ecommerce' && <FaShoppingCart className="text-6xl text-white/60" aria-hidden="true" />}
                  </>
                )}
              </div>
              {/* Overlay */}
              {project.link && (
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Link
                    href={project.link || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View the ${project.title} project (opens in a new tab)`}
                    className="bg-white text-primary-600 px-6 py-3 rounded-full font-semibold inline-flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    View Project
                    <FaExternalLinkAlt aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 transition-colors duration-300">
                {project.title}
              </h3>

              <div className="text-xs text-gray-600 dark:text-gray-400 mb-2 flex flex-wrap gap-2">
                {project.clientRegion && <span>{project.clientRegion === 'Germany' ? '🇩🇪' : project.clientRegion === 'Israel' ? '🇮🇱' : project.clientRegion === 'Australia' ? '🇦🇺' : '🇺🇸'} {project.clientRegion}</span>}
                {project.engagement && <span>• {project.engagement}</span>}
                {project.hours && <span>• {project.hours}</span>}
                {project.rating && <span>• ⭐ {project.rating}.0</span>}
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">
                {project.description}
              </p>

              {project.nda && (
                <p className="text-xs italic text-gray-600 dark:text-gray-400 mb-2">
                  🔒 NDA Protected Project
                </p>
              )}

              {project.review && (
                <blockquote className="text-sm italic border-l-4 border-primary-500 pl-3 mb-3 line-clamp-3 text-gray-700 dark:text-gray-300">
                  &quot;{project.review}&quot;
                </blockquote>
              )}

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 rounded-full bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </ContentSection>
  );
}
