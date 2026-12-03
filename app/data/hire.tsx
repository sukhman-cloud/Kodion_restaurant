import {
  FaReact, FaCode, FaMobileAlt, FaPencilRuler,FaNodeJs, FaPython,
  FaPalette, FaFigma, FaUserCheck, FaLayerGroup, FaProjectDiagram, FaUsers, FaChartBar,
  FaClipboardCheck, FaComments, FaTasks, FaBullseye, FaEye, FaMicrophone, FaRocket, FaHandshake,
} from "react-icons/fa";

import { SiNextdotjs } from "react-icons/si";

export  const designers = [
    {
      title: 'UI/UX Designers',
      description: 'Expert designers who create intuitive and engaging user experiences.',
      icon: <FaUserCheck className="text-white text-3xl" />,
      features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing'],
    },
    {
      title: 'Product Designers',
      description: 'End-to-end product design from concept to final implementation.',
      icon: <FaLayerGroup className="text-white text-3xl" />,
      features: ['Product Strategy', 'Design Systems', 'User Flows', 'Visual Design'],
    },
    {
      title: 'Mobile App Designers',
      description: 'Specialists in iOS and Android app interface design.',
      icon: <FaMobileAlt className="text-white text-3xl" />,
      features: ['iOS Design', 'Android Design', 'App Icons', 'App Store Assets'],
    },
    {
      title: 'Visual Designers',
      description: 'Creative designers for branding and marketing materials.',
      icon: <FaPalette className="text-white text-3xl" />,
      features: ['Brand Identity', 'Marketing Materials', 'Illustrations', 'Presentations'],
    },
    {
      title: 'Figma Experts',
      description: 'Designers proficient in Figma for collaborative design work.',
      icon: <FaFigma className="text-white text-3xl" />,
      features: ['Component Libraries', 'Auto Layout', 'Prototyping', 'Design Tokens'],
    },
    {
      title: 'Graphic Designers',
      description: 'Creative professionals for all your graphic design needs.',
      icon: <FaPencilRuler className="text-white text-3xl" />,
      features: ['Logo Design', 'Print Design', 'Packaging', 'Infographics'],
    },
  ];

export const hiringProcess = [
    { icon: <FaBullseye className="text-white text-2xl" />, title: 'Share Requirements', description: 'Tell us about your design needs.' },
    { icon: <FaEye className="text-white text-2xl" />, title: 'Review Portfolios', description: 'We share designer portfolios matching your style.' },
    { icon: <FaMicrophone className="text-white text-2xl" />, title: 'Interview', description: 'Meet and assess shortlisted designers.' },
    { icon: <FaRocket className="text-white text-2xl" />, title: 'Start Designing', description: 'Onboard and begin your design project.' },
  ];
  
  
export const designerFAQs = [
  {
    question: 'What types of designers can I hire from Kodion?',
    answer: 'You can hire UI/UX designers, product designers, mobile app designers, visual designers, Figma experts, and graphic designers — all pre-vetted and ready to start.',
  },
  {
    question: 'How long does it take to onboard a designer?',
    answer: 'Our designers can be onboarded within 48–72 hours. We share portfolios matching your style, you interview, and once approved, the designer starts immediately.',
  },
  {
    question: 'Can I see designer portfolios before hiring?',
    answer: 'Absolutely. We share relevant portfolios and case studies that match your project requirements and design style before you make any commitment.',
  },
  {
    question: 'Do your designers work in my time zone?',
    answer: 'Our design team is based in Mohali, India, and offers flexible scheduling to overlap with US, UK, European, and APAC business hours.',
  },
];
const SITE_URL = 'https://kodionsoftwares.com';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: designerFAQs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

export const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Hire UI/UX & Graphic Designers',
  description: 'Hire expert UI/UX, product, and graphic designers from Kodion Softwares for web and mobile projects.',
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: 'Worldwide',
  serviceType: 'Staff Augmentation',
};

export  const developers = [
    {
      title: 'React Developers',
      description: 'Expert React.js developers for building dynamic, high-performance web applications.',
      icon: <FaReact className="text-white text-3xl" />,
      features: ['React 18+', 'Hooks & Context', 'State management', 'Performance optimization'],
    },
    {
      title: 'Node.js Developers',
      description: 'Backend specialists skilled in building scalable APIs and server-side applications.',
      icon: <FaNodeJs className="text-white text-3xl" />,
      features: ['Express.js', 'RESTful APIs', 'Microservices', 'Database integration'],
    },
    {
      title: 'Next.js Developers',
      description: 'Full-stack developers experienced in building modern web applications with Next.js.',
      icon: <SiNextdotjs className="text-white text-3xl" />,
      features: ['SSR & SSG', 'API routes', 'SEO optimization', 'Performance tuning'],
    },
    {
      title: 'Mobile Developers',
      description: 'iOS and Android developers for native and cross-platform mobile applications.',
      icon: <FaMobileAlt className="text-white text-3xl" />,
      features: ['React Native', 'Flutter', 'Native apps', 'App Store deployment'],
    },
    {
      title: 'Python Developers',
      description: 'Python experts for backend development, data science, and automation.',
      icon: <FaPython className="text-white text-3xl" />,
      features: ['Django/Flask', 'Data analysis', 'ML/AI integration', 'API development'],
    },
    {
      title: 'Full-Stack Developers',
      description: 'Versatile developers proficient in both frontend and backend technologies.',
      icon: <FaCode className="text-white text-3xl" />,
      features: ['Frontend + Backend', 'Database design', 'DevOps basics', 'Cloud deployment'],
    },
  ];

export  const benefits = [
    {
      title: 'Pre-Vetted Talent',
      description: 'All developers undergo rigorous technical screening and interviews.',
    },
    {
      title: 'Flexible Engagement',
      description: 'Choose from hourly, part-time, or full-time dedicated resources.',
    },
    {
      title: 'Quick Onboarding',
      description: 'Start working with your developer within 48 hours of approval.',
    },
    {
      title: 'Direct Communication',
      description: 'Work directly with developers through your preferred communication channels.',
    },
    {
      title: 'Time Zone Compatibility',
      description: 'Developers available in your time zone for seamless collaboration.',
    },
    {
      title: 'Quality Assurance',
      description: 'Code reviews and quality checks to ensure high standards.',
    },
  ];

export  const developerhiringProcess = [
    {
      icon: <FaBullseye className="text-white text-2xl" />,
      title: 'Share Requirements',
      description: 'Tell us about your project and the skills you need.',
    },
    {
      icon: <FaHandshake className="text-white text-2xl" />,
      title: 'Review Profiles',
      description: 'We share profiles of developers matching your requirements.',
    },
    {
      icon: <FaMicrophone className="text-white text-2xl" />,
      title: 'Interview',
      description: 'Conduct technical interviews with shortlisted candidates.',
    },
    {
      icon: <FaRocket className="text-white text-2xl" />,
      title: 'Start Working',
      description: 'Onboard your selected developer and kickstart your project.',
    },
  ];

export const pmTypes = [
    {
      title: 'Technical Project Managers',
      description: 'Experienced PMs with strong technical backgrounds for software projects.',
      icon: <FaProjectDiagram className="text-white text-3xl" />,
      features: ['Agile/Scrum', 'Technical Expertise', 'Risk Management', 'Stakeholder Management'],
    },
    {
      title: 'Scrum Masters',
      description: 'Certified Scrum Masters to facilitate agile team processes.',
      icon: <FaTasks className="text-white text-3xl" />,
      features: ['Sprint Planning', 'Daily Standups', 'Retrospectives', 'Impediment Removal'],
    },
    {
      title: 'Product Managers',
      description: 'Product-focused managers who align development with business goals.',
      icon: <FaClipboardCheck className="text-white text-3xl" />,
      features: ['Product Strategy', 'Roadmap Planning', 'User Stories', 'Prioritization'],
    },
    {
      title: 'Team Leads',
      description: 'Technical leads who can manage teams and contribute to development.',
      icon: <FaUsers className="text-white text-3xl" />,
      features: ['Team Management', 'Code Reviews', 'Mentoring', 'Technical Decisions'],
    },
    {
      title: 'Program Managers',
      description: 'Senior PMs for managing multiple projects and complex programs.',
      icon: <FaChartBar className="text-white text-3xl" />,
      features: ['Multi-Project Management', 'Resource Allocation', 'Budget Management', 'Executive Reporting'],
    },
    {
      title: 'Client Success Managers',
      description: 'Dedicated managers focused on client satisfaction and project delivery.',
      icon: <FaComments className="text-white text-3xl" />,
      features: ['Client Communication', 'Expectation Management', 'Issue Resolution', 'Relationship Building'],
    },
  ];

export const certifications = [
    'PMP Certified',
    'Certified Scrum Master (CSM)',
    'SAFe Agilist',
    'PRINCE2 Practitioner',
    'Agile Certified Practitioner',
    'Six Sigma Green Belt',
  ];

export const pmHiringProcess = [
    { icon: <FaBullseye className="text-white text-2xl" />, title: 'Define Needs', description: 'Tell us about your project and PM requirements.' },
    { icon: <FaHandshake className="text-white text-2xl" />, title: 'Match Profiles', description: 'We share profiles of PMs matching your needs.' },
    { icon: <FaMicrophone className="text-white text-2xl" />, title: 'Interview', description: 'Conduct interviews with shortlisted candidates.' },
    { icon: <FaRocket className="text-white text-2xl" />, title: 'Onboard', description: 'Quick onboarding and project kickoff.' },
  ];