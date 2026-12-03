import Image from 'next/image';
import Link from 'next/link';
import CountUp from '@/app/components/CountUp';
import { FaCircle } from 'react-icons/fa';
import { aboutStats, aboutValues, aboutPageFAQs } from '@/app/data/company';
import WobbleText from '../components/WobbleText';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import SectionBadge from '../components/SectionBadge';
import { yearsExperience } from '@/app/utils/companyAge';

/*
 * Server Component.
 *
 * This page is static content — it previously hydrated the whole tree only to
 * run framer-motion entrance animations. Those are removed, so the markup is
 * server-rendered with zero hydration cost. The few genuinely interactive
 * pieces stay as their own client islands: <CountUp> (scroll-triggered count),
 * <WobbleText> (hover effect), and <CTASection>. The FAQ uses the native
 * <details>/<summary> element — no JavaScript needed to expand/collapse.
 */
export default function AboutContent() {
  return (
    // id="home" + tabIndex make the global "Skip to main content" link land
    // on a focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen bg-white dark:bg-[#0a0a0a] focus:outline-none">

      {/* ===== HERO SECTION ===== */}
      <section className="pt-8 pb-16 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="mb-4">
            <SectionBadge title="ABOUT US" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            About Kodion Softwares —
            <br />Custom Software Development Company
          </h1>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Empowering businesses with smart tools, real-time insights, and secure solutions — from Mohali, India to 100+ clients worldwide.
          </p>
          <div className="relative w-full max-w-4xl mx-auto aspect-[16/9] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
            <Image
              src="/kodion-softwares-team-mohali.jpg"
              alt="Kodion Softwares software development team working together"
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ===== OUR STORY + STATS ===== */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <SectionBadge title="OUR STORY" className="mb-3" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                Our Story: {yearsExperience} Years of Building
                <br />Scalable Software Solutions
              </h2>
            </div>
            <div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-primary-500 to-secondary-500 hover:shadow-lg transition-all duration-300"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {aboutStats.map((stat, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl p-6 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-1">
                  <CountUp value={stat.number} />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              Founded in 2017 in Mohali, Punjab, India, Kodion Softwares started with a simple mission:
              to help businesses harness the power of technology. What began as a small team of passionate
              developers has grown into a full-service custom software development company serving clients
              across 25+ industries worldwide.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              Over the past {yearsExperience} years, we have delivered 800+ projects for 100+ clients,
              specializing in{' '}
              <Link href="/services/web-development" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium">web development</Link>,{' '}
              <Link href="/services/mobile-app-development" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium">mobile app development</Link>,{' '}
              and{' '}
              <Link href="/services/ai-development" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium">AI-powered solutions</Link>.
              Our team works with technologies like React, Next.js, Node.js, Python, Flutter, and TensorFlow
              to build scalable, secure software that drives real business results.
            </p>
          </div>
        </div>
      </section>

      {/* ===== WHAT DRIVES US ===== */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-[#0a0a0a] cv-auto">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left - Image */}
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
                <Image
                  src="/software-development-phase.png"
                  alt="Kodion Softwares team collaborating on custom software solutions"
                  fill
                  sizes="(max-width: 1024px) 100vw, 576px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right - Content */}
            <div className="w-full lg:w-1/2 space-y-6">
              <SectionBadge title="WHAT DRIVES US" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                What Drives Kodion Softwares: Our Mission in Software Development
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                As a leading custom software development company based in Mohali, India, our mission is
                to build solutions that are not just powerful, but practical — designed to remove friction,
                protect data, and empower teams to focus on innovation, not operations. We serve startups,
                SMEs, and enterprises across healthcare, fintech, e-commerce, education, and more.
              </p>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Our Vision</h3>
                <ul className="space-y-3">
                  {[
                    'To bridge data and decision-making with real-time intelligence',
                    'To empower tech teams through seamless, scalable tools',
                    'To set the standard for smart, secure digital operations',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                      <FaCircle className="text-primary-500 text-[6px] mt-2 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR VALUES ===== */}
      <section className="py-16 px-4 cv-auto">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 md:mb-16">
            <SectionBadge title="OUR VALUES" className="mb-3" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
              <WobbleText text="What We Truly Stand For" className="text-5xl font-bold " /><br />
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aboutValues.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="flex flex-col items-center text-center p-8 rounded-2xl bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 hover:border-primary-500/30 transition-colors duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/10 to-secondary-500/10 dark:from-primary-500/20 dark:to-secondary-500/20 flex items-center justify-center mb-5">
                    <Icon className="text-primary-500 text-2xl" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="py-16 px-4 cv-auto">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <SectionBadge title="FAQ" className="mb-3" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-3">
              Frequently Asked{' '}
              <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </div>

          <div className="space-y-4">
            {aboutPageFAQs.map((faq, index) => (
              <details
                key={index}
                className="group bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer p-6 text-left font-semibold text-gray-900 dark:text-white">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="ml-4 text-primary-500 group-open:rotate-45 transition-transform duration-200 text-xl"
                  >
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection content={ctaContent['/about']} />

    </main>
  );
}
