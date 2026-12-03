'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useInView } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import Link from 'next/link';
import SectionBadge from './SectionBadge';

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  link?: string;
}

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'design', label: 'Design' },
    { id: 'ecommerce', label: 'E-commerce' },
  ];

  // Sample portfolio items - replace with actual projects
  const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      title: 'E-commerce Platform',
      category: 'ecommerce',
      description: 'Full-featured online shopping platform with payment integration',
      image: '/portfolio/project1.jpg',
      link: '#',
    },
    {
      id: 2,
      title: 'Mobile Banking App',
      category: 'mobile',
      description: 'Secure and user-friendly banking application for iOS and Android',
      image: '/portfolio/project2.jpg',
      link: '#',
    },
    {
      id: 3,
      title: 'Corporate Website',
      category: 'web',
      description: 'Modern corporate website with CMS integration',
      image: '/portfolio/project3.jpg',
      link: '#',
    },
    {
      id: 4,
      title: 'Brand Identity Design',
      category: 'design',
      description: 'Complete brand identity package including logo and guidelines',
      image: '/portfolio/project4.jpg',
      link: '#',
    },
    {
      id: 5,
      title: 'Restaurant Web App',
      category: 'web',
      description: 'Online ordering system with real-time tracking',
      image: '/portfolio/project5.jpg',
      link: '#',
    },
    {
      id: 6,
      title: 'Fitness Mobile App',
      category: 'mobile',
      description: 'Workout tracking and nutrition planning application',
      image: '/portfolio/project6.jpg',
      link: '#',
    },
  ];

  const filteredItems =
    activeFilter === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <section id="portfolio" className="py-20 bg-gray-50 dark:bg-[#0a0a0a]">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <SectionBadge title="Our Work" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-3 mb-4">Portfolio</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            Explore our diverse range of successful projects and see how we&apos;ve helped businesses transform digitally
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-primary-500 text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-black text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-gray-900 hover:text-primary-500 shadow-md'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                layout
                className="group relative bg-white dark:bg-black rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-transparent dark:border-gray-800"
              >
                {/* Image Container */}
                <div className="relative h-64 bg-gradient-to-br from-primary-100 to-accent-100 overflow-hidden">
                  {/* Placeholder gradient - replace with actual images */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-200 via-primary-300 to-accent-300 opacity-80" />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Link
                        href={item.link || '#'}
                        className="bg-white text-primary-500 px-6 py-3 rounded-full font-semibold inline-flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                      >
                        View Project
                        <FaExternalLinkAlt />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="text-sm text-primary-500 font-semibold mb-2 uppercase tracking-wider">
                    {categories.find((cat) => cat.id === item.category)?.label}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-500 dark:text-gray-400 text-lg">No projects found in this category.</p>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">Interested in working with us on your next project?</p>
          <Link
            href="#contact"
            className="inline-block bg-primary-500 text-white px-8 py-3 rounded-lg hover:bg-primary-600 transition-colors duration-300 font-semibold shadow-lg hover:shadow-xl"
          >
            Start Your Project
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
