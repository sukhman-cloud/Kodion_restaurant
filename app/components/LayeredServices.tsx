'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SectionBadge from './SectionBadge';

interface ServiceSection {
  id: string;
  title: string;
  image: string;
  link: string;
  altText: string;
}

const serviceSections: ServiceSection[] = [
  {
    id: 'mobile',
    title: 'Mobile App Development',
    image: '/portfolio-1.webp',
    link: '/services/mobile-app-development',
    altText: 'Custom mobile application built by Kodion for cross-platform iOS and Android users',
  },
  {
    id: 'web',
    title: 'Web Development',
    image: '/portfolio-2.webp',
    link: '/services/web-development',
    altText: 'Responsive web application dashboard with data visualization and user management panels',
  },
  {
    id: 'ai',
    title: 'AI Development',
    image: '/portfolio-3.webp',
    link: '/services/ai-development',
    altText: 'Custom AI solution with machine learning model integration and data processing workflow',
  },
  {
    id: 'design',
    title: 'Design Services',
    image: '/portfolio-4.webp',
    link: '/services/web-design',
    altText: 'Modern product design system with Figma components and brand identity guidelines',
  },
];

const LayeredServices = () => {
  return (
    <section className="relative">
      {/* Header */}
      <div className="text-center px-4 pt-12 pb-8 sm:pt-16 sm:pb-10 md:pt-20 md:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4"
        >
          <SectionBadge title="Excellence in Every Project" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 mt-4"
        >
          Experience Success Through Our{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500">
            Client Stories
          </span>
        </motion.h2>

        <motion.p className="text-sm sm:text-base max-w-3xl mx-auto">
          Explore our portfolio showcasing web, mobile, and software solutions.
        </motion.p>
      </div>

      {/* Cards */}
      <div className="relative">
        {serviceSections.map((section, index) => (
          <StickySection
            key={section.id}
            section={section}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};

interface StickySectionProps {
  section: ServiceSection;
  index: number;
}

const StickySection = ({ section, index }: StickySectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // 👉 Desktop animations only
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.4, 1], [1, 0.97, 0.93]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.85, 1], [1, 1, 0.9, 0.75]);

  // 👉 MOBILE: normal flow (no sticky, no spacing issues)
  if (isMobile) {
    return (
      <div className="px-4 py-3">
        <Link href={section.link} className="block w-full">
          <div className="relative w-full overflow-hidden bg-gray-900 rounded-xl
            h-[55vw] min-h-[200px] max-h-[300px]"
          >
            <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/70 to-transparent px-4 py-2">
              <h2 className="text-white text-center font-bold text-base">
                {section.title}
              </h2>
            </div>

            <Image
              src={section.image}
              alt={section.altText}
              fill
              sizes="(max-width: 640px) 100vw, 90vw"
              loading="lazy"
              className="object-cover"
            />

            <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </Link>
      </div>
    );
  }

  // 👉 DESKTOP: keep your original sticky behavior (UNCHANGED)
  const peekPx = 18;
  const baseTop = 80;
  const top = baseTop + index * peekPx;

  return (
    <div
      ref={sectionRef}
      className="sticky"
      style={{
        top: `${top}px`,
        zIndex: index + 1,
        marginTop: index === 0 ? '0px' : '60vh',
        height: `calc(100dvh - ${top}px)`,
      }}
    >
      <div className="h-full flex items-center justify-center px-6 py-6">
        <Link href={section.link} className="block w-full max-w-7xl">
          <motion.div
            style={{ scale, opacity }}
            className="relative w-full overflow-hidden bg-gray-900 rounded-2xl
              h-[48vw] min-h-[420px] max-h-[580px]"
          >
            <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/75 to-transparent px-6 py-4">
              <h2 className="text-white text-center font-bold text-2xl">
                {section.title}
              </h2>
            </div>

            <Image
              src={section.image}
              alt={section.altText}
              fill
              sizes="(max-width: 640px) 100vw, 90vw"
              className="object-cover"
              priority={index === 0}
            />

            <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent" />
          </motion.div>
        </Link>
      </div>
    </div>
  );
};

export default LayeredServices;