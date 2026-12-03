'use client';
import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { whatWeDoServices } from '../data/home';
import Link from "next/link";
import { HiArrowUpRight } from 'react-icons/hi2';
import SectionBadge from './SectionBadge';

const WhatWeDo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  // Desktop: hover state
  const [selectedIndex, setSelectedIndex] = useState(0);
  // Mobile: accordion open state (null = all closed)
  const [openMobileIndex, setOpenMobileIndex] = useState<number | null>(null);

  const selectedService = whatWeDoServices[selectedIndex];
  const Icon = selectedService.icon;

  const toggleMobile = (index: number) => {
    setOpenMobileIndex(prev => (prev === index ? null : index));
  };

  return (
    <section id="what-we-do" aria-labelledby="what-we-do-heading" className="relative py-16 bg-white dark:bg-[#0a0a0a] overflow-hidden cv-auto">
      {/* Background Gradient */}
      <div className="absolute inset-0 opacity-30 dark:opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* <div> */}
            <SectionBadge title="Advanced IT Services" />
            <h2 id="what-we-do-heading" className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-4">
              Custom Software
               <span className="gradient-text"> Development Services</span>
            </h2>
          {/* </div> */}

          <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            We build custom software that solves real business problems — from AI automation to full-scale web platforms — helping you save time, cut costs, and grow faster.
          </p>
        </motion.div>

        {/* ─────────────────────────────────────────
            DESKTOP LAYOUT (lg and above) — unchanged
        ───────────────────────────────────────── */}
        <div
          className="hidden lg:grid grid-cols-2 gap-6"
        >
          {/* Left Sidebar - Service List */}
          <div>
            <div className="space-y-3">
              {whatWeDoServices.map((service, index) => {
                const ServiceIcon = service.icon;
                const isSelected = selectedIndex === index;

                return (
                  <motion.button
                    key={service.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full text-left p-2.5 rounded-lg transition-all duration-300 flex items-center gap-3 group min-h-[56px] ${
                      isSelected
                        ? 'bg-gray-200 dark:bg-gray-800 border-l-4 border-primary-500'
                        : 'bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800/50'
                    }`}
                  >
                    <div className={`flex-shrink-0 p-2 rounded-lg ${
                      isSelected ? 'bg-primary-500/20' : 'bg-gray-100 dark:bg-gray-800'
                    } group-hover:bg-primary-500/20 transition-colors`}>
                      <ServiceIcon className={`text-base ${
                        isSelected ? 'text-primary-500' : 'text-gray-600 dark:text-gray-400'
                      }`} />
                    </div>
                    <div className="flex-grow">
                      <h3 className={`font-semibold text-base sm:text-sm transition-colors ${
                        isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-900 dark:text-gray-300'
                      }`}>
                        {service.title}
                      </h3>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right Panel - Service Details */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="bg-white dark:bg-black rounded-2xl p-6 lg:p-8 min-h-[380px] flex flex-col justify-between overflow-hidden relative group shadow-sm border border-gray-200 dark:border-gray-900"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${selectedService.gradient} opacity-0 dark:opacity-5 group-hover:opacity-5 dark:group-hover:opacity-10 transition-opacity duration-300`} />
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl opacity-10 dark:opacity-20" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mt-2">
                        {selectedService.title}
                      </h3>
                    </div>
                    <motion.div
                      whileHover={{ rotate: 20 }}
                      className="w-14 h-14 rounded-xl bg-primary-500 flex items-center justify-center flex-shrink-0"
                    >
                      <Icon className="text-2xl text-white" />
                    </motion.div>
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed mb-6">
                    {selectedService.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedService.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-full text-xs font-medium bg-primary-500/20 text-primary-700 dark:text-primary-300 border border-primary-500/30 hover:bg-primary-500/30 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href={selectedService.href}
                      aria-label={`Explore ${selectedService.title} services`}
                      className="inline-flex items-center gap-2 text-primary-700 dark:text-primary-300 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors group/btn"
                    >
                      Explore {selectedService.title}
                      <HiArrowUpRight className="text-lg group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/portfolio"
                      aria-label={`View portfolio for ${selectedService.title}`}
                      className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm font-medium hover:text-primary-600 transition-colors"
                    >
                      View Portfolio
                      <HiArrowUpRight className="text-sm" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ─────────────────────────────────────────
            MOBILE LAYOUT (below lg) — accordion style
        ───────────────────────────────────────── */}
        <div ref={ref} className="flex lg:hidden flex-col gap-3">
          {whatWeDoServices.map((service, index) => {
            const ServiceIcon = service.icon;
            const isOpen = openMobileIndex === index;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`rounded-xl overflow-hidden border transition-all duration-300 ${
                  isOpen
                    ? 'border-primary-500 bg-gray-50 dark:bg-gray-900'
                    : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50'
                }`}
              >
                {/* Accordion Header — tap to toggle */}
                <button
                  onClick={() => toggleMobile(index)}
                  className={`w-full text-left p-3 flex items-center gap-3 transition-colors duration-200 ${
                    isOpen ? 'border-l-4 border-primary-500' : ''
                  }`}
                >
                  <div className={`flex-shrink-0 p-2 rounded-lg transition-colors ${
                    isOpen ? 'bg-primary-500/20' : 'bg-gray-100 dark:bg-gray-800'
                  }`}>
                    <ServiceIcon className={`text-base ${
                      isOpen ? 'text-primary-500' : 'text-gray-600 dark:text-gray-400'
                    }`} />
                  </div>

                  <h3 className={`flex-grow font-semibold text-sm transition-colors ${
                    isOpen ? 'text-gray-900 dark:text-white' : 'text-gray-900 dark:text-gray-300'
                  }`}>
                    {service.title}
                  </h3>

                  {/* Chevron indicator */}
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex-shrink-0 text-sm font-bold ${
                      isOpen ? 'text-primary-500' : 'text-gray-400 dark:text-gray-600'
                    }`}
                  >
                    ▾
                  </motion.span>
                </button>

                {/* Accordion Body — expands below the header */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-5 pt-1">
                        {/* Icon + Title row */}
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center flex-shrink-0">
                            <ServiceIcon className="text-lg text-white" />
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                            {service.title}
                          </h3>
                        </div>

                        {/* Description */}
                        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
                          {service.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {service.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary-500/20 text-primary-700 dark:text-primary-300 border border-primary-500/30"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Links */}
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                          <Link
                            href={service.href}
                            aria-label={`Explore ${service.title} services`}
                            className="inline-flex items-center gap-1.5 text-primary-700 dark:text-primary-300 font-semibold text-sm hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                          >
                            Explore {service.title}
                            <HiArrowUpRight className="text-base" aria-hidden="true" />
                          </Link>
                          <Link
                            href="/portfolio"
                            aria-label={`View portfolio for ${service.title}`}
                            className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400 text-sm font-medium hover:text-primary-600 transition-colors"
                          >
                            View Portfolio
                            <HiArrowUpRight className="text-sm" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;