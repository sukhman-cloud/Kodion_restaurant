'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import type { ServiceCatalogEntry } from '@/app/data/serviceCatalog';

interface ServicesGridProps {
  services: ServiceCatalogEntry[];
  /** Tailwind grid columns at lg breakpoint. Defaults to 3. */
  columns?: 2 | 3 | 4;
}

const colClass: Record<2 | 3 | 4, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: Math.min(i * 0.04, 0.32) },
  }),
};

export default function ServicesGrid({ services, columns = 3 }: ServicesGridProps) {
  return (
    <div className={`grid grid-cols-1 ${colClass[columns]} gap-6 lg:gap-8`}>
      {services.map((s, i) => (
        <motion.div
          key={s.id}
          custom={i}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={cardVariants}
          className="h-full"
        >
          <Link
            href={s.href}
            aria-label={`Learn more about ${s.title}`}
            className="group flex h-full flex-col rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0b0b0b] p-6 lg:p-7 shadow-sm hover:shadow-xl hover:border-primary-500/40 hover:-translate-y-1 transition-all duration-300"
          >
            {/* Icon */}
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 shadow-md transition-transform duration-300 group-hover:scale-110">
              {s.icon}
            </div>

            {/* Title */}
            <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors duration-300">
              {s.title}
            </h3>

            {/* Description */}
            <p className="mb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
              {s.description}
            </p>

            {/* Feature tags */}
            {s.features.length > 0 && (
              <ul className="mb-6 flex flex-wrap gap-2">
                {s.features.map((f) => (
                  <li
                    key={f}
                    className="rounded-full bg-gray-100 dark:bg-gray-900 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            )}

            {/* CTA */}
            <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary-500 group-hover:gap-3 transition-all duration-300">
              Learn More
              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
