'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { processSteps } from '../data/home';
import SectionBadge from './SectionBadge';

const AgileProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Only mount the visibility observer once.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  // Skip the auto-rotation interval entirely when off-screen, hovered,
  // or when the user prefers reduced motion. Saves main-thread work.
  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || isHovering || !isVisible) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % processSteps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovering, isVisible]);

  const handleMouseEnter = (index: number) => {
    setIsHovering(true);
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  const handleClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="agile-process-heading"
      className="py-16 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 cv-auto"
    >
      <div className="container mx-auto  px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-2"
          >
            <SectionBadge title="AI-powered Software Development" />
          </motion.div>
          <motion.h2
            id="agile-process-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 mt-4"
          >
            Our Agile Software{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500">
            Development Process
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
          >
            Unlock your company&apos;s full potential and become the next big thing by
            implementing our robust Agile development process.
          </motion.p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-0 sm:px-6 py-4 lg:h-[650px] h-[1200px] lg:overflow-hidden">
          {processSteps.map((step, index) => {
            const isActive = activeIndex === index;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => handleClick(index)}
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
                className={`relative cursor-pointer transition-all duration-500 ${
                  isActive
                    ? 'sm:col-span-2 lg:col-span-2'
                    : 'sm:col-span-1 lg:col-span-1'
                }`}
              >
                <div
                  className={`h-full rounded-xl border-2 transition-all duration-500 ${
                    isActive
                      ? 'border-primary-500 bg-white dark:bg-black shadow-2xl shadow-primary-500/20'
                      : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-black hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-lg'
                  }`}
                >
                  <div className="p-6">
                    {/* Number */}
                    <motion.div
                      animate={{
                        scale: isActive ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`text-5xl font-bold mb-4 ${
                        isActive
                          ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500'
                          : 'text-gray-300 dark:text-gray-700'
                      }`}
                    >
                      {step.number}
                    </motion.div>

                    {/* Title */}
                    <h3
                      className={`text-xl font-bold mb-3 transition-colors duration-300 ${
                        isActive
                          ? 'text-gray-900 dark:text-white'
                          : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {step.title}
                    </h3>

                    {/* Description - Only show when active newgit */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4 }}
                          className="overflow-hidden"
                        >
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {step.description}
                          </p>

                          {/* Decorative gradient bar */}
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 rounded-full mt-4"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Active indicator New*/}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full shadow-lg"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AgileProcess;
