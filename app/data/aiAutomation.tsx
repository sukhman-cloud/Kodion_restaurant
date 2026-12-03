import {
  FaProjectDiagram,
  FaCogs,
  FaRobot,
  FaUsersCog,
  FaHeadset,
  FaWarehouse,
  FaClock,
  FaChartLine,
  FaShieldAlt,
  FaMoneyBillWave,
  FaSearch,
  FaTools,
  FaRocket,
} from 'react-icons/fa';

const iconClass = 'text-white text-2xl';

export interface AIAutomationSolution {
  title: string;
  description: string;
  features: string[];
  href?: string;
  icon: React.ReactNode;
}

/**
 * Workbook cluster D — AI Automation. Each solution maps to a workbook LSI term
 * (intelligent process automation, AI agents, workflow automation, RPA,
 * AI customer-support automation, document automation) and, where relevant,
 * links to an existing service page for internal-linking / topical authority.
 */
export const aiAutomationSolutions: AIAutomationSolution[] = [
  {
    title: 'Workflow Automation',
    description:
      'Automate repetitive, multi-step workflows across your tools so work moves itself — no manual handoffs, no copy-paste between systems.',
    features: ['Trigger-based workflows', 'Multi-app orchestration', 'Approval routing', 'Error handling & retries'],
    icon: <FaProjectDiagram className={iconClass} />,
  },
  {
    title: 'Business Process Automation',
    description:
      'Replace slow, manual back-office processes with intelligent automation that handles data entry, validation, and reporting end to end.',
    features: ['Intelligent process automation', 'Data extraction & validation', 'Automated reporting', 'System-to-system sync'],
    icon: <FaCogs className={iconClass} />,
  },
  {
    title: 'AI Agents & Intelligent Assistants',
    description:
      'Deploy autonomous AI agents that understand context, make decisions, and complete tasks across your stack — grounded in your own data.',
    features: ['Autonomous task agents', 'RAG knowledge grounding', 'Tool & API calling', 'Human-in-the-loop control'],
    href: '/services/ai-development',
    icon: <FaRobot className={iconClass} />,
  },
  {
    title: 'CRM Automation',
    description:
      'Automate lead capture, scoring, enrichment, and follow-up so your sales team spends time selling instead of updating records.',
    features: ['Lead scoring & routing', 'Auto data enrichment', 'Pipeline automation', 'Email & follow-up sequences'],
    href: '/services/marketing-automation',
    icon: <FaUsersCog className={iconClass} />,
  },
  {
    title: 'Customer Support Automation',
    description:
      'AI assistants and chatbots that resolve common queries instantly, deflect tickets, and hand off seamlessly to human agents when needed.',
    features: ['AI chatbots & assistants', '24/7 instant responses', 'Ticket deflection', 'Live-agent handoff'],
    href: '/services/nlp',
    icon: <FaHeadset className={iconClass} />,
  },
  {
    title: 'Operations & Document Automation',
    description:
      'Automate document processing, inventory, and operational tasks with OCR and AI — turning paperwork and manual ops into structured, automated flows.',
    features: ['OCR & document parsing', 'Invoice & form processing', 'Inventory automation', 'Operational dashboards'],
    href: '/services/computer-vision',
    icon: <FaWarehouse className={iconClass} />,
  },
];

export interface ProblemSolved {
  problem: string;
  solution: string;
}

export const aiAutomationProblems: ProblemSolved[] = [
  {
    problem: 'Teams waste hours on repetitive manual tasks',
    solution: 'AI automates data entry, routing, and reporting so staff focus on high-value work.',
  },
  {
    problem: 'Data is re-keyed between disconnected systems',
    solution: 'Workflow automation syncs data across tools automatically, eliminating errors.',
  },
  {
    problem: 'Support teams are overwhelmed by repetitive queries',
    solution: 'AI assistants resolve common questions instantly and deflect tickets 24/7.',
  },
  {
    problem: 'Slow, manual processes cap how fast you can scale',
    solution: 'Intelligent process automation lets you grow volume without growing headcount.',
  },
];

export interface BenefitItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const aiAutomationBenefits: BenefitItem[] = [
  { title: 'Save Time', description: 'Cut hours of manual work each week by automating repetitive tasks end to end.', icon: <FaClock className={iconClass} /> },
  { title: 'Reduce Costs', description: 'Lower operational cost by handling higher volume without adding headcount.', icon: <FaMoneyBillWave className={iconClass} /> },
  { title: 'Scale Faster', description: 'Grow throughput on demand — automation scales instantly, people don’t.', icon: <FaChartLine className={iconClass} /> },
  { title: 'Fewer Errors', description: 'Remove manual data-entry mistakes with validated, rule-based automation.', icon: <FaShieldAlt className={iconClass} /> },
];

export interface ProcessStep {
  title: string;
  description: string;
}

export const aiAutomationProcess: ProcessStep[] = [
  { title: 'Discover & Assess', description: 'We map your workflows, identify the highest-ROI automation opportunities, and estimate impact before any code is written.' },
  { title: 'Design the Automation', description: 'We architect the automation — integrations, AI models, agents, and guardrails — tailored to your tools and processes.' },
  { title: 'Build & Integrate', description: 'We build the automation and connect it to your existing systems (CRM, ERP, support, databases) with secure APIs.' },
  { title: 'Test & Deploy', description: 'We validate accuracy with real data, add human-in-the-loop checks, and deploy with monitoring and rollback safety.' },
  { title: 'Optimize & Scale', description: 'We track results, refine accuracy, and expand automation to more processes as you see measurable ROI.' },
];

export const aiAutomationProcessIcons = [FaSearch, FaProjectDiagram, FaTools, FaShieldAlt, FaRocket];

export const aiAutomationIndustries = [
  'Fintech', 'Healthcare', 'E-Commerce & Retail', 'Logistics', 'Manufacturing',
  'Real Estate', 'Insurance', 'SaaS & Startups', 'Professional Services',
];

export const aiAutomationWhy = [
  'AI specialists who have shipped ML, NLP, and computer-vision systems in production',
  'ROI-first approach — we automate the processes with the clearest payback first',
  'Secure, on-premise or private-cloud options so your data never leaves your control',
  'Human-in-the-loop design so automation augments your team rather than replacing oversight',
  'End-to-end delivery — from process assessment to integration, deployment, and support',
];
