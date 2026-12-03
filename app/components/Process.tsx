'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { steps } from '../data/home';
import SectionBadge from './SectionBadge';

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative md:pt-20 py-16 bg-white dark:bg-[#0a0a0a] overflow-hidden cv-auto"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 opacity-30 dark:opacity-10">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <SectionBadge title="Our Process" className="mb-4" />
          <h2 id="process-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
            How We Turn Your Idea <span className="gradient-text">Into a Live Product</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            A proven 5-step process refined across 800+ successful projects — transparent, agile, and built around your goals
          </p>
        </motion.div>

        {/* Process Steps */}
        <div ref={ref} className="max-w-5xl mx-auto">
          {steps.map((step, index) => {
           
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative mb-12 last:mb-0"
              >
                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 top-full w-0.5 h-12 bg-gradient-to-b from-primary-500/50 to-transparent hidden lg:block" />
                )}

                <div className={`flex flex-col lg:flex-row gap-4 sm:gap-8 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                  {/* Icon & Number Side */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative flex-shrink-0"
                  >
                    <div className={`w-[210px] h-[150px] sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-xl sm:rounded-2xl p-1`}>
                      <div className="w-full h-full bg-white dark:bg-gray-900 rounded-xl overflow-hidden flex flex-col items-center justify-center">
                      <Image
                        src={step.image}
                        alt={`${step.title} phase of Kodion software development process`}
                        width={210}
                        height={150}
                        sizes="(max-width: 640px) 210px, 128px"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      </div>
                    </div>
                  </motion.div>

                  {/* Content Side */}
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="glass-card flex-1"
                  >
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                      {step.description}
                    </p>
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-primary-500 dark:text-primary-400">
                        Deliverables:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {step.deliverables.map((deliverable) => (
                          <span
                            key={deliverable}
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300"
                          >
                            {deliverable}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;