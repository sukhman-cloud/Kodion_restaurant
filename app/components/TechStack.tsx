'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { techCategories } from '../data/home';
import SectionBadge from './SectionBadge';

const CARD_COUNT = techCategories.length;

const cardVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    y: direction > 0 ? '-100%' : '100%',
    opacity: 0,
    scale: 0.9,
  }),
};

const TechStack = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const index = Math.min(
      CARD_COUNT - 1,
      Math.round(latest * (CARD_COUNT - 1))
    );
    setActiveIndex((prev) => {
      if (index !== prev) {
        setDirection(index > prev ? 1 : -1);
      }
      return index;
    });
  });

  const activeCategory = techCategories[activeIndex];
  const Icon = activeCategory.icon;

  return (
    <div
      ref={sectionRef}
      style={{ height: `${CARD_COUNT * 100}vh` }}
      className="relative"
    >
      {/* Sticky viewport */}
      <section
        id="tech-stack"
        aria-label="Our tech stack"
        className="sticky top-6 h-screen bg-gray-50 dark:bg-[#0a0a0a] overflow-hidden"
      >
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[500px] bg-gradient-to-br from-primary-500/10 to-secondary-500/10 dark:from-primary-500/5 dark:to-secondary-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-accent-500/10 to-secondary-500/10 dark:from-accent-500/5 dark:to-secondary-500/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] dark:opacity-100 opacity-0" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 h-full">

          {/* ── MOBILE layout (< lg): stacked, scrollable within the sticky frame ── */}
          <div className="flex lg:hidden flex-col h-full overflow-y-auto py-6 gap-6">

            {/* Right side – heading/stats (shown first on mobile) */}
            <div className="flex-shrink-0">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] mb-4">
                <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                <span className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">
                  Technologies
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white leading-[1.1] mb-3">
                Our {' '}
                <span className="gradient-text">Tech Stack</span>
              </h2>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                We carefully choose every technology based on performance, security, and long-term
                scalability — so your product is built to grow with your business.
              </p>

              {/* Progress dots */}
              <div className="flex items-center gap-3 mb-4">
                {techCategories.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === activeIndex
                        ? 'w-8 bg-gradient-to-r from-primary-500 to-secondary-500'
                        : i < activeIndex
                          ? 'w-3 bg-primary-500/40'
                          : 'w-2 bg-gray-300 dark:bg-gray-700'
                    }`}
                  />
                ))}
                <span className="ml-1 text-xs font-mono text-gray-400 dark:text-gray-600">
                  {String(activeIndex + 1).padStart(2, '0')}/{String(CARD_COUNT).padStart(2, '0')}
                </span>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">30+</div>
                  <div className="text-xs text-gray-500 mt-0.5">Technologies</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">6</div>
                  <div className="text-xs text-gray-500 mt-0.5">Core Domains</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">100%</div>
                  <div className="text-xs text-gray-500 mt-0.5">Modern Stack</div>
                </div>
              </div>
            </div>

            {/* Left side – animated card (shown second on mobile) */}
            <div className="flex-shrink-0 pb-6">
              <div className="relative h-[420px]">
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                  <motion.div
                    key={activeIndex}
                    custom={direction}
                    variants={cardVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      y: { type: 'spring', stiffness: 100, damping: 30, mass: 1.5 },
                      opacity: { duration: 0.4 },
                      scale: { duration: 0.5 },
                    }}
                    className="absolute inset-0"
                  >
                    <div className="relative h-full overflow-hidden rounded-3xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] shadow-md">
                      <div className={`h-1.5 w-full bg-gradient-to-r ${activeCategory.gradient}`} />
                      <div className={`absolute inset-0 bg-gradient-to-br ${activeCategory.gradient} opacity-[0.03]`} />

                      <div className="p-6 flex flex-col h-full">
                        {/* Number + Icon + Title */}
                        <div className="flex items-center gap-4 mb-4">
                          <span className="text-5xl font-black text-gray-200/60 dark:text-white/[0.06] leading-none select-none">
                            {activeCategory.number}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${activeCategory.gradient} flex items-center justify-center shadow-lg`}>
                              <Icon className="text-xl text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                              {activeCategory.title}
                            </h3>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                          {activeCategory.description}
                        </p>

                        {/* Highlights */}
                        <div className="space-y-2 mb-4">
                          {activeCategory.highlights.map((highlight, i) => (
                            <motion.div
                              key={highlight}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                              className="flex items-center gap-2"
                            >
                              <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${activeCategory.gradient} shrink-0`} />
                              <span className="text-xs text-gray-700 dark:text-gray-300">{highlight}</span>
                            </motion.div>
                          ))}
                        </div>

                        {/* Technology Pills */}
                        <div className="mt-auto flex flex-wrap gap-2">
                          {activeCategory.technologies.map((tech, techIdx) => (
                            <motion.span
                              key={tech}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: 0.25 + techIdx * 0.04 }}
                              className="px-3 py-1 text-xs font-medium rounded-full border border-gray-200 dark:border-white/[0.08] text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-white/[0.04]"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* ── DESKTOP layout (≥ lg): original side-by-side ── */}
          <div className="hidden lg:flex flex-row gap-16 w-full items-center h-full">

            {/* Left side – Animated card */}
            <div className="w-[55%]">
              <div className="relative h-[500px]">
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                  <motion.div
                    key={activeIndex}
                    custom={direction}
                    variants={cardVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      y: { type: 'spring', stiffness: 100, damping: 30, mass: 1.5 },
                      opacity: { duration: 0.4 },
                      scale: { duration: 0.5 },
                    }}
                    className="absolute inset-0"
                  >
                    <div className="relative h-full overflow-hidden rounded-3xl bg-white/[0.06] dark:bg-white/[0.03] border border-white/10 dark:border-white/[0.06] backdrop-blur-sm">
                      <div className={`h-1.5 w-full bg-gradient-to-r ${activeCategory.gradient}`} />
                      <div className={`absolute inset-0 bg-gradient-to-br ${activeCategory.gradient} opacity-[0.03]`} />

                      <div className="p-10 lg:p-12 flex flex-col h-full">
                        <div className="flex items-center gap-5 mb-6">
                          <span className="text-6xl font-black text-gray-200/60 dark:text-white/[0.06] leading-none select-none">
                            {activeCategory.number}
                          </span>
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeCategory.gradient} flex items-center justify-center shadow-lg`}>
                              <Icon className="text-2xl text-white" />
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                              {activeCategory.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6">
                          {activeCategory.description}
                        </p>

                        <div className="space-y-3 mb-8">
                          {activeCategory.highlights.map((highlight, i) => (
                            <motion.div
                              key={highlight}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                              className="flex items-center gap-3"
                            >
                              <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${activeCategory.gradient} shrink-0`} />
                              <span className="text-sm text-gray-700 dark:text-gray-300">{highlight}</span>
                            </motion.div>
                          ))}
                        </div>

                        <div className="mt-auto flex flex-wrap gap-2.5">
                          {activeCategory.technologies.map((tech, techIdx) => (
                            <motion.span
                              key={tech}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: 0.25 + techIdx * 0.04 }}
                              className="px-4 py-2 text-sm font-medium rounded-full border border-white/10 dark:border-white/[0.08] text-gray-700 dark:text-gray-300 bg-white/10 dark:bg-white/[0.04]"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right side – Static content */}
            <div className="w-[45%] flex items-center">
              <div className="max-w-lg">
                {/* Badge */}
                <SectionBadge title="Technologies" className="mb-6" />

                <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-[1.1] mb-6">
                  Our{' '}
                 
                  <span className="gradient-text">Tech Stack</span>
                </h2>

                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
                  We carefully choose every technology based on performance, security, and long-term
                  scalability — so your product is built to grow with your business, not rebuild from scratch.
                </p>

                <div className="flex items-center gap-3 mb-8">
                  {techCategories.map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 rounded-full transition-all duration-500 ${
                        i === activeIndex
                          ? 'w-8 bg-gradient-to-r from-primary-500 to-secondary-500'
                          : i < activeIndex
                            ? 'w-3 bg-primary-500/40'
                            : 'w-2 bg-gray-300 dark:bg-gray-700'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-xs font-mono text-gray-400 dark:text-gray-600">
                    {String(activeIndex + 1).padStart(2, '0')}/{String(CARD_COUNT).padStart(2, '0')}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">30+</div>
                    <div className="text-sm text-gray-500 mt-1">Technologies</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">6</div>
                    <div className="text-sm text-gray-500 mt-1">Core Domains</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">100%</div>
                    <div className="text-sm text-gray-500 mt-1">Modern Stack</div>
                  </div>
                </div>

                <div className="mt-10 flex items-center gap-3">
                  <div className="h-[2px] w-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
                  <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll to explore</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default TechStack;