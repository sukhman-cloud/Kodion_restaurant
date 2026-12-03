"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import SectionBadge from "@/app/components/SectionBadge";
import {
  stats,
  funnelStages,
  contentTypes,
  distributionChannels,
  editorialProcess,
  CMfaqs,
  CMserviceSchema,
  CMfaqSchema,
} from "@/app/data/services";
import Link from "next/link";
import { FaCheckCircle, FaArrowRight, FaRocket } from "react-icons/fa";

export default function CMContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeFunnel, setActiveFunnel] = useState<number | null>(null);

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CMserviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CMfaqSchema) }}
      />
      <PageHero
        subtitle="CONTENT MARKETING"
        title="Content Marketing Services"
        description="Strategic content that attracts your audience, builds authority, and converts readers into buyers — at every stage of the funnel."
      />

      {/* Stats Strip */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-500 py-1">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
          {stats.map((s, i) => (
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

      {/* Content Funnel Visualization */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <SectionBadge title="Full-Funnel Strategy" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            Content for{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Every Stage
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Designed to guide users from discovery to conversion
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 h-full w-[2px] bg-orange-300 to-transparent transform -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-12">
            {funnelStages.map((stage, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg z-10">
                  <stage.icon className="text-lg" />
                </div>

                <div
                  className={`group w-full md:w-[45%] p-6 rounded-3xl border border-orange-500/20 dark:border-orange-800/30 
            bg-white/70 dark:bg-white/5 backdrop-blur-xl
            hover:shadow-[0_10px_40px_rgba(255,115,0,0.2)] 
            hover:-translate-y-1 transition-all duration-300 cursor-pointer`}
                  onClick={() => setActiveFunnel(activeFunnel === i ? null : i)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-wide">
                      {stage.stage}
                    </span>
                    <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full">
                      {stage.metric}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {stage.desc}
                  </h3>

                  <motion.div
                    initial={false}
                    animate={{
                      height: activeFunnel === i ? "auto" : 0,
                      opacity: activeFunnel === i ? 1 : 0,
                    }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 mt-4 border-t border-orange-300/20 flex flex-wrap gap-2">
                      {stage.content.map((c, j) => (
                        <span
                          key={j}
                          className="text-xs bg-orange-500/10 text-orange-500 px-3 py-1.5 rounded-full border border-orange-300/20"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Types Row List */}
      <section className="py-16 bg-[#1a0800]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="What We Create" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Content{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                We Produce
              </span>
            </h2>
          </div>
          <div className="divide-y divide-orange-900/40">
            {contentTypes.map((ct, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-6 py-8 group hover:bg-orange-900/10 px-4 -mx-4 rounded-2xl transition-colors"
              >
                <span className="text-3xl font-black text-orange-900/50 w-12 shrink-0 pt-1 group-hover:text-orange-800 transition-colors">
                  {ct.n}
                </span>
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/20">
                  <ct.icon className="text-white text-lg" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {ct.title}
                  </h3>
                  <p className="text-orange-200/60 text-sm leading-relaxed">
                    {ct.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Distribution Channels */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge title="Distribution" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            Content{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Distribution
            </span>
          </h2>
        </div>
        <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
          {distributionChannels.map((ch, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="flex items-start gap-8 py-10 group"
            >
              <span className="text-4xl font-black text-orange-200 dark:text-orange-900/50 w-14 shrink-0 group-hover:text-orange-300 dark:group-hover:text-orange-700 transition-colors">
                {ch.n}
              </span>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {ch.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {ch.items.map((item, j) => (
                    <span
                      key={j}
                      className="px-4 py-2 rounded-full bg-orange-500/10 border border-orange-400/20 text-sm font-medium text-orange-600 dark:text-orange-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Editorial Process Timeline */}
      <section className="py-16 bg-[#232f3e]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="Our Process" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Our Content Marketing{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Process
              </span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-500 to-transparent hidden md:block" />
            {editorialProcess.map((p, i) => (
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
                <div className="pt-3 border-b border-white/10 pb-10 flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {p.title}
                  </h3>
                  <p className="text-orange-200/60 text-sm leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-orange-50/50 dark:bg-orange-900/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionBadge title="FAQ" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
              Content Marketing
              <span className="gradient-text"> Questions</span> 
            </h2>
          </div>
          <div className="max-w-3xl m-auto">
            <div className="space-y-3">
              {CMfaqs.map((faq, i) => (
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
            Let&apos;s Build Your{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              Content Engine
            </span>
          </h2>
          <p className="text-orange-200/70 max-w-2xl mx-auto mb-10 text-lg">
            Get a free content audit and editorial strategy tailored to your
            industry and growth goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-orange-500/30 transition-all text-lg"
            >
              Get Free Content Audit <FaRocket className="text-sm" />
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
