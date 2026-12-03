'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import SectionBadge from '../SectionBadge';

interface ContentSectionProps {
  title?: string | ReactNode;
  subtitle?: string;
  children: ReactNode;
  background?: 'white' | 'gray' | 'gradient';
  className?: string;
  id?: string;
}

const ContentSection = ({
  title,
  subtitle,
  children,
  background = 'white',
  className = '',
  id,
}: ContentSectionProps) => {
  const bgClasses = {
    white: 'bg-white dark:bg-[#0a0a0a]',
    gray: 'bg-gray-50 dark:bg-[#0a0a0a]',
    gradient: 'bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-[#0a0a0a] dark:to-[#111111]',
  };

  return (
    <section
      id={id}
      className={`py-16 ${bgClasses[background]} ${className}`}
    >
      <div className="mx-auto px-3 lg:px-8">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-4 md:mb-6"
          >
            {subtitle && (
              <SectionBadge title={subtitle} className="mb-3" />
            )}
            {title && (
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
                {title}
              </h2>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
};

export default ContentSection;
