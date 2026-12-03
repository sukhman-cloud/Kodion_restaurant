'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaHeart, FaGraduationCap, FaLaptop, FaUsers, FaRocket, FaClock } from 'react-icons/fa';

const benefits = [
  {
    icon: FaLaptop,
    title: 'Remote Work',
    description: 'Work from anywhere with flexible hours.',
  },
  {
    icon: FaGraduationCap,
    title: 'Learning Budget',
    description: 'Annual budget for courses, books, and conferences.',
  },
  {
    icon: FaHeart,
    title: 'Health Insurance',
    description: 'Comprehensive health coverage for you and family.',
  },
  {
    icon: FaUsers,
    title: 'Great Team',
    description: 'Work with talented and supportive colleagues.',
  },
  {
    icon: FaRocket,
    title: 'Career Growth',
    description: 'Clear career paths and growth opportunities.',
  },
  {
    icon: FaClock,
    title: 'Work-Life Balance',
    description: 'We value your time outside of work.',
  },
];

export default function AnimatedBenefitsGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref} className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {benefits.map((benefit, index) => {
        const Icon = benefit.icon;
        return (
          <motion.div
            key={benefit.title}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: index * 0.03 }}
            className="bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-black dark:to-gray-900/50 p-6 rounded-xl hover:shadow-xl transition-all duration-300 dark:border dark:border-gray-800"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mb-4">
              <Icon className="text-white text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {benefit.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
