import type { Metadata } from "next";
import Link from "next/link";
import WobbleText from "@/app/components/WobbleText";
import PageHero from "@/app/components/page/PageHero";
import ContentSection from "@/app/components/page/ContentSection";
import ServiceCard from "@/app/components/page/ServiceCard";
import {
  FaCheckCircle,
  FaPencilAlt,
  FaHandshake,
  FaCode,
  FaRocket,
  FaArrowRight,
} from "react-icons/fa";
import { CheckSquare, DollarSign, Calendar, Lock } from "lucide-react";
import { fixPricebenefits, fixPriceFeatures } from "@/app/data/business-models";
import { SITE_URL } from "@/app/data/businessInfo";

const PATH = "/business-models/fixed-price";

export const metadata: Metadata = {
  title: "Fixed Price Software Development Model | Kodion Softwares",
  description:
    "Get fixed price software development with guaranteed timelines & zero cost overruns. Kodion Softwares delivers on time and on budget. Request a free quote.",
  // keywords:
  //   "fixed price model, fixed cost software development, fixed price project development, predictable budget development",
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}${PATH}`,
    title: "Fixed Price Software Development Model | Kodion Softwares",
    description:
      "Get fixed price software development with guaranteed timelines & zero cost overruns. Kodion Softwares delivers on time and on budget.",
    siteName: "Kodion Softwares",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fixed Price Software Development - Kodion Softwares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fixed Price Software Development Model | Kodion Softwares",
    description:
      "Get fixed price software development with guaranteed timelines & zero cost overruns. Kodion Softwares delivers on time and on budget.",
    images: ["/og-image.png"],
  },
};

export default function FixedPricePage() {
  const faqItems = [
    {
      question: "How does the fixed price model work?",
      answer:
        "With the fixed price model, we start by thoroughly analyzing your project requirements and defining the scope, deliverables, and timeline upfront. You receive a detailed proposal with a fixed cost — no surprises. Development proceeds according to the agreed plan, with regular progress updates at each milestone.",
    },
    {
      question: "What happens if requirements change during the project?",
      answer:
        "Minor adjustments within the defined scope are handled flexibly. For significant scope changes, we provide a change request process with transparent pricing for the additional work. This ensures the original budget and timeline remain protected while accommodating evolving needs.",
    },
    {
      question: "Is the fixed price model suitable for large projects?",
      answer:
        "The fixed price model works best for small to medium-sized projects (2–6 months) with well-defined requirements. For larger or more complex projects where requirements may evolve, we may recommend our Dedicated Team or Time & Material model for greater flexibility.",
    },
    {
      question: "What deliverables are included in a fixed price engagement?",
      answer:
        "Every fixed price project includes complete source code, comprehensive documentation, QA testing, deployment support, and a post-delivery support period. All deliverables are clearly outlined in the project proposal before development begins.",
    },
  ];

  return (
    <main className="min-h-screen">
      <PageHero
        subtitle="BUSINESS MODELS"
        title="Fixed Price Model for Software Development"
        description="Perfect for projects with well-defined requirements and scope. Get your project delivered on time and within budget with our fixed price engagement model."
      />

      {/* Hero CTA */}
      <div className="bg-white dark:bg-[#0a0a0a] py-8">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
          >
            Request a Free Quote{" "}
            <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Introductory Paragraph */}
      <ContentSection
        background="white"
        className="opacity-100 dark:opacity-95 !pt-8 !pb-0"
      >
        <div className="max-w-5xl mx-auto">
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            The fixed price model is a project-based engagement where the total
            cost, timeline, and deliverables are defined and agreed upon before
            development begins. Kodion Softwares thoroughly analyzes your
            requirements, creates a detailed project plan, and delivers the
            final product at the agreed price — with no hidden fees or cost
            overruns. This model is ideal for businesses with a clear vision,
            well-documented requirements, and a preference for budget certainty.
            You know exactly what you&apos;re paying for and when you&apos;ll
            receive it.
          </p>
        </div>
      </ContentSection>

      <ContentSection
        title={
          <WobbleText
            text="Why Choose the Fixed Price Model?"
            className="text-5xl font-bold"
          />
        }
        subtitle="BENEFITS"
        background="white"
        className="opacity-100 dark:opacity-95 m-auto max-w-7xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {fixPricebenefits.map((benefit) => (
            <div
              key={benefit.title}
              className="block p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {benefit.description}
              </p>
              
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection
        title={
          <WobbleText
            text="What's Included in the Fixed Price Model?"
            className="text-5xl font-bold"
          />
        }
        subtitle="FEATURES"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fixPriceFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 block p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <FaCheckCircle className="text-primary-500 text-2xl flex-shrink-0 mt-1" />
                <p className="text-gray-700 dark:text-gray-300 text-lg">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ContentSection>

      <ContentSection
        title={
          <WobbleText
            text="How the Fixed Price Model Works"
            className="text-5xl font-bold"
          />
        }
        subtitle="PROCESS"
        background="white"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: <FaPencilAlt className="text-white text-2xl" />,
                title: "Requirements Gathering",
                description:
                  "We analyze your project requirements and define the scope in detail.",
              },
              {
                icon: <FaHandshake className="text-white text-2xl" />,
                title: "Proposal & Quote",
                description:
                  "Receive a detailed proposal with fixed pricing and timeline.",
              },
              {
                icon: <FaCode className="text-white text-2xl" />,
                title: "Development",
                description:
                  "Our team builds your project according to the agreed specifications.",
              },
              {
                icon: <FaRocket className="text-white text-2xl" />,
                title: "Delivery & Support",
                description:
                  "Project delivery with testing, documentation, and ongoing support.",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/contact"
              className="text-primary-500 hover:text-primary-600 font-semibold inline-flex items-center gap-2 transition-colors"
            >
              Start Your Project <FaArrowRight className="text-sm" />
            </Link>
          </div>
        </div>
      </ContentSection>

      <ContentSection
        title={
          <WobbleText
            text="Ideal Projects for Fixed Price Engagement"
            className="text-5xl font-bold"
          />
        }
        subtitle="BEST FOR"
        background="gradient"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-5xl mx-auto px-6">
          <ul className="grid md:grid-cols-2 gap-6 mt-10">
            <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
              <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                <CheckSquare className="w-6 h-6" />
              </span>
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                Projects with well-defined requirements and scope
              </p>
            </li>

            <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
              <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                <DollarSign className="w-6 h-6" />
              </span>
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                Fixed budget constraints and strict timelines
              </p>
            </li>

            <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
              <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                <Calendar className="w-6 h-6" />
              </span>
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                Small to medium-sized projects (2-6 months)
              </p>
            </li>

            <li className="flex items-center gap-4 p-6 rounded-2xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1">
              <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500">
                <Lock className="w-6 h-6" />
              </span>
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                Projects where requirements are unlikely to change
              </p>
            </li>
          </ul>
        </div>
      </ContentSection>

      {/* FAQ Section */}
      <ContentSection
        title={
          <WobbleText
            text="Frequently Asked Questions"
            className="text-5xl font-bold"
          />
        }
        subtitle="FAQ"
        background="white"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-4xl mx-auto space-y-6">
          {faqItems.map((faq, index) => (
            <div
              key={index}
              className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl shadow-md"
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
      </ContentSection>

      {/* Cross-Links to Other Models */}
      <ContentSection
        title={
          <WobbleText
            text="Explore Our Other Business Models"
            className="text-5xl font-bold"
          />
        }
        subtitle="COMPARE MODELS"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <Link
            href="/business-models/dedicated-team"
            aria-label="Learn more about the Dedicated Team engagement model"
            className="block p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Dedicated Team Model
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Get a fully committed development team that works exclusively on
              your project with full control and team stability.
            </p>
            <span className="inline-flex items-center gap-2 text-primary-500 font-semibold mt-4">
              Learn More <FaArrowRight className="text-sm" />
            </span>
          </Link>
          <Link
            href="/business-models/time-material"
            aria-label="Learn more about the Time & Material engagement model"
            className="block p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Time & Material Model
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Flexible hourly billing model ideal for agile projects with
              evolving requirements. Pay only for actual work done.
            </p>
            <span className="inline-flex items-center gap-2 text-primary-500 font-semibold mt-4">
              Learn More <FaArrowRight className="text-sm" />
            </span>
          </Link>
        </div>
      </ContentSection>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-br from-[#232f3e] via-[#1a1000] to-[#0d0d0d]">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get a Fixed Price Quote?
          </h2>
          <p className="text-gray-400 mb-10 text-lg">
            Share your project requirements and receive a detailed proposal with
            a guaranteed price, timeline, and deliverables — no obligations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              Request a Free Quote{" "}
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-white bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              View Our Portfolio
            </Link>
          </div>
        </div>
      </section>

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
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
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
            name: "Fixed Price Software Development",
            provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
            description:
              "Fixed price software development with guaranteed timelines and zero cost overruns. Kodion Softwares delivers projects on time and on budget.",
            url: "https://www.kodionsoftwares.com/business-models/fixed-price",
          }),
        }}
      />
    </main>
  );
}
