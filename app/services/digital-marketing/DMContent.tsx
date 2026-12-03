"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import SectionBadge from "@/app/components/SectionBadge";
import Link from "next/link";
import {
  DMserviceSchema,
  DMfaqSchema,
  DMfaqs,
  dgmtStats,
  dgmtMarketingServices,
  dgmyProcess,
  dgmtWhyUs,
  dgmtIndustries,
} from "@/app/data/services";
import {
  FaCheckCircle,
  FaArrowRight,
  FaChartLine,
  FaGlobe,
  FaRocket,
} from "react-icons/fa";

export default function DMContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(DMserviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(DMfaqSchema) }}
      />
      <PageHero
        subtitle="MARKETING SERVICES"
        title="Full-Funnel Digital Marketing Services That Drive Real Revenue Growth"
        description="Full-funnel digital marketing for tech and SaaS companies — SEO, PPC, content marketing, and automation that drives real pipeline and measurable revenue growth."
      />

      {/* Stats Strip */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-500 py-1">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
          {dgmtStats.map((s, i) => (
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

      {/* Services Row List */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge title="What We Offer" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            Digital Marketing Services We{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Offer
            </span>
          </h2>
        </div>
        <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
          {dgmtMarketingServices.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="flex items-start gap-6 py-8 group hover:bg-orange-50/50 dark:hover:bg-orange-900/5 px-4 -mx-4 rounded-2xl transition-colors duration-200"
            >
              <span className="text-3xl font-black text-orange-200 dark:text-orange-900/60 w-12 shrink-0 pt-1 group-hover:text-orange-300 dark:group-hover:text-orange-700 transition-colors">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/20">
                <svc.icon className="text-white text-xl" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {svc.title}
                  </h3>
                  <span className="text-xs font-semibold text-orange-500 bg-orange-500/10 px-3 py-0.5 rounded-full">
                    {svc.tagline}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 leading-relaxed">
                  {svc.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {svc.highlights.map((h, j) => (
                    <span
                      key={j}
                      className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400"
                    >
                      <FaCheckCircle className="text-orange-400 text-[10px]" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href={svc.href}
                className="shrink-0 w-10 h-10 rounded-full border-2 border-orange-200 dark:border-orange-800 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:text-white transition-all duration-200 mt-1"
              >
                <FaArrowRight className="text-sm" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 bg-[#1a0800]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="How It Works" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Our Digital Marketing{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Process
              </span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-500 to-transparent hidden md:block" />
            <div className="space-y-0">
              {dgmyProcess.map((p, i) => (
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
                  <div className="pt-3 border-b border-white/10 pb-10 flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {p.title}
                    </h3>
                    <p className="text-orange-200/70 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Us + Industries */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20">
          <div>
            <SectionBadge title="Why Kodion" className="mb-4" />
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mt-3 mb-10">
              Why Choose Kodion for{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Digital Marketing
              </span>
            </h2>
            <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
              {dgmtWhyUs.map((w, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-5 py-6 group"
                >
                  <span className="text-3xl font-black text-orange-200 dark:text-orange-900/50 group-hover:text-orange-300 dark:group-hover:text-orange-700 transition-colors">
                    {w.n}
                  </span>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                      {w.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {w.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div>
            <SectionBadge title="Industries" className="mb-4" />
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mt-3 mb-10">
              Industries We{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Serve
              </span>
            </h2>
            <div className="flex flex-wrap gap-3">
              {dgmtIndustries.map((ind, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-orange-300/40 dark:border-orange-700/30 text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-default"
                >
                  <FaGlobe className="text-orange-400 text-xs" />
                  {ind}
                </motion.span>
              ))}
            </div>
            <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-amber-500/5 border border-orange-400/20">
              <FaChartLine className="text-orange-500 text-3xl mb-4" />
              <h4 className="font-bold text-gray-900 dark:text-white text-lg mb-2">
                Ready to grow?
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">
                Get a free digital marketing audit and discover your biggest
                growth opportunities.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-full text-sm hover:shadow-lg hover:shadow-orange-500/30 transition-all"
              >
                Get Free Audit <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-orange-50/50 dark:bg-orange-900/5">
        <div className="px-6">
          <div className="text-center mb-12">
            <SectionBadge title="FAQ" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
             Common{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-3">
            {DMfaqs.map((faq, i) => (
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
            Ready to{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              Dominate
            </span>{" "}
            Your Market?
          </h2>
          <p className="text-orange-200/70 max-w-2xl mx-auto mb-10 text-lg">
            Let&apos;s build a marketing engine that consistently drives
            pipeline and grows your revenue.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-orange-500/30 transition-all text-lg"
            >
              Start Your Project <FaRocket className="text-sm" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-orange-500/40 text-orange-300 font-bold rounded-full hover:border-orange-500 transition-all text-lg"
            >
              View Results <FaArrowRight className="text-sm" />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
