'use client';
import { DevOpsservices, tools } from '@/app/data/services';
import { motion} from "framer-motion";
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import ServiceCard from '@/app/components/page/ServiceCard';
import WobbleText from '@/app/components/WobbleText';
import Link from 'next/link';
import SectionBadge from '@/app/components/SectionBadge';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';


const devopsProcess = [
  {
    step: '01',
    title: 'Discovery & Assessment',
    desc: 'We audit your current delivery pipeline, infrastructure, monitoring, and incident history. The output is a prioritized roadmap that focuses on the bottlenecks costing you the most — manual deploys, brittle environments, slow recovery, or security gaps.',
  },
  {
    step: '02',
    title: 'Pipeline & Infrastructure Design',
    desc: 'We design CI/CD workflows, container topology, and Infrastructure as Code modules tailored to your stack. Designs are reviewed with your engineering leads before a single line of automation ships, so the team owns the architecture from day one.',
  },
  {
    step: '03',
    title: 'Automated Build & Deploy',
    desc: 'Pipelines are implemented with GitHub Actions, GitLab CI, Jenkins, or ArgoCD — whatever fits your existing tooling. Builds run unit, integration, security, and contract tests, and deploys are gated by automated quality checks rather than human approvals.',
  },
  {
    step: '04',
    title: 'Observability & Hardening',
    desc: 'We instrument applications and infrastructure with Prometheus, Grafana, ELK, or Datadog so you can see what is happening in production at all times. SLOs, alerting rules, and runbooks are written alongside the code, not bolted on after launch.',
  },
  {
    step: '05',
    title: 'Handover & Continuous Improvement',
    desc: 'We document everything, train your team, and stay engaged for 30–90 days post-launch to fine-tune. After that we&apos;re available for retainer support, on-call coverage, or quarterly platform reviews — whatever level of partnership fits your needs.',
  },
];

const faqItems = [
  {
    question: 'What is DevOps and why does my business need it?',
    answer:
      'DevOps is a set of practices that combines software development and IT operations to shorten delivery cycles, increase deployment frequency, and improve software reliability. Businesses adopt DevOps to release features faster, recover from incidents quicker, and scale infrastructure without a proportional increase in cost. According to the DORA State of DevOps research, elite performers deploy 200x more frequently than low performers and recover from incidents 24x faster — outcomes that compound into a meaningful competitive advantage over time.',
  },
  {
    question: 'How long does it take to implement CI/CD pipelines?',
    answer:
      'A baseline CI/CD pipeline for a typical web or API application takes 2–4 weeks to deliver — including source-control workflows, automated testing, container builds, and a single-environment deployment. A full multi-environment pipeline with blue-green or canary deploys, automated rollback, and infrastructure provisioning typically takes 6–10 weeks. We deliver in incremental phases so you start shipping faster on day 14 while the later stages of the pipeline continue to roll out.',
  },
  {
    question: 'Do you work with our existing cloud provider?',
    answer:
      'Yes. We have certified engineers across AWS, Azure, Google Cloud, and DigitalOcean, plus deep experience with on-premise Kubernetes and hybrid setups. We meet you where you are. If you are choosing a provider for the first time, we will recommend one based on your workload profile, compliance requirements, team skills, and budget — rather than defaulting to whichever platform we know best.',
  },
  {
    question: 'How does Infrastructure as Code (IaC) reduce risk?',
    answer:
      'IaC replaces manual server configuration with version-controlled code, typically Terraform, Pulumi, or CloudFormation. Every infrastructure change is reviewed in a pull request, applied identically across environments, and rolled back like any other code change. This eliminates configuration drift between staging and production, gives you a complete audit trail of every infrastructure modification, and turns disaster recovery into a code replay rather than a multi-day manual reconstruction.',
  },
  {
    question: 'Can you help us achieve SOC 2 or ISO 27001 compliance?',
    answer:
      'Yes. Our DevSecOps engagements bake compliance controls into the delivery pipeline from day one — secret management with HashiCorp Vault, vulnerability scanning on every build, immutable audit logs, role-based access control, and automated evidence collection for auditors. We have helped clients pass SOC 2 Type II and ISO 27001 audits with infrastructure they can confidently defend in a control review.',
  },
  {
    question: 'What is the typical ROI of investing in DevOps?',
    answer:
      'Most clients see measurable returns within 3–6 months. Common gains include a 50–70% reduction in deployment time, roughly 60% fewer production incidents through automated testing and monitoring, 30–40% lower cloud spend through right-sizing and auto-scaling, and significantly higher developer productivity from removing manual toil. The compounding benefit — faster, safer releases — is what changes the trajectory of the business over the longer term.',
  },
];

export default function DevOpsContent() {

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'DevOps Services',
    description: 'DevOps services — CI/CD pipelines, Kubernetes, Terraform & monitoring. Accelerate delivery with automated infrastructure.',
    provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
    serviceType: 'DevOps Services',
    areaServed: 'Worldwide',
    url: 'https://www.kodionsoftwares.com/services/devops',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero
        subtitle="DevOps Solutions"
        title="DevOps Services"
        description="Accelerate your software delivery with DevOps best practices. CI/CD pipelines, Kubernetes orchestration, Terraform IaC, and monitoring — we automate your entire delivery pipeline."
      />

      {/* Introduction — establishes context, problem, and Kodion's approach */}
      <section className="py-12 bg-white dark:bg-[#0a0a0a]" aria-labelledby="devops-intro-heading">
        <div className="max-w-5xl mx-auto px-6">
          <h2 id="devops-intro-heading" className="sr-only">
            What our DevOps services deliver
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-5">
            Slow, manual releases are the silent tax most engineering teams pay every week — every hand-rolled deploy, every late-night production incident, every environment that drifts out of sync with the others. Kodion Softwares builds the automation that takes that tax to zero. We design and ship the CI/CD pipelines, container platforms, Infrastructure as Code modules, and observability stacks that let your team push code on Friday afternoon without the on-call rotation getting paged.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            Whether you are a startup setting up your first deployment pipeline, a growth-stage team migrating from a monolith to Kubernetes, or an enterprise that needs SOC 2-grade controls baked into every release, we work with your stack — AWS, Azure, GCP, on-premise, or hybrid. The engagement is opinionated where it matters and flexible where it should be: we follow established patterns from the DORA research and Google SRE playbook, but every implementation is shaped to your team&apos;s skills, your compliance posture, and your application&apos;s real production behaviour. The goal is not just automation — it is durable, documented automation your team can run, evolve, and audit without us in the room.
          </p>
        </div>
      </section>

      <ContentSection
        title={<WobbleText text="Our DevOps Capabilities" className='text-5xl font-bold' />}
        subtitle="WHAT WE OFFER"
        background="white"
        className='opacity-100 dark:opacity-95 flex justify-center'
      >
        <div className='max-w-6xl'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DevOpsservices.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
              features={service.features}
              index={index}
            />
          ))}
        </div>
        </div>
      </ContentSection>

      {/* Process — describes how an engagement runs end-to-end */}
      <section className="py-16 bg-gray-50 dark:bg-[#0a0a0a]" aria-labelledby="devops-process-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionBadge title="HOW WE WORK" className="mb-3" />
            <h2 id="devops-process-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
              <WobbleText text="Our DevOps Engagement Process" className="text-3xl md:text-4xl lg:text-5xl font-bold" />
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto mt-6">
              A clear, five-stage path from first audit to a production platform your team owns. We scope each stage so you see value within weeks, not quarters.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-orange-500 via-amber-500 to-orange-400 hidden md:block" />
            <ol className="space-y-8 list-none">
              {devopsProcess.map((step) => (
                <li key={step.step} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold text-sm z-10 relative shadow-lg shadow-orange-500/20">
                    {step.step}
                  </div>
                  <div className="flex-1 pb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Internal links — distribute equity to related services */}
          <div className="mt-12 max-w-4xl mx-auto p-6 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              DevOps rarely lives in isolation. Engagements often run alongside our{' '}
              <Link href="/services/cloud-services" className="text-orange-500 hover:text-orange-600 font-semibold underline-offset-4 hover:underline">
                managed cloud services
              </Link>{' '}
              for AWS, Azure, and GCP migrations, and pair naturally with our{' '}
              <Link href="/services/web-development" className="text-orange-500 hover:text-orange-600 font-semibold underline-offset-4 hover:underline">
                web application development
              </Link>{' '}
              and{' '}
              <Link href="/services/database" className="text-orange-500 hover:text-orange-600 font-semibold underline-offset-4 hover:underline">
                database optimization
              </Link>{' '}
              work when an existing application needs the platform layer rebuilt underneath it.
            </p>
          </div>
        </div>
      </section>

      <ContentSection
        title={<WobbleText text="Tools & Technologies" className='text-5xl font-bold' />}
        subtitle="OUR TOOLKIT"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="p-4 bg-white dark:bg-black rounded-lg shadow-md text-center font-medium text-gray-800 dark:text-gray-200 hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-800"
            >
              {tool}
            </div>
          ))}
        </div>
      </ContentSection>

      {/* FAQ — natural-language content + FAQPage rich-result schema */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]" aria-labelledby="devops-faq-heading">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionBadge title="FAQ" className="mb-3" />
            <h2 id="devops-faq-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
              <WobbleText text="Frequently Asked Questions" className="text-3xl md:text-4xl lg:text-5xl font-bold" />
            </h2>
          </div>

          <div className="space-y-5">
            {faqItems.map((faq) => (
              <article
                key={faq.question}
                className="p-6 rounded-2xl bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-start gap-3">
                  <FaCheckCircle className="text-orange-500 mt-1 flex-shrink-0" aria-hidden="true" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed pl-8">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

<section className="py-16 bg-gradient-to-br from-[#232f3e] via-[#1a2332] to-[#0d1117]">
  <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Animated DevOps icon */}
      <div className="flex flex-col justify-center items-center mb-4">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-2xl shadow-orange-500/40 mb-8"
        >
          <span className="text-white font-black text-md tracking-widest">
            DevOps
          </span>
        </motion.div>
        <SectionBadge title="Get Started" className="mb-3" />
      </div>

      <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
        Ready to{" "}
        <span className="text-orange-400">Accelerate Delivery?</span>
      </h2>

      <p className="text-gray-400 mb-10 text-lg">
        Let&apos;s discuss how DevOps can improve your software delivery and
        operations.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-black text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300 group text-base"
        >
          Get DevOps Assessment{" "}
          <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  </div>
</section>
    </main>
  );
}
