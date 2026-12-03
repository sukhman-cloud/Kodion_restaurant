import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/app/components/page/PageHero";
import SectionBadge from "@/app/components/SectionBadge";
import WobbleText from "@/app/components/WobbleText";
import Link from "next/link";
import CTASection from "@/app/components/CTASection";
import { ctaContent } from "@/app/data/ctaData";
import { SITE_URL } from "@/app/data/businessInfo";
import {
  FaHeartbeat,
  FaShieldAlt,
  FaLock,
  FaCheckCircle,
  FaArrowRight,
  FaUserMd,
  FaHospital,
  FaFileMedical,
  FaLaptopMedical,
  FaFileInvoiceDollar,
  FaMobile,
  FaGlobe,
} from "react-icons/fa";

const PATH = "/industries/healthcare";

export const metadata: Metadata = {
  title: "Healthcare Software Development | Kodion",
  description:
    "Kodion Softwares builds HIPAA-compliant healthcare software — telemedicine, HMS, EHR & patient portals. HL7 FHIR ready. Start your project today.",
  // keywords:
  //   "healthcare software development, HIPAA compliant software, telemedicine platform development, hospital management system, EHR development, patient portal development",
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}${PATH}`,
    title: "Healthcare Software Development | Kodion",
    description:
      "Kodion Softwares builds HIPAA-compliant healthcare software — telemedicine, HMS, EHR & patient portals. HL7 FHIR ready.",
    siteName: "Kodion Softwares",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Healthcare Software Development Solutions - Kodion Softwares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Healthcare Software Development | Kodion",
    description:
      "Kodion Softwares builds HIPAA-compliant healthcare software — telemedicine, HMS, EHR & patient portals. HL7 FHIR ready.",
    images: ["/og-image.png"],
  },
};

export default function HealthcarePage() {
  const faqItems = [
    {
      question: "What is HIPAA-compliant software development?",
      answer:
        "HIPAA-compliant software development means building applications that meet the Health Insurance Portability and Accountability Act standards for protecting patient health information (PHI). This includes end-to-end encryption, access controls, audit logging, secure data storage, and regular security assessments. At Kodion Softwares, HIPAA compliance is built into our architecture from day one.",
    },
    {
      question: "How long does it take to build a telemedicine platform?",
      answer:
        "A basic telemedicine platform with video consultations, scheduling, and e-prescriptions typically takes 3–5 months. A comprehensive platform with multi-provider networks, insurance verification, pharmacy integration, and EHR interoperability may take 6–9 months. We work in agile sprints so you can launch an MVP early and iterate.",
    },
    {
      question:
        "Can you integrate with existing hospital systems like Epic or Cerner?",
      answer:
        "Yes. We build healthcare solutions with HL7 FHIR and other interoperability standards, enabling seamless integration with major EHR systems like Epic, Cerner, and Allscripts. Our API-first approach ensures your new platform works alongside existing hospital infrastructure.",
    },
    {
      question: "Do you build health monitoring and wearable integration apps?",
      answer:
        "Absolutely. We develop health monitoring applications that sync with wearable devices (Apple Watch, Fitbit, Garmin, etc.) to track vitals, activity, and sleep patterns in real time. Our AI-powered anomaly detection can trigger early warning alerts for at-risk patients and notify healthcare providers automatically.",
    },
  ];

  return (
    <main className="min-h-screen">
      <PageHero
        subtitle="HEALTHCARE TECHNOLOGY"
        title="Healthcare Software Development Solutions"
        description="We build HIPAA-compliant healthcare solutions that improve patient outcomes and streamline medical operations. From telemedicine to hospital management, we cover the full healthcare spectrum."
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
            Healthcare organizations face unique challenges — strict regulatory
            requirements, sensitive patient data, complex clinical workflows,
            and the need for real-time interoperability between systems. Kodion
            Softwares specializes in building custom healthcare software that
            meets HIPAA, SOC 2, HL7 FHIR, and GDPR standards while delivering
            exceptional user experiences for patients, clinicians, and
            administrators. From AI-assisted diagnostics to remote patient
            monitoring, we help hospitals, clinics, telehealth startups, and
            pharmaceutical companies transform care delivery through technology.
          </p>
        </div>
      </section>

      {/* ── 1: Horizontal compliance badge strip ── */}
      <section className="py-12 bg-gray-50 dark:bg-gray-950 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-x-14 gap-y-6">
            {[
              { icon: FaShieldAlt, label: "HIPAA Compliant" },
              { icon: FaLock, label: "SOC 2 Certified" },
              { icon: FaGlobe, label: "HL7 FHIR Ready" },
              { icon: FaCheckCircle, label: "GDPR Compliant" },
            ].map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.label}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/15 to-secondary-500/15 dark:from-primary-500/25 dark:to-secondary-500/25 border border-primary-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-primary-500 text-base" />
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white">
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 2: Metrics split — statement left + outcome metrics right ── */}
      <section className="py-16 bg-white dark:bg-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-radial from-secondary-500/6 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <SectionBadge title="Digital Transformation" className="mb-6" />
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-[1.1] mb-8">
                <WobbleText
                  text="Revolutionizing patient care with"
                  className="text-4xl md:text-5xl lg:text-6xl font-bold"
                />
                <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">
                  {" "}
                  technology.
                </span>
              </h2>
              <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed">
                From AI-assisted diagnostics to remote patient monitoring,
                technology is reshaping how care is delivered. We help
                healthcare organizations build custom solutions designed for
                compliance, security, and scale — working with hospitals,
                clinics, telehealth startups, and pharmaceutical companies.
              </p>
            </div>
            {/* Right — outcome metrics with visual bars */}
            <div className="space-y-8">
              {[
                {
                  metric: "45%",
                  label: "Improved Patient Outcomes",
                  desc: "Data-driven insights for better diagnosis and proactive monitoring.",
                  width: "w-[45%]",
                },
                {
                  metric: "60%",
                  label: "Reduced Admin Burden",
                  desc: "Automated workflows that free clinicians to focus on patient care.",
                  width: "w-[60%]",
                },
                {
                  metric: "3x",
                  label: "Faster Decision Making",
                  desc: "Real-time analytics dashboards for clinical and operational intelligence.",
                  width: "w-[75%]",
                },
                {
                  metric: "40%",
                  label: "Lower Operational Costs",
                  desc: "Digital automation that drives efficiency gains and waste reduction.",
                  width: "w-[40%]",
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      {item.label}
                    </h3>
                    <span className="text-2xl font-black bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent leading-none">
                      {item.metric}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-gray-800 mb-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 ${item.width}`}
                    />
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3: Solutions — zigzag alternating feature sections ── */}
      <section className="bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto text-center px-6 pt-24 md:pt-32 pb-4">
          <SectionBadge title="Healthcare Capabilities" className="mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            <WobbleText
              text="Healthcare Software We Build"
              className="text-4xl md:text-5xl font-bold"
            />
          </h2>
        </div>

        {[
          {
            icon: FaLaptopMedical,
            title: "Telemedicine Platforms",
            desc: "HD video consultations with e-prescriptions, scheduling, and integrated pharmacy delivery. Our platforms support multi-provider networks, patient queue management, real-time vitals monitoring during consultations, and insurance eligibility verification.",
            bullets: [
              "HD video with screen sharing",
              "E-prescriptions & pharmacy integration",
              "Multi-provider scheduling",
            ],
            image: "/images/healthcare-telemedicine.webp",
            alt: "Custom telemedicine platform with video consultations and e-prescriptions",
          },
          {
            icon: FaHospital,
            title: "Hospital Management Systems",
            desc: "Comprehensive HMS covering patient records, appointment scheduling, billing, lab integration, and staff management. Designed for facilities ranging from small clinics to large hospitals with real-time bed availability and automated shift scheduling.",
            bullets: [
              "Patient lifecycle management",
              "Lab & pharmacy integration",
              "Real-time bed tracking",
            ],
            image: "/images/healthcare-hms.webp",
            alt: "Hospital management system dashboard with patient records and scheduling",
          },
          {
            icon: FaFileMedical,
            title: "Electronic Health Records",
            desc: "Secure, interoperable EHR systems with clinical workflows, decision support, and patient history management. Built with HL7 FHIR standards for seamless data exchange between providers, with AI-powered clinical alerts.",
            bullets: [
              "HL7 FHIR interoperability",
              "AI clinical decision support",
              "Longitudinal patient records",
            ],
            image: "/images/healthcare-ehr.webp",
            alt: "Electronic health records system with HL7 FHIR interoperability",
          },
          {
            icon: FaUserMd,
            title: "Patient Portals",
            desc: "Self-service portals empowering patients to book appointments, access reports, refill prescriptions, and message doctors securely. Includes family member access, health education resources, and integrated payment processing.",
            bullets: [
              "Self-service appointment booking",
              "Secure doctor messaging",
              "Family account management",
            ],
            image: "/images/healthcare-patient-portal.webp",
            alt: "Patient portal software for appointment booking and secure messaging",
          },
          {
            icon: FaFileInvoiceDollar,
            title: "Medical Billing & RCM",
            desc: "Automated billing with insurance claims processing, revenue cycle management, denial tracking, and compliance reporting. Our solutions reduce claim rejections by 80% and accelerate payment cycles.",
            bullets: [
              "Automated claims processing",
              "80% fewer denials",
              "Revenue cycle optimization",
            ],
            image: "/images/healthcare-billing.webp",
            alt: "Medical billing and revenue cycle management software dashboard",
          },
          {
            icon: FaMobile,
            title: "Health Monitoring IoT",
            desc: "Wearable-connected applications tracking vitals, activity, and sleep patterns with real-time alerts for healthcare providers. Includes AI-powered anomaly detection, emergency SOS triggers, and medication reminders.",
            bullets: [
              "Wearable device integration",
              "AI anomaly detection",
              "Emergency SOS alerts",
            ],
            image: "/images/healthcare-iot.webp",
            alt: "Health monitoring IoT application with wearable device integration",
          },
        ].map((item, index) => {
          const Icon = item.icon;
          const isEven = index % 2 === 0;
          return (
            <div key={item.title} className="py-16">
              <div className="max-w-7xl mx-auto px-6">
                <div
                  className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 lg:gap-20 items-center`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                        <Icon className="text-white text-lg" />
                      </div>
                      <span className="text-xs font-bold tracking-widest uppercase text-primary-500">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-5 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                      {item.desc}
                    </p>
                    <ul className="space-y-3">
                      {item.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                        >
                          <FaCheckCircle className="text-primary-500 text-sm flex-shrink-0" />
                          <span className="font-medium">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex-1 w-full">
                    <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl shadow-black/10 group">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        quality={75}
                        loading={index === 0 ? undefined : 'lazy'}
                        priority={index === 0}
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                      <div className="absolute bottom-5 left-5 flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/90 dark:bg-black/70 backdrop-blur-sm rounded-xl flex items-center justify-center">
                          <Icon className="text-primary-500 text-base" />
                        </div>
                        <span className="text-sm font-bold text-white drop-shadow-lg">
                          {item.title}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* ── 4: Case Studies — vertical dot timeline ── */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <SectionBadge title="Case Studies" className="mb-4" />
            <div className="mb-14">
              <h2 className="text-6xl md:text-5xl font-bold text-gray-900 dark:text-white">
                <WobbleText
                  text="Healthcare Projects That Save Lives"
                  className="text-4xl md:text-5xl font-bold leading-tight"
                />
              </h2>
            </div>
          </div>

          <div className="relative ml-4 md:ml-8">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-secondary-500 to-accent-500 opacity-30" />

            <div className="space-y-16">
              {[
                {
                  year: "2024",
                  name: "MediConnect Telemedicine",
                  desc: "A telemedicine platform with HD video consultations, e-prescriptions, and integrated pharmacy delivery. Supports multi-provider scheduling, patient queue management, and insurance verification — serving clinicians and patients at scale.",
                  tech: ["React", "WebRTC", "Node.js", "PostgreSQL", "AWS"],
                },
                {
                  year: "2023",
                  name: "HealthTrack HMS",
                  desc: "A hospital management system handling patient records, appointments, billing, and lab integration for large-scale facilities. Features real-time bed tracking, automated shift management, and department-level financial analytics.",
                  tech: ["Next.js", "Java", "MySQL", "Docker"],
                },
                {
                  year: "2024",
                  name: "VitalSync Wearable App",
                  desc: "A health monitoring app syncing with wearable devices to track vitals and sleep in real time. AI-powered anomaly detection triggers early warning alerts for at-risk patients in real time.",
                  tech: ["Flutter", "Firebase", "Python", "TensorFlow"],
                },
              ].map((project) => (
                <div key={project.name} className="relative pl-12 md:pl-16">
                  <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 -translate-x-[5px] ring-4 ring-primary-500/10 dark:ring-primary-500/5" />
                  <span className="text-xs font-bold tracking-widest text-primary-500 mb-2 block">
                    {project.year}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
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
              ))}
            </div>
          </div>

          {/* Inline CTA after case studies */}
          <div className="mt-12 ml-4 md:ml-8 pl-12 md:pl-16">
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

      <CTASection content={ctaContent["/industries/healthcare"]} />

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
            name: "Healthcare Software Development",
            provider: { "@id": "https://www.kodionsoftwares.com/#organization" },
            description:
              "HIPAA-compliant healthcare software development including telemedicine platforms, hospital management systems, EHR, and patient portals.",
            url: "https://www.kodionsoftwares.com/industries/healthcare",
          }),
        }}
      />
    </main>
  );
}
