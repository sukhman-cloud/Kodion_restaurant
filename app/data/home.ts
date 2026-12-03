import { IconType } from "react-icons";
import { yearsSinceFounding } from "@/app/utils/companyAge";

import {
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaLinkedin, FaFacebook,
  FaWordpress, FaPhp, FaReact, FaCode, FaMobileAlt, FaBrain, FaCloud, FaEye, FaNetworkWired, FaBolt,
  FaShieldAlt, FaChartLine, FaRocket, FaLightbulb, FaDollarSign, FaCheckCircle, FaUsers, FaTrophy,
  FaRobot, FaLaptopCode, FaDatabase, FaPaintBrush, FaCogs, FaSearch, FaPencilRuler,
} from "react-icons/fa";

import { SiNextdotjs, SiPostgresql } from "react-icons/si";

export interface WhatWeDoService {
  icon: IconType;
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  href: string;
}

export const whatWeDoServices: WhatWeDoService[] = [
    {
      icon: FaLaptopCode,
      title: 'Web App Development',
      description: 'We design and develop high-performance web applications using React, Next.js, and Node.js — built for speed, scalability, and a seamless user experience that converts visitors into customers.',
      tags: ['React', 'Next.js', 'Node.js'],
      gradient: 'from-secondary-500 to-accent-500',
      href: '/services/web-development',
    },
    {
      icon: FaMobileAlt,
      title: 'Mobile App Development',
      description: 'We build native and cross-platform mobile apps for iOS and Android using Flutter, React Native, Swift, and Kotlin — from startup MVPs to enterprise-grade applications used by thousands daily.',
      tags: ['Flutter', 'React Native', 'iOS & Android'],
      gradient: 'from-accent-500 to-primary-500',
      href: '/services/mobile-app-development',
    },
    {
      icon: FaRobot,
      title: 'Artificial Intelligence',
      description: 'We build AI-powered systems that automate repetitive tasks, predict outcomes, and help your team make smarter decisions — so you can focus on growing your business instead of managing it.',
      tags: ['Machine Learning', 'NLP', 'AI Automation'],
      gradient: 'from-primary-500 to-secondary-500',
      href: '/services/ai-development',
    },
    {
      icon: FaDatabase,
      title: 'ERP | CRM Development',
      description: 'We build custom ERP and CRM systems that centralize your operations, automate workflows, and give you full visibility into your business — from sales pipelines to inventory and HR management.',
      tags: ['Database Design', 'Integration', 'Automation'],
      gradient: 'from-primary-500 to-accent-500',
      href: '/services/erp-development',
    },
    {
      icon: FaPaintBrush,
      title: 'Design Services',
      description: 'We craft clean, modern, and user-focused designs that look great and convert — from wireframes and prototypes to full brand identity and UI systems that make your product stand out.',
      tags: ['UI/UX', 'Branding', 'Prototyping'],
      gradient: 'from-secondary-500 to-primary-500',
      href: '/services/web-design',
    },
    {
      icon: FaCogs,
      title: 'All Services',
      description: 'Beyond these core services, we also offer DevOps, cloud infrastructure, database management, API integrations, digital marketing, and dedicated team hiring. Whatever your tech challenge — we have the solution.',
      tags: ['DevOps', 'Cloud', 'Database', 'Marketing'],
      gradient: 'from-secondary-500 to-accent-500',
      href: '/services',
    },
];

export const migrationPaths = [
  {
    from: "WordPress",
    to: "Next.js",
    icon: FaWordpress,
    toIcon: SiNextdotjs,
    gradient: "from-primary-500 to-secondary-500",
    timeline: "2-4 weeks",
    savings: "60-70% less",
    idealFor: "Business websites, blogs, marketing sites, portfolios",
    popular: true,
    badge: "Most Popular",
    speedBefore: "4.2s",
    speedAfter: "0.6s",
    benefits: [
      "Sub-second page loads (0.3-0.8s)",
      "No plugins needed — custom-built features",
      "Built-in SEO, image optimization, and caching",
      "Zero downtime migration with rollback options",
      "Scalable infrastructure without VPS costs",
    ],
  },
  {
    from: "Legacy PHP Apps",
    to: "Modern Stack",
    icon: FaPhp,
    toIcon: FaReact,
    gradient: "from-secondary-500 to-accent-500",
    timeline: "4-8 weeks",
    savings: "50-60% less",
    idealFor: "SaaS platforms, business apps, customer portals",
    popular: false,
    badge: "",
    speedBefore: "3.8s",
    speedAfter: "0.9s",
    benefits: [
      "Migrate from CodeIgniter, Laravel 5.x, custom PHP",
      "Modern React/Next.js frontend with API backend",
      "Maintain existing database or migrate to PostgreSQL",
      "Incremental migration — no big-bang rewrites",
      "Improved security, performance, and maintainability",
    ],
  },
  {
    from: "Outdated Databases",
    to: "Optimized Stack",
    icon: FaDatabase,
    toIcon: SiPostgresql,
    gradient: "from-accent-500 to-primary-500",
    timeline: "1-3 weeks",
    savings: "40-50% less",
    idealFor:
      "Apps with slow queries, scaling issues, or old MySQL versions",
    popular: false,
    badge: "",
    speedBefore: "5.1s",
    speedAfter: "0.4s",
    benefits: [
      "Audit queries, indexes, and schema design",
      "Migrate MySQL 5.x → PostgreSQL or MySQL 8+",
      "Optimize slow queries (10x+ speed improvements)",
      "Add caching layers (Redis, CDN)",
      "Database migration with zero downtime",
    ],
  },
];

/* =============================
   Services
============================= */

export const services = [
  {
    icon: FaCode,
    title: "Custom Web Development",
    description:
      "Scalable web applications built with React, Next.js, and Node.js.",
    features: ["Next.js", "React", "Node.js", "TypeScript"],
    gradient: "from-primary-500 to-secondary-500",
  },
  {
    icon: FaMobileAlt,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps for iOS and Android.",
    features: ["React Native", "Flutter", "Native Apps"],
    gradient: "from-accent-500 to-primary-500",
  },
  {
    icon: FaBrain,
    title: "AI & Automation Solutions",
    description:
      "AI chatbots, content generation, automation & analytics.",
    features: ["OpenAI", "Automation", "Analytics"],
    gradient: "from-secondary-500 to-accent-500",
  },
  {
    icon: FaCloud,
    title: "Cloud & DevOps",
    description:
      "Cloud infrastructure, CI/CD pipelines, deployment automation.",
    features: ["AWS", "Docker", "Kubernetes"],
    gradient: "from-primary-500 to-accent-500",
  },
  {
    icon: FaEye,
    title: "UI/UX Design",
    description:
      "User-centered design optimized for engagement & conversions.",
    features: ["Figma", "Research", "Prototyping"],
    gradient: "from-accent-500 to-secondary-500",
  },
  {
    icon: FaNetworkWired,
    title: "API Development",
    description:
      "Robust APIs and seamless integrations.",
    features: ["REST", "GraphQL", "Microservices"],
    gradient: "from-secondary-500 to-primary-500",
  },
];

/* =============================
   Benefits
============================= */

export const benefits = [
  { old: "4-8 second load times", new: "Under 1 second load times", icon: FaBolt },
  { old: "Constant plugin updates", new: "Minimal maintenance", icon: FaShieldAlt },
  { old: "Limited scalability", new: "Auto-scaling infrastructure", icon: FaChartLine },
  { old: "Complex deployment", new: "One-click CI/CD", icon: FaRocket },
  { old: "Poor mobile performance", new: "Optimized for all devices", icon: FaMobileAlt },
  { old: "Outdated tech stack", new: "Modern tech", icon: FaLightbulb },
  { old: "High hosting costs", new: "60-70% lower costs", icon: FaDollarSign },
  { old: "Difficult to maintain", new: "Clean codebase", icon: FaCheckCircle },
];

/* =============================
   Pricing Comparison
============================= */

export const pricingComparison = [
  {
    service: "Website Redesign",
    traditional: {
      timeline: "8-12 weeks",
      cost: "$15,000-40,000",
      revisions: "2-3 rounds",
    },
    kodion: {
      timeline: "2-4 weeks",
      cost: "$5,000-15,000",
      revisions: "Unlimited",
    },
  },
  {
    service: "Legacy App Migration",
    traditional: {
      timeline: "12-24 weeks",
      cost: "$40,000-100,000",
      revisions: "Limited",
    },
    kodion: {
      timeline: "4-8 weeks",
      cost: "$15,000-40,000",
      revisions: "Flexible",
    },
  },
  {
    service: "Database Optimization",
    traditional: {
      timeline: "4-8 weeks",
      cost: "$10,000-25,000",
      revisions: "1-2 rounds",
    },
    kodion: {
      timeline: "1-3 weeks",
      cost: "$3,000-8,000",
      revisions: "Ongoing",
    },
  },
];

/* =============================
   FAQs
============================= */

export const faqs = [
  {
    question: "How long does migration take?",
    answer:
      "WordPress → Next.js: 2-4 weeks. Legacy modernization: 4-8 weeks. DB optimization: 1-3 weeks.",
  },
  {
    question: "Will there be downtime?",
    answer:
      "No. We use parallel deployments and switch DNS only after testing.",
  },
  {
    question: "SEO preserved?",
    answer:
      "Yes. 301 redirects, metadata, sitemaps & structured data maintained.",
  },
];

/* =============================
   Why Choose Us
============================= */

export const whyChooseUs = [
    {
      icon: FaUsers,
      title: 'Dedicated Teams',
      number: '15+',
      description: 'Expert developers committed to your project success',
      detail: 'Work with senior engineers who specialize in modernization',
    },
    {
      icon: FaTrophy,
      title: 'Proven Track Record',
      number: '127',
      description: 'Successful migrations and modernizations delivered',
      detail: `Zero failed projects in our ${yearsSinceFounding}+ year history`,
    },
    {
      icon: FaClock,
      title: 'Fast Delivery',
      number: '3x',
      description: 'Faster than industry average delivery times',
      detail: 'Ship in weeks, not months, without compromising quality',
    },
    {
      icon: FaDollarSign,
      title: 'Cost Effective',
      number: '40-70%',
      description: 'Cost savings vs traditional agencies',
      detail: 'Get premium quality without the premium price tag',
    },
];

export const processSteps = [
  {
    number: '01',
    title: 'Customer Satisfaction',
    description: 'We prioritize customer needs and deliver solutions that exceed expectations, ensuring long-term partnerships and success.',
  },
  {
    number: '02',
    title: 'Team Collaboration',
    description: 'Our agile methodology fosters seamless communication and collaboration between developers, designers, and stakeholders.',
  },
  {
    number: '03',
    title: 'Faster Time-to-Market',
    description: 'Through iterative development and continuous delivery, we help you launch products faster and stay ahead of competitors.',
  },
  {
    number: '04',
    title: 'Cost Efficiency',
    description: 'We focus on delivering value early and frequently, allowing businesses to prioritize features based on their value and return on investment.',
  },
  {
    number: '05',
    title: 'Enhanced Flexibility',
    description: 'Adapt to changing requirements with ease. Our agile approach allows for quick pivots and adjustments throughout the development cycle.',
  },
  {
    number: '06',
    title: 'High Quality',
    description: 'Continuous testing and integration ensure that every feature meets the highest quality standards before deployment.',
  },
];

export const steps = [
    {
      icon: FaSearch,
      number: '01',
      image: '/software-discovery-phase.png',
      title: 'Discovery',
      description: "We start by deeply understanding your business, your users, and the problem you are trying to solve. We ask the right questions, analyse your competitors, and define a clear technical roadmap — so there are zero surprises during development.",
      deliverables: ['Project brief', 'Technical roadmap', 'Timeline & cost estimate'],
      gradient: 'from-primary-500 to-secondary-500',
    },
    {
      icon: FaPencilRuler,
      number: '02',
      image: '/software-design-phase.png',
      title: 'Design',
      description: "Before a single line of code is written, you will see exactly what your product looks like. Our designers build wireframes, interactive prototypes, and pixel-perfect UI designs — giving you full creative control and confidence before we move to development.",
      deliverables: ['Wireframes', 'UI designs', 'Interactive prototypes'],
      gradient: 'from-secondary-500 to-accent-500',
    },
    {
      icon: FaCode,
      number: '03',
      image: '/software-development-phase.png',
      title: 'Development',
      description: "We build your product in short agile sprints — typically 1–2 weeks each. After every sprint, you get a live demo to review, give feedback, and steer the direction. You are never left wondering what is happening — you are involved every step of the way.",
      deliverables: ['Live sprint demos', 'Weekly progress reports', 'Source code access'],
      gradient: 'from-accent-500 to-primary-500',
    },
    {
      icon: FaCheckCircle,
      number: '04',
      image: '/software-testing-qa-phase.png',
      title: 'Testing & QA',
      description: 'We run rigorous quality checks across all devices, browsers, and screen sizes before anything goes live. Our QA team tests every user flow, edge case, and performance scenario — so your users get a smooth, bug-free experience from day one.',
      deliverables: ['Full QA report', 'Cross-device testing', 'Performance optimization'],
      gradient: 'from-primary-500 to-accent-500',
    },
    {
      icon: FaRocket,
      number: '05',
      image: '/software-launch-support-phase.png',
      title: 'Launch & Support',
      description: "We handle the full deployment to production — server setup, domain configuration, performance monitoring, and go-live checks. Our commitment extends beyond launch day. We provide ongoing maintenance, feature updates, and scaling support as your business grows.",
      deliverables: ['Production deployment', 'Full documentation', '30-day free support'],
      gradient: 'from-accent-500 to-secondary-500',
    },
];

export const techCategories = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    gradient: 'from-primary-500 to-secondary-500',
    number: '01',
    description:
      'We build fast, beautiful, and fully responsive user interfaces that work flawlessly across all devices and screen sizes — using the most trusted modern frontend frameworks to deliver experiences your users will love.',
    highlights: [
      'Pixel-perfect, responsive UI across all devices',
      'Server-side rendering for faster page loads & SEO',
      'Accessible, component-driven design systems',
    ],
    technologies: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Backend Development',
    icon: FaCode,
    gradient: 'from-secondary-500 to-accent-500',
    number: '02',
    description:
      "We engineer powerful, secure, and highly scalable backend systems and APIs that handle millions of requests without breaking a sweat — built with clean architecture that's easy to maintain and scale as your business grows.",
    highlights: [
      'RESTful & GraphQL API design & integration',
      'Microservices & event-driven architecture',
      'Secure authentication, roles & permissions system',
    ],
    technologies: ['Node.js', 'Python', 'PHP/Laravel', '.NET'],
  },
  {
    title: 'Mobile Development',
    icon: FaMobileAlt,
    gradient: 'from-accent-500 to-primary-500',
    number: '03',
    description:
      'We build high-performance iOS and Android apps — both cross-platform and native — that feel smooth, load fast, and work offline. From MVP to full-scale app, we deliver mobile experiences that users keep coming back to.',
    highlights: [
      'Single codebase for iOS & Android — faster delivery',
      'Native-level performance & smooth animations',
      'Offline-first architecture with real-time sync',
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
  },
  {
    title: 'Database Solutions',
    icon: FaDatabase,
    gradient: 'from-primary-500 to-accent-500',
    number: '04',
    description:
      'We design and manage robust database systems that store your data safely, retrieve it instantly, and scale effortlessly as your user base grows — whether you need structured SQL or flexible NoSQL solutions.',
    highlights: [
      'Optimized schema design for maximum query speed',
      'Real-time data sync across users & devices',
      'Horizontal scaling, sharding & backup strategies',
    ],
    technologies: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Firebase'],
  },
  {
    title: 'Cloud & DevOps',
    icon: FaCloud,
    gradient: 'from-accent-500 to-secondary-500',
    number: '05',
    description:
      'We build and manage rock-solid cloud infrastructure with fully automated CI/CD pipelines — so your product deploys in minutes, recovers instantly from failures, and scales automatically to handle any traffic spike.',
    highlights: [
      'Infrastructure as Code for repeatable, reliable deployments',
      'Fully automated CI/CD pipelines — push to deploy',
      'Container orchestration, uptime monitoring & alerts',
    ],
    technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'GitHub Actions'],
  },
  {
    title: 'AI & Machine Learning',
    icon: FaBrain,
    gradient: 'from-secondary-500 to-primary-500',
    number: '06',
    description:
      'We integrate AI and machine learning directly into your product — from intelligent chatbots and recommendation engines to custom-trained models that automate complex tasks, surface hidden insights, and give your business a real competitive edge.',
    highlights: [
      'LLM integration, RAG pipelines & prompt engineering',
      'Custom model training, fine-tuning & deployment',
      'IntIntelligent automation that replaces manual workflows',
    ],
    technologies: ['OpenAI API', 'Claude API', 'LangChain', 'TensorFlow', 'Python ML'],
  },
];

export const testimonials = [
  {
    name: 'Aaron Stuart',
    company: '• Tech Startup',
    role: 'CEO',
    avatarBg: '#f97316',
    avatarFg: '#ffffff',
    rating: 5,
    text:
      'We have worked with the Kodion team on many projects. They have always gone above and beyond. Easy communication and very fast software development skills. Highly recommended.',
  },
  {
    name: 'Stacey Miller',
    company: '',
    role: 'Product Manager',
    avatarBg: '#ef4444',
    avatarFg: '#ffffff',
    rating: 5,
    text:
      'Great person to work with, completed the projects successfully. Thank you',
  },
  {
    name: 'Danny Jroitoro',
    company: '• Israel',
    role: '',
    avatarBg: '#f97316',
    avatarFg: '#ffffff',
    rating: 5,
    text:
      'Working with the Kodion team was one of the best experiences on this project. Strong full-stack skills and excellent communication.',
  },
  {
    name: 'TIM RENFROE',
    company: '• United States',
    role: '',
    avatarBg: '#facc15',
    avatarFg: '#1a1a1a',
    rating: 5,
    text:
      'The Kodion team was wonderful to work with. We had a very difficult project that required highly skilled developers. The team was highly skilled, pleasant to work with, and always in communication. You will not be disappointed.',
  },
  {
    name: 'Felipe Pires',
    company: '• Brazil',
    role: '',
    avatarBg: '#6366f1',
    avatarFg: '#ffffff',
    rating: 5,
    text: 'Excellent Work',
  },
];

export  const contactInfo = [
  {
      icon: FaMapMarkerAlt,
      title: 'Office Address',
      details: ['A-614, Bestech Business Tower', 'Sector 66, Mohali Punjab - 160055, India'],
    },
    {
      icon: FaPhoneAlt,
      title: 'Phone Number',
      details: ['+91 97816-73003', '+91 94653-44464'],
    },
    {
      icon: FaEnvelope,
      title: 'Email Address',
      details: ['info@kodionsoftwares.com'],
    },
  {
    icon: FaClock,
    title: 'Working Hours',
    details: ['Monday - Friday: 9AM - 6PM', 'Saturday: 10AM - 2PM'],
  },
];

export const socialLinks = [
  { icon: FaLinkedin, href: 'https://www.linkedin.com/company/kodion-softwares', label: 'LinkedIn' },
   { icon: FaFacebook, href: 'https://www.facebook.com/kodionsoftwares/', label: 'Facebook' },
 ];

// Home page FAQs — rendered by HomeFAQ.tsx AND emitted as FAQPage JSON-LD.
// Schema content must match visible content; keep these in sync.
export const homeFAQs = [
  {
    question: 'What services does Kodion Softwares offer?',
    answer:
      'Kodion Softwares offers custom web development, mobile app development for iOS and Android, AI and machine learning solutions, ERP and CRM software, cloud and DevOps services, UI/UX design, and digital marketing. Every engagement is tailored to your business goals and tech stack.',
  },
  {
    question: 'How long does a typical software development project take?',
    answer:
      'Project timelines vary with scope and complexity. A website redesign typically takes 2 to 4 weeks, a custom web application takes 6 to 12 weeks, and an enterprise ERP rollout takes 3 to 6 months. We share a detailed roadmap with milestones during the discovery phase so there are no surprises.',
  },
  {
    question: 'Which countries does Kodion Softwares serve?',
    answer:
      'We serve clients globally from our delivery center in Mohali, India. We have an established presence across the United States, United Kingdom, United Arab Emirates, Australia, Canada, and India, with overlapping work hours arranged to match each client time zone.',
  },
  {
    question: 'What is your software development process?',
    answer:
      'We follow a five-step agile process: Discovery to define the roadmap, Design to build wireframes and prototypes, Development across two-week sprints with live demos, Testing and QA across devices and load conditions, and Launch with ongoing maintenance and support.',
  },
  {
    question: 'How much does custom software development cost?',
    answer:
      'Custom software costs depend on features, integrations, and platform scope. A typical MVP starts at around USD 8,000 to 15,000, mid-size web apps range from USD 20,000 to 60,000, and enterprise platforms start at USD 75,000. We offer fixed-price, time-and-material, and dedicated team engagement models.',
  },
  {
    question: 'Do you sign NDAs and protect intellectual property?',
    answer:
      'Yes. We sign mutual NDAs before sharing any confidential information. All source code, designs, and assets are owned by you upon final payment. Our internal teams operate under strict IP and data protection policies that meet GDPR and HIPAA requirements where applicable.',
  },
  {
    question: 'Do you provide post-launch support and maintenance?',
    answer:
      'Yes. Every project includes a post-launch warranty period followed by optional monthly support plans. Support covers bug fixes, security patches, performance monitoring, server uptime, and feature enhancements so your product keeps performing as your business grows.',
  },
  {
    question: 'Which technologies does Kodion Softwares specialize in?',
    answer:
      'Our core stack includes React, Next.js, Node.js, TypeScript, Python, Flutter, React Native, Swift, Kotlin, PostgreSQL, MongoDB, AWS, Azure, Google Cloud, Docker, Kubernetes, OpenAI, and TensorFlow. We pick the right tools for your goals, not the other way around.',
  },
];