'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHero from '@/app/components/page/PageHero';
import Link from 'next/link';
import { reactToRN, RNplatforms, RNfamousApps, RNexpoFeatures, RNprocessSteps } from "@/app/data/services";
import {
  FaArrowRight,
  FaMobileAlt,
  FaApple,
  FaAndroid,
  FaCheckCircle,
  FaCode,
  FaReact,
  FaUsers,
  FaDollarSign,
  FaClock,
  FaSync,
  FaLayerGroup,
  FaPlug,

} from 'react-icons/fa';
import { SiExpo, SiTypescript, SiRedux, SiFirebase } from 'react-icons/si';
import React_Native_Banner from '@/app/components/page/React_Native_Banner';
import SectionBadge from '@/app/components/SectionBadge';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import FaqSection from '@/app/components/FaqSection';
import { reactNativeFaqs } from '@/app/data/faqs';

export default function RNContent() {
  const [activeApp, setActiveApp] = useState<number | null>(null);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'React Native App Development Services',
    description: 'React Native app development services — build iOS & Android apps from one JavaScript codebase. Powered by Expo. 60% cost savings.',
    provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
    serviceType: 'React Native App Development',
    areaServed: 'Worldwide',
    url: 'https://www.kodionsoftwares.com/services/web-technologies/react-native',
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    <React_Native_Banner/>

      {/* ── H1 + "1 Team → 2 Platforms" Statement ── */}
      <section className="py-20 bg-gray-100 dark:bg-gray-900 overflow-hidden">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12 px-4">
          React Native App <span className="gradient-text">Development Services</span>
        </h1>
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
            {/* Left: One codebase */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-xl shadow-primary-500/30">
                <FaCode className="text-white text-3xl" />
              </div>
              <p className="text-gray-900 dark:text-white font-bold text-xl">1 Codebase</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm">JavaScript + TypeScript</p>
            </motion.div>

            {/* Arrow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-primary-500 flex items-center gap-2"
            >
              <div className="hidden md:block h-0.5 w-16 bg-gradient-to-r from-primary-500 to-transparent" />
              <FaArrowRight className="text-2xl" />
            </motion.div>

            {/* Middle: React Native */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <div className="w-24 h-24 rounded-full bg-white dark:bg-gray-800 border-2 border-primary-500/40 flex items-center justify-center shadow-xl">
                <FaReact className="text-sky-500 text-4xl animate-spin" style={{ animationDuration: '8s' }} />
              </div>
              <p className="text-gray-900 dark:text-white font-bold text-xl">React Native</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Compiled to native</p>
            </motion.div>

            {/* Arrow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-primary-500 flex items-center gap-2"
            >
              <FaArrowRight className="text-2xl" />
              <div className="hidden md:block h-0.5 w-16 bg-gradient-to-l from-primary-500 to-transparent" />
            </motion.div>

            {/* Right: Two platforms */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col gap-3"
            >
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <FaApple className="text-gray-800 dark:text-white text-xl" />
                <div>
                  <p className="text-gray-900 dark:text-white font-semibold text-sm">iOS App</p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">App Store ready</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <FaAndroid className="text-green-500 text-xl" />
                <div>
                  <p className="text-gray-900 dark:text-white font-semibold text-sm">Android App</p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">Play Store ready</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Key numbers row */}
          <div className="grid grid-cols-3 gap-4 mt-16 border-t border-gray-200 dark:border-gray-800 pt-12">
            {[
              { value: '60–80%', label: 'Code shared across platforms' },
              { value: '2×', label: 'Faster than building two native apps' },
              { value: '3M+', label: 'Active React Native developers worldwide' },
            ].map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-1">{kpi.value}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{kpi.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Skill Transfer Bridge ── */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="For React Developers" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Your React Skills <span className="gradient-text">Already Transfer</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl mx-auto">
              React Native maps 1-to-1 with React concepts. The learning curve is almost zero if you already know React.
            </p>
          </motion.div>

          <div className="grid gap-3">
            {/* Header row */}
            <div className="grid grid-cols-[1fr_auto_1fr] gap-4 mb-2">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                <FaReact className="text-blue-500" />
                <span className="font-bold text-blue-700 dark:text-blue-400 text-sm uppercase tracking-wide">React Web</span>
              </div>
              <div className="w-8" />
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800">
                <FaMobileAlt className="text-sky-500" />
                <span className="font-bold text-sky-700 dark:text-sky-400 text-sm uppercase tracking-wide">React Native</span>
              </div>
            </div>

            {reactToRN.map((row, i) => (
              <motion.div
                key={row.web}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                viewport={{ once: true }}
                className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center"
              >
                <div className="px-4 py-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900 text-center">
                  <code className="font-mono font-bold text-blue-700 dark:text-blue-400 text-sm">&lt;{row.web}&gt;</code>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="h-px w-6 bg-gray-300 dark:bg-gray-700" />
                  <span className="text-gray-500 dark:text-gray-400 text-xs">{row.note}</span>
                  <div className="h-px w-6 bg-gray-300 dark:bg-gray-700" />
                </div>
                <div className="px-4 py-3 rounded-xl bg-sky-50 dark:bg-sky-950/20 border border-sky-200/60 dark:border-sky-900 text-center">
                  <code className="font-mono font-bold text-sky-700 dark:text-sky-400 text-sm">&lt;{row.rn}&gt;</code>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Platform Support ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionBadge title="Reach" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              6 Platforms. <span className="gradient-text">One Team.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {RNplatforms.map((plat, i) => {
              const PlatIcon = plat.icon;
              return (
                <motion.div
                  key={plat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border text-center transition-all ${plat.color} border-current/20`}
                >
                  <PlatIcon className="text-3xl" />
                  <p className="font-bold text-sm">{plat.label}</p>
                  <p className="text-xs opacity-70">{plat.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Famous Apps Using React Native ── */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionBadge title="Proven in Production" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Apps You Use <span className="gradient-text">Every Day</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-4">
              World-class companies trust React Native for their consumer apps.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {RNfamousApps.map((app, i) => (
              <motion.div
                key={app.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                viewport={{ once: true }}
                onHoverStart={() => setActiveApp(i)}
                onHoverEnd={() => setActiveApp(null)}
                className="relative overflow-hidden rounded-2xl cursor-default"
              >
                <div className={`p-6 md:p-8 bg-gradient-to-br ${app.color} text-white`}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-1">{app.category}</p>
                  <p className="text-xl font-bold">{app.name}</p>
                  <AnimatePresence>
                    {activeApp === i && (
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="text-sm text-white/80 mt-2"
                      >
                        Built with React Native
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
                <motion.div
                  animate={{ scale: activeApp === i ? 1.2 : 1, opacity: activeApp === i ? 0.15 : 0 }}
                  className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-white"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cost Comparison: Separate Native vs RN ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Why React Native" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Why Choose React Native for <span className="gradient-text">Your Mobile App?</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Separate Native */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-500/20 flex items-center justify-center">
                  <FaUsers className="text-red-500 dark:text-red-400 text-lg" />
                </div>
                <h3 className="text-gray-900 dark:text-white text-xl font-bold">Separate Native Teams</h3>
              </div>
              <div className="space-y-4">
                {[
                  { icon: FaUsers, text: '2 separate engineering teams (iOS + Android)' },
                  { icon: FaDollarSign, text: '2× engineering budget and hiring overhead' },
                  { icon: FaClock, text: 'Features ship separately, timelines diverge' },
                  { icon: FaSync, text: 'Syncing logic across codebases is error-prone' },
                  { icon: FaCode, text: 'Two review cycles, two test suites to maintain' },
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3 text-gray-600 dark:text-gray-400 text-sm">
                      <ItemIcon className="text-red-400 mt-0.5 flex-shrink-0" />
                      {item.text}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* React Native */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white dark:bg-gray-900 border border-primary-400 dark:border-primary-500/40 p-8 relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase">
                Recommended
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-500/20 flex items-center justify-center">
                  <FaReact className="text-primary-700 dark:text-primary-300 text-lg" />
                </div>
                <h3 className="text-gray-900 dark:text-white text-xl font-bold">React Native</h3>
              </div>
              <div className="space-y-4">
                {[
                  { icon: FaUsers, text: '1 cross-platform team ships both apps together' },
                  { icon: FaDollarSign, text: '40–60% reduction in development costs' },
                  { icon: FaClock, text: 'iOS and Android features launch simultaneously' },
                  { icon: FaSync, text: '60–80% shared business logic, zero drift' },
                  { icon: FaCheckCircle, text: 'One test suite covers both platforms end-to-end' },
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300 text-sm">
                      <ItemIcon className="text-primary-500 mt-0.5 flex-shrink-0" />
                      {item.text}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Expo & Native APIs ── */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-14 max-w-6xl text-center"
          >
            <SectionBadge title="Expo SDK" className="mb-3" />
            <div className="flex justify-center items-center gap-4 mb-4 text-center">
              <SiExpo className="text-3xl text-gray-900 dark:text-white" />
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                Powered by <span className="gradient-text">Expo</span>
              </h2>
            </div>
            <p className="text-gray-500 dark:text-gray-400">
              We build on Expo — the managed React Native platform that gives instant access to native device APIs without writing a single line of native code.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RNexpoFeatures.map((feat, i) => {
              const FeatIcon = feat.icon;
              return (
                <motion.div
                  key={feat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-primary-400 dark:hover:border-primary-600 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <FeatIcon className="text-primary-600 dark:text-primary-500 text-lg" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white text-sm">{feat.label}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">{feat.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Tech stack chips */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-10 flex flex-wrap gap-3 items-center"
          >
            <span className="text-sm text-gray-500 dark:text-gray-400 font-medium mr-2">Stack we use:</span>
            {[
              { icon: SiExpo, label: 'Expo' },
              { icon: SiTypescript, label: 'TypeScript' },
              { icon: SiRedux, label: 'Redux Toolkit' },
              { icon: SiFirebase, label: 'Firebase' },
              { icon: FaPlug, label: 'React Query' },
              { icon: FaLayerGroup, label: 'React Navigation' },
            ].map((tech) => {
              const TechIcon = tech.icon;
              return (
                <span key={tech.label} className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium">
                  <TechIcon className="text-base" />
                  {tech.label}
                </span>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Our Process (Horizontal Steps) ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="How We Work" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Our React Native <span className="gradient-text">Development Process</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary-500/20 via-primary-500/60 to-primary-500/20" />

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {RNprocessSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="relative z-10 w-16 h-16 rounded-full bg-white dark:bg-gray-900 border-2 border-primary-500 flex items-center justify-center mb-4 shadow-md shadow-primary-500/10">
                    <span className="text-primary-500 font-extrabold text-lg">{step.step}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">{step.title}</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{step.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={reactNativeFaqs}
        relatedLinks={[
          { label: 'Mobile App Development', href: '/services/mobile-app-development' },
          { label: 'Flutter App Development', href: '/services/web-technologies/flutter' },
        ]}
      />

      <CTASection content={ctaContent['/services/web-technologies/react-native']} />
    </main>
  );
}
