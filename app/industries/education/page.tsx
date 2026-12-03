import type { Metadata } from "next";
import PageHero from "@/app/components/page/PageHero";
import SectionBadge from "@/app/components/SectionBadge";
import WobbleText from "@/app/components/WobbleText";
import Link from "next/link";
import CTASection from "@/app/components/CTASection";
import { ctaContent } from "@/app/data/ctaData";
import { SITE_URL } from "@/app/data/businessInfo";
import {
  FaGraduationCap,
  FaLaptop,
  FaChartBar,
  FaBookOpen,
  FaMobile,
  FaVideo,
  FaCertificate,
  FaArrowRight,
} from "react-icons/fa";

const PATH = "/industries/education";

export const metadata: Metadata = {
  title: "EdTech Software Development Solutions | Kodion Softwares",
  description:
    "Kodion Softwares develops custom EdTech solutions — LMS platforms, virtual classrooms, exam tools & student analytics. 10K+ students impacted. Talk to us.",
  // keywords:
  //   "education software development, edtech development, LMS development, virtual classroom platform, student analytics software, e-learning platform development",
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}${PATH}`,
    title: "EdTech Software Development Solutions | Kodion Softwares",
    description:
      "Kodion Softwares develops custom EdTech solutions — LMS platforms, virtual classrooms, exam tools & student analytics. 10K+ students impacted.",
    siteName: "Kodion Softwares",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "EdTech Software Development Solutions - Kodion Softwares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EdTech Software Development Solutions | Kodion Softwares",
    description:
      "Kodion Softwares develops custom EdTech solutions — LMS platforms, virtual classrooms, exam tools & student analytics. 10K+ students impacted.",
    images: ["/og-image.png"],
  },
};

export default function EducationPage() {
  const faqItems = [
    {
      question: "What types of education platforms do you build?",
      answer:
        "We build a full range of EdTech solutions including Learning Management Systems (LMS), virtual classroom platforms, student analytics dashboards, interactive course builders, exam and assessment tools, campus ERP systems, and mobile learning apps. Our platforms serve K-12 schools, universities, online academies, and corporate training programs.",
    },
    {
      question:
        "Can you build a platform that supports live virtual classrooms?",
      answer:
        "Yes. We build real-time virtual classroom platforms with HD video conferencing, screen sharing, digital whiteboards, breakout rooms, attendance tracking, and session recording. Our solutions are built to handle thousands of simultaneous live sessions without performance issues.",
    },
    {
      question: "Do your education platforms support SCORM and LTI compliance?",
      answer:
        "Absolutely. Our LMS platforms support SCORM 1.2, SCORM 2004, xAPI (Tin Can), and LTI standards for seamless content interoperability. This means you can import third-party courseware and integrate with other learning tools without vendor lock-in.",
    },
    {
      question: "How do you ensure data security for student information?",
      answer:
        "We follow industry best practices including end-to-end encryption, role-based access controls, FERPA and GDPR compliance, regular security audits, and secure cloud hosting. Student data privacy is built into the architecture from day one, not added as an afterthought.",
    },
  ];

  return (
    <main className="min-h-screen">
      <PageHero
        subtitle="EDTECH SOLUTIONS"
        title="Education & EdTech Software Development Solutions"
        description="We create innovative education technology platforms that make learning accessible, engaging, and measurable. From K-12 schools to global online academies, our solutions empower institutions and learners worldwide."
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
            Education is undergoing a digital transformation — and institutions
            that embrace technology are delivering better learning outcomes,
            reaching more students, and operating more efficiently. Kodion
            Softwares partners with schools, universities, online academies, and
            corporate training organizations to build custom EdTech platforms
            that engage learners, empower educators, and provide actionable
            analytics. With proven experience across the education sector,
            we bring deep domain expertise in LMS development, virtual
            classrooms, adaptive learning, and campus management systems.
          </p>
        </div>
      </section>

      {/* ── 1: Split intro — big statement left + stat boxes right ── */}
      <section className="py-24 bg-white dark:bg-black relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-radial from-accent-500/8 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
            <div className="lg:col-span-3">
             <div className="text-center sm:text-left">
               <SectionBadge title="Platform Overview" className="mb-6" />
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-[1.1] mb-8">
                <WobbleText
                  text="Build the future of"
                  className="text-4xl md:text-5xl lg:text-6xl font-bold"
                />
                <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">
                  {" "}
                  learning.
                </span>
              </h2>
             </div>
              <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl">
                Education is evolving faster than ever. We help you build
                platforms that engage students, empower educators, and deliver
                measurable outcomes at scale — with the latest in AI, real-time
                collaboration, and adaptive learning.
              </p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 gap-5">
              {[
                {
                  num: "10K+",
                  label: "Students Impacted",
                  gradient: "from-primary-500 to-secondary-500",
                },
                {
                  num: "800+",
                  label: "Projects Delivered",
                  gradient: "from-secondary-500 to-accent-500",
                },
                {
                  num: "98%",
                  label: "Client Satisfaction",
                  gradient: "from-accent-500 to-primary-500",
                },
                {
                  num: "15+",
                  label: "Countries Reached",
                  gradient: "from-primary-500 to-accent-500",
                },
              ].map((s) => (
                <div
                  key={s.label}
                  className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
                >
                  <p
                    className={`text-3xl font-black bg-gradient-to-r ${s.gradient} bg-clip-text text-transparent leading-none`}
                  >
                    {s.num}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-medium">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2: Table-style feature rows with alternating stripes ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-14 text-center">
            <SectionBadge title="What We Build" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              <WobbleText
                text="Comprehensive EdTech Development Solutions"
                className="text-4xl md:text-5xl font-bold"
              />
            </h2>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
            {[
              {
                icon: FaLaptop,
                title: "Learning Management Systems",
                desc: "Centralized platforms for course creation, delivery, progress tracking, certification workflows, and SCORM compliance. Supports large-scale concurrent learners with role-based access for students, teachers, and administrators.",
              },
              {
                icon: FaVideo,
                title: "Virtual Classrooms",
                desc: "Real-time collaborative environments with HD video, screen sharing, digital whiteboards, breakout rooms, attendance tracking, and session recording. Built to handle thousands of simultaneous live sessions without lag.",
              },
              {
                icon: FaChartBar,
                title: "Student Analytics",
                desc: "Dashboards surfacing actionable insights on attendance, engagement, and grades. AI-powered dropout prediction models help educators intervene before students fall behind with personalized recommendations.",
              },
              {
                icon: FaBookOpen,
                title: "Interactive Course Builders",
                desc: "Drag-and-drop authoring tools for rich multimedia courses with embedded quizzes, gamification badges, and adaptive learning paths that adjust to individual student pace — no coding required.",
              },
              {
                icon: FaCertificate,
                title: "Exam & Assessment Tools",
                desc: "Secure examination platforms with AI-powered proctoring, randomized question banks, auto-grading, plagiarism detection, and detailed performance analytics for high-stakes institutional assessments.",
              },
              {
                icon: FaMobile,
                title: "Mobile Learning Apps",
                desc: "Cross-platform apps with offline content access, push notification campaigns, micro-learning modules, and gamified progress tracking. Synced across all devices for learning anytime, anywhere.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex flex-col md:flex-row md:items-start gap-5 md:gap-8 p-6 md:p-8 ${index % 2 === 0 ? "bg-white dark:bg-black" : "bg-gray-50 dark:bg-gray-950"} ${index > 0 ? "border-t border-gray-200 dark:border-gray-800" : ""} group hover:bg-primary-50/50 dark:hover:bg-primary-950/20 transition-colors duration-300`}
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0 shadow-md shadow-primary-500/20 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-white text-sm" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary-500 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3: Horizontal circle process flow ── */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionBadge title="Our Process" className="mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              <WobbleText
                text="How We Build EdTech Solutions"
                className="text-4xl md:text-5xl font-bold"
              />
            </h2>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-16 left-[10%] right-[10%] h-px bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 opacity-30" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-6">
              {[
                {
                  num: "01",
                  title: "Discovery",
                  desc: "Analyzing goals, learner profiles, and curriculum requirements to define the right technology strategy.",
                },
                {
                  num: "02",
                  title: "Design",
                  desc: "Creating intuitive, learner-centric interfaces through wireframes, prototypes, and usability testing.",
                },
                {
                  num: "03",
                  title: "Development",
                  desc: "Building in iterative sprints with continuous integration, testing, and stakeholder feedback loops.",
                },
                {
                  num: "04",
                  title: "Launch & Scale",
                  desc: "Deploying with monitoring, performance tuning, and a roadmap for feature expansion at scale.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col items-center text-center relative"
                >
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 p-[2px] mb-6 z-10">
                    <div className="w-full h-full rounded-full bg-white dark:bg-black flex items-center justify-center">
                      <span className="text-3xl font-black bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                        {step.num}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-[220px]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4: Projects — giant numbered spotlights ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <SectionBadge title="Case Studies" className="mb-4" />
          <div className="mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              <WobbleText
                text="Our EdTech Projects"
                className="text-4xl md:text-5xl font-bold"
              />
            </h2>
          </div>
          </div>

          <div className="space-y-20">
            {[
              {
                name: "LearnSphere LMS",
                desc: "A comprehensive LMS with live classes, automated grading, progress analytics, and certification management for K-12 schools. Supports large-scale concurrent students with real-time collaboration, parent dashboards, and integrated attendance tracking.",
                tech: ["Next.js", "Django", "PostgreSQL", "WebRTC", "AWS"],
              },
              {
                name: "SkillBridge Online Academy",
                desc: "An online course marketplace with AI-powered learning paths that adapt to individual pace, blockchain-verified certifications, community forums, instructor analytics, revenue sharing models, and multi-language support for 30+ languages.",
                tech: ["React", "Node.js", "MongoDB", "Stripe"],
              },
              {
                name: "CampusConnect ERP",
                desc: "A university management platform handling the complete student lifecycle — admissions, enrollment, attendance, fee collection, exam scheduling, and alumni management. Integrated with biometric systems and parent communication modules.",
                tech: ["Angular", "Java", "MySQL", "Azure"],
              },
            ].map((project, index) => (
              <div key={project.name} className="group">
                <div className="flex items-start gap-6 md:gap-10">
                  <span className="text-7xl md:text-8xl font-black text-orange-200 dark:text-orange-900/60 shrink-0 pt-1 group-hover:text-orange-300 dark:group-hover:text-orange-700 transition-colors">
                    0{index + 1}
                  </span>
                  <div className="pt-3">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      {project.name}
                    </h3>
                    <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-4xl mb-5">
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
                <div className="w-full h-px bg-gradient-to-r from-primary-500/20 via-secondary-500/10 to-transparent mt-10" />
              </div>
            ))}
          </div>

          {/* Inline CTA after case studies */}
          <div className="mt-12">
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

      {/* ── FAQ Section ── */}
      <section className="py-16 bg-white dark:bg-black">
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
        </div>
      </section>

      {/* ── Cross-Links to Other Industries ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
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

      <CTASection content={ctaContent["/industries/education"]} />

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
            name: "EdTech Software Development",
            provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
            description:
              "Custom education technology development including LMS platforms, virtual classrooms, student analytics, and campus management systems.",
            url: "https://www.kodionsoftwares.com/industries/education",
          }),
        }}
      />
    </main>
  );
}
