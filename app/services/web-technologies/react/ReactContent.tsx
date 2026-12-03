'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  FaReact, FaCheckCircle, FaArrowRight,
  FaTrophy, FaChartLine, FaGlobe, FaClock,
  FaChevronDown
} from 'react-icons/fa';
import ReactjsBanner from '@/app/components/page/ReactjsBanner';
import SectionBadge from '@/app/components/SectionBadge';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';

import {hooks, deepDiveFeatures, comparison, ecosystem, useCases, whyReact, ReactprocessSteps, Reactfaqs
} from "@/app/data/services";

export default function ReactContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: Reactfaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'React.js Development Services',
    description: 'Custom React.js development services by Kodion Softwares. We build scalable SPAs, dashboards & enterprise apps with React & TypeScript.',
    provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
    serviceType: 'React.js Development',
    areaServed: 'Worldwide',
    url: 'https://www.kodionsoftwares.com/services/web-technologies/react',
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <ReactjsBanner/>

      {/* Stats Bar */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-10">
            React.js <span className="gradient-text">Development Services</span>
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: FaTrophy, label: '#1 Frontend Library', value: '4M+ Devs' },
              { icon: FaChartLine, label: 'Job Demand YoY', value: '+40%' },
              { icon: FaGlobe, label: 'Sites Using React', value: '11M+' },
              { icon: FaClock, label: 'Years of Active Dev', value: '11 Years' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl bg-white/80 dark:bg-black/40 backdrop-blur border border-blue-200 dark:border-blue-800 text-center"
              >
                <stat.icon className="text-3xl text-blue-500 mx-auto mb-2" />
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What is React + Code Block */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className='flex flex-col justify-center items-center sm:items-start'
            >
              <SectionBadge title="What is React?" className="mb-3" />
              <h2 className="text-center sm:text-left text-4xl font-bold text-gray-900 dark:text-white mt-3 mb-6">
                What is React.js? The Library That Changed{' '}
                <span className="gradient-text">Frontend Development</span>
              </h2>
              <p className="text-center sm:text-left text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                React is a JavaScript library created by Meta in 2013. It introduced a revolutionary idea: build UIs from composable <strong className="text-gray-900 dark:text-white">components</strong> that declare <em>what</em> the UI should look like — not <em>how</em> to update it.
              </p>
              <p className="text-center sm:text-left text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                You describe your UI as a function of state. React handles the rest — efficiently rendering, updating, and syncing with the DOM as data changes. The result: predictable, testable, and massively scalable applications.
              </p>
              <div className="space-y-3">
                {[
                  'Declarative — describe what, not how',
                  'Component-based — compose UIs from small pieces',
                  'Learn once, write anywhere — web, mobile, desktop',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <FaCheckCircle className="text-primary-500 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm">{point}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Live Code Block */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl bg-[#1e1e2e] border border-white/10 shadow-2xl overflow-hidden">
                {/* Window chrome */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#181825] border-b border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs text-gray-400 ml-2 font-mono">Counter.tsx</span>
                  <div className="ml-auto">
                    <FaReact className="text-cyan-400 text-sm animate-spin" style={{ animationDuration: '10s' }} />
                  </div>
                </div>
                {/* Code */}
                <div className="p-5 font-mono text-sm leading-loose overflow-x-auto">
                  <p>
                    <span className="text-blue-400">import</span>
                    <span className="text-gray-300"> {'{ useState, useEffect }'} </span>
                    <span className="text-blue-400">from</span>
                    <span className="text-green-400"> &apos;react&apos;</span>
                  </p>
                  <p className="mt-3">
                    <span className="text-blue-400">export function</span>
                    <span className="text-yellow-300"> Counter</span>
                    <span className="text-gray-300">() {'{'}</span>
                  </p>
                  <p className="ml-4">
                    <span className="text-blue-400">const</span>
                    <span className="text-gray-300"> [count, setCount] = </span>
                    <span className="text-yellow-300">useState</span>
                    <span className="text-gray-300">(</span>
                    <span className="text-orange-400">0</span>
                    <span className="text-gray-300">)</span>
                  </p>
                  <p className="ml-4 mt-2">
                    <span className="text-yellow-300">useEffect</span>
                    <span className="text-gray-300">{'(() => {'}</span>
                  </p>
                  <p className="ml-8">
                    <span className="text-purple-400">document</span>
                    <span className="text-gray-300">.title = </span>
                    <span className="text-green-400">{"`Clicked ${'{count}'} times`"}</span>
                  </p>
                  <p className="ml-4">
                    <span className="text-gray-300">{'}, [count])'}</span>
                  </p>
                  <p className="ml-4 mt-2">
                    <span className="text-blue-400">return</span>
                    <span className="text-gray-300"> (</span>
                  </p>
                  <p className="ml-8">
                    <span className="text-red-400">{'<button '}</span>
                    <span className="text-green-400">onClick</span>
                    <span className="text-gray-300">={'{() => setCount(c => c + 1)}'}</span>
                    <span className="text-red-400">{'>'}</span>
                  </p>
                  <p className="ml-12 text-gray-300">
                    Clicked{' '}
                    <span className="text-orange-400">{'{'}</span>
                    <span className="text-cyan-400">count</span>
                    <span className="text-orange-400">{'}'}</span>
                    {' '}times
                  </p>
                  <p className="ml-8 text-red-400">{'</button>'}</p>
                  <p className="ml-4 text-gray-300">{')'}</p>
                  <p className="text-gray-300">{'}'}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* React Hooks Grid */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="React Hooks" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              React <span className="gradient-text">Hooks</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              The building blocks of modern React — compose any logic into clean, reusable functions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hooks.map((hook, index) => (
              <motion.div
                key={hook.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="p-6 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all cursor-default"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${hook.color} text-white`}>
                    {hook.badge}
                  </span>
                </div>
                <h3 className={`text-2xl font-bold mb-2 bg-gradient-to-r ${hook.color} bg-clip-text text-transparent font-mono`}>
                  {hook.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                  {hook.desc}
                </p>
                <div className="rounded-lg bg-[#1e1e2e] px-4 py-2.5 overflow-hidden">
                  <code className="text-xs text-green-400 font-mono whitespace-nowrap">{hook.code}</code>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Concepts — Zigzag */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-b from-primary-500 to-secondary-500 via-transparent" />
        </div>
        <div className="mx-auto px-4 lg:px-8 max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <SectionBadge title="Core Concepts" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Core <span className="gradient-text">Concepts</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              What makes React the architecture of choice for modern applications
            </p>
          </motion.div>

          {deepDiveFeatures.map((feature, index) => {
            const Icon = feature.icon;
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true, margin: '-80px' }}
                className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-28 last:mb-0"
              >
                <div className={`flex flex-col ${isEven ? '' : 'md:order-last'}`}>
                  <p className={`text-sm font-semibold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent mb-3 uppercase tracking-wider`}>
                    {feature.tagline}
                  </p>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{feature.desc}</p>
                  <div className="space-y-2.5">
                    {feature.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-center gap-3">
                        <FaCheckCircle className="text-primary-500 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <motion.div
                  whileHover={{ rotate: 3, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className={`relative h-64 rounded-2xl bg-gradient-to-br ${feature.color} p-8 flex flex-col justify-center items-center text-white shadow-2xl ${isEven ? '' : 'md:order-first'}`}
                >
                  <div className="absolute inset-0 rounded-2xl bg-black/10" />
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 text-6xl mb-4"
                  >
                    <Icon />
                  </motion.div>
                  <p className="relative z-10 text-center font-bold text-lg">{feature.title}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* React vs Alternatives — Comparison Table */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="Comparison" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              React <span className="gradient-text">vs Alternatives</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              An honest comparison — we help you choose the right tool for your project
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl"
          >
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-800">
                  <th className="text-left px-6 py-5 text-sm font-semibold text-gray-500 dark:text-gray-400 w-1/4">Feature</th>
                  <th className="px-6 py-5 text-center w-1/5">
                    <div className="flex flex-col items-center gap-1.5">
                      <FaReact className="text-2xl text-cyan-500" />
                      <span className="text-sm font-bold text-cyan-500">React</span>
                    </div>
                  </th>
                  <th className="px-6 py-5 text-center text-sm font-semibold text-gray-500 dark:text-gray-400 w-1/5">Vue</th>
                  <th className="px-6 py-5 text-center text-sm font-semibold text-gray-500 dark:text-gray-400 w-1/5">Angular</th>
                  <th className="px-6 py-5 text-center text-sm font-semibold text-gray-500 dark:text-gray-400 w-1/5">Svelte</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <motion.tr
                    key={row.feature}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    viewport={{ once: true }}
                    className={`border-t border-gray-200 dark:border-gray-800 ${
                      i % 2 === 0 ? 'bg-white dark:bg-black' : 'bg-gray-50/50 dark:bg-gray-900/30'
                    }`}
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-700 dark:text-gray-300">{row.feature}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                        row.highlight
                          ? 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30'
                          : 'bg-primary-500/10 text-primary-700 dark:text-primary-300 border border-primary-500/20'
                      }`}>
                        {row.react}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">{row.vue}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">{row.angular}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">{row.svelte}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-sm text-gray-500 dark:text-gray-500 mt-6"
          >
            Not sure which framework fits your project?{' '}
            <Link href="/contact" className="text-primary-500 hover:underline font-medium">
              Let&apos;s talk
            </Link>{' '}
            — we&apos;ll guide you to the right choice.
          </motion.p>
        </div>
      </section>

      {/* Ecosystem Grid */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="Tools & Technologies" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              The React <span className="gradient-text">Tools & Technologies</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              A complete, battle-tested toolkit for every layer of your application
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ecosystem.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.07 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className={`p-6 rounded-2xl bg-gradient-to-br ${tech.color} text-white text-center cursor-default shadow-lg hover:shadow-2xl transition-all`}
                >
                  <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }} className="inline-block mb-3">
                    <Icon className="text-4xl" />
                  </motion.div>
                  <h3 className="font-bold text-base mb-1">{tech.name}</h3>
                  <p className="text-xs text-white/75">{tech.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="Use Cases" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              React.js <span className="gradient-text">Use Cases We Deliver</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              React&apos;s flexibility makes it ideal for projects of any scale or complexity
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {useCases.map((useCase, i) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="p-7 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all"
              >
                <div className="text-5xl mb-4">{useCase.emoji}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{useCase.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{useCase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why React + Our Process — 2-col */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Why React */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className='text-center sm:text-left'>
                <SectionBadge title="Why React" className="mb-3" />
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                Why Choose <span className="gradient-text">React.js for Your Project?</span>
              </h2>
              </div>
              <div className="space-y-3">
                {whyReact.map((benefit, i) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-gradient-to-r from-primary-500/5 to-secondary-500/5 border border-primary-500/20 hover:border-primary-500/50 transition-colors"
                  >
                    <FaCheckCircle className="text-primary-500 flex-shrink-0" />
                    <p className="text-gray-800 dark:text-gray-200 text-sm font-medium">{benefit}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Our Process */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className='text-center sm:text-left'>
                <SectionBadge title="Our Process" className="mb-3" />
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                Our React.js <span className="gradient-text">Development Process</span>
              </h2>
              </div>
              <div className="space-y-7">
                {ReactprocessSteps.map((step, i) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-5 group"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform">
                        {step.step}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{step.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="FAQ" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              React.js Development <span className="gradient-text">FAQs</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Everything you need to know before starting your React project
            </p>
          </motion.div>

          <div className="space-y-3">
            {Reactfaqs.map((faq, i) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
                >
                  <span className="text-gray-900 dark:text-white font-semibold text-sm pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <FaChevronDown className="text-gray-400" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 text-sm leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            Related:{' '}
            <Link
              href="/services/web-technologies/nextjs"
              className="text-orange-500 hover:text-orange-600 font-medium hover:underline"
            >
              Next.js Development
            </Link>
          </p>
        </div>
      </section>

      <CTASection content={ctaContent['/services/web-technologies/react']} />
    </main>
  );
}
