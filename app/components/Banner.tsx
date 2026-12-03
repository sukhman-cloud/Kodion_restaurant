'use client';

import { useEffect, useRef, useState } from 'react';
import { FaArrowRight, FaMicrochip } from 'react-icons/fa';
import CountUp from './CountUp';
import Image from 'next/image';
import Link from 'next/link';
import { yearsExperience } from '@/app/utils/companyAge';

const slides = [
  {
    badge: `${yearsExperience} Years · 800+ Projects · Trusted Globally`,
    titleTop: 'Custom Software Development That ',
    titleBottom: 'Drives Real Business Growth',
    description:
      'Full-stack development, AI integration, and cloud-native solutions — delivered by a battle-tested team trusted by startups and enterprises across the US, UK, UAE, and India since 2017.',
    gradient: 'from-primary-500/15 via-secondary-500/15 to-accent-500/15',
    features: [
      { src: '/all-svg/web_dev.svg', alt: 'Custom web development', title: 'Web Development', desc: 'Scalable applications', href: '/services/web-development' },
      { src: '/all-svg/mobile_app.svg', alt: 'Mobile app development for iOS and Android', title: 'Mobile Apps', desc: 'iOS & Android solutions', href: '/services/mobile-app-development' },
      { src: '/all-svg/cloud_dev.svg', alt: 'Cloud and DevOps services', title: 'Cloud & DevOps', desc: 'Scalable infrastructure', href: '/services/cloud-services' },
    ],
  },
  {
    badge: 'AI-Powered Development',
    titleTop: 'Building Intelligent Software',
    titleBottom: 'Powered by Advanced AI',
    description:
      'We design and build AI-powered digital products that automate your workflows, reduce manual work, and unlock real business growth — faster than traditional development.',
    gradient: 'from-purple-500/15 via-indigo-500/15 to-blue-500/15',
    features: [
      { src: '/all-svg/ai_automation.svg', alt: 'AI automation', title: 'AI Automation', desc: 'Smart workflows', href: '/services/ai-automation' },
      { src: '/all-svg/ml_model.svg', alt: 'Machine learning models', title: 'ML Models', desc: 'Custom trained models', href: '/services/machine-learning' },
      { src: '/all-svg/data_analytics.svg', alt: 'Data analytics insights', title: 'Data Insights', desc: 'Actionable analytics', href: '/services/database' },
    ],
  },
  {
    badge: 'Web & Mobile Specialists',
    titleTop: 'High-Performance Apps',
    titleBottom: 'Built to Scale & Convert',
    description:
      "We build fast, beautiful, and scalable web and mobile applications — designed to deliver real results, whether you're launching a startup product or scaling an enterprise platform.",
    gradient: 'from-orange-500/15 via-amber-500/15 to-yellow-500/15',
    features: [
      { src: '/all-svg/web_app.svg', alt: 'High-performance web apps', title: 'Web Apps', desc: 'Modern UX & speed', href: '/services/web-design' },
      { src: '/all-svg/mobile_app.svg', alt: 'Cross-platform mobile apps', title: 'Mobile Apps', desc: 'Cross-platform builds', href: '/services/mobile-app-development' },
      { src: '/all-svg/api_system.svg', alt: 'Secure API integrations', title: 'API Systems', desc: 'Secure integrations', href: '/services/cloud-services#aws' },
    ],
  },
];

const Banner = () => {
  const [active, setActive] = useState(0);
  // A ref (not state) gates the CSS slide-transition animation so the very
  // first hydration render keeps className="" — matching the SSR HTML and
  // preventing any opacity/transform animation on the LCP element. The ref
  // flips inside useEffect *without* triggering a re-render, so the
  // className only changes when `active` next changes (i.e. a real swap).
  const hasMountedRef = useRef(false);

  useEffect(() => {
    hasMountedRef.current = true;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[active];
  const slideClass = hasMountedRef.current ? 'banner-slide-enter' : '';

  return (
    <section
      id="home"
      aria-label="Hero — Kodion Softwares services"
      className="relative min-h-screen flex items-center overflow-hidden py-20"
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} blur-3xl transition-[background] duration-700`} />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div
          key={active}
          className={slideClass}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass my-6">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  {slide.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight mb-6">
                <span className="text-gray-900 dark:text-white">{slide.titleTop}</span>
                <span className="block gradient-text">{slide.titleBottom}</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-xl">
                {slide.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  aria-label="Start your project — go to contact"
                  className="group relative inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500" />
                  <span className="relative z-10 text-white flex items-center gap-2">
                    Start Your Project
                    <FaArrowRight aria-hidden="true" />
                  </span>
                </Link>

                <Link
                  href="#what-we-do"
                  className="glass px-8 py-4 rounded-lg font-semibold hover:glow-primary text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                >
                  <span className="gradient-text">Explore Services</span>
                </Link>
              </div>
            </div>

            {/* Mobile feature cards */}
            <div className="flex lg:hidden gap-3 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4 mt-8 scrollbar-hide">
              {slide.features.map((f, i) => (
                <div
                  key={f.title}
                  className="glass-card flex-shrink-0 w-[167px] sm:w-[200px] snap-center"
                >
                  <div className="w-[52px] h-[52px] mb-3 flex items-center justify-center">
                    <Image
                      src={f.src}
                      alt={f.alt}
                      width={52}
                      height={52}
                      priority={active === 0 && i === 0}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-sm sm:text-base font-bold mb-1">{f.title}</p>
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">{f.desc}</p>
                </div>
              ))}
              <div className="relative rounded-2xl mb-4 overflow-hidden flex-shrink-0 w-[167px] sm:w-[200px] snap-center p-5">
                <div className="absolute inset-0 animated-gradient opacity-90" aria-hidden="true" />
                <div className="relative z-10 text-white">
                  <FaMicrochip className="text-3xl mb-3" aria-hidden="true" />
                  <div className="text-2xl font-bold mb-1">
                    <CountUp value="800+" />
                  </div>
                  <p className="text-sm">Projects Delivered</p>
                </div>
              </div>
            </div>

            {/* Desktop feature grid */}
            <div className="hidden lg:grid grid-cols-2 gap-6">
              {slide.features.map((f, i) => (
                <Link
                  key={f.title}
                  href={f.href}
                  aria-label={`${f.title} — ${f.desc}`}
                  className="group block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-2xl"
                >
                  <div className="glass-card h-full flex flex-col items-start justify-between transition-transform duration-300 group-hover:-translate-y-2">
                    <div className="w-[64px] h-[64px] mb-4 flex items-center justify-center">
                      <Image
                        src={f.src}
                        alt={f.alt}
                        width={64}
                        height={64}
                        priority={active === 0 && i === 0}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-xl font-bold mb-2">{f.title}</p>
                      <p className="text-gray-700 dark:text-gray-300">{f.desc}</p>
                    </div>
                  </div>
                </Link>
              ))}

              <div className="relative p-8 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 animated-gradient opacity-90" aria-hidden="true" />
                <div className="relative z-10 text-white">
                  <FaMicrochip className="text-5xl mb-4" aria-hidden="true" />
                  <div className="text-4xl font-bold mb-2">
                    <CountUp value="800+" />
                  </div>
                  <p>Projects Delivered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20"
        role="tablist"
        aria-label="Hero slide navigation"
      >
        {slides.map((s, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`Go to slide ${i + 1}: ${s.badge}`}
            onClick={() => setActive(i)}
            className={`w-3 h-3 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
              active === i ? 'bg-primary-500 scale-125' : 'bg-primary-500/40 hover:bg-primary-500/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;
