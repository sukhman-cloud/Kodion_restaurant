"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FaqSection from "@/app/components/FaqSection";
import { nextjsFaqs } from "@/app/data/faqs";
import {
  FaCheckCircle,
  FaRocket,
  FaCode,
  FaBolt,
  FaDatabase,
  FaShieldAlt,
  FaImage,
  FaSearch,
  FaServer,
  FaCloud,
  FaLayerGroup,
  FaClock,
  FaFolder,
  FaFile,
  FaGlobe,
} from "react-icons/fa";
import { SiNextdotjs, SiVercel, SiTypescript } from "react-icons/si";
import NextjsBanner from "@/app/components/page/NextjsBanner";
import SectionBadge from "@/app/components/SectionBadge";
import CTASection from "@/app/components/CTASection";
import { ctaContent } from "@/app/data/ctaData";

type RenderMode = "ssr" | "ssg" | "isr" | "csr";

export default function NextJsContent() {
  const [activeRender, setActiveRender] = useState<RenderMode>("ssr");

  const renderingModes: Record<
    RenderMode,
    {
      label: string;
      fullLabel: string;
      badge: string;
      icon: React.ComponentType<{ className?: string }>;
      accentColor: string;
      borderColor: string;
      badgeBg: string;
      tagline: string;
      description: string;
      usedFor: string[];
      perfLabel: string;
      code: string;
    }
  > = {
    ssr: {
      label: "SSR",
      fullLabel: "Server-Side Rendering",
      badge: "Dynamic",
      icon: FaServer,
      accentColor: "text-blue-400",
      borderColor: "border-blue-500",
      badgeBg: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
      tagline: "Fresh HTML generated on every request",
      description:
        "Each HTTP request triggers a new server render. The user always receives fully up-to-date HTML — ideal for personalized dashboards, auth-gated content, or pages where stale data is unacceptable.",
      usedFor: [
        "User dashboards",
        "Real-time data feeds",
        "Personalized content",
        "Auth-gated pages",
      ],
      perfLabel:
        "Always fresh · Response time ~80–200ms · Zero stale data risk",
      code: 'export const dynamic = "force-dynamic"',
    },
    ssg: {
      label: "SSG",
      fullLabel: "Static Site Generation",
      badge: "Fastest",
      icon: FaBolt,
      accentColor: "text-green-400",
      borderColor: "border-green-500",
      badgeBg: "bg-green-500/20 text-green-400 border border-green-500/30",
      tagline: "Pre-built at deploy time, served from CDN",
      description:
        "Pages are rendered once at build time and distributed globally as static HTML. No server computation per request — the fastest possible delivery with near-zero hosting cost.",
      usedFor: [
        "Marketing pages",
        "Blog articles",
        "Documentation",
        "Landing pages",
      ],
      perfLabel: "Instant load · Zero server cost · CDN-cached globally",
      code: 'export const dynamic = "force-static"',
    },
    isr: {
      label: "ISR",
      fullLabel: "Incremental Static Regeneration",
      badge: "Hybrid",
      icon: FaClock,
      accentColor: "text-orange-400",
      borderColor: "border-orange-500",
      badgeBg: "bg-orange-500/20 text-orange-400 border border-orange-500/30",
      tagline: "Static speed with scheduled freshness",
      description:
        "Pages are statically generated but automatically revalidate on a schedule using stale-while-revalidate. Get CDN speed without manual re-deploys when content changes.",
      usedFor: [
        "Product catalogues",
        "News articles",
        "Event listings",
        "Price pages",
      ],
      perfLabel: "Near-instant · Revalidates every N seconds · No redeploy",
      code: "export const revalidate = 60 // seconds",
    },
    csr: {
      label: "CSR",
      fullLabel: "Client-Side Rendering",
      badge: "Interactive",
      icon: FaCode,
      accentColor: "text-pink-400",
      borderColor: "border-pink-500",
      badgeBg: "bg-pink-500/20 text-pink-400 border border-pink-500/30",
      tagline: "Full interactivity powered by the browser",
      description:
        'Components with "use client" render in the browser using JavaScript. Use this for highly interactive widgets, browser-only APIs, real-time collaboration, or user-specific state.',
      usedFor: [
        "Interactive charts",
        "Form wizards",
        "Real-time features",
        "Browser API access",
      ],
      perfLabel: "Fully interactive · Hydrated on client · Real-time ready",
      code: "'use client' // top of your component file",
    },
  };

  const bentoFeatures = [
    {
      icon: FaLayerGroup,
      title: "App Router",
      desc: "File-system routing with nested layouts, loading states, error boundaries, and Suspense streaming — all from your folder structure.",
      wide: true,
      gradientClass: "from-violet-500/15 to-purple-500/5",
      borderClass: "border-violet-500/25",
      iconClass: "text-violet-400",
    },
    {
      icon: FaDatabase,
      title: "API Routes",
      desc: "Create REST or edge API endpoints alongside your UI — no separate backend server required.",
      wide: false,
      gradientClass: "from-blue-500/15 to-blue-500/5",
      borderClass: "border-blue-500/25",
      iconClass: "text-blue-400",
    },
    {
      icon: FaShieldAlt,
      title: "Middleware",
      desc: "Intercept requests at the edge — run auth, redirects, A/B tests, and geo-targeting before the page renders.",
      wide: false,
      gradientClass: "from-red-500/15 to-red-500/5",
      borderClass: "border-red-500/25",
      iconClass: "text-red-400",
    },
    {
      icon: FaImage,
      title: "Image Optimization",
      desc: "Automatic WebP/AVIF conversion, responsive sizing, lazy loading, and blur placeholders via next/image.",
      wide: true,
      gradientClass: "from-cyan-500/15 to-cyan-500/5",
      borderClass: "border-cyan-500/25",
      iconClass: "text-cyan-400",
    },
    {
      icon: FaSearch,
      title: "Metadata & SEO",
      desc: "generateMetadata API, dynamic Open Graph images, JSON-LD, sitemap generation, and robots.txt — fully type-safe.",
      wide: true,
      gradientClass: "from-green-500/15 to-green-500/5",
      borderClass: "border-green-500/25",
      iconClass: "text-green-400",
    },
    {
      icon: FaCloud,
      title: "Edge Runtime",
      desc: "Deploy to 300+ global edge locations with sub-50ms response times via Vercel's infrastructure.",
      wide: false,
      gradientClass: "from-orange-500/15 to-orange-500/5",
      borderClass: "border-orange-500/25",
      iconClass: "text-orange-400",
    },
  ];

  const fileTree = [
    {
      indent: 0,
      type: "folder" as const,
      name: "app/",
      comment: "",
      color: "",
    },
    {
      indent: 1,
      type: "file" as const,
      name: "layout.tsx",
      comment: "Root layout",
      color: "text-violet-400",
    },
    {
      indent: 1,
      type: "file" as const,
      name: "page.tsx",
      comment: "Home page",
      color: "text-blue-400",
    },
    {
      indent: 1,
      type: "file" as const,
      name: "loading.tsx",
      comment: "Streaming fallback",
      color: "text-yellow-400",
    },
    {
      indent: 1,
      type: "file" as const,
      name: "error.tsx",
      comment: "Error boundary",
      color: "text-red-400",
    },
    {
      indent: 1,
      type: "file" as const,
      name: "not-found.tsx",
      comment: "404 page",
      color: "text-gray-400",
    },
    {
      indent: 1,
      type: "folder" as const,
      name: "api/",
      comment: "",
      color: "",
    },
    {
      indent: 2,
      type: "file" as const,
      name: "route.ts",
      comment: "API endpoint",
      color: "text-green-400",
    },
    {
      indent: 1,
      type: "folder" as const,
      name: "dashboard/",
      comment: "",
      color: "",
    },
    {
      indent: 2,
      type: "file" as const,
      name: "layout.tsx",
      comment: "Nested layout",
      color: "text-violet-400",
    },
    {
      indent: 2,
      type: "file" as const,
      name: "page.tsx",
      comment: "Dashboard page",
      color: "text-blue-400",
    },
    {
      indent: 1,
      type: "folder" as const,
      name: "(marketing)/",
      comment: "Route group",
      color: "text-gray-500",
    },
  ];

  const metrics = [
    {
      label: "Lighthouse Performance",
      value: 97,
      color: "from-primary-500 to-secondary-500",
    },
    { label: "SEO Score", value: 100, color: "from-green-500 to-emerald-500" },
    { label: "Accessibility", value: 98, color: "from-blue-500 to-cyan-500" },
    {
      label: "Core Web Vitals",
      value: 95,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Best Practices",
      value: 100,
      color: "from-orange-500 to-yellow-500",
    },
  ];

  const whyPoints = [
    {
      num: "01",
      title: "Zero Config",
      desc: "TypeScript, ESLint, Tailwind, and absolute imports work out of the box — no boilerplate.",
    },
    {
      num: "02",
      title: "Full-Stack",
      desc: "Database queries, auth, and APIs live inside the same repo as your React components.",
    },
    {
      num: "03",
      title: "Type-Safe",
      desc: "End-to-end TypeScript from database schema to UI — catch bugs before they reach production.",
    },
    {
      num: "04",
      title: "Edge-Ready",
      desc: "300+ global PoPs via Vercel's edge network. Sub-50ms server response anywhere in the world.",
    },
    {
      num: "05",
      title: "SEO Native",
      desc: "Server rendering, metadata API, Open Graph images, and automatic sitemap generation.",
    },
  ];

  const companies = [
    "Vercel",
    "TikTok",
    "Twitch",
    "Hulu",
    "Nike",
    "Notion",
    "Typeform",
    "Shopify",
    "Discord",
    "HashiCorp",
  ];
  const activeMode = renderingModes[activeRender];
  const ActiveIcon = activeMode.icon;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Next.js Development Services",
    description:
      "Expert Next.js development services. We build full-stack, SEO-optimized web apps with SSR, SSG & App Router.",
    provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
    serviceType: "Next.js Development",
    areaServed: "Worldwide",
    url: "https://www.kodionsoftwares.com/services/web-technologies/nextjs",
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <NextjsBanner />

      {/* H1 + Companies Dark Band */}
      <div className="py-10 bg-gray-900">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-8 px-4">
          Next.js <span className="gradient-text">Development Services</span>
        </h1>
        <p className="text-center text-xs text-gray-500 uppercase tracking-[0.2em] mb-7 font-medium">
          Trusted by engineering teams at
        </p>
        <div className="flex gap-10 justify-center flex-wrap px-8">
          {companies.map((company, i) => (
            <motion.span
              key={company}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.06 }}
              viewport={{ once: true }}
              className="text-white/25 font-bold text-base hover:text-white/70 transition-colors duration-300 cursor-default tracking-wide"
            >
              {company}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Three Pillars */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="Why Next.js Exists" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
              One Framework for{" "}
              <span className="gradient-text">Your Entire Stack</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
              Next.js gives you the complete production stack — not just a
              rendering layer
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: FaCode,
                title: "Full-Stack in One Codebase",
                desc: "API routes, server actions, middleware, and database queries live alongside your React components — no separate backend repository needed.",
                gradient: "from-violet-500 to-purple-600",
              },
              {
                icon: FaRocket,
                title: "Every Rendering Strategy",
                desc: "Mix SSR, SSG, ISR, and CSR within a single app. Pick the right strategy per page for optimal performance and data freshness.",
                gradient: "from-blue-500 to-cyan-500",
              },
              {
                icon: SiVercel,
                title: "Production by Default",
                desc: "Automatic code splitting, image optimization, font loading, and edge deployment — all with zero configuration required.",
                gradient: "from-gray-600 to-gray-900",
              },
            ].map((pillar, i) => {
              const PillarIcon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12 }}
                  viewport={{ once: true }}
                  className="relative p-8 rounded-2xl bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-white/10 hover:border-primary-500/40 transition-all duration-300 group overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}
                  />
                  <div
                    className={`inline-flex p-3.5 rounded-xl bg-gradient-to-br ${pillar.gradient} mb-5`}
                  >
                    <PillarIcon className="text-white text-xl" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rendering Strategies — Interactive Tab Switcher */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Rendering Modes" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Rendering <span className="gradient-text">Strategies</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Next.js is the only framework where you choose a different
              rendering mode per page
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-2 justify-center mb-8 flex-wrap">
            {(Object.keys(renderingModes) as RenderMode[]).map((key) => {
              const mode = renderingModes[key];
              const isActive = activeRender === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveRender(key)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 border ${
                    isActive
                      ? `${mode.borderColor} ${mode.accentColor} bg-white dark:bg-black shadow-lg`
                      : "border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-400 dark:hover:border-gray-500 bg-white dark:bg-black"
                  }`}
                >
                  {mode.label}
                  {isActive && (
                    <span
                      className={`ml-2 text-xs px-2 py-0.5 rounded-full ${mode.badgeBg}`}
                    >
                      {mode.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Tab Content */}
          <motion.div
            key={activeRender}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className={`rounded-2xl bg-white dark:bg-black border-2 ${activeMode.borderColor} p-8 shadow-xl`}
          >
            <div className="grid md:grid-cols-2 gap-10 items-start">
              {/* Left: Info */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <ActiveIcon
                    className={`text-2xl ${activeMode.accentColor}`}
                  />
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {activeMode.fullLabel}
                  </h3>
                </div>
                <p
                  className={`text-sm font-semibold ${activeMode.accentColor} mb-3 uppercase tracking-wide`}
                >
                  {activeMode.tagline}
                </p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 text-sm">
                  {activeMode.description}
                </p>
                <div className="space-y-2 mb-6">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Best used for
                  </p>
                  {activeMode.usedFor.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <FaCheckCircle
                        className={`text-sm ${activeMode.accentColor}`}
                      />
                      <span className="text-gray-700 dark:text-gray-300 text-sm">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
                <div
                  className={`inline-flex px-3 py-1.5 rounded-lg text-xs font-medium ${activeMode.badgeBg}`}
                >
                  {activeMode.perfLabel}
                </div>
              </div>

              {/* Right: Code */}
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                  Next.js config
                </p>
                <div className="rounded-xl bg-[#0d1117] border border-white/10 overflow-hidden shadow-2xl">
                  <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-white/10">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    </div>
                    <span className="text-xs text-gray-500 ml-2 font-mono">
                      page.tsx
                    </span>
                  </div>
                  <div className="p-5 font-mono text-sm">
                    <p className="text-gray-500 text-xs mb-3">
                      {"// Next.js App Router"}
                    </p>
                    {activeRender === "csr" ? (
                      <>
                        <p className="text-green-400">&apos;use client&apos;</p>
                        <p className="mt-3 text-blue-400">
                          import{" "}
                          <span className="text-gray-300">
                            {"{ useState }"}
                          </span>{" "}
                          from{" "}
                          <span className="text-green-400">
                            &apos;react&apos;
                          </span>
                        </p>
                      </>
                    ) : (
                      <>
                        <p>
                          <span className="text-blue-400">export const</span>
                          {activeRender === "isr" ? (
                            <>
                              <span className="text-yellow-300">
                                {" "}
                                revalidate
                              </span>
                              <span className="text-gray-300"> = </span>
                              <span className="text-orange-400">60</span>
                              <span className="text-gray-500">
                                {" // seconds"}
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="text-yellow-300"> dynamic</span>
                              <span className="text-gray-300"> = </span>
                              <span className="text-green-400">
                                &quot;
                                {activeRender === "ssr"
                                  ? "force-dynamic"
                                  : "force-static"}
                                &quot;
                              </span>
                            </>
                          )}
                        </p>
                        <p className="mt-4">
                          <span className="text-blue-400">
                            export default async function
                          </span>
                          <span className="text-yellow-300"> Page</span>
                          <span className="text-gray-300">() {"{"}</span>
                        </p>
                        <p className="ml-4">
                          <span className="text-blue-400">const</span>
                          <span className="text-gray-300"> data = </span>
                          <span className="text-blue-400">await</span>
                          <span className="text-yellow-300"> fetchData</span>
                          <span className="text-gray-300">()</span>
                        </p>
                        <p className="ml-4 mt-1">
                          <span className="text-blue-400">return</span>
                          <span className="text-red-400"> {"<Page "}</span>
                          <span className="text-green-400">data</span>
                          <span className="text-gray-300">={"{data}"}</span>
                          <span className="text-red-400">{" />"}</span>
                        </p>
                        <p className="text-gray-300">{"}"}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full-Stack Bento Grid */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionBadge title="Full-Stack" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Full-Stack <span className="gradient-text">Capabilities</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Everything you need to ship a production app — no plugins, no
              config
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {bentoFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  className={`p-6 rounded-2xl bg-gradient-to-br ${feature.gradientClass} border ${feature.borderClass} hover:border-opacity-60 transition-all cursor-default ${
                    feature.wide ? "md:col-span-2" : "md:col-span-1"
                  }`}
                >
                  <Icon className={`text-2xl ${feature.iconClass} mb-4`} />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* App Router File Tree */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Explanation */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SectionBadge title="App Router" className="mb-3" />
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mt-3 mb-5">
                Your folder structure{" "}
                <span className="gradient-text">is your routes</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
                Next.js App Router uses the file system as your routing API.
                Every{" "}
                <code className="text-primary-500 bg-primary-500/10 px-1.5 py-0.5 rounded text-xs">
                  page.tsx
                </code>{" "}
                becomes a route. Every folder becomes a path segment. No route
                configuration files needed.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                Special files like{" "}
                <code className="text-yellow-500 bg-yellow-500/10 px-1.5 py-0.5 rounded text-xs">
                  loading.tsx
                </code>{" "}
                and{" "}
                <code className="text-red-500 bg-red-500/10 px-1.5 py-0.5 rounded text-xs">
                  error.tsx
                </code>{" "}
                automatically create React Suspense boundaries and error
                boundaries — with zero boilerplate.
              </p>
              <div className="space-y-2.5">
                {[
                  "Nested layouts with persistent state",
                  "Streaming with React Suspense built-in",
                  "Parallel & intercepting routes",
                  "Route groups for organization without URL impact",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <FaCheckCircle className="text-primary-500 mt-0.5 flex-shrink-0 text-sm" />
                    <span className="text-gray-700 dark:text-gray-300 text-sm">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: File Tree */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl bg-[#0d1117] border border-white/10 shadow-2xl overflow-hidden">
                {/* Window chrome */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <span className="text-xs text-gray-500 ml-2 font-mono">
                    Project Explorer
                  </span>
                  <SiNextdotjs className="ml-auto text-white/40 text-sm" />
                </div>

                {/* File tree */}
                <div className="p-5 font-mono text-sm space-y-1.5">
                  {fileTree.map((item, i) => (
                    <motion.div
                      key={`${item.name}-${i}`}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-2"
                      style={{ paddingLeft: `${item.indent * 20}px` }}
                    >
                      {item.type === "folder" ? (
                        <FaFolder className="text-yellow-400/80 text-xs flex-shrink-0" />
                      ) : (
                        <FaFile className="text-gray-500 text-xs flex-shrink-0" />
                      )}
                      <span
                        className={
                          item.type === "folder"
                            ? "text-yellow-300/90"
                            : item.color || "text-gray-300"
                        }
                      >
                        {item.name}
                      </span>
                      {item.comment && (
                        <span className="text-gray-600 text-xs ml-1">
                          ← {item.comment}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Performance Metrics — Animated Progress Bars */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="Performance" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Performance <span className="gradient-text">Benchmarks</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Next.js apps built by our team consistently score in the top
              percentile
            </p>
          </motion.div>

          <div className="space-y-8">
            {metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-800 dark:text-gray-200 font-semibold text-sm">
                    {metric.label}
                  </span>
                  <span className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                    {metric.value}
                    <span className="text-base font-normal text-gray-400">
                      /100
                    </span>
                  </span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${metric.value}%` }}
                    transition={{
                      duration: 1.2,
                      ease: "easeOut",
                      delay: i * 0.1,
                    }}
                    viewport={{ once: true }}
                    className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 grid grid-cols-3 gap-4"
          >
            {[
              { label: "Avg. Response Time", value: "< 100ms" },
              { label: "Avg. FCP", value: "< 1.5s" },
              { label: "LCP", value: "< 2.5s" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800 text-center"
              >
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  {stat.label}
                </p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Next.js — Numbered Cards */}

      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionBadge title="Why Next.js" className="mb-3" />
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Next.js for{" "}
              <span className="gradient-text">Production Apps</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Five reasons it&apos;s the default choice for production React
              apps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {whyPoints.map((point, i) => (
              <motion.div
                key={point.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="group p-6 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-primary-500/40 dark:hover:border-primary-500/30 transition-all"
              >
                <p className="text-5xl font-black text-gray-200 dark:text-white/10 mb-4 font-mono leading-none transition-colors group-hover:text-primary-300">
                  {point.num}
                </p>

                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                  {point.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed">
                  {point.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Tech stack chips */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-3 justify-center mt-12"
          >
            {[
              { icon: SiNextdotjs, label: "Next.js 15" },
              { icon: SiTypescript, label: "TypeScript" },
              { icon: FaDatabase, label: "Prisma / Drizzle" },
              { icon: FaShieldAlt, label: "NextAuth" },
              { icon: FaGlobe, label: "Vercel Edge" },
            ].map((chip) => {
              const ChipIcon = chip.icon;
              return (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/15 text-gray-600 dark:text-white/70 text-sm font-medium"
                >
                  <ChipIcon className="text-sm" />
                  {chip.label}
                </span>
              );
            })}
          </motion.div>
        </div>
      </section>

      <FaqSection
        faqs={nextjsFaqs}
        relatedLinks={[
          { label: 'React.js Development', href: '/services/web-technologies/react' },
        ]}
      />

      <CTASection content={ctaContent["/services/web-technologies/nextjs"]} />
    </main>
  );
}
