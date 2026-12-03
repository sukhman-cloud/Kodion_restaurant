"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import SectionBadge from "@/app/components/SectionBadge";
import Link from "next/link";
import {
  SocialcommunityManagement,
  SocialcontentCalendar,
  Socialprocess,
  Socialplatforms,
  Socialstats,
  typeColors,
} from "@/app/data/services";
import {
  FaCheckCircle,
  FaArrowRight,
  FaRocket,
  FaHeart,
  FaComment,
  FaShare,
} from "react-icons/fa";

export default function SocialMediaPage() {
  const [activePlatform, setActivePlatform] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "How many posts per week do you publish?",
      a: "Our standard package includes 5 posts/week across agreed platforms. Premium packages cover 7–10 posts per week including Stories/Reels. We always prioritize quality over quantity.",
    },
    {
      q: "Do you create the graphics and videos too?",
      a: "Yes — content creation (design, copywriting, and basic video editing) is included. For complex video production, we discuss scope separately. You always approve content before it goes live.",
    },
    {
      q: "Which platform should I focus on?",
      a: "Depends on your audience. B2B: LinkedIn. E-commerce/lifestyle: Instagram. Wide reach: Facebook. Education/tutorials: YouTube. We recommend the right mix during strategy and often manage 2–3 platforms together.",
    },
    {
      q: "How do you measure ROI from social media?",
      a: "We track reach, engagement rate, follower growth, website traffic from social, and (where applicable) lead conversions and DM inquiries. You get a monthly report with context, not just raw numbers.",
    },
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Social Media Marketing Services",
    description:
      "Full-service social media marketing — Instagram, LinkedIn, Facebook & YouTube. Content, community management & strategy.",
    provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
    serviceType: "Social Media Marketing",
    areaServed: "Worldwide",
    url: "https://www.kodionsoftwares.com/services/social-media",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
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
        subtitle="SOCIAL MEDIA MARKETING"
        title="Social Media Marketing"
        description="Platform-native content, community building, and data-driven strategies that grow your audience and turn followers into customers."
      />

      {/* Stats Strip */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-500 py-1">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
          {Socialstats.map((s, i) => (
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

      {/* Platform Tabs */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge title="Platforms" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            Social Media Platforms We{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Manage
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {Socialplatforms.map((p, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setActivePlatform(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${
                activePlatform === i
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/30"
                  : "border-orange-300/40 text-gray-600 dark:text-gray-400 hover:border-orange-500/60 hover:text-orange-500 bg-white dark:bg-[#111]"
              }`}
            >
              <p.icon className="text-base" />
              {p.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {Socialplatforms.map((p, i) =>
            activePlatform === i ? (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-400 rounded-full mb-10" />
                <div className="grid md:grid-cols-2 gap-12 items-start">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                        <p.icon className="text-white text-xl" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white">
                          {p.label}
                        </h3>
                        <span className="text-xs text-orange-500 font-semibold">
                          {p.audience}
                        </span>
                      </div>
                    </div>
                    <p className="text-orange-500 font-semibold text-sm mb-4">
                      {p.tagline}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                      {p.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {p.services.map((s, j) => (
                        <span
                          key={j}
                          className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800/30 px-3 py-1.5 rounded-full"
                        >
                          <FaCheckCircle className="text-orange-400 text-[10px]" />
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-md font-bold tracking-widest text-orange-500 uppercase block mb-4">
                      KPIs We Track
                    </span>
                    <div className="space-y-3 mb-8">
                      {p.kpis.map((kpi, j) => (
                        <div
                          key={j}
                          className="flex items-center gap-3 py-3 border-b border-orange-100 dark:border-orange-900/30 last:border-0"
                        >
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300 text-sm">
                            {kpi}
                          </span>
                        </div>
                      ))}
                    </div>
                    {/* Mock feed post */}
                    {/* <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-gray-800 p-4 shadow-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-500" />
                        <div>
                          <div className="font-bold text-gray-900 dark:text-white text-sm">
                            Your Brand
                          </div>
                          <div className="text-xs text-gray-400">2h ago</div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                        Crafted by Kodion — content that resonates with your
                        audience and drives real engagement 🚀
                      </div>
                      <div className="h-20 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-300/30 flex items-center justify-center">
                        <span className="text-orange-400 text-xs font-semibold">
                          Visual Content Here
                        </span>
                      </div>
                      <div className="flex items-center gap-5 mt-3 text-xs text-gray-500 dark:text-gray-500">
                        <span className="flex items-center gap-1">
                          <FaHeart className="text-orange-400" /> 1.2K
                        </span>
                        <span className="flex items-center gap-1">
                          <FaComment className="text-orange-400" /> 84
                        </span>
                        <span className="flex items-center gap-1">
                          <FaShare className="text-orange-400" /> 312
                        </span>
                      </div>
                    </div> */}
                  </div>
                </div>
              </motion.div>
            ) : null,
          )}
        </AnimatePresence>
      </section>

      {/* Content Calendar — dark section */}
      <section className="py-16 bg-[#1a0800]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="Content Planning" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Weekly Content{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Calendar
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {SocialcontentCalendar.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex flex-col gap-2"
              >
                <div className="text-center text-xs font-black text-orange-400 pb-2 border-b border-orange-900/40">
                  {item.day}
                </div>
                <div className="bg-white/5 rounded-xl p-3 hover:bg-orange-900/20 transition-colors border border-white/5 hover:border-orange-500/30">
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full block text-center mb-2 ${typeColors[item.type] ?? "bg-orange-500/20 text-orange-400"}`}
                  >
                    {item.type}
                  </span>
                  <div className="text-[11px] text-white/70 text-center leading-tight mb-1">
                    {item.label}
                  </div>
                  <div className="text-[10px] text-orange-400/60 text-center">
                    {item.platform}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Management */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge title="Community Management" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
            Social Media Community{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Management
            </span>
          </h2>
        </div>
        <div className="divide-y divide-orange-100 dark:divide-orange-900/30">
          {SocialcommunityManagement.map((cm, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-6 py-8 group hover:bg-orange-50/50 dark:hover:bg-orange-900/5 px-4 -mx-4 rounded-2xl transition-colors"
            >
              <span className="text-3xl font-black text-orange-200 dark:text-orange-900/50 w-12 shrink-0 pt-1 group-hover:text-orange-300 dark:group-hover:text-orange-700 transition-colors">
                {cm.n}
              </span>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {cm.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {cm.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 bg-[#232f3e]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="Our Process" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
              Our Social Media Marketing{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Process
              </span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-500 to-transparent hidden md:block" />
            {Socialprocess.map((p, i) => (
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
             Social Media{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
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
              Grow Your Audience?
            </span>
          </h2>
          <p className="text-orange-200/70 max-w-2xl mx-auto mb-10 text-lg">
            Get a free social media audit — we&apos;ll show you exactly
            what&apos;s missing and how to grow fast.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-orange-500/30 transition-all text-lg"
            >
              Get Free Social Audit <FaRocket className="text-sm" />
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
