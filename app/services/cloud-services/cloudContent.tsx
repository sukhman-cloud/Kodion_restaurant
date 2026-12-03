'use client';

import WobbleText from '@/app/components/WobbleText';
import { motion } from 'framer-motion';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import ServiceCard from '@/app/components/page/ServiceCard';
import Link from 'next/link';
import { CloudServices, cloudBenefits } from '@/app/data/services';
import SectionBadge from '@/app/components/SectionBadge';
import { FaArrowRight } from 'react-icons/fa';
import FaqSection from '@/app/components/FaqSection';
import { cloudServicesFaqs } from '@/app/data/faqs';


export default function CloudContent() {

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Managed Cloud Services',
    description: 'Enterprise cloud services — AWS, Azure & GCP migration, management & optimization. 100+ cloud projects delivered.',
    provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
    serviceType: 'Cloud Services',
    areaServed: 'Worldwide',
    url: 'https://www.kodionsoftwares.com/services/cloud-services',
  };

  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <PageHero
        subtitle="Next-Gen Cloud"
        title="Enterprise Managed Cloud Services — AWS, Azure & GCP Migration & Management"
        description="Enterprise-grade cloud infrastructure solutions on AWS, Azure, and Google Cloud. We help you migrate, manage, and optimize your cloud environment with DevOps automation, Kubernetes, and CI/CD pipelines for maximum performance and cost efficiency."
      />

      <ContentSection
         
        title={<WobbleText text="Cloud Services" className='text-5xl font-bold' />}
        subtitle="WHAT WE OFFER"
        background="white"
        className='opacity-100 dark:opacity-95 flex justify-center'
      >
       <div className='max-w-6xl'>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CloudServices.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
              href={service.href}
              features={service.features}
              index={index}
            />
          ))}
        </div>
       </div>
      </ContentSection>

      <ContentSection
         
        title={<WobbleText text="Benefits of Cloud" className='text-5xl font-bold' />}
        subtitle="WHY CLOUD"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {cloudBenefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 bg-white dark:bg-black rounded-lg shadow-md border border-gray-100 dark:border-gray-800"
            >
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500" />
              <p className="text-gray-800 dark:text-gray-200 font-medium">{benefit}</p>
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection
        id="aws"
         
        title={<WobbleText text="Amazon Web Services (AWS)" className='text-5xl font-bold' />}
        subtitle="SCALABLE CLOUD INFRASTRUCTURE"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            As AWS Partners, we provide comprehensive solutions leveraging the full AWS ecosystem. From compute and storage to databases and machine learning, we help you harness AWS capabilities to build scalable, secure, and cost-effective applications.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-black p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Core Services</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>EC2 & Auto Scaling</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Lambda Serverless</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>S3 & EBS Storage</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>RDS & DynamoDB</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-black p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Advanced Services</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>CloudFront CDN</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>SageMaker ML</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>SNS & SQS</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>IAM & Security</li>
              </ul>
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection
        id="azure"
        title={<WobbleText text="Microsoft Azure Services" className='text-5xl font-bold' />}
         
        subtitle="ENTERPRISE CLOUD PLATFORM"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            We deliver enterprise-grade Azure solutions with deep expertise in Microsoft cloud services. Our Azure specialists help you migrate existing applications, build cloud-native solutions, and integrate with Microsoft 365 and enterprise services.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-black p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Compute & Networking</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Virtual Machines</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Azure Functions</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>App Services</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Virtual Networks</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-black p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Data & Integration</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Azure SQL Database</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Azure Cosmos DB</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Logic Apps</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Azure DevOps</li>
              </ul>
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection
        id="google-cloud"
         
        title={<WobbleText text="Google Cloud Platform" className='text-5xl font-bold' />}
        subtitle="MODERN CLOUD SOLUTIONS"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Leverage Google Cloud&apos;s advanced data analytics, AI/ML capabilities, and container orchestration. We help you build and deploy modern applications on GCP with expertise in Kubernetes, BigQuery, and Google&apos;s extensive AI services.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-black p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Compute & Containers</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Compute Engine</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Kubernetes Engine</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Cloud Functions</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>App Engine</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-black p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Data & AI/ML</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>BigQuery Analytics</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Vertex AI</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Cloud Dataflow</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Firebase</li>
              </ul>
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection
        id="cloud-migration"
         
        title={<WobbleText text="Cloud Migration Services" className='text-5xl font-bold' />}
        subtitle="SEAMLESS TRANSITION"
        background="gray"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            We guide you through every step of cloud migration with minimal downtime. Our proven methodology covers assessment, planning, execution, and optimization to ensure a smooth transition of your infrastructure and applications to the cloud.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-black p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Migration Process</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Infrastructure assessment</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Cloud readiness evaluation</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Migration planning</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Phased execution</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-black p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Post-Migration</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Performance optimization</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Cost optimization</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Security hardening</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Ongoing support</li>
              </ul>
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection
        id="devops"
         
        title={<WobbleText text="DevOps & CI/CD" className='text-5xl font-bold' />}
        subtitle="AUTOMATED WORKFLOWS"
        background="white"
        className='opacity-100 dark:opacity-95'
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Implement continuous integration and deployment pipelines that enable rapid, reliable releases. Our DevOps engineers establish infrastructure as code practices, containerization, and automated testing to accelerate your development lifecycle.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-black p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">CI/CD Implementation</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Jenkins & GitHub Actions</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Automated testing</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Deployment automation</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Release management</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-black p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Infrastructure Automation</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Terraform & CloudFormation</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Docker & Kubernetes</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Monitoring & Logging</li>
                <li className="flex items-start"><span className="text-primary-500 mr-2">→</span>Infrastructure scaling</li>
              </ul>
            </div>
          </div>
        </div>
      </ContentSection>

      <section className="py-16 bg-gradient-to-br from-[#232f3e] via-[#1a2332] to-[#0d1117]">
  <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Animated Cloud icon */}
      <div className="flex flex-col justify-center items-center mb-4">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-2xl shadow-orange-500/40 mb-8"
        >
          <span className="text-white font-black text-xl tracking-widest">
            Cloud
          </span>
        </motion.div>
        <SectionBadge title="Get Started" className="mb-3" />
      </div>

      <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
        Ready to{" "}
        <span className="text-orange-400">Move to the Cloud?</span>
      </h2>

      <p className="text-gray-400 mb-10 text-lg">
        Let&apos;s discuss how we can help you leverage cloud technology for
        your business.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-black text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300 group text-base"
        >
          Get Cloud Assessment{" "}
          <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  </div>
</section>

      <FaqSection faqs={cloudServicesFaqs} />
    </main>
  );
}