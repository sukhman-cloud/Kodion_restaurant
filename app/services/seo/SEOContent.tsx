"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import SectionBadge from "@/app/components/SectionBadge";
import Link from "next/link";
import {
  FaSearch,
  FaCheckCircle,
  FaArrowRight,
  FaRocket,
  FaTrophy,
} from "react-icons/fa";

import {
  SEOstats,
  serpResults,
  keywords,
  technicalAudit,
  SEOserviceSchema,
  SEOfaqSchema,
  SEOfaqs,
  linkBuildingTiers,
  onPageItems,
  process,
} from "@/app/data/services";

export default function SEOContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SEOserviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SEOfaqSchema) }}
      />
      <PageHero
        subtitle="SEO SERVICES"
        title="SEO Services"
        description="Engineering sustainable #1 rankings through technical excellence, content authority, and strategic link building."
      />

      {/* Stats Strip */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-500 py-1">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
          {SEOstats.map((s, i) => (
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

      {/* SERP Mockup + On-Page */}
      <section className="py-28 max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionBadge title="Rank #1" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3 mb-6">
              On-Page SEO — Own the{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Top Spot
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              The #1 organic result gets 28% of all clicks. We engineer every
              technical and content signal Google needs to rank your pages first
              — consistently.
            </p>
            <div className="flex flex-wrap gap-2">
              {onPageItems.map((item, i) => (
                <span
                  key={i}
                  className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800/30 px-3 py-1.5 rounded-full"
                >
                  <FaCheckCircle className="text-orange-400 text-[10px]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* SERP Visual */}
          <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden">
            <div className="bg-gray-100 dark:bg-gray-900 px-4 py-3 flex items-center gap-3 border-b border-gray-200 dark:border-gray-800">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 bg-white dark:bg-gray-800 rounded-md px-3 py-1.5 text-xs text-gray-500 flex items-center gap-2">
                <FaSearch className="text-gray-400 text-[10px]" />
                best software company in india
              </div>
            </div>
            <div className="p-5 space-y-4">
              {serpResults.map((r) => (
                <div
                  key={r.pos}
                  className={`p-3 rounded-xl ${r.isClient ? "bg-orange-50 dark:bg-orange-900/20 border border-orange-300 dark:border-orange-700/50" : "border border-transparent"}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {r.isClient && (
                      <span className="text-[10px] font-bold bg-orange-500 text-white px-2 py-0.5 rounded-full">
                        YOUR SITE
                      </span>
                    )}
                    <span className="text-[10px] text-gray-400 dark:text-gray-600">
                      {r.pos}.
                    </span>
                    <span className="text-[11px] text-green-700 dark:text-green-500">
                      {r.url}
                    </span>
                  </div>
                  <div
                    className={`text-sm font-semibold mb-1 ${r.isClient ? "text-blue-600 dark:text-blue-400" : "text-blue-500 dark:text-blue-500/70"}`}
                  >
                    {r.title}
                  </div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-500 leading-relaxed">
                    {r.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Keyword Rankings — dark section with animated bars */}
      <section className="py-16 bg-[#1a0800]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="Keyword Research" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Target{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                High-Intent
              </span>{" "}
              Keywords
            </h2>
          </div>
          <div className="space-y-6">
            {keywords.map((kw, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-3">
                    <FaTrophy className="text-orange-500/40 group-hover:text-orange-500 transition-colors text-sm" />
                    <span className="font-semibold text-white text-sm">
                      {kw.term}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-orange-300/60">
                      {kw.volume}
                    </span>
                    <span className="text-sm font-bold text-orange-400">
                      {kw.score}
                    </span>
                  </div>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${kw.score}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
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

      {/* Technical Audit Row List */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge title="Technical SEO" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            Technical SEO{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Audit & Fix
            </span>
          </h2>
        </div>
        <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
          {technicalAudit.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-6 py-8 group hover:bg-orange-50/50 dark:hover:bg-orange-900/5 px-4 -mx-4 rounded-2xl transition-colors"
            >
              <span className="text-3xl font-black text-orange-200 dark:text-orange-900/50 w-12 shrink-0 pt-1 group-hover:text-orange-300 dark:group-hover:text-orange-700 transition-colors">
                {item.n}
              </span>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/20">
                <item.icon className="text-white text-lg" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Link Building — left-border rows on dark */}
      <section className="py-16 bg-[#232f3e]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="Link Building" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Authority{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Link Building
              </span>
            </h2>
          </div>
          <div className="space-y-0">
            {linkBuildingTiers.map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="group border-b border-white/10 last:border-b-0 py-8 pl-8 border-l-4 border-l-orange-500/30 hover:border-orange-500 hover:pl-10 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full">
                    {tier.tier}
                  </span>
                  <span className="text-xs text-orange-300/50">
                    {tier.metric}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {tier.label}
                </h3>
                <p className="text-orange-200/60 text-sm leading-relaxed">
                  {tier.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge title="Our Process" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            Our SEO{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Process
            </span>
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-500 to-transparent hidden md:block" />
          {process.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-8 pb-10 relative"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-sm shrink-0 z-10 shadow-lg shadow-orange-500/30">
                {p.step}
              </div>
              <div className="pt-3 border-b border-orange-100 dark:border-orange-900/30 pb-10 flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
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
             SEO{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Questions Answered
              </span>
            </h2>
          </div>
          <div className="space-y-3">
            {SEOfaqs.map((faq, i) => (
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
              Rank #1?
            </span>
          </h2>
          <p className="text-orange-200/70 max-w-2xl mx-auto mb-10 text-lg">
            Get a free SEO audit and discover exactly what&apos;s holding your
            rankings back.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-orange-500/30 transition-all text-lg"
            >
              Get Free SEO Audit <FaRocket className="text-sm" />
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
