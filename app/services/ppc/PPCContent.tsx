"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import SectionBadge from "@/app/components/SectionBadge";
import Link from "next/link";
import {
  PpcadTypes,
  PpcperformanceMetrics,
  Ppcprocess,
  Ppcstats,
  PpcFaqs,
} from "@/app/data/services";
import { FaCheckCircle, FaArrowRight, FaRocket } from "react-icons/fa";

export default function PPCContent() {
  const [activeAd, setActiveAd] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "PPC Marketing Services",
    description:
      "Data-driven PPC marketing — Google Ads, Meta Ads & LinkedIn campaigns. 3.2x avg ROAS, 42% lower CPC.",
    provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
    serviceType: "PPC Marketing",
    areaServed: "Worldwide",
    url: "https://www.kodionsoftwares.com/services/ppc",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PpcFaqs.map((faq: { q: string; a: string }) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        subtitle="PPC MARKETING"
        title="PPC Marketing Services"
        description="Maximum return on every rupee spent — precision-targeted campaigns that drive clicks, leads, and revenue."
      />

      {/* Stats Strip */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-500 py-1">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
          {Ppcstats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="py-10 px-8 text-center"
            >
              <div className="text-3xl md:text-4xl font-black text-white mb-1">
                {s.value}
              </div>
              <div className="text-sm text-orange-100 font-medium">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Ad Type Tabs */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge title="Ad Platforms" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            PPC Ad Platforms We{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Master
            </span>
          </h2>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {PpcadTypes.map((ad, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setActiveAd(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${
                activeAd === i
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/30"
                  : "border-orange-300/40 text-gray-600 dark:text-gray-400 hover:border-orange-500/60 hover:text-orange-500 bg-white dark:bg-[#111]"
              }`}
            >
              <ad.icon className="text-base" />
              {ad.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {PpcadTypes.map((ad, i) =>
            activeAd === i ? (
              <motion.div
                key={ad.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-400 rounded-full mb-10" />
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">
                      {ad.label}
                    </h3>
                    <p className="text-orange-500 font-semibold text-sm mb-5">
                      {ad.tagline}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8 text-sm">
                      {ad.desc}
                    </p>
                    <div className="space-y-2">
                      {ad.features.map((f, j) => (
                        <div
                          key={j}
                          className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                        >
                          <FaCheckCircle className="text-orange-400 text-xs shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-5">
                    {ad.metrics.map((m, j) => (
                      <div
                        key={j}
                        className="p-5 rounded-2xl bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800/30"
                      >
                        <div className="text-2xl font-black bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                          {m.value}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : null,
          )}
        </AnimatePresence>
      </section>

      {/* Performance Bars — dark section */}
      <section className="py-16 bg-[#1a0800]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="Performance" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Campaign{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Performance
              </span>
            </h2>
          </div>
          <div className="space-y-8">
            {PpcperformanceMetrics.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-medium text-sm">
                    {m.label}
                  </span>
                  <span className="text-orange-400 font-black text-lg">
                    {m.value}
                    {m.suffix}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(m.value, 100)}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.2,
                      delay: i * 0.1,
                      ease: "easeOut",
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge title="Our Process" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            Our PPC Campaign{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Process
            </span>
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-500 to-transparent hidden md:block" />
          {Ppcprocess.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-8 pb-10 relative"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-sm shrink-0 z-10 shadow-lg shadow-orange-500/30">
                {p.step}
              </div>
              <div className="pt-3 border-b border-orange-100 dark:border-orange-900/30 pb-10 flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-orange-50/50 dark:bg-orange-900/5">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionBadge title="FAQ" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
              PPC{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Questions Answered
              </span>
            </h2>
          </div>
          <div className="space-y-3">
            {PpcFaqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="border border-orange-200 dark:border-orange-900/40 rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-colors"
                >
                  <span className="font-semibold text-gray-900 dark:text-white pr-4">
                    {faq.q}
                  </span>
                  <span
                    className={`text-orange-500 shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}
                  >
                    ▼
                  </span>
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="px-6 pb-5 text-gray-600 dark:text-gray-400 text-sm leading-relaxed border-t border-orange-100 dark:border-orange-900/30 pt-4"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#1a0800] text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionBadge title="Get Started" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-6">
            Ready to{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              Maximize ROAS?
            </span>
          </h2>
          <p className="text-orange-200/70 max-w-2xl mx-auto mb-10 text-lg">
            Let us audit your current campaigns and show you exactly where your
            ad budget is being wasted.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-orange-500/30 transition-all text-lg"
            >
              Get Free PPC Audit <FaRocket className="text-sm" />
            </Link>
            <Link
              href="/services/digital-marketing"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-orange-500/40 text-orange-300 font-bold rounded-full hover:border-orange-500 transition-all text-lg"
            >
              All Marketing Services <FaArrowRight className="text-sm" />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
