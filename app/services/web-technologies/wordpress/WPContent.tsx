"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/app/components/page/PageHero";
import Link from "next/link";
import {
  FaWordpress,
  FaArrowRight,
  FaCheckCircle,
  FaShoppingCart,
  FaPuzzlePiece,
  FaCode,
  FaPaintBrush,
  FaShieldAlt,
  FaSearch,
  FaTachometerAlt,
  FaWpforms,
  FaTools,
  FaLanguage,
  FaDatabase,
  FaServer,
  FaGlobe,
  FaBuilding,
  FaGraduationCap,
  FaMedkit,
  FaNewspaper,
  FaCamera,
  FaChartBar,
} from 'react-icons/fa';
import { SiGraphql } from 'react-icons/si';
import Wordpress_Banner from '@/app/components/page/Wordpress_Banner';
import SectionBadge from '@/app/components/SectionBadge';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import FaqSection from '@/app/components/FaqSection';
import { wordpressFaqs } from '@/app/data/faqs';

export const WPservices = [
  {
    id: 0,
    label: "Custom Theme Dev",
    icon: FaPaintBrush,
    headline: "Pixel-perfect WordPress themes built from scratch",
    body: "We design and develop bespoke WordPress themes that express your brand identity — no page-builder drag-and-drop shortcuts. Every template is hand-coded for performance, accessibility, and SEO from day one.",
    points: [
      "Fully custom Figma-to-WordPress workflow",
      "Block-editor (Gutenberg) compatible",
      "Responsive across all screen sizes",
      "Child-theme architecture for safe updates",
      "Core Web Vitals optimized (LCP, CLS, FID)",
    ],
    accent: "from-pink-500 to-rose-500",
    bg: "bg-pink-50 dark:bg-pink-950/20",
    border: "border-pink-200 dark:border-pink-800",
  },
  {
    id: 1,
    label: "Plugin Development",
    icon: FaPuzzlePiece,
    headline: "Custom plugins that extend WordPress exactly as you need",
    body: "Off-the-shelf plugins rarely fit complex business logic. We build custom WordPress plugins — REST endpoints, admin dashboards, third-party integrations, or workflow automations — cleanly following WP coding standards.",
    points: [
      "OOP plugin architecture (PSR-4 namespacing)",
      "Custom post types, taxonomies & meta",
      "REST API endpoint development",
      "Third-party CRM / ERP integrations",
      "WooCommerce extension hooks",
    ],
    accent: "from-violet-500 to-purple-600",
    bg: "bg-violet-50 dark:bg-violet-950/20",
    border: "border-violet-200 dark:border-violet-800",
  },
  {
    id: 2,
    label: "WooCommerce Stores",
    icon: FaShoppingCart,
    headline: "End-to-end e-commerce on the world's most flexible platform",
    body: "From catalog setup to payment gateways and abandoned-cart recovery, we build WooCommerce stores that convert. We handle every layer — product architecture, checkout UX, shipping rules, and sales reporting.",
    points: [
      "Multi-currency & multi-language ready",
      "Payment gateways: Stripe, Razorpay, PayPal",
      "Inventory & warehouse management",
      "Subscriptions and recurring billing",
      "Conversion rate optimization (CRO)",
    ],
    accent: "from-orange-500 to-amber-500",
    bg: "bg-orange-50 dark:bg-orange-950/20",
    border: "border-orange-200 dark:border-orange-800",
  },
  {
    id: 3,
    label: "Headless WordPress",
    icon: FaCode,
    headline: "WordPress as a headless CMS powering any frontend",
    body: "Decouple your content layer from your presentation layer. Use WordPress as a powerful, editor-friendly CMS while serving your frontend via Next.js, Nuxt, or any framework — getting the best of both worlds.",
    points: [
      "WPGraphQL for typed data queries",
      "REST API rate-limiting & caching",
      "Incremental Static Regeneration (ISR) ready",
      "Multi-channel delivery (web, mobile, kiosk)",
      "ACF Pro + Flexible Content for structured data",
    ],
    accent: "from-cyan-500 to-teal-500",
    bg: "bg-cyan-50 dark:bg-cyan-950/20",
    border: "border-cyan-200 dark:border-cyan-800",
  },
];

export const WPplugins = [
  {
    name: "Yoast SEO",
    category: "SEO",
    icon: FaSearch,
    color:
      "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800",
  },
  {
    name: "Wordfence",
    category: "Security",
    icon: FaShieldAlt,
    color:
      "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800",
  },
  {
    name: "WP Rocket",
    category: "Performance",
    icon: FaTachometerAlt,
    color:
      "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
  },
  {
    name: "Gravity Forms",
    category: "Forms",
    icon: FaWpforms,
    color:
      "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800",
  },
  {
    name: "Elementor",
    category: "Page Builder",
    icon: FaTools,
    color:
      "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400 border-pink-200 dark:border-pink-800",
  },
  {
    name: "WPML",
    category: "Multilingual",
    icon: FaLanguage,
    color:
      "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800",
  },
  {
    name: "UpdraftPlus",
    category: "Backup",
    icon: FaDatabase,
    color:
      "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800",
  },
  {
    name: "WPGraphQL",
    category: "API / Headless",
    icon: SiGraphql,
    color:
      "bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-400 border-fuchsia-200 dark:border-fuchsia-800",
  },
];

export const WPbusinessTypes = [
  {
    icon: FaBuilding,
    label: "Corporate & Enterprise",
    desc: "Authority websites with CMS, multi-department pages, and HR portals.",
    size: "lg:col-span-2",
  },
  {
    icon: FaShoppingCart,
    label: "E-Commerce",
    desc: "WooCommerce stores from boutique shops to 10K+ SKU catalogs.",
    size: "",
  },
  {
    icon: FaNewspaper,
    label: "News & Media",
    desc: "High-traffic publishing with editorial workflows and ad management.",
    size: "",
  },
  {
    icon: FaGraduationCap,
    label: "Education & eLearning",
    desc: "Course platforms powered by LearnDash, LMS plugins, and quizzes.",
    size: "lg:col-span-2",
  },
  {
    icon: FaMedkit,
    label: "Healthcare",
    desc: "HIPAA-conscious patient portals, directories, and appointment booking.",
    size: "lg:col-span-2",
  },
  {
    icon: FaCamera,
    label: "Portfolios & Agencies",
    desc: "Visually rich galleries with smooth transitions and client dashboards.",
    size: "",
  },
];

export const WPdeployments = [
  {
    icon: FaServer,
    title: "Traditional Self-Hosted",
    subtitle: "Full control, any host",
    desc: "Deploy on any Linux server. Manage your own stack with Nginx/Apache, PHP, MySQL. Unlimited customization and data ownership.",
    tags: ["VPS", "Dedicated", "cPanel", "Plesk"],
    color: "border-t-4 border-t-primary-500",
  },
  {
    icon: FaGlobe,
    title: "Managed WordPress Hosting",
    subtitle: "Performance without ops overhead",
    desc: "WP Engine, Kinsta, or Flywheel handle server management, backups, and caching so your team focuses on building.",
    tags: ["WP Engine", "Kinsta", "Flywheel", "Cloudways"],
    color: "border-t-4 border-t-secondary-500",
  },
  {
    icon: SiGraphql,
    title: "Headless / Composable",
    subtitle: "WordPress CMS + any frontend",
    desc: "Content editors use the familiar WP dashboard. Developers query data via GraphQL or REST and render with Next.js, Astro, or SvelteKit.",
    tags: ["WPGraphQL", "Next.js", "REST API", "ISR"],
    color: "border-t-4 border-t-accent-500",
  },
  {
    icon: FaWordpress,
    title: "WordPress Multisite",
    subtitle: "One install, many sites",
    desc: "Run a network of sub-sites from a single WordPress installation — ideal for franchise brands, university faculties, or SaaS networks.",
    tags: ["Subdomain", "Subdirectory", "Mapped Domain"],
    color: "border-t-4 border-t-pink-500",
  },
];

export default function WordPressPage() {
  const [activeService, setActiveService] = useState(0);
  const active = WPservices[activeService];
  const ActiveIcon = active.icon;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "WordPress Development Services",
    description:
      "Custom WordPress development — themes, plugins, WooCommerce stores & headless CMS solutions. Optimized for speed, SEO & scale.",
    provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
    serviceType: "WordPress Development",
    areaServed: "Worldwide",
    url: "https://www.kodionsoftwares.com/services/web-technologies/wordpress",
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Wordpress_Banner />

      {/* ── H1 + Stats Band ── */}
      <section className="bg-gray-100 dark:bg-gray-900 py-16">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white">
            WordPress{" "}
            <span className="gradient-text">Development Services</span>
          </h1>
        </div>
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-300 dark:bg-gray-700 rounded-2xl overflow-hidden">
            {[
              {
                value: "43%",
                label: "of all websites globally",
                note: "Market share",
              },
              {
                value: "60M+",
                label: "active WordPress sites",
                note: "Live deployments",
              },
              {
                value: "59K+",
                label: "plugins in the repository",
                note: "Ecosystem size",
              },
              {
                value: "28%",
                label: "of top-1M sites use WP",
                note: "Enterprise reach",
              },
            ].map((s, i) => (
              <motion.div
                key={s.note}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-gray-100 dark:bg-gray-900 px-8 py-10 text-center"
              >
                <p className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-1">
                  {s.value}
                </p>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-snug">
                  {s.label}
                </p>
                <span className="mt-3 inline-block text-xs font-semibold px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 uppercase tracking-wider">
                  {s.note}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Side-Accordion ── */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="What We Build" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              WordPress Development{" "}
              <span className="gradient-text">Services We Offer</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-[280px_1fr] gap-6 items-start">
            {/* Left: Accordion Nav */}
            <div className="flex flex-row lg:flex-col gap-2">
              {WPservices.map((svc) => {
                const SvcIcon = svc.icon;
                const isActive = activeService === svc.id;
                return (
                  <motion.button
                    key={svc.id}
                    type="button"
                    onClick={() => setActiveService(svc.id)}
                    whileHover={{ x: 4 }}
                    className={`flex items-center gap-3 px-4 py-4 rounded-xl text-left w-full font-semibold text-sm transition-all duration-300 border ${
                      isActive
                        ? `bg-gradient-to-r ${svc.accent} text-white border-transparent shadow-md`
                        : "bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:border-primary-400"
                    }`}
                  >
                    <SvcIcon className="text-lg flex-shrink-0" />
                    <span className="hidden sm:inline lg:inline">
                      {svc.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Right: Detail Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className={`rounded-2xl border p-8 md:p-10 ${active.bg} ${active.border}`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-br ${active.accent} text-white`}
                  >
                    <ActiveIcon className="text-2xl" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {active.label}
                  </h3>
                </div>

                <p
                  className={`text-lg font-semibold mb-3 bg-gradient-to-r ${active.accent} bg-clip-text text-transparent`}
                >
                  {active.headline}
                </p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                  {active.body}
                </p>

                <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                  {active.points.map((pt, idx) => (
                    <motion.li
                      key={pt}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.07 }}
                      className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <FaCheckCircle className="text-primary-500 mt-0.5 flex-shrink-0" />
                      {pt}
                    </motion.li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r ${active.accent} hover:shadow-lg transition-all duration-300 group`}
                >
                  Discuss This Service
                  <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── Plugin Ecosystem Grid ── */}
      <section className="">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Tools & Technologies" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Plugins We Work With
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              We integrate and extend the best-in-class WordPress plugins — or
              build custom ones when the existing ecosystem falls short.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {WPplugins.map((plugin, i) => {
              const PluginIcon = plugin.icon;
              return (
                <motion.div
                  key={plugin.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className={`flex flex-col items-center gap-3 p-6 rounded-2xl border text-center transition-all ${plugin.color}`}
                >
                  <PluginIcon className="text-3xl" />
                  <p className="font-bold text-sm">{plugin.name}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 font-medium">
                    {plugin.category}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-8 text-gray-500 dark:text-gray-400 text-sm"
          >
            + Custom plugins built to your exact specification when
            off-the-shelf solutions don&apos;t fit.
          </motion.p>
        </div>
      </section>

      {/* ── Deployment Architectures ── */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="Architecture" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Four Ways to{" "}
              <span className="gradient-text">Deploy WordPress</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Not every project needs the same stack. We help you choose the
              right deployment model based on your scale, team, and content
              strategy.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {WPdeployments.map((dep, i) => {
              const DepIcon = dep.icon;
              return (
                <motion.div
                  key={dep.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className={`p-7 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200  shadow-sm hover:shadow-md transition-all ${dep.color}`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                      <DepIcon className="text-2xl text-gray-700 dark:text-gray-300" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {dep.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {dep.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-5">
                    {dep.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {dep.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Built for Every Business (Bento) ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Industries" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Built for <span className="gradient-text">Every Business</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WPbusinessTypes.map((biz, i) => {
              const BizIcon = biz.icon;
              return (
                <motion.div
                  key={biz.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className={`${biz.size} group relative overflow-hidden p-7 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-primary-400 dark:hover:border-primary-600 transition-all`}
                >
                  <div className="mb-4">
                    <BizIcon className="text-3xl text-primary-500" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {biz.label}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                    {biz.desc}
                  </p>
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-primary-500/10 to-transparent rounded-tl-3xl" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Why WordPress — Icon Grid ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Why WordPress" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Why WordPress Is the Right Choice for{" "}
              <span className="gradient-text">Your Business</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              In a world of JAMstack and no-code builders, WordPress remains the
              go-to platform for content-driven businesses — and for good
              reason.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: FaChartBar,
                title: "Market Leader",
                body: "43% market share means millions of developers, tutorials, and community answers at your fingertips.",
              },
              {
                icon: FaSearch,
                title: "SEO Ready",
                body: "Yoast, Rank Math, and structured data schemas give your content the best possible search visibility.",
              },
              {
                icon: FaTachometerAlt,
                title: "Blazing Fast",
                body: "With WP Rocket, Cloudflare, and optimized hosting, WordPress sites routinely score 95+ on PageSpeed.",
              },
              {
                icon: FaPuzzlePiece,
                title: "Endless Extensibility",
                body: "59,000+ plugins cover nearly every feature — and when they don't, we build the custom plugin you need.",
              },
              {
                icon: FaShieldAlt,
                title: "Hardened Security",
                body: "Proper server config, Wordfence, two-factor auth, and our hardening checklist keep your site secure.",
              },
              {
                icon: FaGlobe,
                title: "Content Team Friendly",
                body: "Non-technical editors can publish, update, and manage content without ever touching code.",
              },
            ].map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="flex gap-4 p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:border-primary-400 dark:hover:border-primary-500/50 transition-colors group shadow-sm"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-500/20 flex items-center justify-center group-hover:bg-primary-200 dark:group-hover:bg-primary-500/30 transition-colors">
                      <ItemIcon className="text-primary-700 dark:text-primary-300 text-lg" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-gray-900 dark:text-white font-semibold mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection faqs={wordpressFaqs} />

      <CTASection content={ctaContent['/services/web-technologies/wordpress']} />
    </main>
  );
}
