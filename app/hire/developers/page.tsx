import type { Metadata } from "next";
import PageHero from "@/app/components/page/PageHero";
import ContentSection from "@/app/components/page/ContentSection";
import ServiceCard from "@/app/components/page/ServiceCard";
import Link from "next/link";
import WobbleText from "@/app/components/WobbleText";
import { developers, developerhiringProcess, benefits } from "@/app/data/hire";
import CTASection from "@/app/components/CTASection";
import { ctaContent } from "@/app/data/ctaData";
import { SITE_URL } from "@/app/data/businessInfo";
import { yearsSinceFounding } from "@/app/utils/companyAge";

const TITLE = "Hire Expert Software Developers in India | Kodion Softwares";
const DESCRIPTION =
  "Hire pre-vetted React, Node.js, Python, Flutter & full-stack developers from India. Flexible hourly, part-time or full-time models from $25/hr.";
const PATH = "/hire/developers";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords:
  //   "hire software developers, hire React developers, hire Node.js developers, hire Python developers, hire Flutter developers, remote developers India, dedicated development team",
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}${PATH}`,
    siteName: "Kodion Softwares",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hire Expert Software Developers from Kodion Softwares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const developerFAQs = [
  {
    question: "How quickly can I onboard a developer?",
    answer:
      "Our developers can be onboarded within 48 hours of approval. We handle all the setup so you can start working immediately.",
  },
  {
    question: "Can I switch between hiring models?",
    answer:
      "Yes, you can upgrade or change your hiring model at any time — from hourly to part-time or full-time — based on your project needs.",
  },
  {
    question: "What time zones do your developers work in?",
    answer:
      "Our developers, based in Mohali, India, are flexible with time zones and can overlap with US, UK, European, and APAC business hours.",
  },
  {
    question: "Can I interview the developer before hiring?",
    answer:
      "Absolutely. You conduct technical interviews with shortlisted candidates before making any commitment. There is no obligation until you are satisfied.",
  },
  {
    question: "What if I am not satisfied with the developer?",
    answer:
      "We offer a replacement guarantee. If the developer is not the right fit, we will match you with another pre-vetted candidate at no extra cost.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: developerFAQs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Hire Software Developers",
  description:
    "Hire pre-vetted software developers skilled in React, Node.js, Python, and more from Kodion Softwares.",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: "Worldwide",
  serviceType: "Staff Augmentation",
};

export default function HireDevelopersPage() {
  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      {/* Inline JSON-LD in the SSR HTML — no next/script client runtime. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <PageHero
        subtitle="HIRE DEVELOPERS"
        title="Hire Expert Software Developers — Pre-Vetted & Ready in 48 Hours"
        description="Looking to hire software developers for your next project? Access Kodion's pool of pre-vetted React, Node.js, Python, and full-stack developers based in Mohali, India. Scale your team with flexible hiring models starting at $25/hour."
      />

      <ContentSection
        title={
          <WobbleText
            text="Skilled Developers Available for Hire"
            className="text-5xl font-bold"
          />
        }
        subtitle="EXPERTISE"
        background="white"
        className="opacity-100 dark:opacity-95 flex justify"
      >
        <div className="max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {developers.map((dev, index) => (
              <ServiceCard
                key={dev.title}
                title={dev.title}
                description={dev.description}
                icon={dev.icon}
                features={dev.features}
                index={index}
              />
            ))}
          </div>
        </div>
      </ContentSection>

      <ContentSection
        title={
          <WobbleText
            text="Why Hire Developers From Kodion?"
            className="text-5xl font-bold"
          />
        }
        subtitle="BENEFITS"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-5xl mx-auto text-center mb-10">
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            With {yearsSinceFounding}+ years of experience and 800+ projects delivered, Kodion Softwares is a trusted custom software development
            company based in Mohali, Punjab, India. Our developers are rated 4.9/5 on Upwork and have helped 100+ clients
            worldwide build scalable{' '}
            <Link href="/services/web-development" className="text-primary-500 hover:text-primary-600 font-medium">web applications</Link>,{' '}
            <Link href="/services/mobile-app-development" className="text-primary-500 hover:text-primary-600 font-medium">mobile apps</Link>, and{' '}
            <Link href="/services/ai-development" className="text-primary-500 hover:text-primary-600 font-medium">AI-powered solutions</Link>.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="block p-6 bg-white dark:bg-black rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 group"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl transition-all duration-300"
          >
            Hire Developers Now
          </Link>
        </div>
      </ContentSection>

      <ContentSection
        title={
          <WobbleText text="Hiring Process" className="text-5xl font-bold" />
        }
        subtitle="HOW IT WORKS"
        background="white"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {developerhiringProcess.map((item, index) => (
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
        </div>
      </ContentSection>

      <ContentSection
        title={
          <WobbleText text="Hiring Models" className="text-5xl font-bold" />
        }
        subtitle="FLEXIBLE OPTIONS"
        background="gradient"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Hourly",
              description:
                "Pay for actual hours worked. Perfect for short-term projects or ongoing tasks.",
              priceAmount: "$25",
              priceLabel: "/hour",
              pricePrefix: "STARTING AT",
            },
            {
              title: "Part-Time",
              description:
                "4 hours/day commitment. Great for medium-sized projects and extended support.",
              priceAmount: "$800",
              priceLabel: "/month",
              pricePrefix: "STARTING AT",
            },
            {
              title: "Full-Time",
              description:
                "8 hours/day dedicated resource. Best for long-term projects and dedicated teams.",
              priceAmount: "$3000",
              priceLabel: "/month",
              pricePrefix: "STARTING AT",
              popular: true,
            },
          ].map((model, index) => (
            <div
              key={index}
              className={`relative bg-white dark:bg-zinc-900 rounded-2xl p-8 transition-shadow duration-300 hover:shadow-md ${
                model.popular
                  ? "ring-2 ring-orange-400 dark:ring-orange-500"
                  : "ring-1 ring-gray-100 dark:ring-zinc-800"
              }`}
            >
              {model.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-orange-400 to-amber-500 text-white text-[10px] font-bold tracking-widest uppercase">
                  MOST POPULAR
                </span>
              )}

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {model.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {model.description}
              </p>

              <div className="flex flex-col gap-0.5 mt-auto">
                <span className="text-[10px] font-semibold tracking-widest text-gray-500 dark:text-gray-400 uppercase">
                  {model.pricePrefix}
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    <span aria-hidden="true">↗</span> {model.priceAmount}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    {model.priceLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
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
        <div className="max-w-3xl mx-auto space-y-4">
          {developerFAQs.map((faq, index) => (
            <details
              key={index}
              className="group bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden"
            >
              <summary className="flex items-center justify-between cursor-pointer p-6 text-left font-semibold text-gray-900 dark:text-white">
                {faq.question}
                <span className="ml-4 text-primary-500 group-open:rotate-45 transition-transform duration-200 text-xl">
                  +
                </span>
              </summary>
              <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </ContentSection>

      {/* Explore Other Roles */}
      <ContentSection
        title={
          <WobbleText
            text="Explore Other Roles"
            className="text-5xl font-bold"
          />
        }
        subtitle="ALSO LOOKING FOR?"
        background="gray"
        className="opacity-100 dark:opacity-95"
      >
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/hire/designers"
            className="block p-6 bg-white dark:bg-black rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 group"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">
              Hire UI/UX Designers
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Expert designers skilled in Figma, wireframing, and branding —
              from $30/hr.
            </p>
          </Link>
          <Link
            href="/hire/project-managers"
            className="block p-6 bg-white dark:bg-black rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-300 group"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">
              Hire Project Managers
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              PMP & CSM certified PMs for agile software delivery — from $35/hr.
            </p>
          </Link>
        </div>
      </ContentSection>

      <CTASection content={ctaContent["/hire/developers"]} />
    </main>
  );
}
