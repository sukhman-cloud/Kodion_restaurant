"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import SectionBadge from "@/app/components/SectionBadge";
import Link from "next/link";
import { FaCheckCircle, FaArrowRight, FaRocket } from "react-icons/fa";
import {
  MAStats,
  MAWorkflowNodes,
  MAAutomationTypes,
  MAPillars,
  MAPlatforms,
  MAProcess,
  MAFAQs,
  MAserviceSchema,
  MAfaqSchema,
} from "@/app/data/services";

export default function MAContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(MAserviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(MAfaqSchema) }}
      />
      <PageHero
        subtitle="MARKETING AUTOMATION"
        title="Marketing Automation Services"
        description="Replace manual follow-ups with intelligent workflows that capture, score, nurture, and convert leads — automatically."
      />

      {/* Stats Strip */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-500 py-1">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
          {MAStats.map((s, i) => (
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

      {/* Workflow Visual */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge title="Automation Workflows" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            Automated Lead{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Workflow
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-4 ">
            A typical lead nurturing workflow we build for you
          </p>
        </div>

        {/* Horizontal workflow nodes */}
        <div className="overflow-x-auto pb-4">
          <div className="flex items-center gap-0 min-w-max mx-auto px-4">
            {MAWorkflowNodes.map((node, i) => (
              <div key={node.id} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center gap-3 w-36"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${node.color} flex items-center justify-center shadow-lg shadow-orange-500/20`}
                  >
                    <node.icon className="text-white text-xl" />
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-gray-900 dark:text-white text-sm">
                      {node.label}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">
                      {node.example}
                    </div>
                  </div>
                </motion.div>
                {i < MAWorkflowNodes.length - 1 && (
                  <div className="flex items-center w-8 shrink-0 -mt-8">
                    <div className="flex-1 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400" />
                    <div className="w-0 h-0 border-t-4 border-b-4 border-l-8 border-t-transparent border-b-transparent border-l-amber-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Automation Types Row List — dark */}
      <section className="py-16 bg-[#1a0800]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="What We Automate" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Automation{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Services
              </span>
            </h2>
          </div>
          <div className="divide-y divide-orange-900/40">
            {MAAutomationTypes.map((at, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-6 py-8 group hover:bg-orange-900/10 px-4 -mx-4 rounded-2xl transition-colors"
              >
                <span className="text-3xl font-black text-orange-900/50 w-12 shrink-0 pt-1 group-hover:text-orange-800 transition-colors">
                  {at.n}
                </span>
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/20">
                  <at.icon className="text-white text-lg" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {at.title}
                  </h3>
                  <p className="text-orange-200/60 text-sm leading-relaxed">
                    {at.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Pillars — left-border rows on dark */}
      <section className="py-16 bg-[#232f3e]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="Automation Pillars" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              The 4-Pillar{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Framework
              </span>
            </h2>
          </div>
          <div className="space-y-0">
            {MAPillars.map((pillar, i) => (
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
                    {pillar.tier}
                  </span>
                  <span className="text-xs text-orange-300/50">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {pillar.label}
                </h3>
                <p className="text-orange-200/60 text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Integrations */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionBadge title="Integrations" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            Platforms We{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Integrate
            </span>
          </h2>
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          {MAPlatforms.map((p, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#111] border border-orange-200 dark:border-orange-900/40 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 transition-colors shadow-sm"
            >
              <FaCheckCircle className="text-orange-400 text-xs" />
              {p}
            </motion.span>
          ))}
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 bg-[#1a0800]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="Our Process" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              From Strategy to{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Live Workflows
              </span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-500 to-transparent hidden md:block" />
            {MAProcess.map((p, i) => (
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
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionBadge title="FAQ" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
             Automation {" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </div>
          <div className="space-y-3">
            {MAFAQs.map((faq, i) => (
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
              Automate Growth?
            </span>
          </h2>
          <p className="text-orange-200/70 max-w-2xl mx-auto mb-10 text-lg">
            Get a free automation audit — we&apos;ll map your current lead flow
            and show you exactly what to automate first.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-orange-500/30 transition-all text-lg"
            >
              Get Free Automation Audit <FaRocket className="text-sm" />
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
