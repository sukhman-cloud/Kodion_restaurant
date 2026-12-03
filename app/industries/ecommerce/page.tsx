import type { Metadata } from "next";
import PageHero from "@/app/components/page/PageHero";
import SectionBadge from "@/app/components/SectionBadge";
import WobbleText from "@/app/components/WobbleText";
import Link from "next/link";
import Image from "next/image";
import CTASection from "@/app/components/CTASection";
import { ctaContent } from "@/app/data/ctaData";
import { SITE_URL } from "@/app/data/businessInfo";
import {
  FaShoppingCart,
  FaCreditCard,
  FaBox,
  FaStore,
  FaBrain,
  FaMobile,
  FaArrowRight,
} from "react-icons/fa";
import { yearsSinceFounding } from "@/app/utils/companyAge";

const PATH = "/industries/ecommerce";

export const metadata: Metadata = {
  title: "E-Commerce Software Development | Kodion",
  description:
    "Kodion Softwares builds custom e-commerce platforms — multi-vendor marketplaces, D2C stores & mobile commerce apps. Get a free consultation today.",
  // keywords:
  //   "e-commerce software development, custom ecommerce platform, multi-vendor marketplace development, D2C store development, e-commerce app development, online store development",
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}${PATH}`,
    title: "E-Commerce Software Development | Kodion",
    description:
      "Kodion Softwares builds custom e-commerce platforms — multi-vendor marketplaces, D2C stores & mobile commerce apps. Get a free consultation today.",
    siteName: "Kodion Softwares",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "E-Commerce Software Development Solutions - Kodion Softwares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Software Development | Kodion",
    description:
      "Kodion Softwares builds custom e-commerce platforms — multi-vendor marketplaces, D2C stores & mobile commerce apps. Get a free consultation today.",
    images: ["/og-image.png"],
  },
};

export default function EcommercePage() {
  const faqItems = [
    {
      question: "How much does it cost to build a custom e-commerce platform?",
      answer:
        "The cost depends on the complexity of your requirements — a basic D2C storefront starts at a different price point than a multi-vendor marketplace with AI personalization. At Kodion Softwares, we provide a detailed proposal with transparent pricing after understanding your scope. Contact us for a free consultation and quote.",
    },
    {
      question: "How long does it take to develop an e-commerce application?",
      answer:
        "A typical e-commerce platform takes 3–6 months from discovery to launch, depending on the feature set. Simple storefronts can be delivered faster, while complex marketplaces with custom payment flows, AI engines, and multi-warehouse logistics may take 6–9 months.",
    },
    {
      question: "Can you integrate with existing payment gateways and ERPs?",
      answer:
        "Yes. We have experience integrating with 50+ payment gateways (Stripe, Razorpay, PayPal, etc.) and enterprise ERPs like SAP, Oracle, and custom inventory systems. Our API-first architecture ensures seamless data flow between your e-commerce platform and existing business tools.",
    },
    {
      question: "Do you build mobile commerce apps as well?",
      answer:
        "Absolutely. We build native iOS/Android and cross-platform mobile commerce apps with features like push notifications, AR product previews, one-tap checkout, wishlist sync, and offline browsing. Our mobile apps are designed for conversion and performance.",
    },
  ];

  return (
    <main className="min-h-screen">
      <PageHero
        subtitle="E-COMMERCE SOLUTIONS"
        title="E-Commerce Software Development Solutions"
        description="We build powerful e-commerce platforms that drive sales and deliver seamless shopping experiences. From multi-vendor marketplaces to D2C storefronts, our solutions are designed for conversion and scale."
      />

      {/* Hero CTA */}
      <div className="bg-white dark:bg-[#0a0a0a] pt-4 pb-8">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
          >
            Get a Free Consultation{" "}
            <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Introductory Paragraph */}
      <section className="py-10 bg-white dark:bg-black">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            The e-commerce landscape is more competitive than ever — consumers
            expect fast, personalized, and seamless shopping experiences across
            every device. Whether you&apos;re a startup launching your first
            online store or an enterprise scaling a multi-vendor marketplace,
            Kodion Softwares builds custom e-commerce platforms engineered for
            conversion, performance, and growth. With multiple successful
            implementations, we bring deep expertise in headless commerce
            architectures, payment integrations, AI-driven personalization, and
            mobile-first design.
          </p>
        </div>
      </section>

      {/* ── 1: Stats strip with vertical dividers ── */}
      <section className="py-14 bg-gray-50 dark:bg-gray-950 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-y-8">
            {[
              { number: "800+", label: "Projects Delivered" },
              { number: "99.9%", label: "Platform Uptime" },
              { number: "100+", label: "Happy Clients" },
              { number: `${yearsSinceFounding}+`, label: "Years Experience" },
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

      {/* ── 2: Big two-column showcase — left features checklist, right visual ── */}
      <section className="py-24 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Left — capabilities */}
            <div>
              <div className="text-center sm:text-left">
                <SectionBadge title="Our Capabilities" className="mb-5" />
              <h2 className="text-4xl md:text-[42px] font-bold leading-[1.1] text-gray-900 dark:text-white">
                {/* <WobbleText text="" className="w-full bg-red-400 text-4xl md:text-4xl font-bold" /> */}
                E-Commerce Development Capabilities
              </h2>
              <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed mt-6 mb-12">
                We cover the full e-commerce stack — from storefront design and
                payment processing to AI personalization and last-mile logistics
                integration.
              </p>
              </div>

              <div className="space-y-8">
                {[
                  {
                    icon: FaShoppingCart,
                    title: "Custom Storefronts",
                    desc: "Conversion-optimized stores with headless architecture, A/B tested checkout flows, and brand-first design systems.",
                  },
                  {
                    icon: FaCreditCard,
                    title: "Payment & Checkout",
                    desc: "50+ gateway integrations with multi-currency support, one-click payments, subscription billing, and PCI DSS compliance.",
                  },
                  {
                    icon: FaStore,
                    title: "Multi-Vendor Marketplaces",
                    desc: "Vendor onboarding portals, automated commission splits, product moderation tools, and independent analytics per seller.",
                  },
                  {
                    icon: FaBox,
                    title: "Inventory & Fulfillment",
                    desc: "Multi-warehouse sync, low-stock auto-reorder, barcode scanning, and seamless 3PL integration for end-to-end fulfillment.",
                  },
                  {
                    icon: FaBrain,
                    title: "AI Personalization",
                    desc: "Behavioral recommendation engines, dynamic pricing algorithms, and personalized email campaigns that boost AOV by 35%.",
                  },
                  {
                    icon: FaMobile,
                    title: "Mobile Commerce",
                    desc: "Native iOS/Android apps with push campaigns, AR product previews, wishlist sync, and one-tap checkout experiences.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex gap-5 group">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="text-white text-sm" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right — large visual placeholder */}
            <div className="relative lg:sticky lg:top-32">
              <div className="w-full aspect-[3/4] rounded-3xl bg-gradient-to-br from-primary-100 via-accent-50 to-secondary-100 dark:from-primary-950/50 dark:via-gray-900 dark:to-secondary-950/50 border border-gray-200 dark:border-gray-800 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image
                    src="/ecommerce-capability-development.avif"
                    alt="Custom e-commerce platform development capabilities by Kodion Softwares — storefronts, checkout flows, and admin dashboards"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover rounded-xl"
                  />
                </div>
                {/* Decorative floating elements */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3: Projects — left gradient border spotlights ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <SectionBadge title="Case Studies" className="mb-4" />
            <div className="mb-14">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                <WobbleText
                  text="E-Commerce Solutions We Have Built"
                  className="text-4xl md:text-5xl font-bold"
                />
              </h2>
            </div>
          </div>

          <div className="space-y-16">
            {[
              {
                name: "Fello",
                desc: "Built and maintained a PHP Laravel-based SaaS platform with e-commerce features, handling complex business logic, payment integrations, and a responsive UI.",
                tech: ["PHP (Laravel)", "JavaScript", "Bootstrap", "jQuery"],
                gradient: "from-primary-500 to-secondary-500",
              },
              {
                name: "Beautopia",
                desc: "Shopify store optimization for an Australian beauty and hair products brand, improving storefront UX, navigation, and product discoverability across multiple brand lines.",
                tech: ["Shopify"],
                gradient: "from-secondary-500 to-accent-500",
              },
              {
                name: "Jersey",
                desc: "Custom WooCommerce development for an Australian e-commerce brand, including storefront enhancements, checkout optimization, and product catalog management.",
                tech: ["WordPress", "WooCommerce", "PHP", "MySQL", "jQuery"],
                gradient: "from-accent-500 to-primary-500",
              },
            ].map((p, i) => (
              <div key={p.name} className="relative">
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b ${p.gradient}`}
                />
                <div className="pl-10 md:pl-14">
                  <span className="text-xs font-bold tracking-widest uppercase text-primary-500 mb-2 block">
                    Project 0{i + 1}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    {p.name}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-4xl mb-5">
                    {p.desc}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {p.tech.map((t) => (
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
            ))}
          </div>

          {/* Inline CTA after case studies */}
          <div className="mt-12 pl-10 md:pl-14">
            <Link
              href="/contact"
              className="text-primary-500 hover:text-primary-600 font-semibold inline-flex items-center gap-2 transition-colors"
            >
              Want to build something similar? Let&apos;s talk{" "}
              <FaArrowRight className="text-sm" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4: Why Us — horizontal numbered benefit rows ── */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="Our Edge" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              <WobbleText
                text="Why Choose Kodion for E-Commerce Development"
                className="text-4xl md:text-5xl font-bold"
              />
            </h2>
          </div>
          {[
            {
              num: "01",
              title: "Scalable Architecture",
              desc: "Platforms engineered to handle millions of concurrent users with auto-scaling infrastructure and zero-downtime deployments.",
            },
            {
              num: "02",
              title: "Secure Payments",
              desc: "PCI DSS Level 1 compliant processing with tokenization, 3D Secure, and real-time fraud detection algorithms.",
            },
            {
              num: "03",
              title: "SEO & Performance",
              desc: "Server-side rendering, structured data, Core Web Vitals optimization, and sub-second page loads on all devices.",
            },
            {
              num: "04",
              title: "Multi-Platform Reach",
              desc: "Web, iOS, Android, and Progressive Web Apps from shared codebases for consistent brand experience everywhere.",
            },
            {
              num: "05",
              title: "Continuous Support",
              desc: "Dedicated DevOps monitoring, 24/7 incident response, regular security audits, and ongoing performance reviews.",
            },
          ].map((item) => (
            <div
              key={item.num}
              className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-10 py-7 border-b border-gray-200 dark:border-gray-800 hover:pl-4 transition-all duration-300"
            >
              <span className="text-5xl font-black text-orange-200 dark:text-orange-900/60 w-12 shrink-0 pt-1 group-hover:text-orange-300 dark:group-hover:text-orange-700 transition-colors">
                {item.num}
              </span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white md:w-60 flex-shrink-0 group-hover:text-primary-500 transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed flex-1">
                {item.desc}
              </p>
            </div>
          ))}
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
                title: "Healthcare",
                desc: "HIPAA-compliant telemedicine, HMS, EHR & patient portals.",
                href: "/industries/healthcare",
              },
              {
                title: "Education",
                desc: "LMS platforms, virtual classrooms & student analytics.",
                href: "/industries/education",
              },
              {
                title: "Food & Restaurant",
                desc: "Online ordering, POS systems & delivery platforms.",
                href: "/industries/food-restaurant",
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

      <CTASection content={ctaContent["/industries/ecommerce"]} />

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
            name: "E-Commerce Software Development",
            provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
            description:
              "Custom e-commerce platform development including multi-vendor marketplaces, D2C storefronts, mobile commerce apps, and AI-driven personalization.",
            url: "https://www.kodionsoftwares.com/industries/ecommerce",
          }),
        }}
      />
    </main>
  );
}
