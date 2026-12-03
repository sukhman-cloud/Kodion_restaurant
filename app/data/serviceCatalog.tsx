import { ReactNode } from "react";
import {
  FaCode,
  FaMobileAlt,
  FaBrain,
  FaCloud,
  FaPaintBrush,
  FaDatabase,
  FaCogs,
  FaServer,
  FaProjectDiagram,
  FaBullhorn,
  FaSearch,
  FaAd,
  FaPenNib,
  FaRobot,
  FaEye,
  FaLanguage,
  FaReact,
  FaNodeJs,
  FaWordpress,
  FaShareAlt,
} from "react-icons/fa";
import { SiNextdotjs, SiFlutter } from "react-icons/si";

export interface ServiceCatalogEntry {
  /** Stable id for keys/anchors */
  id: string;
  /** Display name shown on the card */
  title: string;
  /** Concise 2-3 line benefit-driven description */
  description: string;
  /** Absolute path the card links to */
  href: string;
  /** Up to 4 short feature tags */
  features: string[];
  /** Icon node — instantiated here so consumers stay server-component-safe */
  icon: ReactNode;
}

export interface ServiceCategory {
  id: string;
  /** H2 label for the category (kept short and keyword-rich) */
  title: string;
  /** Eyebrow / kicker shown above the title */
  eyebrow: string;
  /** Lead paragraph for the category */
  intro: string;
  services: ServiceCatalogEntry[];
}

const iconClass = "text-2xl text-white";

export const serviceCategories: ServiceCategory[] = [
  {
    id: "engineering",
    eyebrow: "ENGINEERING",
    title: "Custom Software Engineering",
    intro:
      "Production-grade web, mobile, and ERP systems engineered for scale, performance, and long-term maintainability.",
    services: [
      {
        id: "custom-software-development",
        title: "Custom Software Development",
        description:
          "End-to-end custom software — web, mobile, SaaS, and enterprise systems built around your exact workflows. 800+ projects delivered since 2017.",
        href: "/services/custom-software-development",
        features: ["Web & mobile apps", "SaaS platforms", "Enterprise systems", "You own the code"],
        icon: <FaCogs className={iconClass} />,
      },
      {
        id: "web-development",
        title: "Custom Web Development",
        description:
          "Scalable web apps and SaaS platforms built with React, Next.js, and Node.js — SEO-ready, accessible, and shipped in 2–4 weeks.",
        href: "/services/web-development",
        features: ["React & Next.js", "Node.js APIs", "SaaS platforms", "SEO-ready"],
        icon: <FaCode className={iconClass} />,
      },
      {
        id: "mobile-app-development",
        title: "Mobile App Development",
        description:
          "Native iOS and Android apps plus cross-platform builds with Flutter and React Native. MVP launches in 4–8 weeks.",
        href: "/services/mobile-app-development",
        features: ["iOS & Android", "Flutter", "React Native", "App Store delivery"],
        icon: <FaMobileAlt className={iconClass} />,
      },
      {
        id: "erp-development",
        title: "Custom ERP Software",
        description:
          "Tailored ERP systems for manufacturing, retail, and logistics — finance, HR, inventory, sales, and CRM modules wired to your workflows.",
        href: "/services/erp-development",
        features: ["Finance & HR", "Inventory & CRM", "Manufacturing", "Cloud-ready"],
        icon: <FaProjectDiagram className={iconClass} />,
      },
      {
        id: "database",
        title: "Database Design & Optimization",
        description:
          "Schema design, migrations, and query tuning for PostgreSQL, MySQL, MongoDB, and Redis — 95% migration success, 3× average query speedup.",
        href: "/services/database",
        features: ["PostgreSQL", "MongoDB", "Redis", "Migrations"],
        icon: <FaDatabase className={iconClass} />,
      },
    ],
  },
  {
    id: "ai-data",
    eyebrow: "AI & DATA",
    title: "AI, Machine Learning & NLP",
    intro:
      "Production-deployed AI — not demos. Custom ML models, NLP systems, and computer-vision pipelines built for measurable business impact.",
    services: [
      {
        id: "ai-development",
        title: "AI Development",
        description:
          "End-to-end AI builds: chatbots, predictive analytics, document automation, and decision systems — 95%+ model accuracy on shipped projects.",
        href: "/services/ai-development",
        features: ["LLM apps", "Predictive analytics", "Chatbots", "Custom models"],
        icon: <FaBrain className={iconClass} />,
      },
      {
        id: "ai-automation",
        title: "AI Automation",
        description:
          "Automate workflows, business processes, CRM, and customer support with AI agents and intelligent process automation — save hours and scale faster.",
        href: "/services/ai-automation",
        features: ["Workflow automation", "AI agents", "CRM automation", "Support automation"],
        icon: <FaRobot className={iconClass} />,
      },
      {
        id: "machine-learning",
        title: "Machine Learning",
        description:
          "Custom ML pipelines for forecasting, recommendation, fraud detection, and classification — trained on your data, deployed on your stack.",
        href: "/services/machine-learning",
        features: ["Forecasting", "Recommenders", "Classification", "MLOps"],
        icon: <FaRobot className={iconClass} />,
      },
      {
        id: "nlp",
        title: "Natural Language Processing",
        description:
          "Text classification, entity extraction, summarization, and semantic search powered by modern transformer architectures.",
        href: "/services/nlp",
        features: ["Sentiment", "NER", "Summarization", "Semantic search"],
        icon: <FaLanguage className={iconClass} />,
      },
      {
        id: "computer-vision",
        title: "Computer Vision",
        description:
          "Image classification, object detection, OCR, and visual quality control — production-ready vision pipelines for retail, healthcare, and logistics.",
        href: "/services/computer-vision",
        features: ["Object detection", "OCR", "Image QC", "Edge inference"],
        icon: <FaEye className={iconClass} />,
      },
    ],
  },
  {
    id: "cloud-devops",
    eyebrow: "CLOUD & DEVOPS",
    title: "Cloud, DevOps & Infrastructure",
    intro:
      "Cloud architecture, migration, and automated delivery on AWS, Azure, and GCP — built for reliability, security, and cost efficiency.",
    services: [
      {
        id: "cloud-services",
        title: "Managed Cloud Services",
        description:
          "Cloud migration, cost optimization, and 24/7 management across AWS, Azure, and Google Cloud — 100+ cloud projects delivered.",
        href: "/services/cloud-services",
        features: ["AWS · Azure · GCP", "Migration", "Cost optimization", "24/7 ops"],
        icon: <FaCloud className={iconClass} />,
      },
      {
        id: "aws",
        title: "AWS Cloud Solutions",
        description:
          "Specialized AWS architecture and engineering — EKS, Lambda, RDS, S3, and CloudFront — designed for resilient, scalable workloads.",
        href: "/services/aws",
        features: ["EKS / ECS", "Lambda", "RDS", "CloudFront"],
        icon: <FaServer className={iconClass} />,
      },
      {
        id: "devops",
        title: "DevOps & CI/CD",
        description:
          "Automated pipelines, Kubernetes orchestration, infrastructure-as-code, and observability — ship faster with fewer incidents.",
        href: "/services/devops",
        features: ["CI/CD", "Kubernetes", "Terraform", "Monitoring"],
        icon: <FaCogs className={iconClass} />,
      },
    ],
  },
  {
    id: "design",
    eyebrow: "DESIGN",
    title: "UI/UX & Web Design",
    intro:
      "Conversion-focused design systems, responsive websites, and brand identity that turn visitors into customers.",
    services: [
      {
        id: "web-design",
        title: "UI/UX & Web Design",
        description:
          "Research-driven UI/UX for SaaS, e-commerce, and enterprise. Responsive web design, brand identity, and scalable design systems.",
        href: "/services/web-design",
        features: ["UI/UX", "Brand identity", "Design systems", "Landing pages"],
        icon: <FaPaintBrush className={iconClass} />,
      },
    ],
  },
  {
    id: "growth",
    eyebrow: "GROWTH & MARKETING",
    title: "Digital Marketing & Growth",
    intro:
      "Full-funnel growth — SEO, paid acquisition, content, and lifecycle automation — that drives qualified pipeline, not vanity metrics.",
    services: [
      {
        id: "digital-marketing",
        title: "Digital Marketing",
        description:
          "Integrated SEO, PPC, content, and automation for SaaS and tech companies — 3.2× average ROAS on managed campaigns.",
        href: "/services/digital-marketing",
        features: ["Strategy", "Multi-channel", "Analytics", "Reporting"],
        icon: <FaBullhorn className={iconClass} />,
      },
      {
        id: "seo",
        title: "Search Engine Optimization",
        description:
          "Technical audits, keyword strategy, on-page optimization, and link building. 420% average organic traffic growth.",
        href: "/services/seo",
        features: ["Technical SEO", "Keyword strategy", "Link building", "Local SEO"],
        icon: <FaSearch className={iconClass} />,
      },
      {
        id: "ppc",
        title: "PPC & Paid Acquisition",
        description:
          "Google Ads, Meta, and LinkedIn campaigns engineered for predictable CPA — built around tight conversion tracking and rapid iteration.",
        href: "/services/ppc",
        features: ["Google Ads", "Meta Ads", "LinkedIn", "CRO"],
        icon: <FaAd className={iconClass} />,
      },
      {
        id: "content-marketing",
        title: "Content Marketing",
        description:
          "SEO-led content strategy, blog programs, and thought-leadership editorial that compounds organic traffic over 6–12 months.",
        href: "/services/content-marketing",
        features: ["Strategy", "Editorial", "SEO copy", "Distribution"],
        icon: <FaPenNib className={iconClass} />,
      },
      {
        id: "marketing-automation",
        title: "Marketing Automation",
        description:
          "Lifecycle email, lead scoring, and CRM workflows on HubSpot, Mailchimp, and ActiveCampaign — set up once, compounding forever.",
        href: "/services/marketing-automation",
        features: ["Email lifecycle", "Lead scoring", "CRM workflows", "Attribution"],
        icon: <FaCogs className={iconClass} />,
      },
      {
        id: "social-media",
        title: "Social Media Marketing",
        description:
          "Content calendars, community management, and paid social — turning brand presence into pipeline on Instagram, LinkedIn, and X.",
        href: "/services/social-media",
        features: ["Content calendar", "Community", "Paid social", "Reporting"],
        icon: <FaShareAlt className={iconClass} />,
      },
    ],
  },
];

/** Smaller secondary collection: technology specializations linked from the
 * /services/web-technologies hub. Surfaced as a compact strip on the hub page. */
export interface TechStack {
  id: string;
  name: string;
  href: string;
  icon: ReactNode;
}

export const techStacks: TechStack[] = [
  { id: "react",        name: "React.js",     href: "/services/web-technologies/react",        icon: <FaReact className="text-xl" /> },
  { id: "nextjs",       name: "Next.js",      href: "/services/web-technologies/nextjs",       icon: <SiNextdotjs className="text-xl" /> },
  { id: "nodejs",       name: "Node.js",      href: "/services/web-technologies/nodejs",       icon: <FaNodeJs className="text-xl" /> },
  { id: "wordpress",    name: "WordPress",    href: "/services/web-technologies/wordpress",    icon: <FaWordpress className="text-xl" /> },
  { id: "flutter",      name: "Flutter",      href: "/services/web-technologies/flutter",      icon: <SiFlutter className="text-xl" /> },
  { id: "react-native", name: "React Native", href: "/services/web-technologies/react-native", icon: <FaReact className="text-xl" /> },
];
