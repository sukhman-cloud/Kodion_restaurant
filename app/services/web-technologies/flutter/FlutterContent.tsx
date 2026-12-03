"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {Flutterplatforms, widgetCategories, devWorkflow, FlutterappTypes, Flutterecosystem} from '@/app/data/services';
import { SiFlutter } from 'react-icons/si';
import Flutter_Banner from '@/app/components/page/Flutter_Banner';
import SectionBadge from '@/app/components/SectionBadge';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import FaqSection from '@/app/components/FaqSection';
import { flutterFaqs } from '@/app/data/faqs';

export default function FlutterContent() {
  const [activePlatform, setActivePlatform] = useState(0);

  const activeP = Flutterplatforms[activePlatform];
  const PlatformIcon = activeP.icon;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Flutter App Development Services",
    description:
      "Flutter app development services — one codebase for iOS, Android, Web & Desktop. Build cross-platform apps with expert Dart developers.",
    provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
    serviceType: "Flutter App Development",
    areaServed: "Worldwide",
    url: "https://www.kodionsoftwares.com/services/web-technologies/flutter",
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Flutter_Banner />

      {/* Platform Coverage Selector */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionBadge title="One Codebase" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
              Runs on <span className="gradient-text">6 Platforms</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Click a platform to see what Flutter delivers on it
            </p>
          </motion.div>

          {/* Platform tabs */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {Flutterplatforms.map((p, i) => {
              const Icon = p.icon;
              const isActive = activePlatform === i;
              return (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setActivePlatform(i)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm border transition-all duration-200 ${
                    isActive
                      ? `bg-gradient-to-r ${p.color} text-white border-transparent shadow-lg`
                      : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 bg-white dark:bg-black hover:border-primary-500/40"
                  }`}
                >
                  <Icon className="text-sm" />
                  {p.label}
                </button>
              );
            })}
          </div>

          {/* Active platform detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePlatform}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className={`p-8 rounded-2xl bg-gradient-to-br ${activeP.color} text-white text-center shadow-2xl`}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block mb-4"
              >
                <PlatformIcon className="text-6xl" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-3">{activeP.label}</h3>
              <p className="text-white/85 max-w-lg mx-auto leading-relaxed">
                {activeP.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* "One codebase" Dart section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SectionBadge title="The Dart Advantage" className="mb-3" />
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mt-3 mb-5">
                The Dart Advantage: One Language for{" "}
                <span className="gradient-text">All Platforms</span>
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-5">
                Flutter uses Dart — Google&apos;s fast, strongly-typed language.
                Unlike React Native which bridges to native code, Flutter&apos;s
                own rendering engine (Impeller) draws every pixel itself. That
                means consistent, predictable UI across every platform without
                native gaps.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                The result: apps that look exactly like your Figma design on
                every device, every OS version, everywhere in the world.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: "60fps", label: "Smooth rendering" },
                  { value: "70%", label: "Code shared" },
                  { value: "40%", label: "Faster dev cycle" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-xl bg-gray-200/60 dark:bg-white/5 border border-gray-300 dark:border-white/10"
                  >
                    <p className="text-2xl font-black text-gray-900 dark:text-white mb-1">
                      {stat.value}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Dart code visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl bg-[#0d1117] border border-white/10 shadow-2xl overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <span className="text-xs text-gray-500 ml-2 font-mono">
                    counter.dart
                  </span>
                  <SiFlutter className="ml-auto text-blue-400 text-sm" />
                </div>
                <div className="p-5 font-mono text-sm leading-relaxed">
                  <p>
                    <span className="text-blue-400">import</span>{" "}
                    <span className="text-green-400">
                      &apos;package:flutter/material.dart&apos;
                    </span>
                    <span className="text-gray-300">;</span>
                  </p>
                  <p className="mt-3">
                    <span className="text-blue-400">class</span>{" "}
                    <span className="text-yellow-300">CounterApp</span>{" "}
                    <span className="text-blue-400">extends</span>{" "}
                    <span className="text-yellow-300">StatefulWidget</span>{" "}
                    <span className="text-gray-300">{"{"}</span>
                  </p>
                  <p className="ml-4 text-gray-300">
                    <span className="text-blue-400">@override</span>
                  </p>
                  <p className="ml-4">
                    <span className="text-yellow-300">_CounterState</span>{" "}
                    <span className="text-blue-400">createState</span>
                    <span className="text-gray-300">() =&gt; </span>
                    <span className="text-yellow-300">_CounterState</span>
                    <span className="text-gray-300">();</span>
                  </p>
                  <p className="text-gray-300">{"}"}</p>
                  <p className="mt-3">
                    <span className="text-blue-400">class</span>{" "}
                    <span className="text-yellow-300">_CounterState</span>{" "}
                    <span className="text-blue-400">extends</span>{" "}
                    <span className="text-yellow-300">State</span>
                    <span className="text-gray-300">
                      {"<CounterApp>"} {"{"}
                    </span>
                  </p>
                  <p className="ml-4">
                    <span className="text-blue-400">int</span>{" "}
                    <span className="text-cyan-400">_count</span>{" "}
                    <span className="text-gray-300">= </span>
                    <span className="text-orange-400">0</span>
                    <span className="text-gray-300">;</span>
                  </p>
                  <p className="mt-2 ml-4">
                    <span className="text-blue-400">Widget</span>{" "}
                    <span className="text-yellow-300">build</span>
                    <span className="text-gray-300">(</span>
                    <span className="text-blue-400">BuildContext</span>
                    <span className="text-gray-300"> ctx) {"{"}</span>
                  </p>
                  <p className="ml-8">
                    <span className="text-blue-400">return</span>{" "}
                    <span className="text-yellow-300">Scaffold</span>
                    <span className="text-gray-300">(</span>
                  </p>
                  <p className="ml-12">
                    <span className="text-green-400">body</span>
                    <span className="text-gray-300">: </span>
                    <span className="text-yellow-300">Text</span>
                    <span className="text-gray-300">(</span>
                    <span className="text-green-400">&apos;Count: </span>
                    <span className="text-orange-400">$_count</span>
                    <span className="text-green-400">&apos;</span>
                    <span className="text-gray-300">),</span>
                  </p>
                  <p className="ml-8 text-gray-300">);</p>
                  <p className="ml-4 text-gray-300">{"}"}</p>
                  <p className="text-gray-300">{"}"}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Widget Categories */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Flutter Ecosystem" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              The Widget <span className="gradient-text">Ecosystem</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Everything is a widget — Flutter gives you thousands to compose
              pixel-perfect UIs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {widgetCategories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="p-7 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all flex gap-5 items-start"
                >
                  <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500">
                    <Icon className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {cat.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dev Workflow Timeline */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Our Process" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our <span className="gradient-text">Flutter Process</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary-500 to-accent-500 hidden md:block" />
            <div className="space-y-8">
              {devWorkflow.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-sm z-10 relative">
                    {step.step}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* App Types */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Industries" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Flutter Apps We Build{" "}
              <span className="gradient-text">Across Industries</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FlutterappTypes.map((app, i) => (
              <motion.div
                key={app.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="p-5 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all"
              >
                <div className="text-3xl mb-3">{app.emoji}</div>
                <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">
                  {app.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">
                  {app.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Tools & Technologies" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Flutter <span className="gradient-text">Tools & Technologies</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              What we use in every Flutter project
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {Flutterecosystem.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className={`p-6 rounded-2xl bg-gradient-to-br ${item.color} text-white text-center shadow-lg`}
                >
                  <Icon className="text-4xl mx-auto mb-3" />
                  <h3 className="font-bold text-base mb-1">{item.name}</h3>
                  <p className="text-xs text-white/70">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "Riverpod",
              "Bloc / Cubit",
              "GoRouter",
              "Dio",
              "Hive",
              "flutter_local_notifications",
              "Google Maps",
              "Stripe SDK",
            ].map((pkg) => (
              <span
                key={pkg}
                className="px-4 py-2 rounded-full bg-gray-200 dark:bg-white/10 border border-gray-300 dark:border-white/15 text-gray-700 dark:text-white/70 text-sm font-medium"
              >
                {pkg}
              </span>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        faqs={flutterFaqs}
        relatedLinks={[
          { label: 'Mobile App Development', href: '/services/mobile-app-development' },
          { label: 'React Native Development', href: '/services/web-technologies/react-native' },
        ]}
      />

      <CTASection content={ctaContent['/services/web-technologies/flutter']} />
    </main>
  );
}
