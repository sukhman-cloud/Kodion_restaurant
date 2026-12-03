'use client';

import { useCallback, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { testimonials } from '../data/home';
import SectionBadge from './SectionBadge';
import Avatar from './Avatar';

const Column = ({
  items,
  direction = 'up',
  duration = 26,
}: {
  items: typeof testimonials;
  direction?: 'up' | 'down';
  duration?: number;
}) => {
  const controls = useAnimation();
  const start = direction === 'up' ? 0 : -50;
  const end = direction === 'up' ? -50 : 0;

  const startAnimation = useCallback(() => {
    controls.start({
      y: `${end}%`,
      transition: { duration, ease: 'linear', repeat: Infinity },
    });
  }, [controls, duration, end]);

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    startAnimation();
  }, [startAnimation]);

  return (
    <div
      className="relative overflow-hidden h-[420px] sm:h-[480px] lg:h-[560px] [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
      onMouseEnter={() => controls.stop()}
      onMouseLeave={() => startAnimation()}
      onTouchStart={() => controls.stop()}
      onTouchEnd={() => startAnimation()}
    >
      <motion.div
        initial={{ y: `${start}%` }}
        animate={controls}
        className="space-y-4 sm:space-y-6 will-change-transform"
        style={{ transform: 'translateZ(0)' }}
      >
        {[...items, ...items].map((item, index) => (
          <article
            key={index}
            className="bg-white dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-4 sm:p-6 shadow-md"
          >
            <div
              className="flex mb-2 sm:mb-3"
              role="img"
              aria-label={`${item.rating} out of 5 stars`}
            >
              {Array.from({ length: item.rating }).map((_, i) => (
                <FaStar key={i} className="text-yellow-400 mr-1 text-xs sm:text-sm" aria-hidden="true" />
              ))}
            </div>

            <p className="text-gray-700 dark:text-gray-200 text-sm sm:text-md mb-3 sm:mb-4 leading-relaxed">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-blue-300 mb-2 sm:mb-3"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
              </svg>
              {item.text}
            </p>

            <div className="flex items-center">
              <Avatar
                name={item.name}
                bg={item.avatarBg}
                fg={item.avatarFg}
                size={40}
                className="mr-3"
              />
              <div className="min-w-0">
                <p className="text-gray-900 dark:text-white text-sm sm:text-md font-semibold truncate">
                  {item.name}
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-xs truncate">
                  {item.role} {item.company}
                </p>
              </div>
            </div>
          </article>
        ))}
      </motion.div>
    </div>
  );
};

const col1 = testimonials.filter((_, i) => i % 2 === 0);
const col2 = testimonials.filter((_, i) => i % 2 === 1);

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="testimonials"
      ref={ref}
      aria-labelledby="testimonials-heading"
      className="relative py-12 sm:py-16 bg-gray-50 dark:bg-[#0a0a0a] overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <SectionBadge title="Testimonials" className="mb-4" />
          <h2
            id="testimonials-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white px-2"
          >
            Client Testimonials
            <span className="gradient-text"> &amp; Reviews</span>
          </h2>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 gap-3 sm:gap-6">
          <Column items={col1} direction="up" duration={25} />
          <Column items={col2} direction="down" duration={25} />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
