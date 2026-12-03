"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import Link from "next/link";

import {
  cvTasks,
  cvBenchmarks,
  cvFaqs,
  cvIndustries,
} from "@/app/data/services";

import {
  FaEye,  FaCheckCircle, FaArrowRight, FaChevronDown,
} from 'react-icons/fa';
import SectionBadge from '@/app/components/SectionBadge';



export default function CVContent() {
  const [activeTask, setActiveTask] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const task = cvTasks[activeTask];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Computer Vision Services",
    description:
      "Custom computer vision services — object detection, image segmentation, OCR & anomaly detection. 99.1% accuracy, real-time inference.",
    provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
    serviceType: "Computer Vision Development",
    areaServed: "Worldwide",
    url: "https://www.kodionsoftwares.com/services/computer-vision",
  };

  // FAQPage schema generated from the same cvFaqs array rendered below, so the
  // structured data always mirrors the visible FAQ accordion (Rich Results safe).
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cvFaqs.map((faq) => ({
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
        title="Computer Vision Services"
        description="Give your applications the power to see, understand, and act on the visual world. From real-time defect detection to autonomous navigation — we build vision systems that operate at industrial scale and speed."
      />

      {/* Stats Strip */}
      <section className="py-0 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
            {[
              { value: "15+", label: "Vision Models Deployed" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "99.1%", label: "Detection Accuracy" },
              { value: "<50ms", label: "Real-Time Inference" },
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

      {/* Intro + Live Detection Visual */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <SectionBadge title="What is Computer Vision?" />
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3 mb-6 leading-tight">
                AI that sees the world{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  1000× faster
                </span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-5 text-lg">
                Computer vision trains machines to interpret visual information
                — images, video, and real-time camera feeds — with superhuman
                consistency. Where a human inspector tires after hours, a CV
                system runs 24/7 at millisecond speed without a single missed
                frame.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                From a single smart camera to a distributed network of thousands
                — we design vision architectures that scale to your environment,
                your throughput, and your accuracy requirements.
              </p>
              <div className="space-y-2.5">
                {[
                  "Processes images 1,000× faster than human inspection",
                  "Runs 24/7 without fatigue or inconsistency",
                  "Scales from 1 camera to thousands simultaneously",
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

            {/* Animated Detection Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl bg-gray-950 border border-orange-500/30 overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    </div>
                    <span className="text-xs text-gray-400 font-mono ml-1">
                      CAMERA_01 · 1080p · 60fps
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                    <span className="text-xs text-orange-400 font-bold">
                      LIVE
                    </span>
                  </div>
                </div>
                <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-[#1a0800]">
                  {/* Scan line */}
                  <motion.div
                    animate={{ y: ["0%", "100%", "0%"] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-70 z-10"
                  />

                  {/* Main detection box */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-36 h-44 border-2 border-orange-400 rounded relative"
                      >
                        <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-orange-400" />
                        <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-orange-400" />
                        <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-orange-400" />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-orange-400" />
                        <div className="absolute -top-7 left-0 bg-orange-500 text-white text-xs px-2 py-0.5 rounded font-mono whitespace-nowrap font-bold">
                          person · 99.2%
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  <motion.div
                    animate={{ x: [0, 6, 0], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                    className="absolute top-6 right-8 w-20 h-14 border-2 border-amber-400 rounded"
                  >
                    <div className="absolute -top-6 left-0 bg-amber-500 text-white text-xs px-1.5 py-0.5 rounded font-mono whitespace-nowrap font-bold">
                      car · 97.1%
                    </div>
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, 4, 0], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2.8, repeat: Infinity, delay: 1 }}
                    className="absolute bottom-10 left-8 w-16 h-12 border-2 border-orange-300 rounded"
                  >
                    <div className="absolute -top-6 left-0 bg-orange-400 text-white text-xs px-1.5 py-0.5 rounded font-mono whitespace-nowrap font-bold">
                      bag · 91.8%
                    </div>
                  </motion.div>
                </div>
                <div className="px-4 py-3 bg-gray-900 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-orange-400">3 objects detected</span>
                  <span className="text-gray-400">YOLOv9 · 8.3ms · GPU</span>
                  <span className="text-amber-400">↑ 118 FPS</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CV Task Selector — all orange */}
      <section className="py-16 bg-gray-50 dark:bg-[#0d0d0d]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-14">
            <SectionBadge title="Core Tasks" />
            <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-3 mb-4">
              Vision{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Capabilities
              </span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Select a task to see models, metrics, and applications
            </p>
          </motion.div>

          {/* Task Tabs — all orange */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {cvTasks.map((t, i) => {
              const Icon = t.icon;
              return (
                <motion.button
                  key={t.id}
                  whileHover={{ y: -2 }}
                  onClick={() => setActiveTask(i)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${
                    activeTask === i
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/30"
                      : "border-orange-300/40 text-gray-600 dark:text-gray-400 hover:border-orange-500/60 hover:text-orange-500 bg-white dark:bg-[#111]"
                  }`}
                >
                  <Icon className="text-sm" />
                  {t.label}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-400 rounded-full mb-8" />
              <div className="grid md:grid-cols-3 gap-10">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      {(() => {
                        const Icon = task.icon;
                        return <Icon className="text-white text-xl" />;
                      })()}
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white">
                      {task.label}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    {task.desc}
                  </p>
                  <div className="mb-5">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                      Key Features
                    </p>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                      {task.features.map((f) => (
                        <div key={f} className="flex items-center gap-2">
                          <FaCheckCircle className="text-orange-500 text-sm flex-shrink-0" />
                          <span className="text-gray-800 dark:text-gray-200 text-sm">
                            {f}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                      Models We Use
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {task.models.map((m) => (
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

                {/* Metrics — bar style */}
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-5">
                    Performance Metrics
                  </p>
                  <div className="space-y-6">
                    {task.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                            {metric.label}
                          </span>
                          <span className="text-sm font-black text-orange-500">
                            {metric.value}%
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{
                              width: `${Math.min(metric.value, 100)}%`,
                            }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Industry Selector — all orange */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-14">
            <SectionBadge title="Industry Applications" />
            <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-3 mb-4">
              Vision for Every{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Industry
              </span>
            </h2>
          </motion.div>

          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {cvIndustries.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <motion.button
                  key={ind.title}
                  whileHover={{ y: -2 }}
                  onClick={() => setActiveIndustry(i)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${
                    activeIndustry === i
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/30"
                      : "border-orange-300/40 text-gray-600 dark:text-gray-400 hover:border-orange-500/60 hover:text-orange-500 bg-white dark:bg-[#111]"
                  }`}
                >
                  <Icon className="text-sm" />
                  {ind.title}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-400 rounded-full mb-8" />
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg">
                      {(() => {
                        const Icon = cvIndustries[activeIndustry].icon;
                        return <Icon className="text-white text-2xl" />;
                      })()}
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-gray-900 dark:text-white">
                        {cvIndustries[activeIndustry].title}
                      </h3>
                      <span className="inline-flex items-center gap-2 mt-1 px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500">
                        {cvIndustries[activeIndustry].metric}
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                    Key Applications
                  </p>
                  <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
                    {cvIndustries[activeIndustry].applications.map((app) => (
                      <div key={app} className="flex items-center gap-3 py-2.5">
                        <FaCheckCircle className="text-orange-500 flex-shrink-0 text-sm" />
                        <span className="text-gray-800 dark:text-gray-200 font-medium text-sm">
                          {app}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Benchmark Bars — no card wrapper, just bars */}
      <section className="py-16 bg-[#1a0800]">
        <div className="mx-auto px-4 lg:px-8 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-14">
            <SectionBadge title="State-of-the-Art Results" />
            <h2 className="text-5xl font-black text-white mt-3 mb-4">
              Model <span className="text-orange-400">Benchmarks</span>
            </h2>
            <p className="text-orange-200/60 text-lg">
              Industry-standard benchmark scores for models we deploy in
              production
            </p>
          </motion.div>
          <div className="space-y-8">
            {cvBenchmarks.map((bench, i) => (
              <motion.div
                key={bench.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <p className="font-black text-white text-sm">
                      {bench.name}
                    </p>
                    <p className="text-xs text-orange-300/60 font-medium mt-0.5">
                      {bench.label}
                    </p>
                  </div>
                  <span className="text-2xl font-black text-orange-400">
                    {bench.score}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${bench.score}%` }}
                    transition={{
                      duration: 1,
                      delay: i * 0.1,
                      ease: "easeOut",
                    }}
                    viewport={{ once: true }}
                    className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Chips */}
      <section className="py-20 bg-[#232f3e]">
        <div className="mx-auto px-4 lg:px-8 max-w-5xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
            <SectionBadge title="Tech Stack" />
            <h2 className="text-4xl font-black text-white mt-3 mb-10">Tools We Use in <span className="text-orange-400">Production</span></h2>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "OpenCV",
                "YOLOv9",
                "TensorFlow",
                "PyTorch",
                "CUDA",
                "TensorRT",
                "ONNX Runtime",
                "Roboflow",
                "LabelStudio",
                "NVIDIA Jetson",
                "MediaPipe",
                "Hugging Face",
                "Albumentations",
                "Weights & Biases",
              ].map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  className="px-4 py-2 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-300 text-sm font-semibold hover:bg-orange-500/20 hover:border-orange-500/40 transition-all cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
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
            {cvFaqs.map((faq, i) => (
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
        <div className="mx-auto px-4 lg:px-8 text-center max-w-3xl">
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
              <FaEye className="text-white text-4xl" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Build Your{" "}
              <span className="text-orange-400">Vision System?</span>
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              From prototype to production — our computer vision team builds
              systems that see, understand, and act on the visual world with
              industrial precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-black text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300 group text-base"
              >
                Start Vision Project{" "}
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
