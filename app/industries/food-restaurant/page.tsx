import type { Metadata } from "next";
import PageHero from "@/app/components/page/PageHero";
import SectionBadge from "@/app/components/SectionBadge";
import WobbleText from "@/app/components/WobbleText";
import Link from "next/link";
import CTASection from "@/app/components/CTASection";
import { ctaContent } from "@/app/data/ctaData";
import { SITE_URL } from "@/app/data/businessInfo";
import {
  FaUtensils,
  FaCreditCard,
  FaCog,
  FaTruck,
  FaClipboardList,
  FaStar,
  FaCheckCircle,
  FaArrowRight,
  FaShoppingCart,
  FaBox,
} from "react-icons/fa";

const PATH = "/industries/food-restaurant";

export const metadata: Metadata = {
  title: "Food & Restaurant Software Development | Kodion Softwares",
  description:
    "Kodion Softwares builds food & restaurant technology — online ordering, POS systems, delivery platforms & kitchen management. 20+ restaurants served.",
  // keywords:
  //   "restaurant software development, food delivery app development, restaurant POS system, online ordering system, kitchen management software, food tech development",
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}${PATH}`,
    title: "Food & Restaurant Software Development | Kodion Softwares",
    description:
      "Kodion Softwares builds food & restaurant technology — online ordering, POS systems, delivery platforms & kitchen management. 20+ restaurants served.",
    siteName: "Kodion Softwares",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Food & Restaurant Software Development - Kodion Softwares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Food & Restaurant Software Development | Kodion Softwares",
    description:
      "Kodion Softwares builds food & restaurant technology — online ordering, POS systems, delivery platforms & kitchen management. 20+ restaurants served.",
    images: ["/og-image.png"],
  },
};

export default function FoodRestaurantPage() {
  const faqItems = [
    {
      question: "How much does it cost to build a food delivery app?",
      answer:
        "The cost varies based on features and complexity. A basic food ordering app starts at a lower price point, while a full-featured delivery platform with real-time GPS tracking, AI-powered dispatch, multi-restaurant support, and driver management will cost more. Contact Kodion Softwares for a free consultation and detailed quote tailored to your requirements.",
    },
    {
      question:
        "Can you integrate with third-party delivery platforms like Swiggy, Zomato, or DoorDash?",
      answer:
        "Yes. We build restaurant technology that integrates seamlessly with major aggregator platforms including Swiggy, Zomato, UberEats, DoorDash, and Grubhub. Our centralized order management aggregates orders from all channels into a single dashboard for your kitchen team.",
    },
    {
      question: "Do you build cloud kitchen management platforms?",
      answer:
        "Absolutely. We specialize in multi-brand cloud kitchen platforms with centralized order aggregation, kitchen workflow optimization, real-time ingredient tracking, automated vendor procurement, and brand-level P&L reporting. Our ChefConnect project is a prime example — managing multiple virtual brands from a single kitchen.",
    },
    {
      question: "Can your POS system work offline?",
      answer:
        "Yes. Our cloud-based POS systems include an offline mode that allows you to continue processing orders, managing tables, and accepting payments even when internet connectivity is lost. All data syncs automatically when the connection is restored, ensuring zero data loss.",
    },
  ];

  return (
    <main className="min-h-screen">
      <PageHero
        subtitle="FOOD & RESTAURANT TECH"
        title="Food & Restaurant Software Development Solutions"
        description="We create technology solutions for the food industry — from online ordering systems and delivery platforms to restaurant management tools that optimize operations and delight customers."
      />

      {/* Hero CTA */}
      <div className="bg-white dark:bg-[#0a0a0a] pt-4 pb-8">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
          >
            Start Your Project{" "}
            <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Introductory Paragraph */}
      <section className="py-10 bg-white dark:bg-black">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            The food and restaurant industry is rapidly digitizing — from online
            ordering and delivery logistics to smart kitchen operations and
            data-driven customer engagement. Whether you&apos;re a
            single-location restaurant going digital, a multi-chain group
            centralizing operations, or a food-tech startup building a delivery
            platform, Kodion Softwares creates custom technology solutions
            designed for the unique demands of food service. With proven
            experience across the restaurant industry, we understand
            peak-hour surges, complex menu configurations, and the
            relentless pace of the food industry.
          </p>
        </div>
      </section>

      {/* ── 1: Horizontal step-flow journey ── */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="How It Works" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              <WobbleText
                text="From Order to Delivery"
                className="text-4xl md:text-5xl font-bold"
              />
            </h2>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 opacity-30" />

            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-10 md:gap-4">
              {[
                {
                  icon: FaUtensils,
                  num: "01",
                  title: "Browse Menu",
                  desc: "Digital menu with images, dietary filters, and AI suggestions.",
                },
                {
                  icon: FaShoppingCart,
                  num: "02",
                  title: "Place Order",
                  desc: "Cart with customizations, promo codes, and multi-payment checkout.",
                },
                {
                  icon: FaCog,
                  num: "03",
                  title: "Kitchen Prepares",
                  desc: "Orders route to display screens with timers and station assignments.",
                },
                {
                  icon: FaBox,
                  num: "04",
                  title: "Rider Picks Up",
                  desc: "Smart dispatch assigns nearest driver with optimized routing.",
                },
                {
                  icon: FaCheckCircle,
                  num: "05",
                  title: "Delivered",
                  desc: "Real-time GPS tracking until the order reaches the doorstep.",
                },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="flex flex-col items-center text-center relative"
                  >
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 p-[2px] mb-5 z-10">
                      <div className="w-full h-full rounded-full bg-white dark:bg-black flex flex-col items-center justify-center">
                        <Icon className="text-primary-500 text-lg mb-0.5" />
                        <span className="text-[10px] font-black text-primary-500 tracking-widest">
                          {step.num}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-[180px]">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2: Stats strip ── */}
      <section className="py-14 bg-gray-50 dark:bg-gray-950 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-y-8">
            {[
              { number: "20+", label: "Restaurants Served" },
              { number: "50K+", label: "Orders Processed" },
              { number: "4.9", label: "Average Rating" },
              { number: "35%", label: "Revenue Increase" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center">
                <div className="px-8 md:px-14 text-center">
                  <p className="text-3xl md:text-5xl font-black bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent leading-none">
                    {stat.number}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-medium tracking-wide uppercase">
                    {stat.label}
                  </p>
                </div>
                {i < 3 && (
                  <div className="hidden sm:block w-px h-14 bg-gray-200 dark:bg-gray-800" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3: Single-column feature narrative (blog-post style) ── */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-3xl md:max-w-6xl mx-auto px-6">
          <div className="text-center">
            <SectionBadge title="Our Solutions" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-16">
              <WobbleText
                text="Complete Restaurant Technology Suite"
                className="text-4xl md:text-5xl font-bold"
              />
            </h2>
          </div>

          <div className="space-y-0">
            {[
              {
                icon: FaShoppingCart,
                title: "Online Food Ordering",
                desc: "End-to-end digital ordering systems with intuitive menus, real-time cart management, and seamless checkout. Features include scheduled ordering, group orders, dietary preference filters, allergen warnings, and dynamic upsell suggestions that increase average order value by 25%.",
              },
              {
                icon: FaCreditCard,
                title: "Restaurant POS Systems",
                desc: "Cloud-based point-of-sale solutions with table management, split billing, real-time sales reporting, and kitchen display integration. Designed for everything from single-location cafes to multi-chain restaurant groups with centralized management dashboards.",
              },
              {
                icon: FaCog,
                title: "Kitchen Management",
                desc: "Streamlined kitchen display systems that intelligently route orders, manage prep times across stations, reduce errors, and optimize throughput during peak hours. Includes recipe management, ingredient tracking, and waste reduction analytics.",
              },
              {
                icon: FaTruck,
                title: "Delivery Fleet Management",
                desc: "Intelligent dispatch and fleet tracking with AI-powered route optimization, automatic driver assignment based on proximity and load, real-time delivery status updates, proof-of-delivery capture, and comprehensive driver performance analytics.",
              },
              {
                icon: FaClipboardList,
                title: "Table Reservations",
                desc: "Smart reservation platforms with dynamic floor plan visualization, waitlist management with accurate wait time predictions, automated guest communication via SMS and email, special occasion tracking, and social platform integration.",
              },
              {
                icon: FaStar,
                title: "Loyalty & Rewards",
                desc: "Custom loyalty engines with points accumulation, tier-based rewards, referral bonuses, birthday perks, and data-driven promotional campaigns. Our gamified programs increase repeat visit rates by 40% and boost customer lifetime value significantly.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.title}>
                  <div className="py-10 group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0 shadow-md shadow-primary-500/20 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="text-white text-sm" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors duration-300">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed pl-[60px]">
                      {item.desc}
                    </p>
                  </div>
                  {index < 5 && (
                    <div className="h-px bg-gradient-to-r from-primary-500/20 via-secondary-500/10 to-transparent" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4: Full-width project banners ── */}
      <section className="bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 pt-24 md:pt-32">
          <div className="text-center">
            <SectionBadge title="Case Studies" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-16">
              <WobbleText
                text="Restaurant Technology Projects"
                className="text-4xl md:text-5xl font-bold"
              />
            </h2>
          </div>
        </div>

        {[
          {
            name: "FoodFleet Delivery Platform",
            desc: "A food delivery platform with real-time rider tracking, intelligent driver dispatch, AI-powered demand forecasting, dynamic surge pricing, and automated customer support chatbots — built to scale across multiple cities.",
            tech: ["React Native", "Node.js", "MongoDB", "Google Maps API"],
            gradient: "from-primary-500 to-secondary-500",
          },
          {
            name: "DineEasy POS",
            desc: "A cloud-based restaurant POS with table management, kitchen display routing, inventory tracking, staff scheduling, and centralized multi-location analytics — designed to scale across multiple locations.",
            tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
            gradient: "from-secondary-500 to-accent-500",
          },
          {
            name: "ChefConnect Cloud Kitchen",
            desc: "A multi-brand cloud kitchen platform with centralized order aggregation from 8+ delivery apps, kitchen workflow optimization, real-time ingredient tracking, automated vendor procurement, and brand-level P&L reporting.",
            tech: ["Next.js", "Python", "Redis", "AWS"],
            gradient: "from-accent-500 to-primary-500",
          },
        ].map((project) => (
          <div
            key={project.name}
            className="border-t border-gray-200 dark:border-gray-800"
          >
            <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-1">
                  <div
                    className={`h-1 w-16 rounded-full bg-gradient-to-r ${project.gradient} mb-4`}
                  />
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {project.name}
                  </h3>
                </div>
                <div className="lg:col-span-2">
                  <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-sm font-semibold text-primary-500"
                      >
                        {t}
                        <span className="text-gray-300 dark:text-gray-700 ml-3">
                          /
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Inline CTA after case studies */}
        <div className="max-w-7xl mx-auto px-6 pb-16">
          <Link
            href="/contact"
            className="text-primary-500 hover:text-primary-600 font-semibold inline-flex items-center gap-2 transition-colors"
          >
            Want to build something similar? Let&apos;s talk{" "}
            <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </section>

      {/* ── 5: Why Us — split with checklist ── */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="sm:text-left text-center">
                <SectionBadge title="Our Edge" className="mb-5" />
                <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] text-gray-900 dark:text-white">
                  <WobbleText
                    text="Why Choose Kodion for Restaurant Software"
                    className="text-4xl md:text-5xl font-bold leading-[1.1]"
                  />
                </h2>
              </div>
              <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed mt-6">
                We understand restaurant challenges — peak-hour surges, complex
                menu configurations, multi-location operations, and the
                relentless pace of food service. Every feature is designed with
                kitchen workflows and customer expectations in mind.
              </p>
            </div>
            <div className="space-y-5">
              {[
                "Peak-hour infrastructure that handles 10x traffic spikes",
                "Centralized multi-location menu and pricing management",
                "Seamless integration with Swiggy, Zomato, UberEats, DoorDash",
                "AI-powered analytics on preferences, peak hours, and revenue trends",
                "Real-time order, kitchen, and delivery tracking for all stakeholders",
                "Offline POS mode with automatic sync when reconnected",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 group">
                  <FaCheckCircle className="text-primary-500 text-sm flex-shrink-0 mt-1.5" />
                  <span className="text-gray-700 dark:text-gray-300 font-medium leading-relaxed group-hover:text-primary-500 transition-colors duration-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <SectionBadge title="FAQ" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              <WobbleText
                text="Frequently Asked Questions"
                className="text-4xl md:text-5xl font-bold"
              />
            </h2>
          </div>
          <div className="space-y-6">
            {faqItems.map((faq, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cross-Links to Other Industries ── */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <SectionBadge title="Explore More" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              <WobbleText
                text="Other Industries We Serve"
                className="text-4xl md:text-5xl font-bold"
              />
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "E-Commerce",
                desc: "Multi-vendor marketplaces, D2C storefronts & mobile commerce apps.",
                href: "/industries/ecommerce",
              },
              {
                title: "Healthcare",
                desc: "HIPAA-compliant telemedicine, HMS, EHR & patient portals.",
                href: "/industries/healthcare",
              },
              {
                title: "Education",
                desc: "LMS platforms, virtual classrooms & student analytics.",
                href: "/industries/education",
              },
            ].map((industry) => (
              <Link
                key={industry.title}
                href={industry.href}
                aria-label={`Learn more about our ${industry.title} industry solutions`}
                className="block p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {industry.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {industry.desc}
                </p>
                <span className="inline-flex items-center gap-2 text-primary-500 font-semibold">
                  Learn More <FaArrowRight className="text-sm" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection content={ctaContent["/industries/food-restaurant"]} />

      {/* FAQ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />

      {/* Service Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Food & Restaurant Software Development",
            provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
            description:
              "Custom restaurant technology development including online ordering systems, POS platforms, delivery fleet management, and kitchen management software.",
            url: "https://www.kodionsoftwares.com/industries/food-restaurant",
          }),
        }}
      />
    </main>
  );
}
