'use client';

import { motion } from 'framer-motion';
import PageHero from '@/app/components/page/PageHero';
import {Nodeframeworks, Nodeintegrations, NodeuseCases, whyNode} from "@/app/data/services"
import {
  FaCheckCircle
} from 'react-icons/fa';
import NodeJsBanner from '@/app/components/page/NodeJsBanner';
import SectionBadge from '@/app/components/SectionBadge';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import FaqSection from '@/app/components/FaqSection';
import { nodejsFaqs } from '@/app/data/faqs';

export default function NodeJsContent() {

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Node.js Development Services',
    description: 'Custom Node.js development — REST APIs, real-time apps & microservices built with Express, NestJS & Fastify. Scalable backends by Kodion.',
    provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
    serviceType: 'Node.js Development',
    areaServed: 'Worldwide',
    url: 'https://www.kodionsoftwares.com/services/web-technologies/nodejs',
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <NodeJsBanner/>

      {/* H1 + Terminal-style statement */}
      {/* <section className="py-16 bg-gray-50 dark:bg-[#0d1117]">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-10 px-4">
          Node.js <span className="text-green-400">Development Services</span>
        </h1>
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="rounded-2xl bg-white dark:bg-[#161b22] border border-gray-200 dark:border-white/10 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-white/10">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="text-xs text-gray-500 ml-2 font-mono">node — bash</span>
            </div>
            <div className="p-6 font-mono text-sm bg-[#0d1117]">
              {[
                { prompt: '$', text: 'node --version', color: 'text-green-400' },
                { prompt: '', text: 'v22.0.0', color: 'text-gray-300' },
                { prompt: '$', text: 'npm run start', color: 'text-green-400' },
                { prompt: '', text: '✓ Server running on port 3000', color: 'text-green-300' },
                { prompt: '', text: '✓ Connected to PostgreSQL', color: 'text-green-300' },
                { prompt: '', text: '✓ Redis cache ready', color: 'text-green-300' },
                { prompt: '', text: '✓ WebSocket server live', color: 'text-green-300' },
                { prompt: '', text: '→ Handling 12,000 req/s at 99.98% uptime', color: 'text-cyan-400' },
              ].map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 mb-2"
                >
                  {line.prompt && <span className="text-green-500 select-none">{line.prompt}</span>}
                  {!line.prompt && <span className="text-transparent select-none">$</span>}
                  <span className={line.color}>{line.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* Framework Cards */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Tools & Technologies" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
              Node.js Tools We{' '}
              <span className="gradient-text">Specialize In</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              We pick the framework that fits your project — not the one we know best
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {Nodeframeworks.map((fw, i) => {
              const Icon = fw.icon;
              return (
                <motion.div
                  key={fw.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="p-6 rounded-2xl bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="text-3xl text-gray-900 dark:text-white" />
                    <span className={`text-xs font-bold px-2 py-1 rounded-full border ${fw.badgeColor}`}>
                      {fw.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{fw.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed mb-3">{fw.desc}</p>
                  <div className="text-xs font-semibold text-primary-500">Best for: {fw.strength}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Use Case Deep-Dive */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Solutions" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Node.js Solutions We <span className="gradient-text">Build</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">Three areas where Node.js genuinely excels</p>
          </motion.div>

          <div className="space-y-6">
            {NodeuseCases.map((uc, i) => {
              const Icon = uc.icon;
              return (
                <motion.div
                  key={uc.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all grid md:grid-cols-3 gap-8 items-start"
                >
                  <div className="md:col-span-2">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${uc.color} mb-5`}>
                      <Icon className="text-white text-xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{uc.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{uc.desc}</p>
                  </div>
                  <div className="space-y-2.5">
                    <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">What we implement</p>
                    {uc.features.map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <FaCheckCircle className="text-primary-500 text-sm flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300 text-sm">{f}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integration Grid */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Integrations" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Connects to <span className="gradient-text">Everything</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Node.js has mature drivers for every database, cloud platform, and service
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Nodeintegrations.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className={`p-5 rounded-2xl bg-gradient-to-br ${item.color} text-white text-center shadow-lg hover:shadow-2xl transition-all`}
                >
                  <Icon className="text-3xl mx-auto mb-2" />
                  <h3 className="font-bold text-sm mb-1">{item.name}</h3>
                  <p className="text-xs text-white/65">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Node.js — icon grid */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Why Node.js" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose <span className="gradient-text">Node.js for Your Backend?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyNode.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="flex gap-4 p-5 rounded-2xl bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 hover:border-primary-500/30 transition-all"
                >
                  <div className="flex-shrink-0 p-2.5 h-fit rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/10">
                    <Icon className="text-green-500 text-lg" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-sm">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection faqs={nodejsFaqs} />

      <CTASection content={ctaContent['/services/web-technologies/nodejs']} />
    </main>
  );
}
