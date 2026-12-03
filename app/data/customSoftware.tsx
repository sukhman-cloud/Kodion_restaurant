import {
  FaGlobe,
  FaMobileAlt,
  FaCloud,
  FaBuilding,
  FaSyncAlt,
  FaPlug,
  FaSearch,
  FaDraftingCompass,
  FaCode,
  FaVial,
  FaRocket,
  FaLock,
  FaExpandArrowsAlt,
  FaUserShield,
  FaHandshake,
} from 'react-icons/fa';

const iconClass = 'text-white text-2xl';

export interface SoftwareType {
  title: string;
  description: string;
  features: string[];
  href?: string;
  icon: React.ReactNode;
}

/**
 * Workbook cluster L — Custom Software Development. The "types" double as
 * internal links to existing service pages (web, mobile, ERP, cloud), turning
 * this pillar into a hub that distributes authority across the cluster.
 */
export const customSoftwareTypes: SoftwareType[] = [
  {
    title: 'Web Applications',
    description:
      'Scalable, SEO-friendly web apps, dashboards, and customer portals built with React, Next.js, and Node.js.',
    features: ['SaaS & internal tools', 'Customer portals', 'Real-time dashboards', 'API-driven architecture'],
    href: '/services/web-development',
    icon: <FaGlobe className={iconClass} />,
  },
  {
    title: 'Mobile Applications',
    description:
      'Native and cross-platform iOS and Android apps that feel fast, work offline, and scale with your users.',
    features: ['iOS & Android', 'Flutter & React Native', 'Offline-first', 'App store delivery'],
    href: '/services/mobile-app-development',
    icon: <FaMobileAlt className={iconClass} />,
  },
  {
    title: 'SaaS Applications',
    description:
      'Multi-tenant SaaS platforms with subscriptions, role-based access, and analytics — engineered to scale from MVP to enterprise.',
    features: ['Multi-tenancy', 'Subscriptions & billing', 'Role-based access', 'Usage analytics'],
    href: '/services/web-development',
    icon: <FaCloud className={iconClass} />,
  },
  {
    title: 'Enterprise Software',
    description:
      'ERP, CRM, and internal systems tailored to complex workflows, with the integrations and security large organisations need.',
    features: ['ERP & CRM systems', 'Workflow automation', 'SSO & role security', 'Third-party integrations'],
    href: '/services/erp-development',
    icon: <FaBuilding className={iconClass} />,
  },
  {
    title: 'Legacy Modernization',
    description:
      'Re-architect and migrate ageing systems to modern, cloud-native stacks — without disrupting the business that depends on them.',
    features: ['Cloud migration', 'Re-architecture', 'Data migration', 'Zero-downtime cutover'],
    href: '/services/cloud-services',
    icon: <FaSyncAlt className={iconClass} />,
  },
  {
    title: 'API & Integrations',
    description:
      'Custom APIs and integrations that connect your software to the tools, payment gateways, and third-party services you rely on.',
    features: ['REST & GraphQL APIs', 'Payment gateways', 'Third-party integrations', 'Webhooks & sync'],
    href: '/services/web-development',
    icon: <FaPlug className={iconClass} />,
  },
];

export interface ProcessStep {
  title: string;
  description: string;
}

export const customSoftwareProcess: ProcessStep[] = [
  { title: 'Discovery & Scoping', description: 'We define goals, users, and requirements, then turn them into a clear scope, timeline, and fixed or milestone-based estimate.' },
  { title: 'UX & Architecture', description: 'We design the user experience and a scalable technical architecture before writing production code.' },
  { title: 'Agile Development', description: 'We build in short sprints with a working, reviewable build at the end of each one — so you steer the product as it takes shape.' },
  { title: 'QA & Testing', description: 'Automated and manual testing for functionality, performance, and security so every release is production-ready.' },
  { title: 'Launch & Support', description: 'We deploy, monitor, and provide ongoing maintenance and enhancements as your product grows.' },
];

export const customSoftwareProcessIcons = [FaSearch, FaDraftingCompass, FaCode, FaVial, FaRocket];

export const customSoftwareTech = [
  'React', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'Flutter', 'React Native',
  'PostgreSQL', 'MongoDB', 'AWS', 'Azure', 'Docker', 'Kubernetes',
];

export const customSoftwareIndustries = [
  'Fintech', 'Healthcare', 'E-Commerce & Retail', 'Logistics', 'Manufacturing',
  'Real Estate', 'Education', 'SaaS & Startups',
];

export interface BenefitItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const customSoftwareBenefits: BenefitItem[] = [
  { title: 'Built Around You', description: 'Software shaped to your exact workflows — not the other way around.', icon: <FaDraftingCompass className={iconClass} /> },
  { title: 'You Own It', description: '100% source-code and IP ownership, no per-seat license lock-in.', icon: <FaUserShield className={iconClass} /> },
  { title: 'Scales With You', description: 'Architected to grow from MVP to enterprise without rebuilds.', icon: <FaExpandArrowsAlt className={iconClass} /> },
  { title: 'Secure by Design', description: 'Security, compliance, and best practices built in from day one.', icon: <FaLock className={iconClass} /> },
];

export const customSoftwareWhy = [
  '800+ projects delivered for 100+ clients across 25+ industries since 2017',
  'Full ownership of your source code and IP, with an NDA signed before any work begins',
  'Transparent, fixed or milestone-based pricing — no surprise costs',
  'Senior engineers across web, mobile, AI, ERP, and cloud under one roof',
  'Agile delivery with a working build every sprint, so you’re never in the dark',
];

export const customSoftwareWhyIcon = <FaHandshake className={iconClass} />;
