import {
  FaCheckCircle,FaUsers, FaCog,
  FaMoneyBillWave, FaClock, FaChartLine
} from "react-icons/fa";

export  const benefits = [
  {
    title: 'Full Control',
    description: 'Manage your dedicated team directly. They work exclusively on your project like in-house employees.',
    icon: <FaCog className="text-white text-3xl" />,
  },
  {
    title: 'Team Stability',
    description: 'Same team members throughout the project ensures consistency and deep product knowledge.',
    icon: <FaUsers className="text-white text-3xl" />,
  },
  {
    title: 'Cost Effective',
    description: 'Lower costs compared to hiring in-house while maintaining high quality and expertise.',
    icon: <FaCheckCircle className="text-white text-3xl" />,
  }, 
];

export const features = [
  'Handpicked team members for your project',
  'Direct communication and collaboration',
  'Flexible team composition and scaling',
  'Monthly billing with transparent costs',
  'Full project control and management',
  'Long-term partnership and commitment',
];

export  const fixPricebenefits = [
  {
    title: 'Predictable Budget',
    description: 'Know exactly what you will pay before the project starts. No hidden costs or surprises.',
    icon: <FaMoneyBillWave className="text-white text-3xl" />,
  },
  {
    title: 'Clear Timeline',
    description: 'Fixed project duration with well-defined milestones and delivery dates.',
    icon: <FaClock className="text-white text-3xl" />,
  },
  {
    title: 'Guaranteed Deliverables',
    description: 'Scope, features, and deliverables are clearly defined in the contract.',
    icon: <FaCheckCircle className="text-white text-3xl" />,
  },
];

export  const fixPriceFeatures = [
    'Comprehensive project scope documentation',
    'Fixed budget with no cost overruns',
    'Defined project timeline and milestones',
    'Regular progress updates and reporting',
    'Quality assurance and testing included',
    'Post-delivery support and maintenance',
];

export  const timeMaterialBenefits = [
    {
      title: 'Maximum Flexibility',
      description: 'Adapt and evolve your project requirements as you go without renegotiating contracts.',
      icon: <FaChartLine className="text-white text-3xl" />,
    },
    {
      title: 'Transparent Billing',
      description: 'Pay only for the actual time and resources used. Detailed time tracking and reporting.',
      icon: <FaClock className="text-white text-3xl" />,
    },
    {
      title: 'Scalable Resources',
      description: 'Easily scale your team up or down based on project needs and priorities.',
      icon: <FaCheckCircle className="text-white text-3xl" />,
    },
];

export  const timeMaterialFeatures = [
    'Hourly or daily billing rates',
    'Detailed time tracking and reporting',
    'Flexible scope and requirements',
    'Easy to scale team size',
    'Regular sprint-based deliveries',
    'Continuous feedback and iteration',
];