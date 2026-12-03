"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import Link from "next/link";
import {
  AWSserviceCategories,
  AWSwellArchitectedPillars,
  AWSmigrationStrategies,
  AWScostBars,
  AWSfaqs,
} from "@/app/data/services";
import {
  FaServer, FaDatabase, FaShieldAlt, FaCheckCircle,
  FaArrowRight, FaChevronDown, FaTachometerAlt,
  FaChartLine, FaCogs, FaHandshake, FaHdd,
} from 'react-icons/fa';
import SectionBadge from '@/app/components/SectionBadge';


export default function AWSPage() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const cat = AWSserviceCategories[activeCategory];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AWS Consulting & Managed Services",
    description:
      "AWS consulting & managed services — certified architects, cloud migration, cost optimization & 99.9% uptime. 100+ AWS projects delivered.",
    provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
    serviceType: "AWS Cloud Services",
    areaServed: "Worldwide",
    url: "https://www.kodionsoftwares.com/services/aws",
  };

  // FAQPage schema generated from the same AWSfaqs array rendered below, so the
  // structured data always mirrors the visible FAQ accordion (Rich Results safe).
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: AWSfaqs.map((faq) => ({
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
        title="AWS Consulting & Managed Services"
        description="Unlock the full power of AWS — the world's most comprehensive cloud platform. Our certified architects design, migrate, and optimize infrastructure for scalability, security, and cost efficiency."
      />

      {/* Stats Strip */}
      <section className="py-0 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
            {[
              { value: "12+", label: "AWS Certified Architects" },
              { value: "100+", label: "AWS Projects Delivered" },
              { value: "40%", label: "Avg Cost Reduction" },
              { value: "99.9%", label: "Uptime SLA Achieved" },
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

      {/* Intro + AWS Console Mockup */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <SectionBadge title="Why Amazon Web Services?" />
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3 mb-6 leading-tight">
                The world&apos;s{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  most adopted cloud
                </span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-5 text-lg">
                AWS holds 33% of global cloud market share and offers over 200
                fully featured services — more than any other provider. From
                early-stage startups to Fortune 100 enterprises, AWS powers the
                infrastructure behind the world&apos;s most critical
                applications.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                Our AWS-certified architects design solutions aligned with the
                AWS Well-Architected Framework — secure, reliable, performant,
                cost-efficient, and operationally excellent from day one.
              </p>
              {/* Cert tags — no box, just pill badges */}
              <div className="flex flex-wrap gap-2">
                {[
                  "Solutions Architect Pro",
                  "Developer Associate",
                  "SysOps Administrator",
                  "ML Specialty",
                ].map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-400/30 text-orange-600 dark:text-orange-400"
                  >
                    <FaCheckCircle className="text-orange-500 text-[10px]" />
                    {cert}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* AWS Console Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-orange-500/20">
                {/* Window chrome */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#232f3e] border-b border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs text-gray-400 ml-2 font-mono flex-1 text-center">
                    AWS Management Console
                  </span>
                  <span className="text-orange-400 font-black text-xs tracking-wider">
                    AWS
                  </span>
                </div>
                {/* Service rows */}
                <div className="bg-[#1a2332] p-5 space-y-2">
                  {[
                    {
                      icon: FaServer,
                      name: "EC2 Instances",
                      status: "12 Running · us-east-1",
                      color: "text-orange-400",
                    },
                    {
                      icon: FaHdd,
                      name: "S3 Storage",
                      status: "8 Buckets · 2.4 TB total",
                      color: "text-amber-400",
                    },
                    {
                      icon: FaDatabase,
                      name: "RDS Databases",
                      status: "3 Active · Multi-AZ ✓",
                      color: "text-orange-300",
                    },
                    {
                      icon: FaDatabase,
                      name: "DynamoDB Tables",
                      status: "5 Tables · On-Demand",
                      color: "text-amber-300",
                    },
                    {
                      icon: FaTachometerAlt,
                      name: "CloudWatch",
                      status: "All alarms OK · 0 issues",
                      color: "text-orange-400",
                    },
                  ].map((svc) => {
                    const Icon = svc.icon;
                    return (
                      <motion.div
                        key={svc.name}
                        whileHover={{ x: 4 }}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-orange-500/10 border border-white/5 hover:border-orange-500/30 transition-all cursor-default group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                          <Icon className={`text-sm ${svc.color}`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm font-bold leading-none mb-0.5">
                            {svc.name}
                          </p>
                          <p className="text-gray-500 text-xs font-mono">
                            {svc.status}
                          </p>
                        </div>
                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      </motion.div>
                    );
                  })}
                </div>
                {/* Footer */}
                <div className="flex items-center justify-between px-5 py-3 bg-[#232f3e] border-t border-white/10">
                  <span className="text-gray-400 text-xs font-mono">
                    Monthly estimate
                  </span>
                  <span className="text-orange-400 font-black font-mono text-lg">
                    $1,247.80
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Navigator — Tabs + Row List */}
      <section className="py-16 bg-gray-50 dark:bg-[#0d0d0d]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-14">
            <SectionBadge title="200+ Services" />
            <h2 className="text-5xl font-black text-gray-900 dark:text-white mt-3 mb-4">
              AWS Service{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Navigator
              </span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Explore the AWS services we implement — click a category
            </p>
          </motion.div>

          {/* Tab buttons */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {AWSserviceCategories.map((c, i) => {
              const Icon = c.icon;
              const isActive = activeCategory === i;
              return (
                <motion.button
                  key={c.id}
                  whileHover={{ y: -2 }}
                  onClick={() => setActiveCategory(i)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${
                    isActive
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/30"
                      : "border-orange-300/40 text-gray-600 dark:text-gray-400 hover:border-orange-500/60 hover:text-orange-500 dark:hover:text-orange-400 bg-white dark:bg-[#111]"
                  }`}
                >
                  <Icon className="text-xs" />
                  {c.title}
                </motion.button>
              );
            })}
          </div>

          {/* Service row list — no cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="divide-y divide-orange-100 dark:divide-orange-900/30"
            >
              {cat.services.map((svc, i) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={svc.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-6 py-7 group hover:bg-orange-50/50 dark:hover:bg-orange-900/5 px-4 rounded-2xl transition-colors -mx-4"
                  >
                    {/* Number */}
                    <span className="text-4xl font-black text-orange-200 dark:text-orange-900/60 tabular-nums w-12 flex-shrink-0 group-hover:text-orange-300 dark:group-hover:text-orange-800/80 transition-colors leading-none mt-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* Icon */}
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform mt-0.5">
                      <Icon className="text-white text-lg" />
                    </div>
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1.5">
                        <h3 className="text-gray-900 dark:text-white font-black text-lg">
                          {svc.name}
                        </h3>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-orange-500/15 to-amber-500/15 border border-orange-400/30 text-orange-600 dark:text-orange-400">
                          {svc.tag}
                        </span>
                      </div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-2xl">
                        {svc.desc}
                      </p>
                    </div>
                    <FaArrowRight className="text-orange-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0 mt-2" />
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Well-Architected 5 Pillars — Dark AWS section */}
      <section className="py-16 bg-[#232f3e]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16 text-center">
            <SectionBadge title="AWS Best Practices" />
            <h2 className="text-5xl font-black text-white mt-3 mb-4">
              Built on <span className="text-orange-400">5 Pillars</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl">
              Every architecture we design is reviewed against the AWS
              Well-Architected Framework — the global gold standard for cloud
              excellence.
            </p>
          </motion.div>

          {/* Pillar rows — not cards, full-width with left orange border */}
          <div className="space-y-0">
  {AWSwellArchitectedPillars.map((pillar, i) => {
    const Icon = pillar.icon;
    return (
      <motion.div
        key={pillar.title}
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.1 }}
        viewport={{ once: true }}
        className="group relative border-b border-white/10 last:border-0 py-8 pl-8 hover:pl-10 transition-all duration-300
                   
                   before:absolute before:left-0 before:top-0 before:h-full before:w-[4px]
                   before:bg-orange-500/40 group-hover:before:bg-orange-500"
      >
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          
          {/* Left Section */}
          <div className="flex items-center gap-5 flex-shrink-0">
            <span className="text-6xl font-black text-orange-500/20 group-hover:text-orange-500/40 transition-colors tabular-nums leading-none">
              {pillar.num}
            </span>

            <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center group-hover:bg-orange-500/30 transition-colors">
              <Icon className="text-orange-400 text-xl" />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex-1">
            <h3 className="text-white font-black text-xl mb-2 group-hover:text-orange-300 transition-colors">
              {pillar.title}
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-2xl">
              {pillar.desc}
            </p>

            <div className="flex flex-wrap gap-2">
              {pillar.practices.map((p) => (
                <span
                  key={p}
                  className="inline-flex items-center gap-1.5 text-xs text-orange-300 font-medium"
                >
                  <FaCheckCircle className="text-orange-500 text-[10px] flex-shrink-0" />
                  {p}
                </span>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    );
  })}
</div>
        </div>
      </section>

      {/* Migration Timeline + Cost Bars */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-20">
            {/* Migration Timeline */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <SectionBadge title="AWS 6 Rs Framework" />
              <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-3 mb-10">
                Migration{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  Strategies
                </span>
              </h2>
              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-400 to-orange-300/20" />
                {AWSmigrationStrategies.map((strat, i) => (
                  <motion.div
                    key={strat.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    viewport={{ once: true }}
                    className="relative pl-14 pb-10 last:pb-0"
                  >
                    {/* Dot */}
                    <div className="absolute left-2.5 top-1 w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 border-4 border-white dark:border-[#0a0a0a] shadow-md z-10 flex items-center justify-center">
                      <span className="text-[7px] text-white font-black">
                        {strat.n}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-black text-gray-900 dark:text-white text-base">
                        {strat.name}
                      </h3>
                      <span className="text-xs font-bold text-orange-500 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 px-3 py-1 rounded-full">
                        {strat.time}
                      </span>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                      {strat.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Cost Optimization Bars */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <SectionBadge title="Proven Savings" />
              <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-3 mb-10">
                Cost{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  Optimization
                </span>
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-10">
                Our AWS Cost Optimization Audit finds 25–45% savings in existing
                accounts. We analyze Reserved Instance coverage, identify idle
                resources, and implement smart tiering from day one.
              </p>
              <div className="space-y-7">
                {AWScostBars.map((bar, i) => (
                  <motion.div
                    key={bar.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-gray-900 dark:text-white font-black text-sm">
                          {bar.name}
                        </span>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">
                          {bar.desc}
                        </p>
                      </div>
                      <span className="text-2xl font-black text-orange-500">
                        ↓{bar.saving}%
                      </span>
                    </div>
                    <div className="h-2.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.saving}%` }}
                        transition={{
                          duration: 1,
                          delay: i * 0.15,
                          ease: "easeOut",
                        }}
                        viewport={{ once: true }}
                        className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Process — dark strip, numbered list with connecting line */}
      <section className="py-16 bg-[#232f3e]">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="Our Process" className="mb-3" />
            <h2 className="text-5xl font-black text-white mb-4">
              Our AWS <span className="text-orange-400">Process</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Structured delivery aligned with AWS best practices and your
              business goals
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-0">
            {[
              {
                n: "01",
                icon: FaChartLine,
                t: "Assessment & TCO Analysis",
                d: "Audit current infrastructure, map dependencies, and build a migration roadmap with projected AWS cost savings vs. on-premise.",
              },
              {
                n: "02",
                icon: FaHandshake,
                t: "Well-Architected Design",
                d: "Design target architecture across all 5 pillars — security, reliability, performance, cost efficiency, and operational excellence.",
              },
              {
                n: "03",
                icon: FaCogs,
                t: "Infrastructure as Code",
                d: "Provision every resource via Terraform or AWS CDK — reproducible, version-controlled, peer-reviewed, and fully auditable.",
              },
              {
                n: "04",
                icon: FaServer,
                t: "Migration & Deployment",
                d: "Execute with minimal downtime using AWS Migration Hub, DMS, and blue/green deployment strategies to eliminate risk.",
              },
              {
                n: "05",
                icon: FaShieldAlt,
                t: "Security & Compliance",
                d: "Implement least-privilege IAM, VPC isolation, KMS encryption, WAF rules, and automated compliance frameworks (SOC 2, HIPAA).",
              },
              {
                n: "06",
                icon: FaTachometerAlt,
                t: "Monitoring & Optimization",
                d: "CloudWatch dashboards, cost anomaly alerts, and monthly right-sizing to continuously improve reliability and ROI.",
              },
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="flex gap-5 py-7 border-b border-white/10 last:border-0 group hover:border-orange-500/20 transition-colors"
                >
                  <div className="flex-shrink-0 flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center group-hover:bg-orange-500/30 group-hover:border-orange-500/60 transition-all">
                      <Icon className="text-orange-400 text-base group-hover:text-orange-300 transition-colors" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-orange-500/60 text-xs font-black font-mono">
                        {step.n}
                      </span>
                      <h3 className="text-white font-black group-hover:text-orange-200 transition-colors">
                        {step.t}
                      </h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {step.d}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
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
            <SectionBadge title="FAQ" className="mb-3" />
            <h2 className="text-5xl font-black text-gray-900 dark:text-white mb-4">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </motion.div>
          <div className="space-y-2">
            {AWSfaqs.map((faq, i) => (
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
      <section className="py-16 bg-gradient-to-br from-[#232f3e] via-[#1a2332] to-[#0d1117]">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Animated AWS logo text */}
            <div className="flex flex-col justify-center items-center mb-4">
              <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-2xl shadow-orange-500/40 mb-8"
            >
              <span className="text-white font-black text-3xl tracking-widest">
                AWS
              </span>
            </motion.div>
            <SectionBadge title="Get Started" className="mb-3" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Migrate or{" "}
              <span className="text-orange-400">Optimize on AWS?</span>
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              From AWS account setup to enterprise multi-account Landing Zones —
              our certified team builds infrastructure that scales with your
              ambition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-black text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300 group text-base"
              >
                Get Free AWS Assessment{" "}
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services/cloud-services"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition-all duration-300 text-base"
              >
                All Cloud Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
