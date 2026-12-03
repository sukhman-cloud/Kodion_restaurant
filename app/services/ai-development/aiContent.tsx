"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import Link from "next/link";
import {
  AIServices,
  AIprocessSteps,
  AIwhyUs,
  AIindustries,
  AIfaqs,
} from "@/app/data/services";
import {
  FaBrain,
  FaCheckCircle,
  FaArrowRight,
  FaChevronDown,
  FaShieldAlt,
} from "react-icons/fa";
import SectionBadge from "@/app/components/SectionBadge";

export default function AIContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom AI & Machine Learning Development Services",
    description:
      "Custom AI development services — ML, NLP, computer vision & chatbots. Multiple models deployed with 95%+ accuracy.",
    provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
    serviceType: "AI Development",
    areaServed: "Worldwide",
    url: "https://www.kodionsoftwares.com/services/ai-development",
  };

  const aiFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: AIfaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aiFaqSchema) }}
      />
      <PageHero
        subtitle="AI Solutions"
        title="Custom AI & Machine Learning Development Services for Startups and Enterprises"
        description="Our AI development services transform how your business operates. From predictive models to production chatbots, NLP systems, and computer vision — we build custom AI solutions that create measurable impact, not demos."
      />

      {/* Stats Strip */}
      <section className="py-0 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
            {[
              { value: "15+", label: "AI Models Deployed" },
              { value: "95%", label: "Average Accuracy" },
              { value: "15+", label: "AI Clients" },
              { value: "8+", label: "AI Specialists" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="py-10 px-8 text-center"
              >
                <p className="text-4xl font-black text-white tracking-tight">
                  {stat.value}
                </p>
                <p className="text-orange-100 text-xs font-semibold mt-1 uppercase tracking-wide">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Build — row list of AI services */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <SectionBadge title="What We Build" />
            <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-3 mb-4">
              AI Services{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                We Offer
              </span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Six specializations — each with dedicated pages going deep on the
              tech, process, and results
            </p>
          </motion.div>

          <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
            {AIServices.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <motion.div
                  key={svc.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-6 py-8 group hover:bg-orange-50/50 dark:hover:bg-orange-900/5 px-4 -mx-4 rounded-2xl transition-colors"
                >
                  <span className="text-3xl font-black text-orange-200 dark:text-orange-900/60 tabular-nums w-10 flex-shrink-0 group-hover:text-orange-300 transition-colors leading-none mt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform mt-0.5">
                    <Icon className="text-white text-lg" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-1.5">
                      <div>
                        <h3 className="text-gray-900 dark:text-white font-black text-xl leading-none mb-1">
                          {svc.title}
                        </h3>
                        <p className="text-orange-500 text-sm font-semibold">
                          {svc.tagline}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-3">
                      {svc.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {svc.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400"
                        >
                          <FaCheckCircle className="text-orange-500 text-[10px] flex-shrink-0" />
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link href={svc.href} className="flex-shrink-0 mt-1">
                    <FaArrowRight className="text-orange-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 bg-[#1a0800]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="Process" className="mb-4" />

            <h2 className="text-5xl font-black text-white mb-4">
              Our AI <span className="text-orange-400">Process</span>
            </h2>
            <p className="text-orange-200/60 text-lg">
              How we go from business problem to production AI
            </p>
          </motion.div>
          <div className="relative">
            <div className="absolute left-5 md:left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-400 to-orange-300/20 hidden md:block" />
            <div className="space-y-0">
              {AIprocessSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.n}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.12 }}
                    viewport={{ once: true }}
                    className="flex gap-6 pb-8 last:pb-0 group"
                  >
                    <div className="flex-shrink-0 relative z-10">
                      <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Icon className="text-white text-base md:text-lg" />
                      </div>
                    </div>
                    <div className="flex-1 pb-8 border-b border-white/10 last:border-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-orange-500/60 text-xs font-black font-mono">
                          {step.n}
                        </span>
                        <h3 className="text-white font-black text-lg group-hover:text-orange-300 transition-colors">
                          {step.t}
                        </h3>
                      </div>
                      <p className="text-orange-100/50 leading-relaxed text-sm">
                        {step.d}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why Us + Industries */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-20">
            {/* Why Us */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SectionBadge title="Our Edge" />
              <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-3 mb-8">
                AI development{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  company
                </span>
              </h2>
              <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
                {AIwhyUs.map((b, i) => (
                  <motion.div
                    key={b}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 py-3.5 group"
                  >
                    <FaCheckCircle className="text-orange-500 flex-shrink-0 group-hover:text-amber-400 transition-colors" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm font-medium group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      {b}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Industries */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SectionBadge title="Sectors We Serve" />
              <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-3 mb-8">
                Industries We{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  Transform
                </span>
              </h2>
              <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
                {AIindustries.map((ind, i) => (
                  <motion.div
                    key={ind.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 py-4 group"
                  >
                    <span className="text-3xl flex-shrink-0">{ind.emoji}</span>
                    <div>
                      <h3 className="font-black text-gray-900 dark:text-white text-sm group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                        {ind.title}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">
                        {ind.use}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Security & Compliance strip */}
      <section className="py-16 bg-[#232f3e]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center sm:text-left">
              <SectionBadge title="Security" className="mb-3" />
              <h2 className="text-5xl font-black text-white mb-2">
                Enterprise-Grade{" "}
                <span className="text-orange-400">Security</span>
              </h2>
              <p className="text-gray-400 text-sm">
                Every AI system we build is designed for security, privacy, and
                regulatory compliance from day one.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                "GDPR Compliant",
                "HIPAA Ready",
                "SOC 2 Compatible",
                "On-Premise Available",
                "Data never leaves your VPC",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border border-orange-500/30 bg-orange-500/10 text-orange-300"
                >
                  <FaShieldAlt className="text-[10px]" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="FAQ" />

            <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-5 mb-4">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </motion.div>
          <div className="space-y-2">
            {AIfaqs.map((faq, i) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden border border-orange-100 dark:border-orange-900/30 hover:border-orange-300 dark:hover:border-orange-700/50 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-orange-50/50 dark:hover:bg-orange-900/10 transition-colors"
                >
                  <span className="text-gray-900 dark:text-white font-bold text-sm pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <FaChevronDown className="text-orange-400" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 text-sm leading-relaxed border-t border-orange-100 dark:border-orange-900/30 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[#232f3e] via-[#1a1000] to-[#0d0d0d]">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-2xl shadow-orange-500/40 mb-8"
            >
              <FaBrain className="text-white text-4xl" />
            </motion.div>
            <h2 className="text-5xl md:text-5xl font-black text-white mb-6">
              Ready to Implement <span className="text-orange-400">AI?</span>
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              Transform your business with AI that delivers real, measurable
              results — not proof-of-concepts that never ship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-black text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300 group text-base"
              >
                Schedule AI Consultation{" "}
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition-all duration-300 text-base"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
