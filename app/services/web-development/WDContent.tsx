import PageHero from '@/app/components/page/PageHero';
import { FaCheckCircle, FaArrowDown } from 'react-icons/fa';
import Image from 'next/image';
import WobbleText from '@/app/components/WobbleText';
import Bannersub from '@/app/components/Bannersub';
import CenterCardCarousel from '@/app/components/CenterCardCarousel';
import { WDTechnologies, WDprojectTypes, WDwhyChooseUs, WDprocessSteps } from '@/app/data/services';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import SectionBadge from '@/app/components/SectionBadge';
import FaqSection from '@/app/components/FaqSection';
import { webDevelopmentFaqs } from '@/app/data/faqs';

/*
 * Server Component.
 *
 * This page had `'use client'` but no state, effects, or event handlers — so
 * the whole tree hydrated for nothing. It now renders entirely on the server.
 * The only interactive island left is <CenterCardCarousel>; <PageHero>,
 * <WobbleText> and <CTASection> remain their own client components.
 */
export default function WDContent() {
  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      <PageHero
        subtitle="SERVICES"
        title="Custom Web Application Development Services for Startups & Enterprises"
        description="Create modern, scalable web applications with React, Next.js, and Node.js. From single-page applications and SaaS platforms to complex enterprise systems, we build solutions that drive business growth and rank in search."
        heroImage={<Bannersub />}
      />
      <CenterCardCarousel />

      {/* ─── TECH STACK ─── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-center mb-4">
            <SectionBadge title="Our Tech Stack" />
          </div>
          <div className="mb-14 text-center">
            <WobbleText text="Technologies We Use" className="text-4xl md:text-5xl font-bold" />
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {WDTechnologies.map((t) => (
              <div
                key={t.name}
                className="px-6 py-4 rounded-full bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 hover:scale-110 transition-transform"
              >
                <div className="flex items-center gap-3">
                  {t.icon}
                  <span className="font-semibold text-sm">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROJECT TYPES — split layout ─── */}
      <section className="py-16 bg-white dark:bg-black cv-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: heading + description */}
            <div>
              <div className="mb-4">
                <SectionBadge title="Solutions" />
              </div>
              <WobbleText text="Types of Projects We Build" className="text-4xl md:text-5xl font-bold mb-6 leading-tight" />
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed max-w-md">
                From enterprise-grade platforms to nimble startups — our expertise spans the full spectrum of web application types.
              </p>

              {/* Big stat callouts */}
              <div className="grid grid-cols-2 gap-6 mt-10">
                {[
                  { num: '800+', label: 'Projects Delivered' },
                  { num: '25+', label: 'Project Types' },
                  { num: '98%', label: 'Client Satisfaction' },
                  { num: '4.9★', label: 'Average Rating' },
                ].map((s) => (
                  <div key={s.label} className="p-5 rounded-2xl bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-900 border border-gray-100 dark:border-gray-800">
                    <p className="text-3xl font-black bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">{s.num}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: project type list */}
            <div className="flex flex-col gap-3">
              {WDprojectTypes.map((type, index) => (
                <div
                  key={index}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-900 hover:bg-gradient-to-r hover:from-primary-50 hover:to-secondary-50 dark:hover:from-gray-800 dark:hover:to-gray-800 border border-gray-100 dark:border-gray-800 hover:border-primary-500/30 dark:hover:border-primary-500/30 transition-colors duration-200 cursor-default"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200 shadow-md shadow-primary-500/20">
                    {type.icon}
                  </div>
                  <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{type.name}</span>
                  <FaArrowDown
                    aria-hidden="true"
                    className="ml-auto text-xs text-gray-400 dark:text-gray-500 group-hover:text-primary-500 group-hover:translate-x-1 transition-all duration-200"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROCESS — horizontal timeline with connecting line ─── */}
      <section className="py-16 bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-950 dark:via-black dark:to-gray-950 cv-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <SectionBadge title="How We Work" />
            </div>
            <WobbleText text="Our Development Approach" className="text-4xl md:text-5xl font-bold" />
          </div>

          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-500 opacity-30" aria-hidden="true" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {WDprocessSteps.map((item, index) => (
                <div key={index} className="relative flex flex-col items-center text-center">
                  <div className="text-xs font-black text-primary-500 mb-3 tracking-widest">{item.step}</div>

                  <div className="relative w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary-500/25 z-10">
                    {item.icon}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 blur-lg opacity-30" aria-hidden="true" />
                  </div>

                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="py-16 bg-white dark:bg-black cv-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-center mb-4">
            <SectionBadge title="Our Advantage" />
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-center justify-center gap-6 mb-14">
            <WobbleText text="Why Choose Our Web Development?" className="text-4xl md:text-5xl font-bold text-center leading-tight w-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WDwhyChooseUs.map((item, index) => (
              <div
                key={index}
                className={`group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:border-primary-500/40 hover:shadow-2xl hover:shadow-primary-500/5 transition-all duration-300 ${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.description}`}
                    width={600}
                    height={192}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                    loading="lazy"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <FaCheckCircle className="text-primary-500 text-sm" aria-hidden="true" />
                    <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">Included</span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={webDevelopmentFaqs} />

      <CTASection content={ctaContent['/services/web-development']} />
    </main>
  );
}
