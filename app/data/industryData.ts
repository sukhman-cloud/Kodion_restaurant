import {
  FaShoppingCart,
  FaGraduationCap,
  FaHome,
  FaHeartbeat,
  FaUtensils,
  FaTruck,
  FaLandmark,
  FaPlane,
  FaFilm,
  FaIndustry,
} from 'react-icons/fa';
import { IconType } from 'react-icons';

export interface IndustryProject {
  name: string;
  description: string;
  technologies: string[];
  image?: string;
}

export interface Industry {
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  icon: IconType;
  projects: IndustryProject[];
  features: string[];
}

export const industries: Industry[] = [
  {
    name: 'E-Commerce',
    slug: 'ecommerce',
    shortDescription: 'Online stores, marketplaces and retail platforms',
    description:
      'We build powerful e-commerce platforms that drive sales and deliver seamless shopping experiences. From multi-vendor marketplaces to D2C storefronts, our solutions are designed for conversion and scale.',
    icon: FaShoppingCart,
    features: [
      'Custom storefront development',
      'Payment gateway integration',
      'Inventory management systems',
      'Multi-vendor marketplace solutions',
      'AI-powered product recommendations',
      'Mobile commerce apps',
    ],
    projects: [
      {
        name: 'Fello',
        description:
          'Built and maintained a PHP Laravel-based SaaS platform with e-commerce features, handling complex business logic, payment integrations, and a responsive UI.',
        technologies: ["PHP (Laravel)", "JavaScript", "Bootstrap", "jQuery"],
      },
      {
        name: 'Beautopia',
        description:
          'Shopify store optimization for an Australian beauty and hair products brand, improving storefront UX, navigation, and product discoverability across multiple brand lines.',
        technologies: ['Shopify'],
      },
      {
        name: 'Jersey',
        description:
          'Custom WooCommerce development for an Australian e-commerce brand, including storefront enhancements, checkout optimization, and product catalog management.',
        technologies: ["WordPress", "WooCommerce", "PHP", "MySQL", "jQuery"],
      },
    ],
  },
  {
    name: 'Education',
    slug: 'education',
    shortDescription: 'E-learning platforms and EdTech solutions',
    description:
      'We create innovative education technology solutions that make learning accessible, engaging, and effective. Our EdTech platforms empower institutions and learners worldwide.',
    icon: FaGraduationCap,
    features: [
      'Learning management systems (LMS)',
      'Virtual classroom platforms',
      'Student performance analytics',
      'Interactive course builders',
      'Exam and assessment tools',
      'Mobile learning apps',
    ],
    projects: [
      {
        name: 'LearnSphere LMS',
        description:
          'A comprehensive learning management system with live classes, automated grading, and progress analytics for K-12 schools.',
        technologies: ['Next.js', 'Django', 'PostgreSQL', 'WebRTC', 'AWS'],
      },
      {
        name: 'SkillBridge Online Academy',
        description:
          'An online course marketplace with AI-powered learning paths, certification management, and community forums.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      },
      {
        name: 'CampusConnect ERP',
        description:
          'A university management platform handling admissions, attendance, fee collection, and student lifecycle management.',
        technologies: ['Angular', 'Java', 'MySQL', 'Azure'],
      },
    ],
  },
  {
    name: 'Healthcare',
    slug: 'healthcare',
    shortDescription: 'Health-tech and medical management systems',
    description:
      'We build HIPAA-compliant healthcare solutions that improve patient outcomes and streamline medical operations. From telemedicine to hospital management, we cover the full healthcare spectrum.',
    icon: FaHeartbeat,
    features: [
      'Telemedicine platforms',
      'Hospital management systems',
      'Electronic health records (EHR)',
      'Patient portal development',
      'Medical billing software',
      'Health monitoring IoT apps',
    ],
    projects: [
      {
        name: 'MediConnect Telemedicine',
        description:
          'A telemedicine platform with HD video consultations, e-prescriptions, and integrated pharmacy delivery.',
        technologies: ['React', 'WebRTC', 'Node.js', 'PostgreSQL', 'AWS'],
      },
      {
        name: 'HealthTrack HMS',
        description:
          'A hospital management system with patient records, appointment scheduling, billing, and lab integration.',
        technologies: ['Next.js', 'Java', 'MySQL', 'Docker'],
      },
      {
        name: 'VitalSync Wearable App',
        description:
          'A health monitoring app that syncs with wearable devices to track vitals, activity, and sleep patterns in real time.',
        technologies: ['Flutter', 'Firebase', 'Python', 'TensorFlow'],
      },
    ],
  },
  {
    name: 'Food & Restaurant',
    slug: 'food-restaurant',
    shortDescription: 'Food delivery and restaurant management',
    description:
      'We create technology solutions for the food industry — from online ordering systems and delivery platforms to restaurant management tools that optimize operations and delight customers.',
    icon: FaUtensils,
    features: [
      'Online food ordering platforms',
      'Restaurant POS systems',
      'Kitchen management software',
      'Delivery fleet management',
      'Table reservation systems',
      'Loyalty & rewards programs',
    ],
    projects: [
      {
        name: 'FoodFleet Delivery Platform',
        description:
          'A food delivery platform with real-time order tracking, driver management, and AI-powered demand forecasting.',
        technologies: ['React Native', 'Node.js', 'MongoDB', 'Google Maps API'],
      },
      {
        name: 'DineEasy POS',
        description:
          'A cloud-based restaurant POS system with table management, kitchen display, inventory tracking, and analytics.',
        technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      },
      {
        name: 'ChefConnect Cloud Kitchen',
        description:
          'A multi-brand cloud kitchen management platform with centralized order aggregation and kitchen workflow optimization.',
        technologies: ['Next.js', 'Python', 'Redis', 'AWS'],
      },
    ],
  },
];
