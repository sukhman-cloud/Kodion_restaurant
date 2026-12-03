'use client';

import { motion, Variants } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCode, FaPalette, FaMobileAlt,  FaServer, FaVial } from 'react-icons/fa';
import Link from 'next/link';
import SectionBadge from './SectionBadge';
const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    {
      icon: FaCode,
      title: 'Web Development',
      description:
        'Custom web applications built with cutting-edge technologies. We create scalable, responsive, and secure solutions tailored to your business needs.',
    },
    {
      icon: FaPalette,
      title: 'Website Designing',
      description:
        'Stunning, user-friendly designs that captivate your audience. Our designs blend aesthetics with functionality for optimal user experience.',
    },
    {
      icon: FaMobileAlt,
      title: 'App Development',
      description:
        'Native and cross-platform mobile applications for iOS and Android. Transform your ideas into powerful mobile experiences.',
    },
    {
      icon: FaPalette,
      title: 'Graphic Design',
      description:
        'Creative visual solutions including logos, branding, and marketing materials. We bring your brand vision to life with compelling designs.',
    },
    {
      icon: FaServer,
      title: 'API Development',
      description:
        'Robust and scalable API solutions for seamless integrations. Connect your systems and enable smooth data flow across platforms.',
    },
    {
      icon: FaVial,
      title: 'Automation Testing',
      description:
        'Comprehensive quality assurance through automated testing. Ensure your applications are bug-free and perform flawlessly.',
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-[#0a0a0a]">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <SectionBadge title="What We Offer" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-3 mb-4">Our Services</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            Comprehensive technology solutions designed to accelerate your digital transformation journey
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="group bg-white dark:bg-black rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-primary-200 dark:hover:border-primary-700"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center group-hover:bg-primary-500 transition-colors duration-300">
                    <Icon className="text-3xl text-primary-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-500 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{service.description}</p>

                {/* Read More Link */}
                <button className="text-primary-500 font-semibold inline-flex items-center group-hover:gap-2 transition-all duration-300">
                  Learn More
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    className="ml-1 inline-block"
                  >
                    →
                  </motion.span>
                </button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Don&apos;t see what you&apos;re looking for? We offer custom solutions tailored to your needs.
          </p>
          <Link
            href="#contact"
            className="inline-block bg-primary-500 text-white px-8 py-3 rounded-lg hover:bg-primary-600 transition-colors duration-300 font-semibold shadow-lg hover:shadow-xl"
          >
            Get a Custom Quote
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
