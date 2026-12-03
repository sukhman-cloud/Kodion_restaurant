import {
  FaMobileAlt,
  FaCode,
  FaBrain,
  FaShoppingCart,
  FaPalette,
  FaReact,
  FaPencilRuler,
  FaBullhorn,
  FaEnvelope,
  FaCloud,
  FaServer,
  FaDatabase,
  FaGraduationCap,
  FaHeartbeat,
  FaUtensils,
} from 'react-icons/fa';
import { IconType } from 'react-icons';

export interface SubMenuItem {
  name: string;
  href: string;
  description?: string;
  icon?: IconType;
}

export interface MegaMenuCategory {
  title: string;
  items: { name: string; href: string; icon?: IconType }[];
  viewAllHref?: string;
}

export interface MegaMenuConfig {
  categories: MegaMenuCategory[];
  footerLinks?: { name: string; href: string }[];
  ctaLink?: { name: string; href: string };
}

export interface MenuItem {
  name: string;
  href?: string;
  type: 'route' | 'anchor' | 'dropdown';
  icon?: IconType;
  submenu?: {
    name: string;
    href: string;
    description?: string;
    icon?: IconType;
    children?: SubMenuItem[];
  }[];
  megaMenu?: MegaMenuConfig;
}

export const menuData: MenuItem[] = [
  {
    name: 'Services',
    type: 'dropdown',
    megaMenu: {
      categories: [
        {
          title: 'DEVELOPMENT',
          items: [
            { name: 'Custom Software Development', href: '/services/custom-software-development', icon: FaCode },
            { name: 'Mobile App Development', href: '/services/mobile-app-development', icon: FaMobileAlt },
            { name: 'Web Development', href: '/services/web-development', icon: FaCode },
            { name: 'ERP Software', href: '/services/erp-development', icon: FaBrain },
            { name: 'Web Design', href: '/services/web-design', icon: FaPalette },
            { name: 'Database Services', href: '/services/database', icon: FaDatabase },
          ],
          viewAllHref: '/services/mobile-app-development',
        },
        {
          title: 'WEB TECHNOLOGIES',
          items: [
            { name: 'React.js', href: '/services/web-technologies/react', icon: FaReact },
            { name: 'Next.js', href: '/services/web-technologies/nextjs', icon: FaCode },
            { name: 'Node.js', href: '/services/web-technologies/nodejs', icon: FaServer },
            { name: 'WordPress', href: '/services/web-technologies/wordpress', icon: FaCode },
            { name: 'Flutter', href: '/services/web-technologies/flutter', icon: FaMobileAlt },
            { name: 'React Native', href: '/services/web-technologies/react-native', icon: FaMobileAlt },
          ],
          viewAllHref: '/services/web-technologies',
        },
        {
          title: 'AI & CLOUD',
          items: [
            { name: 'AI Development', href: '/services/ai-development', icon: FaBrain },
            { name: 'AI Automation', href: '/services/ai-automation', icon: FaBrain },
            { name: 'Machine Learning', href: '/services/machine-learning', icon: FaBrain },
            { name: 'NLP', href: '/services/nlp', icon: FaBrain },
            { name: 'Cloud Services', href: '/services/cloud-services', icon: FaCloud },
            { name: 'AWS', href: '/services/aws', icon: FaCloud },
            { name: 'DevOps', href: '/services/devops', icon: FaServer },
          ],
          viewAllHref: '/services/ai-development',
        },
        {
          title: 'MARKETING',
          items: [
            { name: 'Digital Marketing', href: '/services/digital-marketing', icon: FaBullhorn },
            { name: 'SEO Services', href: '/services/seo', icon: FaBullhorn },
            { name: 'PPC Marketing', href: '/services/ppc', icon: FaBullhorn },
            { name: 'Content Marketing', href: '/services/content-marketing', icon: FaEnvelope },
            { name: 'Marketing Automation', href: '/services/marketing-automation', icon: FaBullhorn },
          ],
          viewAllHref: '/services/digital-marketing',
        },
      ],
      footerLinks: [
        { name: 'All services', href: '/services' },
        { name: 'Case studies', href: '/portfolio' },
      ],
      ctaLink: { name: 'Get a quote', href: '/contact' },
    },
    submenu: [
      {
        name: 'Mobile App Development Services',
        href: '/services/mobile-app-development',
        description: 'Native and cross-platform mobile solutions',
        icon: FaMobileAlt,
        children: [
          { name: 'Android App Development', href: '/services/android-development' },
          { name: 'iOS App Development', href: '/services/ios-development' },
          { name: 'Flutter App Development', href: '/services/flutter-development' },
          { name: 'Cross-Platform App Development', href: '/services/cross-platform-development' },
          { name: 'Augmented Reality/VR', href: '/services/ar-vr-development' },
          { name: 'React Native App Development', href: '/services/react-native-development' },
        ],
      },
      {
        name: 'Web Development Services',
        href: '/services/web-development',
        description: 'Modern, scalable web applications',
        icon: FaCode,
      },
      {
        name: 'ERP Software Development',
        href: '/services/erp-development',
        description: 'Enterprise resource planning solutions',
        icon: FaBrain,
      },
      {
        name: 'Web Design Services',
        href: '/services/web-design',
        description: 'Beautiful, user-friendly designs',
        icon: FaPalette,
      },
      {
        name: 'Web Technologies',
        href: '/services/web-technologies',
        description: 'Modern tech stack solutions',
        icon: FaReact,
        children: [
          { name: 'React.js Development', href: '/services/web-technologies/react' },
          { name: 'Next.js Development', href: '/services/web-technologies/nextjs' },
          { name: 'Node.js Development', href: '/services/web-technologies/nodejs' },
          { name: 'WordPress Development', href: '/services/web-technologies/wordpress' },
        ],
      },
      {
        name: 'Digital Marketing Services',
        href: '/services/digital-marketing',
        description: 'SEO, PPC, and content marketing',
        icon: FaBullhorn,
        children: [
          { name: 'SEO Services', href: '/services/seo' },
          { name: 'PPC Marketing', href: '/services/ppc' },
          { name: 'Content Marketing', href: '/services/content-marketing' },
          { name: 'Marketing Automation', href: '/services/marketing-automation' },
        ],
      },
      {
        name: 'Managed Cloud Services',
        href: '/services/cloud-services',
        description: 'Cloud infrastructure and management',
        icon: FaCloud,
        children: [
          { name: 'AWS Services', href: '/services/aws' },
          { name: 'Azure Services', href: '/services/cloud-services#azure' },
          { name: 'Google Cloud', href: '/services/cloud-services#google-cloud' },
          { name: 'Cloud Migration', href: '/services/cloud-services#cloud-migration' },
        ],
      },
      {
        name: 'AI Development Services',
        href: '/services/ai-development',
        description: 'Artificial intelligence and ML solutions',
        icon: FaBrain,
        children: [
          { name: 'Machine Learning', href: '/services/machine-learning' },
          { name: 'Natural Language Processing', href: '/services/nlp' },
          { name: 'AI Chatbots', href: '/services/ai-development#ai-chatbots' },
        ],
      },
      {
        name: 'Database Services',
        href: '/services/database',
        description: 'Database design and optimization',
        icon: FaDatabase,
      },
      {
        name: 'DevOps Services',
        href: '/services/devops',
        description: 'CI/CD and infrastructure automation',
        icon: FaServer,
      },
    ],
  },
  {
    name: 'Business Models',
    type: 'dropdown',
    submenu: [
      {
        name: 'Fixed Price Model',
        href: '/business-models/fixed-price',
        description: 'Clear budget and timeline',
        icon: FaShoppingCart,
      },
      {
        name: 'Time & Material Model',
        href: '/business-models/time-material',
        description: 'Flexible hourly billing',
        icon: FaShoppingCart,
      },
      {
        name: 'Dedicated Team Model',
        href: '/business-models/dedicated-team',
        description: 'Your own development team',
        icon: FaShoppingCart,
      },
    ],
  },
  {
    name: 'Industries',
    type: 'dropdown',
    submenu: [
      {
        name: 'E-Commerce',
        href: '/industries/ecommerce',
        description: 'Online stores, marketplaces and retail platforms',
        icon: FaShoppingCart,
      },
      {
        name: 'Education',
        href: '/industries/education',
        description: 'E-learning platforms and EdTech solutions',
        icon: FaGraduationCap,
      },
      {
        name: 'Healthcare',
        href: '/industries/healthcare',
        description: 'Health-tech and medical management systems',
        icon: FaHeartbeat,
      },
      {
        name: 'Food & Restaurant',
        href: '/industries/food-restaurant',
        description: 'Food delivery and restaurant management',
        icon: FaUtensils,
      }
    ],
  },
  // {
  //   name: 'Company',
  //   type: 'dropdown',
  //   submenu: [
  //     {
  //       name: 'About Us',
  //       href: '/about',
  //       description: 'Learn about our mission and values',
  //       icon: FaBrain,
  //     },
      // {
      //   name: 'Our Team',
      //   href: '/team',
      //   description: 'Meet the talented people behind Kodion',
      //   icon: FaMobileAlt,
      // }
  //   ],
  // },
  {
    name: 'About Us',
    href: '/about',
    type: 'route',
  },
  {
    name: 'Hire Us',
    type: 'dropdown',
    submenu: [
      {
        name: 'Hire Developers',
        href: '/hire/developers',
        description: 'Experienced development professionals',
        icon: FaCode,
      },
      {
        name: 'Hire Designers',
        href: '/hire/designers',
        description: 'Creative design experts',
        icon: FaPencilRuler,
      },
      {
        name: 'Hire Project Managers',
        href: '/hire/project-managers',
        description: 'Skilled project management',
        icon: FaBrain,
      },
    ],
  },
  {
    name: 'Portfolio',
    href: '/portfolio',
    type: 'route',
  }
];

