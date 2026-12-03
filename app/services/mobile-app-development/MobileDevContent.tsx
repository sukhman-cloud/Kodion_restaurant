import { Appservices, appTypes } from "@/app/data/services";
import PageHero from "@/app/components/page/PageHero";
import ContentSection from "@/app/components/page/ContentSection";
import StackedServiceCards from "@/app/components/StackedServiceCards";
import Link from "next/link";
import HeroBackground from "@/app/components/HeroBackground";
import WobbleText from "@/app/components/WobbleText";
import MobileOrbitSection from "@/app/components/MobileOrbitSection";
import MobileDevProcess from "./MobileDevProcess";
import SectionBadge from "@/app/components/SectionBadge";
import FaqSection from "@/app/components/FaqSection";
import { mobileAppFaqs } from "@/app/data/faqs";

/*
 * Server Component (it already had no 'use client', but it carried dead
 * `framer-motion` and `react-icons` imports that pulled those modules into the
 * route graph — removed). Its heavy children — HeroBackground, MobileOrbitSection,
 * StackedServiceCards, MobileDevProcess — are now Server Components too.
 */
const mobileServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Custom iOS & Android Mobile App Development Services",
  description:
    "Native and cross-platform mobile app development for iOS and Android using Flutter, React Native, Swift, and Kotlin. MVP delivery in 4-8 weeks.",
  provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
  serviceType: "Mobile App Development",
  areaServed: "Worldwide",
  url: "https://www.kodionsoftwares.com/services/mobile-app-development",
};

export default function MobileAppDevContent() {
  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen focus:outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mobileServiceSchema) }}
      />
      <div className="relative min-h-[500px]">
        <HeroBackground />
        <PageHero
          subtitle="SERVICES"
          title="Custom iOS & Android Mobile App Development Services for Startups & Enterprises"
          description="Build powerful, scalable mobile applications that users love. From native iOS and Android apps to cross-platform Flutter and React Native solutions, we deliver exceptional mobile experiences with MVP delivery in 4-8 weeks."
        />
      </div>

      <MobileOrbitSection />

      <ContentSection
        title={
          <WobbleText
            text="Our Mobile Development Services"
            className="text-5xl font-bold"
          />
        }
        subtitle="WHAT WE BUILD"
        background="white"
        className="opacity-100 dark:opacity-95"
      >
        <StackedServiceCards services={Appservices} />
      </ContentSection>

      <ContentSection
        title={
          <WobbleText
            text="Types of Apps We Build"
            className="text-5xl font-bold"
          />
        }
        subtitle="INDUSTRIES"
        background="gray"
        className="opacity-100 dark:opacity-95 cv-auto"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {appTypes.map((type, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-md"
              >
                <div className="text-2xl">{type.icon}</div>
                <p className="text-center text-sm font-semibold text-gray-800 dark:text-gray-200">
                  {type.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ContentSection>

      <ContentSection
        title={
          <WobbleText
            text="Development Process"
            className="text-5xl font-bold"
          />
        }
        subtitle="HOW WE WORK"
        background="white"
        className="opacity-100 dark:opacity-95 cv-auto"
      >
        <MobileDevProcess />
      </ContentSection>

      {/* Who It's For */}
      <ContentSection
        title={
          <WobbleText
            text="Who Our Mobile App Services Are For"
            className="text-5xl font-bold"
          />
        }
        subtitle="INDUSTRIES WE SERVE"
        background="white"
        className="opacity-100 dark:opacity-95 cv-auto"
      >
        <div className="max-w-5xl mx-auto">
          <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed mb-8 text-center">
            Our mobile app development services are trusted by startups
            launching their first MVP, mid-market companies digitizing their
            operations, and enterprises building customer-facing apps at scale.
            We have delivered mobile solutions across e-commerce, healthcare,
            fintech, education, logistics, food delivery, real estate, and
            fitness — serving clients in the US, UK, UAE, and India.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Startups & MVPs
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Launch your mobile app idea fast with a lean MVP built in 4-8
                weeks. We validate your concept, build the core features, and
                ship to the App Store and Google Play so you can start gathering
                real user feedback.
              </p>
            </div>
            <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Enterprise Mobile Apps
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                We build internal tools, field service apps, and customer
                portals for enterprises that need offline-first functionality,
                role-based access, and integration with existing ERP, CRM, or
                legacy systems.
              </p>
            </div>
            <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                App Modernization
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Rebuild or migrate your existing mobile app to a modern
                framework like Flutter or React Native. We improve performance,
                update the UI, and add new features while preserving your
                existing user base and data.
              </p>
            </div>
          </div>
        </div>
      </ContentSection>

      <FaqSection
        faqs={mobileAppFaqs}
        relatedLinks={[
          { label: 'Flutter App Development', href: '/services/web-technologies/flutter' },
          { label: 'React Native Development', href: '/services/web-technologies/react-native' },
        ]}
      />

      
      <ContentSection background="gray" className="opacity-100 dark:opacity-95 cv-auto">
        <div className="text-center mb-16">
          <SectionBadge title="GET STARTED" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
            <WobbleText
              text="Ready to Build Your "
              className="text-5xl font-bold"
            />
            <span className="gradient-text">Mobile App?</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto">
            Let&apos;s discuss your mobile app idea and create a solution that
            drives business growth.
          </p>
          <div className="mt-8 relative flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:shadow-2xl transition-all duration-300"
            >
              Get a Free Mobile App Consultation
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-500/50 hover:text-primary-500 transition-all duration-300"
            >
              View Our Mobile Portfolio
            </Link>
          </div>
        </div>
      </ContentSection>
    </main>
  );
}
