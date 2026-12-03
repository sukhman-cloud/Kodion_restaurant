import {
   FaBrain,  FaSync,  FaSearch,
    FaUsers, FaShieldAlt, FaChartLine, FaRocket,
    FaShoppingCart, FaMobile,  FaLock,
    FaCreditCard, FaBox, FaCog,
    FaWordpress, FaEdit, FaPlug,
} from "react-icons/fa";


export  const cmsServices = [
    {
      title: 'WordPress Development',
      description: 'Custom WordPress solutions with themes, plugins, and advanced functionality.',
      icon: <FaWordpress className="text-white text-3xl" />,
      features: ['Custom themes', 'Plugin development', 'WooCommerce integration', 'Performance optimization'],
    },
    {
      title: 'Headless CMS',
      description: 'Modern headless CMS solutions for multi-channel content delivery.',
      icon: <FaPlug className="text-white text-3xl" />,
      features: ['API-first architecture', 'Multi-platform delivery', 'Flexible frontend', 'Cloud-based'],
    },
    {
      title: 'Content Strategy',
      description: 'Strategic content planning and architecture for better user engagement.',
      icon: <FaEdit className="text-white text-3xl" />,
      features: ['Content modeling', 'Workflow design', 'SEO strategy', 'Content migration'],
    },
    {
      title: 'Multi-User Management',
      description: 'Role-based access control and collaborative content creation.',
      icon: <FaUsers className="text-white text-3xl" />,
      features: ['Role management', 'Approval workflows', 'Version control', 'Content scheduling'],
    },
    {
      title: 'Mobile CMS',
      description: 'Responsive CMS with mobile apps for content management on the go.',
      icon: <FaMobile className="text-white text-3xl" />,
      features: ['Mobile-responsive', 'Native apps', 'Offline editing', 'Push notifications'],
    },
    {
      title: 'SEO & Analytics',
      description: 'Built-in SEO tools and analytics for better search visibility.',
      icon: <FaSearch className="text-white text-3xl" />,
      features: ['SEO optimization', 'Analytics integration', 'Sitemap generation', 'Meta management'],
    },
  ];

export  const cmsPlatforms = [
    'WordPress',
    'Contentful',
    'Strapi',
    'Sanity',
    'Drupal',
    'Custom CMS',
  ];

export  const ecommerceServices = [
  {
    title: 'Custom Online Stores',
    description: 'Fully customized e-commerce platforms tailored to your brand and business needs.',
    icon: <FaShoppingCart className="text-white text-3xl" />,
    features: ['Custom design', 'Product catalog management', 'Shopping cart & checkout', 'Order management'],
  },
  {
    title: 'Mobile Commerce',
    description: 'Mobile-first e-commerce solutions with native iOS and Android apps.',
    icon: <FaMobile className="text-white text-3xl" />,
    features: ['Native mobile apps', 'Push notifications', 'Mobile payments', 'Offline mode'],
  },
  {
    title: 'Payment Integration',
    description: 'Secure payment gateway integration with multiple payment options.',
    icon: <FaCreditCard className="text-white text-3xl" />,
    features: ['Multiple payment gateways', 'Secure transactions', 'Subscription billing', 'Multi-currency support'],
  },
  {
    title: 'Analytics & Reporting',
    description: 'Comprehensive analytics to track sales, customers, and business insights.',
    icon: <FaChartLine className="text-white text-3xl" />,
    features: ['Sales analytics', 'Customer insights', 'Inventory reports', 'Custom dashboards'],
  },
  {
    title: 'Security & Compliance',
    description: 'Enterprise-grade security with PCI DSS compliance and data protection.',
    icon: <FaLock className="text-white text-3xl" />,
    features: ['PCI DSS compliance', 'SSL encryption', 'Fraud detection', 'Data backup'],
  },
  {
    title: 'Inventory Management',
    description: 'Advanced inventory management with real-time stock tracking and alerts.',
    icon: <FaBox className="text-white text-3xl" />,
    features: ['Stock management', 'Auto-reorder alerts', 'Multi-warehouse support', 'Product variants'],
  },
];

export  const ecommercePlatforms = [
    'Shopify',
    'WooCommerce',
    'Magento',
    'Custom Solutions',
    'BigCommerce',
    'Headless Commerce',
  ];

export  const customServices = [
  {
      title: 'Enterprise Software',
      description: 'Scalable enterprise applications designed for complex business workflows.',
      icon: <FaBrain className="text-white text-3xl" />,
      features: ['ERP systems', 'CRM solutions', 'Business intelligence', 'Workflow automation'],
  },
  {
      title: 'SaaS Development',
      description: 'Cloud-based software-as-a-service products with subscription models.',
      icon: <FaRocket className="text-white text-3xl" />,
      features: ['Multi-tenant architecture', 'Subscription billing', 'API integration', 'Cloud hosting'],
  },
  {
      title: 'Process Automation',
      description: 'Automate repetitive tasks and streamline business processes.',
      icon: <FaCog className="text-white text-3xl" />,
      features: ['Workflow automation', 'RPA solutions', 'Integration services', 'Custom APIs'],
  },
  {
      title: 'Data Analytics',
      description: 'Custom analytics platforms for data-driven decision making.',
      icon: <FaChartLine className="text-white text-3xl" />,
      features: ['Data visualization', 'Reporting tools', 'Predictive analytics', 'Real-time dashboards'],
  },
  {
      title: 'Security Solutions',
      description: 'Enterprise-grade security and compliance for your custom software.',
      icon: <FaShieldAlt className="text-white text-3xl" />,
      features: ['Security audits', 'Compliance (GDPR, HIPAA)', 'Encryption', 'Access control'],
  },
  {
      title: 'Legacy Modernization',
      description: 'Modernize outdated systems with new technology and architecture.',
      icon: <FaSync className="text-white text-3xl" />,
      features: ['Code refactoring', 'Cloud migration', 'API development', 'Technology upgrades'],
  },
];

export  const customIndustries = [
  'Healthcare',
  'E-Commerce',
  'Education',
  'Food & Restaurant'
];
