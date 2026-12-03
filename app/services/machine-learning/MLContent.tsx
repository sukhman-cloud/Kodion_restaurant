"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import Link from "next/link";
import {
  FaBrain,
  FaDatabase,
  FaCogs,
  FaCheckCircle,
  FaArrowRight,
  FaChevronDown,
  FaCode,
} from "react-icons/fa";
import { SiPython } from "react-icons/si";
import { mlParadigms, mlopsStages, techStack, industries, faqs } from '@/app/data/services';
import SectionBadge from '@/app/components/SectionBadge';
import { yearsSinceFounding } from "@/app/utils/companyAge";

export default function MLContent() {
  const [activeParadigm, setActiveParadigm] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const p = mlParadigms[activeParadigm];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Machine Learning Services",
    description:
      "Custom machine learning services — predictive models, MLOps pipelines & deep learning. Multiple ML models deployed, 96.8% accuracy.",
    provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
    serviceType: "Machine Learning Development",
    areaServed: "Worldwide",
    url: "https://www.kodionsoftwares.com/services/machine-learning",
  };

  // FAQPage schema generated from the same faqs array rendered below, so the
  // structured data always mirrors the visible FAQ accordion (Rich Results safe).
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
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
        title="Machine Learning Services"
        description="Build intelligent systems that learn from your data, predict outcomes, and improve autonomously. From classical algorithms to deep neural networks — we turn raw data into decisions that drive your business forward."
      />

      {/* Stats Strip */}
      <section className="py-0 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
            {[
              { value: "15+", label: "ML Models Deployed" },
              { value: "96.8%", label: "Average Accuracy" },
              { value: `${yearsSinceFounding}+`, label: "Years Experience" },
              { value: "98%", label: "Client Satisfaction" },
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

      {/* Intro + Code Block */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <SectionBadge title="What is Machine Learning?" />
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3 mb-6 leading-tight">
                Software that gets{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  smarter over time
                </span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-5 text-lg">
                Unlike traditional programming where you write explicit rules,
                machine learning systems discover patterns in data and build
                their own rules — then improve as more data flows in.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                The result: software that predicts customer churn before it
                happens, detects fraud in milliseconds, and personalizes
                experiences for millions of users simultaneously — all without a
                single hand-written rule.
              </p>
              <div className="space-y-3">
                {[
                  "Self-improving — accuracy increases with more data",
                  "Scalable — runs millions of predictions per second",
                  "Adaptable — retrains automatically when patterns shift",
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-3">
                    <FaCheckCircle className="text-orange-500 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                      {pt}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-orange-500/20">
                <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-600 to-amber-500">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-white/40" />
                    <div className="w-3 h-3 rounded-full bg-white/40" />
                    <div className="w-3 h-3 rounded-full bg-white/40" />
                  </div>
                  <span className="text-xs text-white/90 ml-2 font-mono">
                    train_model.py
                  </span>
                  <SiPython className="text-white ml-auto opacity-80" />
                </div>
                <div className="bg-[#0d1117] p-6 font-mono text-sm leading-7">
                  <p>
                    <span className="text-blue-400">import</span>
                    <span className="text-gray-300"> pandas </span>
                    <span className="text-blue-400">as</span>
                    <span className="text-gray-300"> pd</span>
                  </p>
                  <p>
                    <span className="text-blue-400">from</span>
                    <span className="text-gray-300"> sklearn.ensemble </span>
                    <span className="text-blue-400">import</span>
                    <span className="text-yellow-300">
                      {" "}
                      RandomForestClassifier
                    </span>
                  </p>
                  <p>
                    <span className="text-blue-400">from</span>
                    <span className="text-gray-300"> sklearn.metrics </span>
                    <span className="text-blue-400">import</span>
                    <span className="text-yellow-300">
                      {" "}
                      classification_report
                    </span>
                  </p>
                  <p className="mt-3">
                    <span className="text-green-400">
                      # Load & prepare your data
                    </span>
                  </p>
                  <p>
                    <span className="text-orange-300">df</span>
                    <span className="text-gray-300"> = pd.</span>
                    <span className="text-yellow-300">read_csv</span>
                    <span className="text-gray-300">(</span>
                    <span className="text-green-400">
                      &apos;customer_data.csv&apos;
                    </span>
                    <span className="text-gray-300">)</span>
                  </p>
                  <p className="mt-3">
                    <span className="text-green-400"># Train the model</span>
                  </p>
                  <p>
                    <span className="text-orange-300">model</span>
                    <span className="text-gray-300"> = </span>
                    <span className="text-yellow-300">
                      RandomForestClassifier
                    </span>
                    <span className="text-gray-300">(n_estimators=</span>
                    <span className="text-orange-400">200</span>
                    <span className="text-gray-300">)</span>
                  </p>
                  <p>
                    <span className="text-orange-300">model</span>
                    <span className="text-gray-300">.</span>
                    <span className="text-yellow-300">fit</span>
                    <span className="text-gray-300">(X_train, y_train)</span>
                  </p>
                  <p className="mt-3">
                    <span className="text-green-400"># Results</span>
                  </p>
                  <p>
                    <span className="text-yellow-300">print</span>
                    <span className="text-gray-300">(</span>
                    <span className="text-yellow-300">
                      classification_report
                    </span>
                    <span className="text-gray-300">(y_test, preds))</span>
                  </p>
                  <div className="mt-3 p-3 rounded bg-orange-900/20 border border-orange-700/30">
                    <p className="text-green-400">
                      # precision recall f1-score
                    </p>
                    <p className="text-gray-300">
                      # 0.97 0.96 <span className="text-orange-300">0.968</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ML Paradigms — Tab Switcher */}
      <section className="py-16 bg-gray-50 dark:bg-[#0d0d0d]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-14">
            <SectionBadge title="Learning Paradigms" />
            <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-3 mb-4">
              Every ML{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Approach
              </span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              We select the right ML paradigm for your data, goals, and
              constraints
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {mlParadigms.map((paradigm, i) => (
              <motion.button
                key={paradigm.label}
                whileHover={{ y: -2 }}
                onClick={() => setActiveParadigm(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${
                  activeParadigm === i
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/30"
                    : "border-orange-300/40 text-gray-600 dark:text-gray-400 hover:border-orange-500/60 hover:text-orange-500 bg-white dark:bg-[#111]"
                }`}
              >
                <span
                  className={`px-2 py-0.5 rounded-md text-xs ${activeParadigm === i ? "bg-white/20 text-white" : "bg-orange-500/10 text-orange-500"}`}
                >
                  {paradigm.badge}
                </span>
                {paradigm.label}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeParadigm}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.35 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              {/* Left — Info */}
              <div>
                <div className="mb-6">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/10 border border-orange-400/30 text-orange-600 dark:text-orange-400 mb-3">
                    {p.badge}
                  </span>
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                    {p.label} Learning
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                {/* Algorithm rows — no bordered box */}
                <div className="mb-6">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                    Common Algorithms
                  </p>
                  <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
                    {p.algorithms.map((algo) => (
                      <div
                        key={algo.name}
                        className="flex items-center justify-between py-3"
                      >
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white text-sm">
                            {algo.name}
                          </p>
                          <p className="text-xs text-gray-500">{algo.use}</p>
                        </div>
                        <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-orange-500/10 border border-orange-400/20 text-orange-600 dark:text-orange-400">
                          {algo.complexity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                    Real-World Use Cases
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.useCases.map((uc) => (
                      <span
                        key={uc}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300"
                      >
                        {uc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right — Code */}
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-orange-500/20 h-fit">
                <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-600 to-amber-500">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-white/40" />
                    <div className="w-3 h-3 rounded-full bg-white/40" />
                    <div className="w-3 h-3 rounded-full bg-white/40" />
                  </div>
                  <span className="text-xs text-white/90 ml-2 font-mono">
                    {p.label.toLowerCase()}_learning.py
                  </span>
                </div>
                <div className="bg-[#0d1117] p-6 font-mono text-sm leading-7 overflow-x-auto">
                  {p.code.split("\n").map((line, i) => (
                    <p
                      key={i}
                      className={
                        line.startsWith("#")
                          ? "text-green-400"
                          : line.includes("from ") || line.includes("import ")
                            ? "text-blue-400"
                            : line.includes("print") ||
                                line.includes("def ") ||
                                line.includes("class ")
                              ? "text-yellow-300"
                              : "text-gray-300"
                      }
                    >
                      {line || <>&nbsp;</>}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* MLOps Pipeline — numbered rows, no bento boxes */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-14 text-center">
            <SectionBadge title="End-to-End Pipeline" />
            <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-3 mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                MLOps
              </span>{" "}
              Stack
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              From raw data to production — every stage automated and monitored
            </p>
          </motion.div>

          <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
            {mlopsStages.map((stage, i) => {
              const Icon = stage.icon;
              return (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-6 py-7 group hover:bg-orange-50/50 dark:hover:bg-orange-900/5 px-4 -mx-4 rounded-2xl transition-colors"
                >
                  <span className="text-4xl font-black text-orange-200 dark:text-orange-900/60 tabular-nums w-10 flex-shrink-0 group-hover:text-orange-300 dark:group-hover:text-orange-800/80 transition-colors leading-none mt-1">
                    {stage.n}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform">
                    <Icon className="text-white text-base" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-black text-gray-900 dark:text-white text-lg mb-1.5">
                      {stage.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack — chips, no gradient cards */}
      <section className="py-20 bg-[#232f3e]">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
            <SectionBadge title="Tools & Technologies" />
            <h2 className="text-4xl font-black text-white mt-3 mb-10">Our ML <span className="text-orange-400">Tools & Technologies</span></h2>
            <div className="flex flex-wrap justify-center gap-4">
              {techStack.map((tech, i) => {
                const Icon = tech.icon;
                return (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.07 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -4 }}
                    className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/5 border border-orange-500/20 hover:bg-orange-500/10 hover:border-orange-500/40 transition-all cursor-default group"
                  >
                    <Icon className="text-2xl text-orange-400 group-hover:text-orange-300 transition-colors" />
                    <div className="text-left">
                      <p className="text-white font-bold text-sm leading-none">
                        {tech.name}
                      </p>
                      <p className="text-orange-400/60 text-xs mt-0.5">
                        {tech.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Industries — rows with accent, no bordered boxes */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SectionBadge title="Why Us" />

              <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-4 mb-8">
                Why Choose Our <span className="text-orange-400">ML Team?</span>
              </h2>
              <div className="space-y-0 divide-y divide-white/10">
                {[
                  "End-to-end MLOps pipeline setup",
                  "Explainable AI for regulatory compliance",
                  "GPU-accelerated training on cloud infrastructure",
                  "A/B testing framework for model comparison",
                  "Real-time and batch inference options",
                  "Model versioning and rollback capabilities",
                  "Automated retraining pipelines",
                  "Business metrics-aligned evaluation",
                ].map((b, i) => (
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

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-14"
            >
              <SectionBadge title="Industries We Serve" />

              <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-4 mb-4">
                Industries We{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  Transform
                </span>
              </h2>
              <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
              {industries.map((ind, i) => (
                <Link href={ind.href} key={ind.title}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-6 pt-6 group hover:bg-orange-50/50 dark:hover:bg-orange-900/5 px-4 -mx-4 rounded-2xl transition-colors cursor-pointer"
                  >
                    <span className="text-4xl">{ind.emoji}</span>

                    <div className="flex-1">
                      <h3 className="font-black text-gray-900 dark:text-white text-lg group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                        {ind.title}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                        {ind.desc}
                      </p>
                    </div>

                    <FaArrowRight className="text-orange-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </motion.div>
                </Link>
              ))}
            </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      

      {/* Why Us + Process — dark amber section */}
      <section className="py-16 bg-[#1a0800] dark:bg-[#0f0500]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-center">
              <SectionBadge title="Process" />
            <h2 className="text-5xl font-black text-white mt-5 mb-8">
              Our <span className="text-orange-400">Process</span>
            </h2>
            </div>
            <div className="space-y-0">
              {[
                {
                  n: "01",
                  icon: FaDatabase,
                  t: "Data Audit & EDA",
                  d: "Assess data quality, identify missing values, analyze distributions, and discover predictive signals.",
                },
                {
                  n: "02",
                  icon: FaCogs,
                  t: "Feature Engineering",
                  d: "Transform raw features into ML-ready signals. Select, encode, and scale variables for maximum model performance.",
                },
                {
                  n: "03",
                  icon: FaBrain,
                  t: "Model Training & Tuning",
                  d: "Train multiple algorithms with cross-validation and Bayesian hyperparameter optimization.",
                },
                {
                  n: "04",
                  icon: FaCode,
                  t: "API & Integration",
                  d: "Package your model as a production-grade REST API with authentication, rate limiting, and monitoring.",
                },
              ].map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-5 py-5 border-b border-white/10 last:border-0 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 font-black text-sm group-hover:bg-orange-500/30 transition-all">
                    {step.n}
                  </div>
                  <div>
                    <h3 className="text-white font-black mb-1 group-hover:text-orange-300 transition-colors">
                      {step.t}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {step.d}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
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

            <h2 className="text-5xl font-black text-gray-900 dark:text-white mb-4">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </motion.div>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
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
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-2xl shadow-orange-500/40 mb-8"
            >
              <FaBrain className="text-white text-4xl" />
            </motion.div>
            <SectionBadge title="Get Started" className="mb-3" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Build Your{" "}
              <span className="text-orange-400">ML Solution?</span>
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              From EDA to production deployment — our ML team delivers models
              that drive real, measurable business impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-black text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300 group text-base"
              >
                Start ML Project{" "}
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
