'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import Image from 'next/image';
import Bannersub from '../Bannersub';
import Breadcrumbs from '../Breadcrumbs';
import SectionBadge from '../SectionBadge';
interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  children?: ReactNode;
  gradient?: string;
  heroImage?: ReactNode;
}

const PageHero = ({
  title,
  subtitle,
  description,
  backgroundImage,
  children,
  gradient = '',
  heroImage,
}: PageHeroProps) => {
  return (
    <section className="relative flex items-center justify-center overflow-hidden pt-20 min-h-[500px] md:min-h-[600px]">

     {/* Background */}
      {backgroundImage ? (
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </motion.div>
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 dark:opacity-20`} />
      )}

      {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {/* FIRST GLOW */}
              <motion.div
                className="absolute -top-40 -left-40 w-[700px] h-[700px]
                bg-gradient-radial from-primary-500/25 via-primary-500/10 to-transparent
                rounded-full blur-2xl opacity-70"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 0],
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
            
              {/* SECOND GLOW */}
              <motion.div
                className="absolute -bottom-40 -right-40 w-[700px] h-[700px]
                bg-gradient-radial from-secondary-500/25 via-secondary-500/10 to-transparent
                rounded-full blur-2xl opacity-70"
                animate={{
                  scale: [1.1, 1, 1.1],
                  rotate: [180, 0, 180],
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>

            
      {/* Content */}
      <div className="relative container mx-auto px-4 lg:px-8 py-12 sm:py-16 md:py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex justify-center mb-6"
        >
          <Breadcrumbs />
        </motion.div>
        {subtitle && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-4"
          >
            <SectionBadge title={subtitle} />
          </motion.div>
        )}

        <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          {title}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-5xl mx-auto mb-8"
            >
              {description}
            </motion.p>
          )}
          {/* Optional Hero Image (Only renders when provided) */}
          {heroImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-10 flex justify-center"
            >
              <div className="relative w-full max-w-5xl">
                {/* Optional glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-pink-500 blur-3xl opacity-20 rounded-full" />
                
                {heroImage}
              </div>
            </motion.div>
          )}

          {children && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {children}
            </motion.div>
          )}
        </motion.div>
        
      </div>
      
    </section>
  );
};

export default PageHero;
