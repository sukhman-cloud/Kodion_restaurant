"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import Link from "next/link";
import {
  FaLanguage,
  FaCheckCircle,
  FaArrowRight,
  FaChevronDown,
} from "react-icons/fa";

import {
  NLPIndustries,
  NLPcapabilities,
  NLPfaqs,
  NLPmodelComparison,
  NLPpipelineStages,
  NLPprocessSteps,
} from "@/app/data/services";
import SectionBadge from "@/app/components/SectionBadge";

export default function NLPContent() {
  const [activeCapability, setActiveCapability] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const cap = NLPcapabilities[activeCapability];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Natural Language Processing (NLP) Services",
    description:
      "Custom NLP services — sentiment analysis, entity recognition, chatbots & translation. 50+ languages, 94%+ accuracy.",
    provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
    serviceType: "NLP Development",
    areaServed: "Worldwide",
    url: "https://www.kodionsoftwares.com/services/nlp",
  };

  // FAQPage schema generated from the same NLPfaqs array rendered below, so the
  // structured data always mirrors the visible FAQ accordion (Rich Results safe).
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: NLPfaqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        subtitle="AI & CLOUD"
        title="Natural Language Processing (NLP) Services"
        description="Teach your applications to read, understand, and generate human language. From intelligent document processing to real-time multilingual support — we unlock the value buried in your text data."
      />

      {/* Stats Strip */}
      <section className="py-0 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
            {[
              { value: "20+", label: "Languages Supported" },
              { value: "15+", label: "NLP Models Shipped" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "94%+", label: "Benchmark Accuracy" },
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

      {/* Intro + Pipeline Visual */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SectionBadge title="What is NLP?" />
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3 mb-6 leading-tight">
                AI that reads,{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  understands
                </span>{" "}
                & speaks
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-5 text-lg">
                Natural Language Processing bridges human communication and
                machine intelligence. It enables computers to extract meaning
                from text, detect emotion, translate languages, and generate
                human-quality content — at any scale.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                With 80% of enterprise data locked in unstructured text —
                emails, contracts, reviews, tickets — NLP is the key to
                automating workflows and extracting intelligence that was
                previously invisible.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Text Understanding",
                  "Information Extraction",
                  "Language Generation",
                  "Conversational AI",
                ].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-orange-500/10 border border-orange-400/30 text-orange-600 dark:text-orange-400"
                  >
                    <FaCheckCircle className="text-[10px]" />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Pipeline Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-bold text-orange-500 tracking-widest uppercase mb-4">
                NLP Processing Pipeline
              </p>
              <div className="space-y-2">
                {NLPpipelineStages.map((stage, i) => (
                  <motion.div
                    key={stage.label}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 }}
                    viewport={{ once: true }}
                  >
                    <div
                      className={`rounded-xl px-5 py-4 ${stage.color} border border-orange-500/20`}
                    >
                      <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-1">
                        {stage.label}
                      </p>
                      <p className="font-mono text-sm text-orange-100">
                        {stage.example}
                      </p>
                    </div>
                    {stage.arrow && (
                      <div className="flex justify-center my-1">
                        <div className="w-px h-4 bg-gradient-to-b from-orange-500 to-amber-400" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capability Selector */}
      <section className="py-16 bg-gray-50 dark:bg-[#0d0d0d]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Core Capabilities" />
            <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-3 mb-4">
              NLP{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Click any service to explore what&apos;s possible
            </p>
          </motion.div>

          {/* Tab buttons — all orange */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {NLPcapabilities.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.button
                  key={c.id}
                  whileHover={{ y: -2 }}
                  onClick={() => setActiveCapability(i)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${
                    activeCapability === i
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/30"
                      : "border-orange-300/40 text-gray-600 dark:text-gray-400 hover:border-orange-500/60 hover:text-orange-500 bg-white dark:bg-[#111]"
                  }`}
                >
                  <Icon
                    className={`text-sm ${activeCapability === i ? "text-white" : "text-orange-500"}`}
                  />
                  {c.title}
                </motion.button>
              );
            })}
          </div>

          {/* Detail panel — no card feeling, just a structured layout */}
          <AnimatePresence mode="wait">
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-400 rounded-full mb-8" />
              <div className="grid md:grid-cols-3 gap-10">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      {(() => {
                        const Icon = cap.icon;
                        return <Icon className="text-white text-xl" />;
                      })()}
                    </div>
                    <div>
                      <p className="text-xs text-orange-500 font-semibold uppercase tracking-wider">
                        {cap.tagline}
                      </p>
                      <h3 className="text-2xl font-black text-gray-900 dark:text-white">
                        {cap.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 text-base">
                    {cap.desc}
                  </p>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                      Models & Tools
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cap.models.map((m) => (
                        <span
                          key={m}
                          className="px-3 py-1.5 rounded-full text-sm font-semibold border border-orange-400/30 bg-orange-500/10 text-orange-700 dark:text-orange-300"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                    Use Cases
                  </p>
                  <div className="divide-y divide-orange-100 dark:divide-orange-900/30 mb-6">
                    {cap.useCases.map((uc) => (
                      <div key={uc} className="flex items-center gap-2 py-2.5">
                        <FaCheckCircle className="text-orange-500 flex-shrink-0 text-sm" />
                        <span className="text-gray-800 dark:text-gray-200 text-sm">
                          {uc}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl p-5 text-white text-center">
                    <p className="text-xs font-bold opacity-80 mb-1">
                      {cap.metric.label}
                    </p>
                    <p className="text-3xl font-black">{cap.metric.value}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Model Comparison Table */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Foundation Models" />
            <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-3 mb-4">
              Choosing the Right{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Model
              </span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg max-w-3xl mx-auto">
              We pick the optimal foundation model based on your task, data,
              latency, and budget
            </p>
          </motion.div>

          {/* ── Desktop Table (lg+) — unchanged ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="hidden lg:block overflow-x-auto rounded-2xl border border-orange-200 dark:border-orange-900/40 shadow-xl"
          >
            <table className="w-full">
              <thead>
                <tr className="bg-orange-50 dark:bg-orange-900/10">
                  <th className="text-left px-6 py-5 text-sm font-bold text-gray-500 w-1/5">
                    Feature
                  </th>
                  {[
                    { name: "BERT", badge: "Classification" },
                    { name: "GPT-4", badge: "Generation" },
                    { name: "T5", badge: "Seq2Seq" },
                    { name: "Llama 3", badge: "Open Source" },
                  ].map((model) => (
                    <th
                      key={model.name}
                      className="px-6 py-5 text-center w-1/5"
                    >
                      <p className="text-lg font-black text-orange-500">
                        {model.name}
                      </p>
                      <span className="text-xs text-gray-400 font-medium">
                        {model.badge}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {NLPmodelComparison.map((row, i) => (
                  <motion.tr
                    key={row.feature}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    viewport={{ once: true }}
                    className={`border-t border-orange-100 dark:border-orange-900/20 ${
                      i % 2 === 0
                        ? "bg-white dark:bg-[#0a0a0a]"
                        : "bg-orange-50/30 dark:bg-orange-900/5"
                    }`}
                  >
                    <td className="px-6 py-4 text-sm font-bold text-gray-700 dark:text-gray-300">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-center text-sm">
                      <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 font-medium">
                        {row.bert}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                      {row.gpt4}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                      {row.t5}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                      {row.llama}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* ── Mobile Cards (< lg) ── */}
          <div className="lg:hidden space-y-4">
            {[
              {
                name: "BERT",
                badge: "Classification",
                key: "bert" as const,
                highlight: true,
              },
              {
                name: "GPT-4",
                badge: "Generation",
                key: "gpt4" as const,
                highlight: false,
              },
              {
                name: "T5",
                badge: "Seq2Seq",
                key: "t5" as const,
                highlight: false,
              },
              {
                name: "Llama 3",
                badge: "Open Source",
                key: "llama" as const,
                highlight: false,
              },
            ].map((model, mi) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: mi * 0.08 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-orange-200 dark:border-orange-900/40 shadow-md overflow-hidden"
              >
                {/* Card header */}
                <div className="flex items-center justify-between px-5 py-4 bg-orange-50 dark:bg-orange-900/10">
                  <div>
                    <p className="text-lg font-black text-orange-500">
                      {model.name}
                    </p>
                    <span className="text-xs text-gray-400 font-medium">
                      {model.badge}
                    </span>
                  </div>
                  {model.highlight && (
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-orange-500 text-white">
                      Popular
                    </span>
                  )}
                </div>

                {/* Feature rows */}
                <div className="divide-y divide-orange-100 dark:divide-orange-900/20">
                  {NLPmodelComparison.map((row, i) => (
                    <div
                      key={row.feature}
                      className={`flex items-center justify-between px-5 py-3 ${
                        i % 2 === 0
                          ? "bg-white dark:bg-[#0a0a0a]"
                          : "bg-orange-50/30 dark:bg-orange-900/5"
                      }`}
                    >
                      <span className="text-xs font-bold text-gray-600 dark:text-gray-300 w-2/5">
                        {row.feature}
                      </span>
                      {model.highlight ? (
                        <span className="text-xs px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 font-medium text-right">
                          {row[model.key]}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-500 dark:text-gray-400 text-right w-3/5">
                          {row[model.key]}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-400 mt-5">
            Not sure which model fits your use case?{" "}
            <Link
              href="/contact"
              className="text-orange-500 hover:underline font-semibold"
            >
              Let&apos;s talk
            </Link>{" "}
            — we&apos;ll guide you to the right architecture.
          </p>
        </div>
      </section>

      {/* Industries — rows, no cards */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d0d0d]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionBadge title="We Serve" />

            <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-4 mb-3">
              Industries We{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Serve
              </span>
            </h2>
          </motion.div>
          <div className="divide-y divide-orange-100 dark:divide-orange-900/30 flex flex-col gap-4 px-4">
            {NLPIndustries.map((ind, i) => (
              <Link href={ind.href} key={ind.title}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-6 py-6 group border-2 border-orange-300/40 hover:border-orange-500/60 hover:bg-orange-50/50 dark:hover:bg-orange-900/5 px-4 -mx-4 rounded-2xl transition-colors cursor-pointer"
                >
                  <span className="text-4xl">{ind.emoji}</span>

                  <div className="flex-1">
                    <h3 className="font-black text-gray-900 dark:text-white text-lg group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      {ind.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                      {ind.use}
                    </p>
                  </div>

                  <FaArrowRight className="text-orange-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" />
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process — dark amber timeline */}
      <section className="py-16 bg-[#1a0800]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="Process" />

            <h2 className="text-5xl font-black text-white mt-4 mb-4">
              Our NLP <span className="text-orange-400">Process</span>
            </h2>
            <p className="text-orange-200/60 text-lg">
              From raw text to production-grade inference
            </p>
          </motion.div>
          <div className="relative">
            <div className="absolute left-5 md:left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-400 to-orange-300/20 hidden md:block" />
            <div className="space-y-0">
              {NLPprocessSteps.map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.12 }}
                  viewport={{ once: true }}
                  className="flex gap-6 pb-8 last:pb-0 group"
                >
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-sm shadow-xl group-hover:scale-110 transition-transform">
                      {step.n}
                    </div>
                  </div>
                  <div className="flex-1 pb-4 border-b border-white/10 last:border-0">
                    <h3 className="text-lg font-black text-white mb-2 group-hover:text-orange-300 transition-colors">
                      {step.t}
                    </h3>
                    <p className="text-orange-100/60 leading-relaxed text-sm">
                      {step.d}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Model Ecosystem Chips */}
      <section className="py-20 bg-white dark:bg-[#0a0a0a]">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <SectionBadge title="We Use" />
            <h2 className="text-4xl md:text-5xl font-black dark:text-white mt-3 mb-10">Tools & Technologies <span className="text-orange-400">We Use</span></h2>

            <div className="flex flex-wrap gap-2.5 justify-center">
              {[
                "BERT",
                "RoBERTa",
                "GPT-4o",
                "Llama 3",
                "Mistral 7B",
                "mBERT",
                "XLM-RoBERTa",
                "T5 / mT5",
                "DistilBERT",
                "BART",
                "LangChain",
                "LlamaIndex",
                "spaCy",
                "Hugging Face",
                "ONNX Runtime",
                "vLLM",
              ].map((chip) => (
                <motion.span
                  key={chip}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="px-4 py-2 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 text-sm font-semibold border border-orange-200 dark:border-orange-800 cursor-default"
                >
                  {chip}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50 dark:bg-[#0d0d0d]">
        <div className="mx-auto px-4 lg:px-8 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="FAQ" />

            <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-4 mb-4">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </motion.div>
          <div className="space-y-2">
            {NLPfaqs.map((faq, i) => (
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
            <div className="flex flex-col items-center justify-center mb-4">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-2xl shadow-orange-500/40 mb-8"
              >
                <FaLanguage className="text-white text-4xl" />
              </motion.div>
              <SectionBadge title="Get Started" className="mb-3" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Unlock Your{" "}
              <span className="text-orange-400">Text Data?</span>
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              Transform unstructured text into structured intelligence.
              Let&apos;s build NLP tailored to your language, domain, and scale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-black text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300 group text-base"
              >
                Start NLP Project{" "}
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services/ai-development"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition-all duration-300 text-base"
              >
                All AI Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
