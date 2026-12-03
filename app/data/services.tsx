
import { yearsExperience } from "@/app/utils/companyAge";
import {
  FaCode, FaDatabase, FaChartBar, FaSync, FaCogs, FaSearch,
  FaAws, FaMicrosoft, FaGoogle, FaExchangeAlt, FaServer,
  FaUsers, FaWarehouse, FaMoneyBillWave, FaClipboardList,FaHeartbeat,
  FaShieldAlt, FaChartLine, FaAndroid, FaApple,
  FaPalette, FaMobileAlt, FaPencilRuler, FaUserCheck, FaLayerGroup, FaMagic,
  FaDraftingCompass, FaReact, FaRocket, FaNodeJs, FaWordpress,
  FaShoppingCart, FaClipboard, FaBook, FaTruck, FaHome, FaDumbbell,
  FaPlane, FaUniversity, FaFilm, FaRaspberryPi, FaCube,
  FaEye, FaComments, FaGlobe, FaNetworkWired, FaHdd, FaCamera,
  FaUtensils, FaRobot, FaBrain, FaDollarSign, FaLock,
  FaTachometerAlt, FaCloud, FaPen, FaVideo, FaEnvelope, FaFileAlt, FaImage, FaPodcast,
  FaBullhorn, FaMousePointer, FaShareAlt, FaPlay, FaFilter,
  FaCompass, FaPaintBrush, FaCog, FaCheckCircle, FaHeadset, FaLanguage, FaGitAlt, FaDocker,
  FaFacebook, FaLinkedin, FaInstagram, FaYoutube, FaFlask, FaBuilding, FaWindows,
  FaBell, FaSyncAlt, FaDesktop, FaMapMarkerAlt, FaGraduationCap,
  FaFingerprint, FaHandshake, FaBolt, FaWifi, FaBatteryFull,
  FaStar,
} from "react-icons/fa";

import { MdOutlineQrCode2, MdOutlineBiotech } from 'react-icons/md';
import { BsGrid3X3, BsBoxSeam } from 'react-icons/bs';
import { SiTypescript, SiPostgresql, SiMongodb, SiGraphql, SiTailwindcss, SiDocker, SiAmazon, SiPrisma, SiFlutter,
  SiNextdotjs, SiRedis, SiTensorflow, SiSocketdotio, SiExpress, SiPytorch, SiScikitlearn, SiKeras, SiApachespark,
  SiPython, SiVite, SiRedux, SiAndroid, SiFirebase, SiDart,
  SiElectron, SiFigma, SiAdobexd, SiCanva, SiAdobephotoshop, SiAdobeillustrator,
  SiKubernetes, SiVercel, SiSupabase, SiStripe, SiVuedotjs, SiAngular,
  SiNodered, SiN8N, SiWordpress, SiGooglecloud, SiMysql, SiNginx,
  SiJenkins, SiGithubactions, SiOpenai } from 'react-icons/si';


export  const Flutterplatforms = [
  { icon: FaApple, label: 'iOS', color: 'from-gray-700 to-gray-900', detail: 'Runs on iPhone & iPad with Cupertino-style native widgets and full App Store distribution.' },
  { icon: FaAndroid, label: 'Android', color: 'from-green-600 to-emerald-700', detail: 'Native Material You design, Google Play distribution, and full hardware API access.' },
  { icon: FaDesktop, label: 'Web', color: 'from-blue-500 to-cyan-600', detail: 'Compile Dart to WebAssembly for high-performance web apps with pixel-perfect rendering.' },
  { icon: FaWindows, label: 'Windows', color: 'from-blue-600 to-blue-800', detail: 'Ship native Windows desktop apps from the same Flutter codebase using Win32 APIs.' },
  { icon: FaDesktop, label: 'macOS', color: 'from-gray-500 to-gray-700', detail: 'Native macOS apps with full Menu Bar, Dock, and Apple Silicon support.' },
  { icon: FaLayerGroup, label: 'Linux', color: 'from-orange-600 to-red-600', detail: 'Distribute on Snap Store or Flathub with native GTK integration.' },
];

export  const widgetCategories = [
    { icon: FaPalette, title: 'Material Widgets', desc: 'Google Material You components — buttons, cards, dialogs, sliders, and 150+ more ready-to-use.' },
    { icon: FaApple, title: 'Cupertino Widgets', desc: "iOS-native look and feel — navigation bars, action sheets, date pickers matching Apple's HIG." },
    { icon: FaBolt, title: 'Animation Widgets', desc: 'Physics-based animations, hero transitions, and gesture-driven micro-interactions built-in.' },
    { icon: FaWifi, title: 'Adaptive Widgets', desc: 'Automatically renders the right style for each platform — one widget, multiple personalities.' },
  ];

export  const devWorkflow = [
    { step: '01', title: 'Design in Figma', desc: 'Start with a pixel-perfect Figma prototype. Flutter renders it exactly — no approximations.' },
    { step: '02', title: 'Code in Dart', desc: 'Our Flutter engineers write clean, type-safe Dart with full widget tree architecture.' },
    { step: '03', title: 'Hot Reload', desc: 'See changes instantly on device without losing state. Iterate 10x faster than native development.' },
    { step: '04', title: 'Test & QA', desc: 'Widget tests, integration tests, and golden tests ensure everything looks and works perfectly.' },
    { step: '05', title: 'Ship to All Stores', desc: 'Single CI/CD pipeline publishes to App Store, Google Play, and web simultaneously.' },
  ];

export  const FlutterappTypes = [
    { emoji: '💰', title: 'FinTech Apps', desc: 'Secure banking, payment wallets, investment trackers with biometric auth.' },
    { emoji: '🏥', title: 'Healthcare', desc: 'Patient portals, appointment booking, health tracking with wearable sync.' },
    { emoji: '🛒', title: 'E-Commerce', desc: 'Shopping apps with cart, checkout, order tracking, and push notifications.' },
    { emoji: '📊', title: 'Enterprise Tools', desc: 'Internal dashboards, field apps, and productivity tools for large teams.' },
    { emoji: '🎮', title: 'Casual Games', desc: '60fps game-like experiences using Flutter Flame or custom render pipelines.' },
    { emoji: '🚗', title: 'On-Demand Apps', desc: 'Ride-sharing, delivery, and service-booking apps with real-time maps.' },
    { emoji: '📱', title: 'Social Platforms', desc: 'Feeds, messaging, stories, and media-heavy social experiences.' },
    { emoji: '🎓', title: 'EdTech Apps', desc: 'Interactive lessons, video playback, quizzes, and progress tracking.' },
  ];

export  const Flutterecosystem = [
    { icon: SiFlutter, name: 'Flutter 3.x', color: 'from-blue-500 to-cyan-500', desc: 'Core SDK' },
    { icon: SiDart, name: 'Dart', color: 'from-blue-600 to-indigo-600', desc: 'Language' },
    { icon: SiFirebase, name: 'Firebase', color: 'from-orange-500 to-yellow-500', desc: 'Backend' },
    { icon: SiAndroid, name: 'Pub.dev', color: 'from-teal-500 to-green-500', desc: '35K+ packages' },
  ];


export const Nodeframeworks = [
    {
      icon: SiExpress,
      name: 'Express.js',
      badge: 'Most Popular',
      badgeColor: 'bg-green-500/20 text-green-400 border-green-500/30',
      desc: 'Minimal, unopinionated web framework. Perfect for REST APIs, middleware stacks, and custom server logic.',
      strength: 'Flexibility',
    },
    {
      icon: FaCogs,
      name: 'NestJS',
      badge: 'Enterprise',
      badgeColor: 'bg-red-500/20 text-red-400 border-red-500/30',
      desc: 'Angular-inspired, TypeScript-first framework with DI, decorators, and opinionated structure for large teams.',
      strength: 'Architecture',
    },
    {
      icon: FaBolt,
      name: 'Fastify',
      badge: 'Fastest',
      badgeColor: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      desc: 'Benchmarks at 30,000+ req/s. Schema-based serialization makes it the best choice for high-throughput APIs.',
      strength: 'Performance',
    },
    {
      icon: SiSocketdotio,
      name: 'Socket.io',
      badge: 'Real-Time',
      badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      desc: 'WebSocket abstraction with fallback transport. Powers real-time dashboards, chat, and live collaboration.',
      strength: 'Real-Time',
    },
  ];

 export const NodeuseCases = [
    {
      icon: FaCode,
      color: 'from-green-500 to-emerald-600',
      title: 'REST & GraphQL APIs',
      desc: 'Build fast, documented, versioned APIs that power web apps, mobile clients, and third-party integrations. From simple CRUD to complex business logic.',
      features: ['OpenAPI / Swagger docs', 'JWT & OAuth 2.0 auth', 'Rate limiting & throttling', 'GraphQL with Apollo'],
    },
    {
      icon: FaNetworkWired,
      color: 'from-blue-500 to-cyan-600',
      title: 'Real-Time Applications',
      desc: 'Node.js event-driven architecture is purpose-built for WebSockets. Live chat, collaborative editing, stock tickers, and multiplayer games are natural fits.',
      features: ['WebSocket & Socket.io', 'Pub/Sub with Redis', 'Presence & room management', 'Event-sourcing patterns'],
    },
    {
      icon: FaLayerGroup,
      color: 'from-purple-500 to-violet-600',
      title: 'Microservices & BFF',
      desc: 'Break your monolith into independently deployable services. Node.js is ideal as a Backend-for-Frontend layer or as lightweight microservices behind an API gateway.',
      features: ['gRPC & message queues', 'Docker & Kubernetes ready', 'Service discovery', 'Distributed tracing'],
    },
  ];

export  const Nodeintegrations = [
    { icon: SiMongodb, name: 'MongoDB', color: 'from-green-600 to-green-800', desc: 'Document DB' },
    { icon: SiPostgresql, name: 'PostgreSQL', color: 'from-blue-600 to-indigo-700', desc: 'Relational DB' },
    { icon: SiRedis, name: 'Redis', color: 'from-red-500 to-red-700', desc: 'Caching & queues' },
    { icon: FaCloud, name: 'AWS / GCP', color: 'from-orange-500 to-yellow-600', desc: 'Cloud infra' },
    { icon: FaDatabase, name: 'MySQL / SQLite', color: 'from-blue-500 to-cyan-600', desc: 'SQL databases' },
    { icon: FaNetworkWired, name: 'RabbitMQ / Kafka', color: 'from-orange-600 to-red-600', desc: 'Message queues' },
    { icon: FaShieldAlt, name: 'Stripe / PayPal', color: 'from-purple-500 to-pink-500', desc: 'Payment APIs' },
    { icon: FaGlobe, name: 'REST APIs', color: 'from-teal-500 to-cyan-500', desc: 'Third-party APIs' },
  ];

export  const whyNode = [
    { icon: FaBolt, title: 'Non-Blocking I/O', desc: 'Handles thousands of concurrent requests without spawning threads — ideal for high-traffic services.' },
    { icon: FaCode, title: 'JavaScript Everywhere', desc: 'Your frontend team already knows JS. Node.js eliminates the context switch between layers.' },
    { icon: FaRocket, title: '2.5M+ npm Packages', desc: 'The largest package registry on earth. Whatever you need, there is a battle-tested library for it.' },
    { icon: FaServer, title: 'Microservice-Ready', desc: "Lightweight footprint, fast startup, and Docker-native — Node.js was built for containerized architectures." },
    { icon: FaNetworkWired, title: 'Real-Time Native', desc: 'Event-driven event loop is the natural fit for WebSockets, SSE, and streaming data pipelines.' },
    { icon: FaCloud, title: 'Serverless at Home', desc: 'Sub-10ms cold starts make Node.js the default runtime for Lambda, Vercel Functions, and Cloud Run.' },
  ];
   
export  const hooks = [
    {
      name: 'useState',
      color: 'from-blue-500 to-cyan-500',
      badge: 'State',
      desc: 'Manage local component state with a simple API. The foundation of every React component.',
      code: 'const [count, setCount] = useState(0)',
    },
    {
      name: 'useEffect',
      color: 'from-purple-500 to-pink-500',
      badge: 'Lifecycle',
      desc: 'Sync with external systems — fetch data, subscriptions, DOM mutations — all in one hook.',
      code: 'useEffect(() => { fetch(url) }, [url])',
    },
   {
      name: 'useRef',
      color: 'from-teal-500 to-cyan-500',
      badge: 'DOM',
      desc: 'Access DOM elements directly or persist mutable values between renders without re-rendering.',
      code: 'const inputRef = useRef<HTMLInputElement>(null)',
    },
    {
      name: 'useMemo',
      color: 'from-green-500 to-emerald-500',
      badge: 'Performance',
      desc: 'Cache expensive calculations to avoid unnecessary re-computations on every render.',
      code: 'const sorted = useMemo(() => sort(list), [list])',
    },
    {
      name: 'useCallback',
      color: 'from-yellow-500 to-orange-500',
      badge: 'Performance',
      desc: 'Stable function references that prevent unnecessary child component re-renders.',
      code: 'const handler = useCallback(() => {}, [dep])',
    },
    
     {
      name: 'useContext',
      color: 'from-orange-500 to-red-500',
      badge: 'Context',
      desc: 'Share state across the component tree without passing props down every level.',
      code: 'const theme = useContext(ThemeContext)',
    },
  ];

export  const deepDiveFeatures = [
    {
      icon: FaCube,
      color: 'from-primary-500 to-secondary-500',
      title: 'Component-Based Architecture',
      tagline: 'Build once. Reuse everywhere.',
      desc: 'React\'s component model lets you build self-contained, testable pieces of UI that compose into complex applications. Each component manages its own state and renders independently — making large teams and large codebases manageable.',
      benefits: [
        '100% reusable across the entire app',
        'Easier to test each piece in isolation',
        'Clear separation of concerns',
        'Parallel development across teams',
      ],
    },
    {
      icon: FaBolt,
      color: 'from-secondary-500 to-accent-500',
      title: 'Virtual DOM & Reconciliation',
      tagline: 'Smart updates, maximum speed.',
      desc: 'React\'s Virtual DOM diffs only what changed and batch-updates the real DOM. This means even the most complex UIs stay buttery-smooth — React surgically updates only the nodes that need changing, never re-rendering the entire page.',
      benefits: [
        '60fps smooth UI without manual DOM work',
        'Batched rendering for maximum efficiency',
        'Predictable rendering cycle',
        'Fiber architecture for concurrent rendering',
      ],
    },
    {
      icon: FaCode,
      color: 'from-accent-500 to-primary-500',
      title: 'Hooks & Modern Patterns',
      tagline: 'Logic that lives where it belongs.',
      desc: 'React Hooks (v16.8+) replaced class components and let you share stateful logic across components with zero duplication. Custom hooks let you extract and reuse any logic — from authentication to complex animations — as a single, shareable function.',
      benefits: [
        'No more class components or lifecycle confusion',
        'Shareable stateful logic via custom hooks',
        '10+ powerful built-in hooks',
        'Clean, readable, functional components',
      ],
    },
    {
      icon: FaServer,
      color: 'from-primary-500 to-accent-500',
      title: 'React Server Components',
      tagline: 'Full-stack React. Zero bundle cost.',
      desc: 'React 19\'s Server Components run exclusively on the server, streaming HTML to the client with zero JavaScript overhead. Combined with Next.js App Router, React is now a true full-stack framework — query databases directly inside your components.',
      benefits: [
        'Zero JS bundle cost for server-rendered components',
        'Direct database access inside components',
        'Streaming & Suspense for progressive loading',
        'Seamless Next.js App Router integration',
      ],
    },
  ];

 export const comparison = [
    { feature: 'Learning Curve', react: 'Medium', vue: 'Easy', angular: 'Steep', svelte: 'Easy', highlight: false },
    { feature: 'Job Market Demand', react: '#1 Globally', vue: 'High', angular: 'High', svelte: 'Niche', highlight: true },
    { feature: 'Ecosystem Size', react: '1M+ packages', vue: 'Large', angular: 'Large', svelte: 'Growing', highlight: true },
    { feature: 'Performance', react: 'Excellent', vue: 'Excellent', angular: 'Good', svelte: 'Best', highlight: false },
    { feature: 'TypeScript Support', react: 'First-class', vue: 'Good', angular: 'Native', svelte: 'Good', highlight: false },
    { feature: 'Mobile (Native)', react: 'React Native', vue: 'NativeScript', angular: 'Ionic', svelte: 'Limited', highlight: true },
    { feature: 'Full-stack / SSR', react: 'Next.js', vue: 'Nuxt', angular: 'Universal', svelte: 'SvelteKit', highlight: false },
    { feature: 'Company Backing', react: 'Meta', vue: 'Community', angular: 'Google', svelte: 'Vercel', highlight: false },
  ];

export  const ecosystem = [
    { name: 'React Core', icon: FaReact, color: 'from-blue-500 to-cyan-500', desc: 'UI library foundation' },
    { name: 'Next.js', icon: SiNextdotjs, color: 'from-gray-700 to-gray-900', desc: 'Full-stack framework' },
    { name: 'Redux Toolkit', icon: SiRedux, color: 'from-purple-500 to-pink-500', desc: 'Predictable state' },
    { name: 'TypeScript', icon: SiTypescript, color: 'from-blue-600 to-blue-400', desc: 'Type-safe development' },
    { name: 'Vite', icon: SiVite, color: 'from-orange-500 to-yellow-500', desc: 'Lightning-fast builds' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'from-cyan-500 to-teal-500', desc: 'Utility-first styling' },
    { name: 'React Query', icon: FaSyncAlt, color: 'from-red-500 to-orange-500', desc: 'Server state sync' },
    { name: 'React Router', icon: FaLayerGroup, color: 'from-red-600 to-pink-600', desc: 'Client-side routing' },
  ];

 export const useCases = [
    { emoji: '💼', title: 'Enterprise SaaS', description: 'Complex dashboards with real-time data, role-based access control, and deep integrations.' },
    { emoji: '🛒', title: 'E-Commerce', description: 'High-performance stores with cart, payments, search, and personalized recommendations.' },
    { emoji: '📱', title: 'Progressive Web Apps', description: 'Installable, offline-capable web apps that feel truly native on any device.' },
    { emoji: '📊', title: 'Analytics Dashboards', description: 'Real-time data visualization, charting, and reporting with live WebSocket feeds.' },
    { emoji: '🎮', title: 'Interactive Experiences', description: 'Games, simulations, product builders, and immersive web experiences.' },
    { emoji: '🌐', title: 'Content Platforms', description: 'Blogs, media, and content hubs powered by headless CMS with blazing-fast SSG.' },
  ];

export  const whyReact = [
    '#1 most-used frontend library worldwide',
    'Massive ecosystem — 1M+ npm packages',
    'Lightning-fast Virtual DOM rendering',
    'React Native for iOS & Android with shared code',
    'React Server Components with Next.js App Router',
    'First-class TypeScript & DevTools support',
    'Backed by Meta, trusted by Netflix & Airbnb',
    'Constant innovation — React 19 just shipped',
  ];

 export const ReactprocessSteps = [
    {
      step: '01',
      title: 'Discovery & Planning',
      desc: 'We analyze your requirements, define the component architecture, and select the right tools from the React ecosystem for your specific use case.',
      icon: FaHandshake,
    },
    {
      step: '02',
      title: 'Architecture & Setup',
      desc: 'We scaffold the project with TypeScript, configure the build pipeline, establish state management patterns, and set up testing infrastructure.',
      icon: FaLayerGroup,
    },
    {
      step: '03',
      title: 'Development & Testing',
      desc: 'Component-driven development with unit tests, integration tests, and continuous integration ensuring reliable, maintainable code at every step.',
      icon: FaCode,
    },
    {
      step: '04',
      title: 'Deploy & Optimize',
      desc: 'Production deployment with performance monitoring, Core Web Vitals optimization, and ongoing maintenance to keep your app fast and secure.',
      icon: FaRocket,
    },
  ];

 export const Reactfaqs = [
    {
      question: 'Why React over Vue or Angular in 2025?',
      answer: 'React has the largest ecosystem, the highest job market demand, and the most flexibility of any frontend library. It\'s maintained by Meta, trusted by Netflix, Airbnb, and thousands of startups globally. Vue is simpler to learn but has a smaller ecosystem. Angular is more opinionated and suited for large enterprise teams. React gives you the best balance of power, flexibility, and community support.',
    },
    {
      question: 'Is React still the best choice in 2025?',
      answer: 'Absolutely. React continues to evolve rapidly — React 19 introduced Server Components, the new use() hook, and the React Compiler that automatically optimizes re-renders. Its ecosystem, job market, and community remain unmatched, and the introduction of Next.js App Router makes it a full-stack solution.',
    },
    {
      question: 'Do I need Redux for state management?',
      answer: 'Not for most apps. React\'s built-in hooks — useState, useReducer, and useContext — handle the majority of state management needs. For complex global state, Redux Toolkit or Zustand are excellent options. For server state (data fetching, caching), React Query or SWR are the community standards.',
    },
    {
      question: 'Can React be used for mobile apps?',
      answer: 'Yes! React Native lets you build native iOS and Android applications using the same React patterns and components you already know. You can share 60–70% of your codebase between web and mobile, making React a uniquely powerful choice for cross-platform product teams.',
    },
    {
      question: 'What\'s the difference between React and Next.js?',
      answer: 'React is a UI library for building component-based interfaces. Next.js is a full-stack framework built on top of React that adds SSR, SSG, file-based routing, API routes, image optimization, and production-ready deployment. For most production applications, Next.js is the recommended way to use React.',
    },
    {
      question: 'How long does it take to build a React application?',
      answer: 'It depends on complexity. A focused dashboard or landing page might take 2–4 weeks. A full-featured SaaS product typically takes 3–6 months. Our team accelerates timelines significantly with a pre-built component library, established patterns, and a tested development workflow from day one.',
    },
  ];
   
export const reactToRN = [
  { web: 'div', rn: 'View', note: 'Layout container' },
  { web: 'p / span', rn: 'Text', note: 'Text rendering' },
  { web: 'img', rn: 'Image', note: 'Image display' },
  { web: 'input', rn: 'TextInput', note: 'User input' },
  { web: 'button', rn: 'TouchableOpacity', note: 'Pressable area' },
  { web: 'ul / li', rn: 'FlatList', note: 'Scrollable lists' },
];

export const RNplatforms = [
  { icon: FaApple, label: 'iOS', desc: 'iPhone & iPad', color: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300' },
  { icon: FaAndroid, label: 'Android', desc: 'All Android devices', color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' },
  { icon: FaMobileAlt, label: 'Web', desc: 'React Native Web', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' },
  { icon: FaWindows, label: 'Windows', desc: 'Desktop apps', color: 'bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-400' },
  { icon: FaApple, label: 'macOS', desc: 'Mac desktop', color: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300' },
  { icon: FaMobileAlt, label: 'tvOS', desc: 'Apple TV', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' },
];

export const RNfamousApps = [
  { name: 'Meta / Facebook', category: 'Social', color: 'from-blue-600 to-blue-700' },
  { name: 'Instagram', category: 'Social Media', color: 'from-pink-500 to-purple-600' },
  { name: 'Shopify', category: 'E-Commerce', color: 'from-green-500 to-emerald-600' },
  { name: 'Discord', category: 'Messaging', color: 'from-indigo-500 to-violet-600' },
  { name: 'Coinbase', category: 'Fintech', color: 'from-blue-500 to-cyan-600' },
  { name: 'Pinterest', category: 'Discovery', color: 'from-red-500 to-rose-600' },
];

export const RNexpoFeatures = [
  { icon: FaCamera, label: 'Camera API', desc: 'Full camera and gallery access' },
  { icon: FaMapMarkerAlt, label: 'Location', desc: 'GPS and geofencing support' },
  { icon: FaBell, label: 'Push Notifications', desc: 'Cross-platform notification service' },
  { icon: FaFingerprint, label: 'Biometrics', desc: 'Face ID & fingerprint auth' },
  { icon: FaWifi, label: 'Network', desc: 'Online/offline detection' },
  { icon: FaBatteryFull, label: 'Device APIs', desc: 'Battery, sensors, haptics' },
];

export const RNprocessSteps = [
  { step: '01', title: 'Discovery', body: 'Define user flows, platform targets, and API requirements.' },
  { step: '02', title: 'Architecture', body: 'Design state management, navigation, and data-fetching strategy.' },
  { step: '03', title: 'Development', body: 'Iterative sprints with daily hot-reload previews via Expo Go.' },
  { step: '04', title: 'Testing', body: 'Jest unit tests, Detox E2E tests, and device farm testing.' },
  { step: '05', title: 'Publish', body: 'App Store and Google Play submission with CI/CD pipelines.' },
];


export const Socialstats = [
  { value: '850%', label: 'Avg. Follower Growth' },
  { value: '12.4%', label: 'Avg. Engagement Rate' },
  { value: '5M+', label: 'Monthly Impressions' },
  { value: '30+', label: 'Brands Managed' },
];

export const Socialplatforms = [
  {
    id: 'instagram',
    icon: FaInstagram,
    label: 'Instagram',
    tagline: 'Visual storytelling that builds community',
    audience: '500M+ daily active users',
    desc: 'Reels, Stories, Carousels, and Grid posts crafted for maximum engagement. We build your Instagram presence with a cohesive aesthetic, trending audio, and a content mix that grows followers and drives DMs.',
    services: ['Reels production & editing', 'Story sequences & polls', 'Hashtag research', 'Influencer collaboration', 'Shopping tag setup', 'Community management'],
    kpis: ['Follower growth rate', 'Reach & impressions', 'Story views', 'DM conversions'],
  },
  {
    id: 'linkedin',
    icon: FaLinkedin,
    label: 'LinkedIn',
    tagline: 'B2B authority at decision-maker scale',
    audience: '950M professionals',
    desc: 'Thought leadership posts, company page management, and employee advocacy programs that position your brand as the authority in your space — and fill your pipeline with warm B2B leads.',
    services: ['Thought leadership content', 'Company page management', 'Newsletter publishing', 'Employee advocacy', 'Lead gen campaigns', 'Connection strategy'],
    kpis: ['Profile views', 'Post impressions', 'Connection quality', 'Inbound leads'],
  },
  {
    id: 'facebook',
    icon: FaFacebook,
    label: 'Facebook',
    tagline: 'Community building and targeted reach',
    audience: '3B monthly active users',
    desc: 'Facebook Groups, Page management, and organic reach optimization. We build engaged communities around your brand that drive word-of-mouth, reviews, and repeat customers — all without relying solely on paid ads.',
    services: ['Page management', 'Group community building', 'Event promotion', 'Video content', 'Review management', 'Organic reach strategy'],
    kpis: ['Page likes & follows', 'Group engagement', 'Organic reach', 'Review rating'],
  },
  {
    id: 'youtube',
    icon: FaYoutube,
    label: 'YouTube',
    tagline: 'Video content that ranks and converts',
    audience: '2.7B monthly users',
    desc: 'YouTube SEO, channel management, and video content strategy for the second-largest search engine. We optimize thumbnails, titles, descriptions, and end screens to maximize views, watch time, and subscriber growth.',
    services: ['YouTube SEO optimization', 'Thumbnail design', 'Script & storyboard', 'Channel management', 'Shorts creation', 'Analytics & growth'],
    kpis: ['Subscriber growth', 'Watch time (hours)', 'Video rankings', 'Click-through rate'],
  },
];

export const SocialcontentCalendar = [
  { day: 'Mon', type: 'Educational', label: 'How-to Post', platform: 'IG + LI' },
  { day: 'Tue', type: 'Engagement', label: 'Poll / Question', platform: 'IG Story' },
  { day: 'Wed', type: 'Brand Story', label: 'Behind the Scenes', platform: 'IG Reels' },
  { day: 'Thu', type: 'Value', label: 'Tip / Insight', platform: 'LinkedIn' },
  { day: 'Fri', type: 'Social Proof', label: 'Case Study', platform: 'FB + LI' },
  { day: 'Sat', type: 'Entertainment', label: 'Trend / Meme', platform: 'IG + FB' },
  { day: 'Sun', type: 'Community', label: 'Q&A / Recap', platform: 'Story' },
];

export const typeColors: Record<string, string> = {
  Educational: 'bg-orange-500/20 text-orange-400',
  Engagement: 'bg-amber-500/20 text-amber-400',
  'Brand Story': 'bg-orange-600/20 text-orange-300',
  Value: 'bg-amber-600/20 text-amber-300',
  'Social Proof': 'bg-orange-400/20 text-orange-400',
  Entertainment: 'bg-amber-400/20 text-amber-300',
  Community: 'bg-orange-500/15 text-orange-300',
};

export const SocialcommunityManagement = [
  { n: '01', title: 'Daily Comment Responses', desc: 'Reply to every comment within 2 hours during business days — building loyalty and boosting algorithmic reach.' },
  { n: '02', title: 'DM & Inquiry Handling', desc: 'Manage incoming DMs, lead qualification, and warm handoff to your sales team for purchase-ready prospects.' },
  { n: '03', title: 'Crisis Management', desc: 'Real-time monitoring for negative sentiment. Proactive response protocols to protect your brand reputation.' },
  { n: '04', title: 'Competitor Monitoring', desc: 'Track competitor content, engagement, and trending topics in your industry to stay ahead of the curve.' },
];

export const Socialprocess = [
  { step: '01', title: 'Social Audit', desc: 'Audit existing profiles, content quality, audience demographics, and competitor benchmarking.' },
  { step: '02', title: 'Strategy & Voice', desc: 'Define brand voice, content pillars, posting frequency, and platform-specific strategies.' },
  { step: '03', title: 'Content Creation', desc: 'Design, copy, and video production for all platforms — one month of content created in advance.' },
  { step: '04', title: 'Schedule & Post', desc: 'Optimal timing scheduling using platform analytics and audience activity data.' },
  { step: '05', title: 'Engage & Manage', desc: 'Daily community management, comment responses, and DM handling.' },
  { step: '06', title: 'Analyze & Optimize', desc: 'Monthly analytics report, content performance review, and strategy refinement.' },
];


export const SEOstats = [
     { value: '420%', label: 'Avg. Organic Traffic Growth' },
     { value: '#1', label: 'Rankings Achieved' },
     { value: '85%', label: 'Clients See Results in 90 Days' },
     { value: '50K+', label: 'Keywords Ranked' },
   ];
   
export   const serpResults = [
     { pos: 1, title: 'Your Brand — Best [Service] in [City]', url: 'yourdomain.com/service', desc: 'Discover why 10,000+ customers trust us for...', isClient: true },
     { pos: 2, title: 'Competitor A — [Service] Solutions', url: 'competitor-a.com', desc: 'Leading provider of...', isClient: false },
     { pos: 3, title: 'Competitor B — Top [Service] Provider', url: 'competitor-b.com', desc: 'Award-winning services since...', isClient: false },
   ];
   
 export  const keywords = [
     { term: 'Best software company', volume: '12K/mo', score: 92 },
     { term: 'Custom web development', volume: '8.4K/mo', score: 87 },
     { term: 'Mobile app development cost', volume: '6.1K/mo', score: 78 },
     { term: 'AI development services', volume: '4.8K/mo', score: 71 },
     { term: 'Digital marketing agency', volume: '22K/mo', score: 64 },
   ];
   
 export  const technicalAudit = [
     { n: '01', icon: FaCode, title: 'Core Web Vitals', desc: 'LCP, FID, CLS optimizations — page speed tuning for both desktop and mobile to meet Google\'s threshold scores.' },
     { n: '02', icon: FaSearch, title: 'Crawlability & Indexing', desc: 'Audit robots.txt, sitemaps, canonical tags, and fix crawl errors that prevent Google from fully indexing your content.' },
     { n: '03', icon: FaGlobe, title: 'Site Architecture', desc: 'URL structure, internal linking, breadcrumbs, and siloed content architecture for maximum crawl equity distribution.' },
     { n: '04', icon: FaCode, title: 'Schema Markup', desc: 'Implement structured data (FAQ, Review, Product, LocalBusiness) to unlock rich snippets and improve CTR from SERPs.' },
     { n: '05', icon: FaChartLine, title: 'On-Page Optimization', desc: 'Title tags, meta descriptions, header hierarchy, keyword density, and semantic relevance tuning for every target page.' },
   ];
   
 export  const linkBuildingTiers = [
     { tier: 'Tier 1', label: 'Authority Links', desc: 'Guest posts on DA 60+ publications, industry press releases. The gold standard for domain authority growth.', metric: 'DA 60–90' },
     { tier: 'Tier 2', label: 'Niche Relevance', desc: 'Industry blogs, resource pages, HARO link building, and niche directory submissions for topical authority.', metric: 'DA 30–60' },
     { tier: 'Tier 3', label: 'Citation Building', desc: 'Local business citations, NAP consistency across directories, Google Business Profile optimization for local SEO signals.', metric: 'Local SEO' },
   ];
   
 export  const onPageItems = [
     'Keyword research & mapping', 'Title & meta optimization', 'Content gap analysis',
     'Header tag hierarchy', 'Image ALT optimization', 'Internal linking strategy',
     'FAQ schema markup', 'LSI keyword integration',
   ];
   
 export  const process = [
     { step: '01', title: 'SEO Audit', desc: 'Comprehensive technical, on-page, and off-page audit to identify every ranking opportunity and blocker.' },
     { step: '02', title: 'Keyword Strategy', desc: 'Map high-intent keywords to your pages based on search volume, difficulty, and business value.' },
     { step: '03', title: 'On-Page Fixes', desc: 'Implement technical fixes, optimize content, and build semantic relevance across your site.' },
     { step: '04', title: 'Link Building', desc: 'Earn high-quality backlinks through outreach, content marketing, and digital PR campaigns.' },
     { step: '05', title: 'Track & Iterate', desc: 'Monthly ranking reports, traffic analysis, and strategy refinement based on data.' },
   ];
   

export  const DevOpsservices = [
  {
    title: 'CI/CD Pipeline',
    description: 'Automated build, test, and deployment pipelines.',
    icon: <FaRocket className="text-white text-3xl" />,
    features: ['GitHub Actions', 'GitLab CI', 'Jenkins', 'ArgoCD'],
  },
  {
    title: 'Container Orchestration',
    description: 'Docker and Kubernetes for scalable container management.',
    icon: <FaDocker className="text-white text-3xl" />,
    features: ['Docker', 'Kubernetes', 'Helm Charts', 'Service Mesh'],
  },
  {
    title: 'Infrastructure as Code',
    description: 'Manage infrastructure with code for consistency and repeatability.',
    icon: <FaServer className="text-white text-3xl" />,
    features: ['Terraform', 'Pulumi', 'CloudFormation', 'Ansible'],
  },
  {
    title: 'Monitoring & Observability',
    description: 'Comprehensive monitoring and logging solutions.',
    icon: <FaChartLine className="text-white text-3xl" />,
    features: ['Prometheus', 'Grafana', 'ELK Stack', 'Datadog'],
  },
  {
    title: 'Security & Compliance',
    description: 'DevSecOps practices for secure deployments.',
    icon: <FaShieldAlt className="text-white text-3xl" />,
    features: ['Security Scanning', 'Secret Management', 'Compliance', 'Audit Trails'],
  },
  {
    title: 'Version Control',
    description: 'Git workflows and branching strategies.',
    icon: <FaGitAlt className="text-white text-3xl" />,
    features: ['Git Flow', 'Code Review', 'Branch Protection', 'Merge Strategies'],
  },
];


export const PpcFaqs = [
    { q: 'What is the minimum budget to start PPC?', a: 'For Google Search Ads, we recommend a minimum of ₹30,000/month ad spend. For Meta, ₹20,000/month is a good starting point. We optimize budgets to maximize output at every level.' },
    { q: 'How quickly can I see results from PPC?', a: 'PPC is the fastest digital marketing channel — you can start getting clicks and leads within hours of launch. Optimal performance usually emerges within the first 2–4 weeks as we gather data and optimize.' },
    { q: 'Do you charge a management fee?', a: 'Yes — we charge a flat monthly management fee separate from your ad spend. The fee covers campaign management, optimization, creative updates, and reporting. Contact us for pricing based on your budget.' },
    { q: 'Can you take over my existing campaigns?', a: 'Absolutely. We start with a full account audit, identify waste and opportunities, rebuild the structure where needed, and optimize from day one.' },
  ];

export const Ppcstats = [
  { value: '3.2x', label: 'Average ROAS' },
  { value: '42%', label: 'Lower CPC vs. Industry Avg' },
  { value: '₹1Cr+', label: 'Ad Spend Managed' },
  { value: '8x', label: 'Best Campaign ROAS' },
];

export const PpcadTypes = [
  {
    id: 'search',
    icon: FaGoogle,
    label: 'Search Ads',
    tagline: 'Capture intent at the moment of search',
    desc: 'Text ads triggered by high-intent search queries. We build tightly-themed ad groups, write click-worthy copy, and optimize Quality Scores to lower your CPC while maximizing impressions for the keywords that convert.',
    metrics: [
      { label: 'Avg. CTR', value: '7.4%' },
      { label: 'Quality Score', value: '8.2/10' },
      { label: 'CPC Reduction', value: '38%' },
    ],
    features: ['Keyword match type strategy', 'Responsive search ads', 'Ad extensions setup', 'Negative keyword lists', 'Bid strategy optimization'],
  },
  {
    id: 'display',
    icon: FaChartBar,
    label: 'Display & Remarketing',
    tagline: 'Stay top-of-mind across the web',
    desc: 'Visually compelling display ads across 2M+ websites in the Google Display Network. Combined with precision remarketing — we re-engage visitors who left without converting, using personalized ad sequences.',
    metrics: [
      { label: 'Remarketing CTR', value: '3.1%' },
      { label: 'View-Through Rate', value: '28%' },
      { label: 'Audience Overlap', value: '15 Segments' },
    ],
    features: ['Custom audience segments', 'Dynamic remarketing', 'Banner design included', 'Frequency capping', 'Brand safety settings'],
  },
  {
    id: 'meta',
    icon: FaFacebook,
    label: 'Meta Ads (FB + IG)',
    tagline: 'Precision targeting at social scale',
    desc: 'Facebook and Instagram campaigns with laser-precise interest, behavioral, and lookalike targeting. From awareness reels to conversion carousels — we match the creative format to the funnel stage.',
    metrics: [
      { label: 'Avg. ROAS', value: '4.1x' },
      { label: 'CPL Reduction', value: '45%' },
      { label: 'Audience Size', value: '2M–5M' },
    ],
    features: ['Lookalike audiences', 'Dynamic product ads', 'Reels & Stories ads', 'Lead generation forms', 'Pixel & Conversions API'],
  },
  {
    id: 'linkedin',
    icon: FaLinkedin,
    label: 'LinkedIn Ads',
    tagline: 'B2B targeting that actually works',
    desc: 'The only platform where you can target by job title, company size, and seniority. We run Sponsored Content, InMail, and Lead Gen Forms to fill your sales pipeline with qualified B2B prospects.',
    metrics: [
      { label: 'MQL Rate', value: '22%' },
      { label: 'B2B Lead Cost', value: '↓ 35%' },
      { label: 'Decision Makers Reached', value: '78%' },
    ],
    features: ['Company & job title targeting', 'Sponsored InMail', 'Lead Gen Forms', 'Thought leadership ads', 'Account-based marketing'],
  },
];

export const PpcperformanceMetrics = [
  { label: 'Conversion Rate Improvement', value: 78, suffix: '%' },
  { label: 'Click-Through Rate vs Baseline', value: 156, suffix: '%' },
  { label: 'Quality Score Average', value: 82, suffix: '/100' },
  { label: 'Ad Spend Efficiency', value: 91, suffix: '%' },
  { label: 'Return on Ad Spend', value: 320, suffix: '%' },
];

export const Ppcprocess = [
  { step: '01', title: 'Account Audit', desc: 'Full audit of existing campaigns — wasted spend, missed keywords, poor ad groups, low Quality Scores.' },
  { step: '02', title: 'Audience & Keyword Research', desc: 'Build audience segments and keyword lists mapped to buyer intent stages and funnel position.' },
  { step: '03', title: 'Campaign Architecture', desc: 'Structure campaigns for maximum Quality Score, ad relevance, and budget efficiency.' },
  { step: '04', title: 'Creative Development', desc: 'Write compelling ad copy and design creatives tested across multiple variants simultaneously.' },
  { step: '05', title: 'Launch & Optimize', desc: 'Live monitoring, bid adjustments, A/B testing, and weekly optimization sprints.' },
  { step: '06', title: 'Report & Scale', desc: 'Monthly ROAS report, budget reallocation recommendations, and scaling winning campaigns.' },
];

export const NLPpipelineStages = [
  { label: 'Raw Text', example: '"Delivery was late but product quality is excellent!"', color: 'bg-[#1a0800]', arrow: true },
  { label: 'Tokenize', example: '["Delivery", "was", "late", "but", "product", ...]', color: 'bg-[#2d1200]', arrow: true },
  { label: 'Embed', example: '[0.82, -0.14, 0.55, 0.93, ...]  ← 768-dim vector', color: 'bg-[#3d1a00]', arrow: true },
  { label: 'Classify', example: 'Sentiment: Mixed  |  Aspects: delivery(-), quality(+)', color: 'bg-[#4d2200]', arrow: false },
];

export const NLPcapabilities = [
  {
    id: 'sentiment',
    icon: FaComments,
    title: 'Sentiment Analysis',
    tagline: 'Know how your customers feel — at scale',
    desc: 'Automatically classify positive, negative, neutral, and mixed sentiments across reviews, support tickets, and social posts. Go beyond polarity — detect aspect-level emotions (e.g., "fast delivery but poor packaging").',
    useCases: ['Customer review analysis', 'Brand reputation monitoring', 'Support ticket prioritization', 'Social media tracking'],
    models: ['RoBERTa', 'DistilBERT', 'VADER', 'Aspect-BERT'],
    metric: { label: 'Accuracy on reviews', value: '94.2%' },
  },
  {
    id: 'ner',
    icon: FaSearch,
    title: 'Named Entity Recognition',
    tagline: 'Turn unstructured text into structured data',
    desc: 'Identify people, organizations, locations, dates, amounts, and custom domain entities from free-form text. Transform documents, emails, and reports into queryable, structured records automatically.',
    useCases: ['Contract information extraction', 'Resume & CV parsing', 'Medical record structuring', 'Financial report parsing'],
    models: ['BERT-NER', 'spaCy', 'Flair', 'Custom Transformers'],
    metric: { label: 'F1 Score on CoNLL', value: '92.8%' },
  },
  {
    id: 'translation',
    icon: FaLanguage,
    title: 'Machine Translation',
    tagline: 'Break language barriers — in real time',
    desc: 'Deploy neural machine translation across 50+ language pairs with domain-specific fine-tuning. From real-time chat translation to bulk document localization — preserving tone, terminology, and formatting.',
    useCases: ['Multilingual customer support', 'Document localization', 'E-commerce catalog translation', 'Legal document translation'],
    models: ['mBART', 'MarianMT', 'NLLB-200', 'DeepL API'],
    metric: { label: 'BLEU score (EN→FR)', value: '41.3' },
  },
  {
    id: 'classification',
    icon: FaFileAlt,
    title: 'Text Classification',
    tagline: 'Route and categorize any content automatically',
    desc: 'Classify text into predefined categories or dynamically discovered topics. Route support tickets, moderate content, detect intent in chatbots, and categorize emails — zero manual effort required.',
    useCases: ['Support ticket routing', 'Content moderation', 'Intent classification', 'Email categorization'],
    models: ['SetFit', 'zero-shot (NLI)', 'fastText', 'BERT fine-tuned'],
    metric: { label: 'Accuracy (5-class)', value: '96.1%' },
  },
  {
    id: 'generation',
    icon: FaBrain,
    title: 'Text Generation & Summarization',
    tagline: 'Generate human-quality content at scale',
    desc: 'Leverage LLMs to generate product descriptions, summarize long documents, write reports, and draft responses — all tuned to your brand voice and domain vocabulary.',
    useCases: ['Document summarization', 'Product description writing', 'Report generation', 'Email drafting'],
    models: ['GPT-4o', 'Llama 3', 'Mistral 7B', 'BART / T5'],
    metric: { label: 'ROUGE-L on CNN/DM', value: '43.6' },
  },
  {
    id: 'qa',
    icon: FaRobot,
    title: 'Question Answering (RAG)',
    tagline: 'Build knowledge-grounded AI assistants',
    desc: 'Create AI systems that answer questions by reading your documents, FAQs, and knowledge bases using Retrieval-Augmented Generation — accurate, sourced, and hallucination-resistant.',
    useCases: ['Enterprise knowledge search', 'Customer support automation', 'Internal IT / HR helpdesk', 'Regulatory compliance QA'],
    models: ['RAG + LlamaIndex', 'Cohere Rerank', 'OpenAI Assistants', 'BERT-QA'],
    metric: { label: 'EM Score on SQuAD2', value: '88.4%' },
  },
];

export const NLPmodelComparison = [
  { feature: 'Architecture', bert: 'Encoder-only', gpt4: 'Decoder-only', t5: 'Encoder-Decoder', llama: 'Decoder-only' },
  { feature: 'Best For', bert: 'Classification, NER', gpt4: 'Generation, Chat', t5: 'Translation, Summarization', llama: 'Open-source generation' },
  { feature: 'Parameters', bert: '110M', gpt4: '~1.8T (est)', t5: '11B (large)', llama: '70B (large)' },
  { feature: 'Fine-tuning', bert: '✓ Easy', gpt4: 'API only', t5: '✓ Easy', llama: '✓ Full control' },
  { feature: 'Cost', bert: 'Very Low', gpt4: 'High (API)', t5: 'Low', llama: 'Free / Self-host' },
  { feature: 'Multilingual', bert: 'mBERT (104 langs)', gpt4: '50+ langs', t5: 'mT5 (101 langs)', llama: 'Limited' },
  { feature: 'Privacy', bert: '✓ On-premise', gpt4: '✗ API', t5: '✓ On-premise', llama: '✓ On-premise' },
];

export const NLPIndustries = [
  {
    emoji: '🛒',
    title: 'E-Commerce',
    href: '/industries/ecommerce',
    use: 'Product recommendations, review sentiment analysis, chatbot support, catalog optimization',
  },
  {
    emoji: '🎓',
    title: 'Education',
    href: '/industries/education',
    use: 'Smart tutoring systems, content summarization, automated grading, student feedback analysis',
  },
  {
    emoji: '🏥',
    title: 'Healthcare',
    href: '/industries/healthcare',
    use: 'Clinical note parsing, ICD coding automation, patient feedback analysis, drug interaction extraction',
  },
  {
    emoji: '🍽️',
    title: 'Food & Restaurant',
    href: '/industries/food-restaurant',
    use: 'Menu optimization, customer review analysis, chatbot ordering support, demand forecasting',
  },
];

export const NLPprocessSteps = [
  { n: '01', t: 'Data Collection & Annotation', d: 'Gather domain-specific text and build high-quality labeling pipelines using Label Studio or Prodigy — covering schemas from sentiment labels to span-level NER annotations.' },
  { n: '02', t: 'Preprocessing & Tokenization', d: 'Clean, normalize, and tokenize text with domain-aware preprocessing: handling medical abbreviations, legal citations, financial symbols, and multilingual scripts.' },
  { n: '03', t: 'Model Selection & Fine-tuning', d: 'Choose the optimal foundation model for your task size and latency. Fine-tune on your domain data using parameter-efficient methods (LoRA, adapters) to minimize cost.' },
  { n: '04', t: 'Evaluation & Benchmarking', d: 'Evaluate against industry benchmarks (F1, BLEU, ROUGE, EM) and your own held-out test set. Run error analysis to identify and fix systematic failure modes.' },
  { n: '05', t: 'API Deployment & Monitoring', d: 'Serve via low-latency REST endpoints with streaming support. Monitor semantic drift, token usage, latency p99, and response quality in production.' },
];

export const NLPfaqs = [
  { question: 'What is the difference between NLP and LLMs?', answer: 'NLP is the broad field covering all text-processing techniques. LLMs (Large Language Models) are a specific, recent generation of NLP models trained on massive corpora that can generalize across many tasks. For focused tasks, fine-tuned smaller models often beat general LLMs in accuracy, speed, and cost.' },
  { question: 'How accurate are NLP models on domain-specific text?', answer: 'General models degrade on specialized vocabulary. We fine-tune on your domain data, which typically improves accuracy by 8–15 percentage points. For medical NLP, we also leverage pre-trained biomedical models (BioBERT, ClinicalBERT) as starting points.' },
  { question: 'Can we keep our text data private — no third-party APIs?', answer: 'Yes. We deploy fully on-premise or in your private cloud (VPC). No data leaves your infrastructure. For open-weight models like Llama 3 or Mistral, you get the full weights for self-hosting, eliminating API dependency entirely.' },
  { question: 'How do you handle low-resource languages with little training data?', answer: 'We use multilingual foundation models (mBERT, XLM-RoBERTa, NLLB-200) pre-trained on 100+ languages, then apply cross-lingual transfer learning. For very low-resource scenarios, we also use translation-augmented training to synthetically expand your dataset.' },
  { question: 'How long does it take to build an NLP pipeline?', answer: 'A basic text classification API can be ready in 1–2 weeks. A production-grade, monitored NLP system with fine-tuning, evaluation, and integration typically takes 4–8 weeks depending on data availability and complexity of the task.' },
];

export const steps = [
  {
    icon: FaCompass,
    title: 'Discovery & Planning',
    description:
      'We analyze your requirements, target audience, and create a detailed roadmap.',
  },
  {
    icon: FaPaintBrush,
    title: 'UI/UX Design',
    description:
      'Beautiful, intuitive designs following platform guidelines and best practices.',
  },
  {
    icon: FaCog,
    title: 'Development',
    description:
      'Agile development with regular sprint updates and iterative improvements.',
  },
  {
    icon: FaCheckCircle,
    title: 'Testing',
    description:
      'Comprehensive testing across devices, platforms, and rigorous quality assurance.',
  },
  {
    icon: FaRocket,
    title: 'Deployment & Launch',
    description:
      'App store submission, review management, and successful public launch.',
  },
  {
    icon: FaHeadset,
    title: 'Support & Maintenance',
    description:
      'Ongoing maintenance, updates, feature enhancements, and technical support.',
  },
];

export const MAStats = [
  { value: '80%', label: 'Time Saved on Manual Tasks' },
  { value: '4.5x', label: 'Lead Nurturing Conversion' },
  { value: '65%', label: 'Faster Sales Cycle' },
  { value: '300%', label: 'Email Revenue Increase' },
];

export const MAWorkflowNodes = [
  { id: 'trigger', icon: FaPlay, label: 'Trigger', example: 'New lead fills form', color: 'from-orange-500 to-amber-500' },
  { id: 'score', icon: FaFilter, label: 'Lead Score', example: 'Score ≥ 60?', color: 'from-orange-600 to-orange-500' },
  { id: 'email', icon: FaEnvelope, label: 'Send Email', example: 'Welcome sequence #1', color: 'from-amber-500 to-orange-500' },
  { id: 'wait', icon: FaCogs, label: 'Wait 3 Days', example: 'Time delay node', color: 'from-orange-500 to-amber-600' },
  { id: 'crm', icon: FaDatabase, label: 'Update CRM', example: 'Tag: Nurture Stage 2', color: 'from-amber-600 to-orange-500' },
  { id: 'notify', icon: FaUserCheck, label: 'Notify Sales', example: 'Hot lead alert → Slack', color: 'from-orange-500 to-amber-500' },
];

export const MAAutomationTypes = [
  { n: '01', icon: FaEnvelope, title: 'Email Automation', desc: 'Drip sequences, welcome series, re-engagement campaigns, and transactional emails triggered by user behavior — personalized at scale.' },
  { n: '02', icon: FaFilter, title: 'Lead Scoring', desc: 'Score leads based on firmographics, demographics, and behavioral signals. Auto-qualify and route hot leads to sales the moment they peak.' },
  { n: '03', icon: FaUserCheck, title: 'Lead Nurturing Workflows', desc: 'Multi-touch nurture sequences that deliver the right content at the right time — guiding prospects from awareness to purchase decision.' },
  { n: '04', icon: FaDatabase, title: 'CRM Integration', desc: 'Sync every interaction — form fills, email opens, page visits, and calls — directly to your CRM with automated pipeline stage updates.' },
  { n: '05', icon: FaRobot, title: 'Chatbot & Conversational AI', desc: 'Deploy intelligent chatbots that qualify leads 24/7, book meetings, answer FAQs, and hand off hot prospects to your sales team in real time.' },
  { n: '06', icon: FaChartLine, title: 'Behavioral Tracking', desc: 'Track website visits, content downloads, email engagement, and product usage to build a complete behavioral profile for every contact.' },
];

export const MAPlatforms = [
  'HubSpot', 'Mailchimp', 'ActiveCampaign', 'Salesforce',
  'Zoho CRM', 'Make (Integromat)', 'Zapier', 'Klaviyo',
  'Brevo', 'Pipedrive', 'Notion', 'Slack',
];

export const MAPillars = [
  { tier: 'Capture', label: 'Lead Capture', desc: 'Smart forms, landing pages, chatbots, and exit-intent popups that convert visitors into identifiable leads and sync them to your CRM instantly.', metric: '3x more leads' },
  { tier: 'Qualify', label: 'Scoring & Qualification', desc: 'Behavioral and demographic lead scoring models that rank every contact by purchase readiness — so sales focuses on prospects that will actually close.', metric: '58% higher close rate' },
  { tier: 'Nurture', label: 'Automated Nurturing', desc: 'Personalized email sequences, content recommendations, and multi-channel touchpoints that keep your brand top-of-mind through the entire buyer journey.', metric: '4.5x conversion lift' },
  { tier: 'Convert', label: 'Sales Handoff & Close', desc: 'Real-time sales alerts, CRM pipeline automation, and meeting booking integrations that remove friction from the final conversion moment.', metric: '65% faster sales cycle' },
];

export const MAProcess = [
  { step: '01', title: 'Audit & Map', desc: 'Map your current lead flow, identify manual bottlenecks, and document every touchpoint from first visit to closed deal.' },
  { step: '02', title: 'Platform Setup', desc: 'Configure your automation platform (HubSpot, ActiveCampaign, etc.) with clean CRM data, custom fields, and integrations.' },
  { step: '03', title: 'Build Workflows', desc: 'Design and build automation workflows for lead capture, scoring, nurturing, and sales handoff.' },
  { step: '04', title: 'Content & Copy', desc: 'Write all email sequences, SMS templates, and chatbot scripts with A/B variants built in from day one.' },
  { step: '05', title: 'Test & Launch', desc: 'Full QA testing of every trigger, branch, and action before going live. No surprises.' },
  { step: '06', title: 'Optimize & Scale', desc: 'Monthly funnel analytics, open/click rate optimization, and workflow refinement based on conversion data.' },
];

export const MAFAQs = [
  { q: 'Which marketing automation platform do you use?', a: 'We work with HubSpot, ActiveCampaign, Klaviyo, Mailchimp, Brevo, and Zoho — among others. We recommend the best platform based on your budget, CRM, and goals. We also handle migration if you want to switch.' },
  { q: 'How quickly can automation be set up?', a: 'A basic lead nurturing workflow can be live in 2 weeks. A full automation stack (lead scoring + nurturing + CRM integration + chatbot) typically takes 4–6 weeks to build, test, and launch properly.' },
  { q: 'Can you integrate with our existing CRM?', a: 'Yes. We integrate with Salesforce, HubSpot CRM, Zoho, Pipedrive, and most modern CRMs. Custom integrations via Zapier or Make are also available.' },
  { q: 'What results can I expect?', a: 'Most clients see a 40–80% reduction in manual follow-up time and a 3–5x improvement in lead-to-customer conversion rates within the first 90 days of running automated nurture workflows.' },
];


export  const MAserviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Marketing Automation Services',
    description: 'Marketing automation services — lead scoring, email workflows, CRM integration & chatbots. 80% time saved on manual tasks.',
    provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
    serviceType: 'Marketing Automation',
    areaServed: 'Worldwide',
    url: 'https://www.kodionsoftwares.com/services/marketing-automation',
  };

export  const MAfaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MAFAQs.map((faq: { q: string; a: string }) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };


export const mlParadigms = [
  {
    label: 'Supervised',
    badge: 'Labeled Data',
    desc: 'Train on labeled input-output pairs to learn a mapping function. The model generalizes to predict outcomes on unseen data. Best when ground-truth labels are available.',
    algorithms: [
      { name: 'Random Forest', use: 'Tabular classification & regression', complexity: 'Medium' },
      { name: 'XGBoost / LightGBM', use: 'Competitions, structured data, fast inference', complexity: 'Medium' },
      { name: 'Support Vector Machines', use: 'High-dimensional classification', complexity: 'Low' },
      { name: 'Neural Networks (DNN)', use: 'Any task with sufficient data', complexity: 'High' },
    ],
    useCases: ['Fraud detection', 'Credit scoring', 'Medical diagnosis', 'Spam filtering', 'Price prediction'],
    code: `from sklearn.ensemble import GradientBoostingClassifier
from sklearn.model_selection import cross_val_score

model = GradientBoostingClassifier(
    n_estimators=200,
    learning_rate=0.05,
    max_depth=4
)
scores = cross_val_score(model, X, y, cv=5)
print(f"Accuracy: {scores.mean():.3f} ± {scores.std():.3f}")
# Accuracy: 0.968 ± 0.012`,
  },
  {
    label: 'Unsupervised',
    badge: 'Pattern Discovery',
    desc: 'Discover hidden structures and patterns in unlabeled data. No ground truth required — ideal for segmentation, compression, and anomaly detection.',
    algorithms: [
      { name: 'K-Means Clustering', use: 'Customer segmentation, image quantization', complexity: 'Low' },
      { name: 'DBSCAN', use: 'Geospatial clustering, anomaly detection', complexity: 'Low' },
      { name: 'Autoencoders', use: 'Dimensionality reduction, anomaly detection', complexity: 'High' },
      { name: 'Isolation Forest', use: 'Fraud/outlier detection without labels', complexity: 'Medium' },
    ],
    useCases: ['Customer segmentation', 'Anomaly detection', 'Topic modeling', 'Recommendation engine', 'Data compression'],
    code: `from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

kmeans = KMeans(n_clusters=5, random_state=42)
labels = kmeans.fit_predict(X_scaled)

# Silhouette score: 0.74
print(f"Inertia: {kmeans.inertia_:.2f}")
print(f"Cluster sizes: {np.bincount(labels)}")`,
  },
  {
    label: 'Reinforcement',
    badge: 'Reward-Based',
    desc: 'An agent learns optimal actions through trial-and-error interactions with an environment, maximizing cumulative reward over time. Powers autonomous systems.',
    algorithms: [
      { name: 'PPO (Proximal Policy)', use: 'Continuous control, games, robotics', complexity: 'High' },
      { name: 'DQN / Rainbow', use: 'Discrete action spaces, Atari games', complexity: 'High' },
      { name: 'SAC (Soft Actor-Critic)', use: 'Continuous actions, energy efficiency', complexity: 'High' },
      { name: 'Multi-Armed Bandits', use: 'A/B testing, ad bidding, recommendations', complexity: 'Low' },
    ],
    useCases: ['Trading strategies', 'Supply chain optimization', 'Robotics control', 'Game AI', 'Personalized ads'],
    code: `import gymnasium as gym
from stable_baselines3 import PPO

env = gym.make("CartPole-v1")
model = PPO(
    "MlpPolicy",
    env,
    learning_rate=3e-4,
    n_steps=2048,
    verbose=1
)
model.learn(total_timesteps=100_000)

# Mean reward: 487.2 / 500.0
obs, _ = env.reset()
model.predict(obs, deterministic=True)`,
  },
  {
    label: 'Deep Learning',
    badge: 'Neural Networks',
    desc: 'Multi-layer neural architectures that automatically learn hierarchical feature representations from raw data — the engine behind modern AI breakthroughs.',
    algorithms: [
      { name: 'Transformers (BERT/GPT)', use: 'NLP, code generation, multimodal AI', complexity: 'Very High' },
      { name: 'CNNs (ResNet/EfficientNet)', use: 'Image classification, object detection', complexity: 'High' },
      { name: 'LSTMs / GRUs', use: 'Time series, sequence modeling', complexity: 'High' },
      { name: 'Diffusion Models', use: 'Image/audio generation, super-resolution', complexity: 'Very High' },
    ],
    useCases: ['Image recognition', 'Speech synthesis', 'Language translation', 'Drug discovery', 'Video analysis'],
    code: `import torch
import torch.nn as nn

class ResidualBlock(nn.Module):
    def __init__(self, channels):
        super().__init__()
        self.conv1 = nn.Conv2d(channels, channels, 3, padding=1)
        self.bn1 = nn.BatchNorm2d(channels)
        self.conv2 = nn.Conv2d(channels, channels, 3, padding=1)

    def forward(self, x):
        residual = x
        out = torch.relu(self.bn1(self.conv1(x)))
        return torch.relu(self.conv2(out) + residual)
# Top-1 Accuracy: 94.2% on CIFAR-100`,
  },
];

export const mlopsStages = [
  { n: '01', icon: FaDatabase, title: 'Data Ingestion', desc: 'Automated pipelines for streaming and batch data collection from databases, APIs, and data lakes — with built-in validation and deduplication.' },
  { n: '02', icon: FaCogs, title: 'Feature Engineering', desc: 'Automated feature extraction, selection, encoding, and scaling at scale. Feature stores ensure consistency between training and serving.' },
  { n: '03', icon: FaBrain, title: 'Model Training', desc: 'Distributed GPU training with hyperparameter optimization and experiment tracking via MLflow. Auto-scaling reduces training time by 10×.' },
  { n: '04', icon: FaChartLine, title: 'Evaluation & A/B Testing', desc: 'Automated evaluation pipelines, shadow deployment, and statistical A/B testing frameworks before production promotion.' },
  { n: '05', icon: FaServer, title: 'Model Serving', desc: 'REST APIs, batch jobs, edge deployment — optimized with TensorRT and ONNX for sub-10ms inference latency at any scale.' },
  { n: '06', icon: FaChartLine, title: 'Monitoring', desc: 'Data drift detection, performance dashboards, and auto-retraining triggers ensure your model never silently degrades.' },
];

export const techStack = [
  { name: 'TensorFlow', icon: SiTensorflow, desc: 'Production ML' },
  { name: 'PyTorch', icon: SiPytorch, desc: 'Research & Dev' },
  { name: 'Scikit-learn', icon: SiScikitlearn, desc: 'Classical ML' },
  { name: 'Keras', icon: SiKeras, desc: 'Neural Nets' },
  { name: 'Apache Spark', icon: SiApachespark, desc: 'Big Data ML' },
  { name: 'Python', icon: SiPython, desc: 'Core Language' },
];

export const industries = [
  {
    emoji: '🛒',
    title: 'E-Commerce',
    desc: 'Dynamic pricing, demand forecasting, personalized recommendation engines',
    href: '/industries/ecommerce',
  },
  {
    emoji: '🎓',
    title: 'Education',
    desc: 'Adaptive learning paths, student performance prediction, automated grading',
    href: '/industries/education',
},
  {
    emoji: '🏥',
    title: 'Healthcare',
    desc: 'Disease prediction, clinical decision support, drug discovery acceleration',
    href: '/industries/healthcare',
},
  {
    emoji: '🍽️',
    title: 'Food & Restaurant',
    desc: 'Demand forecasting, menu optimization, customer behavior analysis',
    href: '/industries/food-restaurant'
  },
];

export const faqs = [
  { question: 'How much data do I need to train an ML model?', answer: 'It depends on the problem complexity. Simple classification with transfer learning can work with 500–1,000 samples. Deep learning models typically need 10,000+. We use data augmentation, synthetic data generation, and few-shot learning to maximize performance with limited labeled data.' },
  { question: 'What is the difference between ML and traditional software?', answer: 'Traditional software requires explicit rules ("if X then Y"). Machine learning inverts this — you provide examples, and the algorithm learns rules automatically. This makes ML ideal when rules are too complex to write by hand, like recognizing faces, translating languages, or detecting fraud patterns.' },
  { question: 'How do you explain ML model predictions?', answer: 'We implement Explainable AI (XAI) using SHAP values, LIME, and feature importance analysis. For regulated industries, we provide decision audit trails showing why the model made each prediction — critical for healthcare, finance, and legal applications.' },
  { question: 'Can ML models be deployed on our own servers?', answer: 'Absolutely. We support on-premises, private cloud, hybrid, and edge deployments. Models are packaged as Docker containers and served via FastAPI or TorchServe. We also optimize for edge devices using ONNX Runtime, TensorRT, and model quantization.' },
  { question: 'How do you handle model degradation over time?', answer: 'We implement automated data drift monitoring (using Evidently AI or custom metrics), performance tracking dashboards, and scheduled retraining pipelines. You receive alerts when model accuracy drops below thresholds, and retraining is triggered automatically or on your approval.' },
];

  export const DMfaqs = [
    { q: 'How long before I see results?', a: 'SEO typically shows meaningful growth in 3–6 months. PPC and paid social can generate leads within the first week. We set realistic expectations during onboarding.' },
    { q: 'Do you work with small businesses?', a: 'Absolutely. Our packages scale from startups with modest budgets to enterprises running multi-channel campaigns. We optimize for ROI at every level.' },
    { q: 'How do you measure success?', a: 'We align on KPIs during strategy — traffic, leads, ROAS, CPL, or revenue depending on your goal. You get a live dashboard and weekly reports.' },
    { q: 'Which channels do you specialize in?', a: 'Google Ads, Meta (Instagram + Facebook), LinkedIn, SEO, Email, and Content. We recommend the right mix based on your audience and goals.' },
  ];

  export const DMserviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Digital Marketing Services',
    description: 'Full-funnel digital marketing services — SEO, PPC, content marketing & social media. Data-driven campaigns that deliver real ROI.',
    provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
    serviceType: 'Digital Marketing',
    areaServed: 'Worldwide',
    url: 'https://www.kodionsoftwares.com/services/digital-marketing',
  };

  export const DMfaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: DMfaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
  
export const dgmtMarketingServices = [
  {
    icon: FaSearch,
    title: 'SEO Services',
    href: '/services/seo',
    tagline: 'Rank higher, get found, grow organically',
    desc: 'From technical audits to link building — we engineer sustainable search rankings that drive qualified traffic month after month.',
    highlights: ['Technical SEO Audit', 'Keyword Strategy', 'On-Page Optimization', 'Link Building'],
  },
  {
    icon: FaMousePointer,
    title: 'PPC Marketing',
    href: '/services/ppc',
    tagline: 'Every rupee spent, every click counted',
    desc: 'Data-driven paid campaigns across Google, Meta, and LinkedIn. Precise targeting, compelling creatives, and relentless optimization for maximum ROAS.',
    highlights: ['Google Ads', 'Meta Ads', 'Shopping Campaigns', 'Retargeting'],
  },
  {
    icon: FaPen,
    title: 'Content Marketing',
    href: '/services/content-marketing',
    tagline: 'Content that attracts, educates, converts',
    desc: 'Strategically crafted content — blogs, whitepapers, videos, and infographics — that positions your brand as the industry authority.',
    highlights: ['Blog & Articles', 'Video Content', 'Email Campaigns', 'Lead Magnets'],
  },
  {
    icon: FaCogs,
    title: 'Marketing Automation',
    href: '/services/marketing-automation',
    tagline: 'Automate nurture, close more deals',
    desc: 'Build intelligent automation workflows that capture leads, score prospects, send personalized emails, and notify your sales team — all on autopilot.',
    highlights: ['Lead Nurturing', 'Email Sequences', 'CRM Integration', 'Lead Scoring'],
  },
  {
    icon: FaBullhorn,
    title: 'Digital Marketing Strategy',
    href: '/services/digital-marketing',
    tagline: 'Integrated strategy, measurable results',
    desc: 'A holistic digital marketing strategy built on market research, competitive analysis, and clear KPIs — aligning all channels toward your revenue goals.',
    highlights: ['Market Research', 'Competitor Analysis', 'Multi-Channel Strategy', 'KPI Dashboard'],
  },
];

export const dgmtStats = [
  { value: '3.2x', label: 'Avg. ROAS' },
  { value: '420%', label: 'Organic Traffic Growth' },
  { value: '68%', label: 'Lead Cost Reduction' },
  { value: '50+', label: 'Brands Scaled' },
];

export const dgmtWhyUs = [
  { n: '01', title: 'Full-Funnel Coverage', desc: 'We own every stage — awareness to retention — so no lead falls through the cracks.' },
  { n: '02', title: 'Data-First Decisions', desc: 'Every strategy is backed by real analytics, not gut feelings. We measure everything.' },
  { n: '03', title: 'Creative + Performance', desc: 'Award-winning creatives paired with conversion-focused performance marketing.' },
  { n: '04', title: 'Transparent Reporting', desc: 'Weekly dashboards, monthly deep-dives — you always know exactly where your budget goes.' },
];

export const dgmtIndustries = [
  'E-Commerce',
  'Education',
  'Healthcare',
  'Food & Restaurant',
];

export const dgmyProcess = [
  { step: '01', title: 'Discovery & Audit', desc: 'Deep-dive into your brand, audience, competitors, and current digital footprint.' },
  { step: '02', title: 'Strategy & Planning', desc: 'Build a channel-specific roadmap with budgets, timelines, and measurable KPIs.' },
  { step: '03', title: 'Launch & Execute', desc: 'Deploy campaigns, publish content, activate paid media — all aligned with your goals.' },
  { step: '04', title: 'Optimize & Scale', desc: 'Continuous A/B testing, performance analysis, and scaling what works.' },
  { step: '05', title: 'Report & Refine', desc: 'Transparent reporting with actionable insights and strategic recommendations.' },
];


export const stats = [
  { value: '6x', label: 'More Leads vs Outbound' },
  { value: '3.5x', label: 'Traffic Growth (avg)' },
  { value: '72%', label: 'Buyers Read 3+ Pieces Before Buying' },
  { value: '100+', label: 'Content Pieces Delivered' },
];

export const funnelStages = [
  {
    stage: 'AWARENESS',
    icon: FaChartLine,
    width: 'w-full',
    desc: 'Attract strangers to your brand',
    content: ['Blog posts & articles', 'Social media content', 'Infographics', 'YouTube SEO videos'],
    metric: '10x audience reach',
  },
  {
    stage: 'INTEREST',
    icon: FaFileAlt,
    width: 'w-4/5',
    desc: 'Engage curious prospects',
    content: ['In-depth guides', 'Webinars', 'Email newsletters', 'Case studies'],
    metric: '4x engagement rate',
  },
  {
    stage: 'CONSIDERATION',
    icon: FaVideo,
    width: 'w-3/5',
    desc: 'Nurture leads with value',
    content: ['Whitepapers', 'Product comparisons', 'Demo videos', 'ROI calculators'],
    metric: '65% email open rate',
  },
  {
    stage: 'CONVERSION',
    icon: FaRocket,
    width: 'w-2/5',
    desc: 'Convert prospects to customers',
    content: ['Landing page copy', 'Testimonials', 'Proposals', 'Email sequences'],
    metric: '3.1% conversion rate',
  },
];

export const contentTypes = [
  { n: '01', icon: FaPen, title: 'Blog & Long-Form Articles', desc: 'SEO-optimized blog posts, pillar pages, and thought leadership articles that rank on Google and build topical authority in your niche.' },
  { n: '02', icon: FaVideo, title: 'Video Content', desc: 'Explainer videos, product demos, testimonials, and YouTube SEO content that drives engagement and search visibility across platforms.' },
  { n: '03', icon: FaEnvelope, title: 'Email Marketing', desc: 'Automated email sequences, newsletters, and drip campaigns that nurture leads from first touch to closed deal with personalized messaging.' },
  { n: '04', icon: FaFileAlt, title: 'Whitepapers & Ebooks', desc: 'Data-driven whitepapers and gated ebooks that generate qualified leads while positioning your brand as the go-to authority.' },
  { n: '05', icon: FaImage, title: 'Infographics & Visual Content', desc: 'Shareable infographics, data visualizations, and carousel posts that communicate complex ideas simply and earn backlinks organically.' },
  { n: '06', icon: FaPodcast, title: 'Content Strategy & Audit', desc: 'Full content audit, topic clustering, editorial calendar, and a channel-specific strategy aligned with your SEO and business goals.' },
];

export const distributionChannels = [
  { n: '01', title: 'Owned Channels', items: ['Your blog / website', 'Email list', 'Podcast feed', 'YouTube channel'] },
  { n: '02', title: 'Earned Channels', items: ['Guest publications', 'Media mentions', 'Backlinks', 'Social shares'] },
  { n: '03', title: 'Paid Channels', items: ['Content promotion ads', 'LinkedIn sponsored', 'Native advertising', 'Newsletter sponsorships'] },
];

export const editorialProcess = [
  { step: '01', title: 'Research & Strategy', desc: 'Keyword research, competitor content gap analysis, audience persona mapping, and editorial calendar planning.' },
  { step: '02', title: 'Brief & Outline', desc: 'SEO-driven content brief with target keywords, headings, word count, and competitive intelligence for the writer.' },
  { step: '03', title: 'Create & Review', desc: 'Expert writing, fact-checking, brand voice alignment, and internal review before client approval.' },
  { step: '04', title: 'Optimize & Publish', desc: 'On-page SEO, meta tags, internal linking, schema markup — then publish with optimal timing.' },
  { step: '05', title: 'Promote & Distribute', desc: 'Multi-channel distribution: social, email, paid amplification, and outreach for backlinks.' },
  { step: '06', title: 'Track & Iterate', desc: 'Monitor rankings, traffic, engagement, and conversions — then refine strategy based on what works.' },
];

export const CMfaqs = [
    { q: 'How many blog posts do I need per month?', a: 'Quality beats quantity. We recommend 4–8 high-quality, long-form posts per month for new sites; 2–4 for established brands focusing on pillar content and updates. Each piece is fully optimized for SEO.' },
    { q: 'Do you write in our brand voice?', a: 'Yes. We run a brand voice discovery session in month 1, create a style guide, and all writers are briefed on tone, vocabulary, and audience before writing a single word.' },
    { q: 'How long until content drives results?', a: 'Blog content typically starts ranking in 3–6 months. Email campaigns and gated content (ebooks) can generate leads within days of launch. We track every piece.' },
    { q: 'Can you repurpose our existing content?', a: 'Absolutely. Content repurposing is one of the highest-ROI tactics — turning a blog into a video, infographic, email series, and social posts multiplies reach without starting from scratch.' },
  ];

export const CMserviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Content Marketing Services',
    description: 'Strategic content marketing — SEO blogs, videos, whitepapers & email campaigns that generate 6x more leads.',
    provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
    serviceType: 'Content Marketing',
    areaServed: 'Worldwide',
    url: 'https://www.kodionsoftwares.com/services/content-marketing',
  };

export const CMfaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CMfaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
export const cvTasks = [
  {
    id: 'detection',
    icon: FaCamera,
    label: 'Object Detection',
    desc: 'Detect and localize multiple objects in images and video streams simultaneously — in real time. Used for surveillance, inventory management, robotics navigation, and autonomous systems.',
    models: ['YOLOv9', 'DETR', 'Faster R-CNN', 'RT-DETR'],
    metrics: [
      { label: 'mAP@0.5 (COCO)', value: 93 },
      { label: 'Inference Speed', value: 98 },
      { label: 'Multi-class Support', value: 80 },
    ],
    features: ['Real-time video streams', 'Multi-scale detection', 'Custom class training', 'Edge-optimized variants'],
  },
  {
    id: 'segmentation',
    icon: BsGrid3X3,
    label: 'Segmentation',
    desc: 'Pixel-level understanding of images — semantic (what class), instance (which object), and panoptic (both). Essential for medical imaging, satellite analysis, and autonomous driving.',
    models: ['SAM 2', 'Mask R-CNN', 'U-Net', 'DeepLabV3+'],
    metrics: [
      { label: 'mIoU (ADE20K)', value: 88 },
      { label: 'Pixel Accuracy', value: 96 },
      { label: 'Classes Supported', value: 85 },
    ],
    features: ['Semantic & instance modes', 'Interactive prompting (SAM)', 'Medical image support', 'Satellite imagery'],
  },
  {
    id: 'recognition',
    icon: FaEye,
    label: 'Facial Recognition',
    desc: 'Identify, verify, and analyze faces across varying lighting, angles, and occlusions. Includes age estimation, emotion detection, and liveness detection to prevent spoofing.',
    models: ['ArcFace', 'FaceNet', 'InsightFace', 'MediaPipe'],
    metrics: [
      { label: 'Accuracy (LFW)', value: 99 },
      { label: 'Search Speed (k/s)', value: 95 },
      { label: 'Anti-spoof Rate', value: 97 },
    ],
    features: ['1:1 verification & 1:N search', 'Anti-spoofing liveness check', 'Age & emotion estimation', 'GDPR-compliant anonymization'],
  },
  {
    id: 'pose',
    icon: MdOutlineBiotech,
    label: 'Pose Estimation',
    desc: 'Detect and track body keypoints for gesture recognition, sports analytics, ergonomics monitoring, and activity recognition — in 2D and 3D.',
    models: ['ViTPose', 'MediaPipe Pose', 'HRNet', 'OpenPose'],
    metrics: [
      { label: 'AP (COCO Keypoints)', value: 79 },
      { label: 'Keypoints Tracked', value: 66 },
      { label: 'Real-time FPS', value: 80 },
    ],
    features: ['Full-body & hand tracking', '3D pose estimation', 'Multi-person tracking', 'Sports analytics ready'],
  },
  {
    id: 'ocr',
    icon: MdOutlineQrCode2,
    label: 'OCR & Document AI',
    desc: 'Extract text, tables, signatures, and structured data from images, scanned PDFs, receipts, IDs, and invoices — with layout-aware parsing that preserves document structure.',
    models: ['PaddleOCR', 'DocTR', 'Azure Form Recognizer', 'TrOCR'],
    metrics: [
      { label: 'Word Accuracy', value: 97 },
      { label: 'Languages Supported', value: 80 },
      { label: 'Pages/min Speed', value: 90 },
    ],
    features: ['Printed & handwritten text', 'Table extraction', 'ID & passport parsing', 'Multi-language support'],
  },
  {
    id: 'anomaly',
    icon: BsBoxSeam,
    label: 'Anomaly Detection',
    desc: 'Detect defects, surface anomalies, and quality issues on production lines without requiring large defect datasets. Ideal for industrial QC where defect examples are rare.',
    models: ['PatchCore', 'EfficientAD', 'FastFlow', 'DRAEM'],
    metrics: [
      { label: 'AUROC (MVTec)', value: 99 },
      { label: 'Low False Alarm', value: 97 },
      { label: 'Defect Types', value: 75 },
    ],
    features: ['Zero-shot anomaly detection', 'Unsupervised training', 'Real-time alerts', 'Heatmap visualization'],
  },
];

export const cvIndustries = [
  {
    icon: FaShoppingCart,
    title: 'E-Commerce',
    applications: [
      'Visual product search',
      'Image-based recommendations',
      'Product tagging & categorization',
      'Fraud detection (visual patterns)',
    ],
    metric: '30% increase in conversions',
  },
  {
    icon: FaGraduationCap,
    title: 'Education',
    applications: [
      'Handwritten text recognition',
      'Exam sheet evaluation',
      'Student attention tracking',
      'Content digitization',
    ],
    metric: '50% faster grading',
  },
  {
    icon: FaHeartbeat,
    title: 'Healthcare',
    applications: [
      'Radiology analysis (X-ray/MRI)',
      'Pathology slide scanning',
      'Retinal disease detection',
      'Medical image segmentation',
    ],
    metric: '40% faster diagnostics',
  },
  {
    icon: FaUtensils,
    title: 'Food & Restaurant',
    applications: [
      'Food recognition & calorie estimation',
      'Quality inspection',
      'Kitchen monitoring',
      'Customer behavior analysis',
    ],
    metric: '25% operational efficiency boost',
  },
];

export const cvBenchmarks = [
  { name: 'YOLOv9 — Object Detection', score: 97, label: 'mAP 55.6 on COCO' },
  { name: 'SAM 2 — Segmentation', score: 94, label: 'mIoU 88.4 on ADE20K' },
  { name: 'ArcFace — Face Recognition', score: 99, label: '99.77% on LFW benchmark' },
  { name: 'PatchCore — Anomaly Detection', score: 99, label: 'AUROC 99.1 on MVTec' },
  { name: 'PaddleOCR — Text Extraction', score: 97, label: '97.4% word accuracy' },
  { name: 'ViTPose — Pose Estimation', score: 91, label: 'AP 79.1 on COCO Keypoints' },
];

export const cvFaqs = [
  { question: 'How much labeled data do I need for computer vision?', answer: 'For object detection with transfer learning, 500–2,000 labeled images per class is a reasonable starting point. Anomaly detection systems can be trained on normal-only images (no defect examples needed) using PatchCore. We use active learning and synthetic data generation to minimize annotation costs.' },
  { question: 'Can your models run on cameras or edge devices without cloud connectivity?', answer: 'Yes. We optimize models for edge deployment using TensorRT quantization, INT8/FP16 precision, and knowledge distillation. Targets include NVIDIA Jetson (Orin, Xavier), Intel OpenVINO, Coral Edge TPU, and standard IP cameras with onboard compute. Real-time inference at 30–120 FPS is achievable without internet.' },
  { question: 'How do you handle privacy in camera-based systems?', answer: 'We process data on-premise by default. For public-space deployments, we implement immediate face blurring, data minimization (no image storage — only aggregated analytics), and GDPR-compliant consent flows. Our anonymization modules are certified for European data protection requirements.' },
  { question: 'What accuracy can I realistically expect?', answer: 'In controlled industrial environments, defect detection reaches 99%+. Outdoor object detection (variable lighting, occlusion) typically achieves 90–96% mAP. We always deliver a confidence threshold analysis so you can tune precision/recall to your specific tolerance for false positives vs false negatives.' },
  { question: 'Can you integrate with our existing camera infrastructure?', answer: 'Absolutely. We support RTSP streams from standard IP cameras, USB webcams, industrial GigE cameras, and smart cameras via ONVIF. We also build adapters for proprietary systems. In most cases, no hardware replacement is necessary — we work with what you have.' },
];


export const AWSserviceCategories = [
  {
    id: 'compute',
    title: 'Compute',
    icon: FaServer,
    services: [
      { name: 'Amazon EC2', icon: FaServer, tag: 'IaaS', desc: 'Scalable virtual machines with 500+ instance types optimized for compute, memory, storage, or GPU. Auto-scaling groups and spot instances cut costs by up to 90%.' },
      { name: 'AWS Lambda', icon: FaCloud, tag: 'Serverless', desc: 'Zero-provisioning functions — pay only per 100ms of execution. Perfect for event-driven APIs, data processing pipelines, and scheduled automation at infinite scale.' },
      { name: 'Amazon ECS / EKS', icon: FaCogs, tag: 'Containers', desc: 'Managed Docker and Kubernetes orchestration. Run containerized microservices with Fargate (serverless containers) or self-managed node groups — zero cluster overhead.' },
      { name: 'AWS Elastic Beanstalk', icon: FaRocket, tag: 'PaaS', desc: 'Deploy web applications in minutes. Automatic provisioning, load balancing, auto-scaling, and health monitoring — no infrastructure expertise required.' },
    ],
  },
  {
    id: 'storage',
    title: 'Storage',
    icon: FaHdd,
    services: [
      { name: 'Amazon S3', icon: FaHdd, tag: 'Object Storage', desc: '99.999999999% durability object storage. Host static websites, data lakes, backups, and media. Lifecycle policies auto-tier data to Glacier to slash costs.' },
      { name: 'Amazon EBS', icon: FaServer, tag: 'Block Storage', desc: 'SSD-backed block storage for EC2. Provisioned IOPS volumes deliver consistent low-latency performance for transactional databases and high-throughput analytics.' },
      { name: 'Amazon EFS', icon: FaDatabase, tag: 'File System', desc: 'Fully managed NFS that scales elastically from zero. Shared storage for containerized workloads, content management systems, and development environments.' },
      { name: 'AWS Glacier', icon: FaCloud, tag: 'Archive', desc: 'Ultra-low-cost archival at $0.004/GB/month. Multiple retrieval tiers from minutes to hours — ideal for compliance archives and multi-year disaster recovery.' },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    icon: FaDatabase,
    services: [
      { name: 'Amazon RDS', icon: FaDatabase, tag: 'Relational', desc: 'Managed PostgreSQL, MySQL, Oracle & SQL Server. Automated backups, Multi-AZ failover, read replicas, and point-in-time recovery included out of the box.' },
      { name: 'Amazon DynamoDB', icon: FaDatabase, tag: 'NoSQL', desc: 'Serverless NoSQL delivering single-digit millisecond latency at any scale. Global tables, PITR, TTL, and streams built in — handles 10+ trillion requests/day at Amazon.' },
      { name: 'Amazon Aurora', icon: FaDatabase, tag: 'High Perf', desc: 'MySQL/PostgreSQL-compatible with up to 5× MySQL throughput. Aurora Serverless v2 scales instantly from near-zero to hundreds of thousands of transactions/sec.' },
      { name: 'Amazon ElastiCache', icon: FaTachometerAlt, tag: 'In-Memory', desc: 'Managed Redis and Memcached delivering sub-millisecond response times for session stores, leaderboards, pub/sub messaging, and database query caching.' },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    icon: FaNetworkWired,
    services: [
      { name: 'Amazon VPC', icon: FaNetworkWired, tag: 'Network Isolation', desc: 'Isolated virtual network with full control over subnets, routing, NAT, and security groups. Connect to on-premise via VPN or Direct Connect for hybrid architectures.' },
      { name: 'Amazon CloudFront', icon: FaGlobe, tag: 'CDN', desc: '410+ edge locations deliver content with <10ms global latency. Integrated WAF, Shield DDoS protection, Lambda@Edge, and real-time access logging included.' },
      { name: 'AWS Route 53', icon: FaGlobe, tag: 'DNS', desc: 'Highly available DNS with latency-based, geolocation, and weighted routing. Health checks automatically failover traffic away from unhealthy endpoints in seconds.' },
      { name: 'Elastic Load Balancing', icon: FaNetworkWired, tag: 'Load Balancing', desc: 'ALB for HTTP/HTTPS with path-based routing; NLB for TCP/UDP at millions of requests/sec; GLB for third-party network security appliances and firewalls.' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & ML',
    icon: FaBrain,
    services: [
      { name: 'Amazon SageMaker', icon: FaBrain, tag: 'ML Platform', desc: 'End-to-end ML platform — managed Jupyter notebooks, distributed training, automatic model tuning, and one-click deployment with A/B testing and model monitoring.' },
      { name: 'Amazon Bedrock', icon: FaBrain, tag: 'Gen AI', desc: 'Fully managed generative AI. Access Anthropic Claude, Meta Llama, Stable Diffusion, and more via a single API — with private data connections and zero GPU management.' },
      { name: 'Amazon Rekognition', icon: FaCloud, tag: 'Vision', desc: 'Pre-built computer vision APIs for object detection, facial analysis, text extraction, content moderation, and custom label training — no ML expertise needed.' },
      { name: 'Amazon Comprehend', icon: FaCloud, tag: 'NLP', desc: 'Managed NLP for entity recognition, sentiment analysis, PII detection, topic modeling, and custom classification — trained directly on your domain text.' },
    ],
  },
  {
    id: 'security',
    title: 'Security',
    icon: FaShieldAlt,
    services: [
      { name: 'AWS IAM', icon: FaLock, tag: 'Identity', desc: 'Granular identity and access management with roles, policies, permission boundaries, and MFA. Least-privilege IAM is the cornerstone of every secure AWS architecture.' },
      { name: 'AWS WAF & Shield', icon: FaShieldAlt, tag: 'DDoS / WAF', desc: 'WAF managed rule groups block OWASP Top 10 threats. Shield Advanced provides $3,000/month DDoS cost protection and 24/7 DDoS response team access.' },
      { name: 'AWS KMS', icon: FaLock, tag: 'Encryption', desc: 'FIPS 140-2 validated hardware security modules manage encryption keys. Integrated with 100+ AWS services — encrypt everything at rest and in transit automatically.' },
      { name: 'AWS CloudTrail', icon: FaTachometerAlt, tag: 'Audit', desc: 'Immutable audit log of every API call across your entire account. Essential for SOC 2, HIPAA, PCI-DSS compliance, security investigations, and anomaly detection.' },
    ],
  },
];

export const AWSwellArchitectedPillars = [
  {
    num: '01',
    icon: FaTachometerAlt,
    title: 'Operational Excellence',
    desc: 'Run and monitor systems to deliver business value and continually improve processes and procedures.',
    practices: ['Infrastructure as Code (Terraform / CDK)', 'Automated CI/CD pipelines', 'Runbooks & playbooks', 'Post-incident reviews & blameless culture'],
  },
  {
    num: '02',
    icon: FaShieldAlt,
    title: 'Security',
    desc: 'Protect information, systems, and assets while delivering business value through risk assessment and mitigation.',
    practices: ['IAM least privilege & MFA enforcement', 'Encryption at rest & in transit (KMS)', 'VPC network isolation & WAF rules', 'Automated compliance checks (Config / Security Hub)'],
  },
  {
    num: '03',
    icon: FaCloud,
    title: 'Reliability',
    desc: 'Ensure a workload performs its intended function correctly, consistently, and recovers quickly from failures.',
    practices: ['Multi-AZ & multi-region deployments', 'Auto-scaling & self-healing infrastructure', 'Chaos engineering with AWS Fault Injection', 'Backup, PITR, and disaster recovery runbooks'],
  },
  {
    num: '04',
    icon: FaChartLine,
    title: 'Performance Efficiency',
    desc: 'Use computing resources efficiently to meet requirements and maintain efficiency as demand changes.',
    practices: ['Right-sized instances via Compute Optimizer', 'Serverless where possible (Lambda / Fargate)', 'Global CDN distribution with CloudFront', 'Database query profiling & index optimization'],
  },
  {
    num: '05',
    icon: FaDollarSign,
    title: 'Cost Optimization',
    desc: 'Avoid unnecessary costs, understand spend patterns, and achieve business value at the lowest price.',
    practices: ['Reserved Instances & Savings Plans (up to 72%)', 'Spot Instances for fault-tolerant workloads (up to 90%)', 'S3 lifecycle tiering & intelligent-tiering', 'AWS Budgets & Cost Anomaly Detection'],
  },
];

export const AWSmigrationStrategies = [
  { n: '01', name: 'Rehost — Lift & Shift', time: '2–4 weeks', desc: 'Move virtual machines directly to EC2 with minimal changes. Fastest path to cloud — 0 code changes required, immediate OpEx savings.' },
  { n: '02', name: 'Replatform — Lift & Optimize', time: '4–8 weeks', desc: 'Minor optimizations during migration — move database to RDS, containerize the application layer with ECS or EKS.' },
  { n: '03', name: 'Refactor — Re-Architect', time: '3–6 months', desc: 'Rebuild for cloud-native patterns — serverless microservices, event-driven architecture, and fully managed AWS services.' },
];

export const AWScostBars = [
  { name: 'Reserved Instances', saving: 72, desc: '1–3 year commitment for stable workloads' },
  { name: 'Spot Instances', saving: 90, desc: 'Spare capacity for fault-tolerant batch jobs' },
  { name: 'Savings Plans', saving: 66, desc: 'Flexible pricing on consistent compute usage' },
  { name: 'Auto Scaling Off-Peak', saving: 40, desc: 'Scale down automatically during idle hours' },
];

export const AWSfaqs = [
  { question: 'Is AWS right for my business, or should I use Azure or GCP?', answer: 'AWS leads on breadth (200+ services), global reach (33 regions), and ecosystem maturity. It excels for web apps, AI/ML, and enterprise systems. Azure is preferred when you have deep Microsoft investment (Office 365, Active Directory). GCP is strongest for BigQuery analytics and Kubernetes. We provide an unbiased assessment and frequently build multi-cloud architectures combining the best of each.' },
  { question: 'How much will AWS cost us per month?', answer: 'A simple web application runs $50–300/month. A production SaaS platform typically costs $500–5,000/month. Large enterprise workloads range from $10K–$100K+/month. We perform detailed cost modeling upfront and implement Reserved Instances, Savings Plans, and Auto Scaling to reduce bills by 30–50% versus on-demand pricing from day one.' },
  { question: 'How long does cloud migration take?', answer: 'A lift-and-shift migration of a simple application takes 2–6 weeks. A full multi-tier application migration runs 2–4 months. Enterprise-wide migration programs typically span 6–18 months with workloads migrated in waves. We use the AWS 6 Rs framework to prioritize quick wins and keep business disruption minimal throughout the process.' },
  { question: 'Can you optimize our existing AWS costs?', answer: "Yes — our AWS Cost Optimization Audit consistently finds 25–45% savings in existing accounts. We analyze Reserved Instance coverage, identify idle and underutilized resources, recommend right-sizing, and implement S3 lifecycle policies and data tiering. We also configure AWS Budgets and Cost Anomaly Detection so you always know what's driving spend." },
  { question: 'Do you provide ongoing managed AWS support?', answer: 'Yes. Our Managed AWS Services include 24/7 monitoring and alerting, incident response, monthly cost optimization reports, quarterly Well-Architected Reviews, security scanning, and patch management. You get dedicated AWS-certified architects without the overhead of hiring a full cloud team in-house.' },
];

export  const frameworks = [
    {
      title: 'React.js Development',
      description: 'Build dynamic, high-performance single-page applications with React.js. We create component-based architectures with the Virtual DOM for blazing-fast renders, state management with Redux or Zustand, and seamless API integrations — ideal for dashboards, SaaS platforms, and data-heavy interfaces.',
      icon: <FaReact className="text-white text-3xl" />,
      href: '/services/web-technologies/react',
      features: ['Component-Based', 'Virtual DOM', 'Rich Ecosystem', 'Reusable Components'],
    },
    {
      title: 'Next.js Development',
      description: 'Full-stack React framework for production-grade web applications. We leverage server-side rendering, static site generation, API routes, and built-in image optimization to build SEO-friendly, lightning-fast websites and web apps — from marketing sites to complex e-commerce platforms.',
      icon: <SiNextdotjs className="text-white text-3xl" />,
      href: '/services/web-technologies/nextjs',
      features: ['SSR & SSG', 'API Routes', 'Image Optimization', 'Best Performance'],
    },
    {
      title: 'Node.js Development',
      description: 'Build fast, scalable backend services, REST APIs, and real-time applications with Node.js. Our backend engineers use Express.js, NestJS, and Fastify to build microservice architectures, WebSocket servers, and serverless functions that handle thousands of concurrent requests.',
      icon: <FaNodeJs className="text-white text-3xl" />,
      href: '/services/web-technologies/nodejs',
      features: ['Express.js', 'Real-Time Apps', 'Microservices', 'REST & GraphQL'],
    },
    {
      title: 'WordPress Development',
      description: 'Custom WordPress themes, plugins, and WooCommerce stores for content-driven websites. We also build headless WordPress setups with Next.js frontends — giving you the familiar CMS editing experience with modern frontend performance and flexibility.',
      icon: <FaWordpress className="text-white text-3xl" />,
      href: '/services/web-technologies/wordpress',
      features: ['Custom Themes', 'Plugin Development', 'WooCommerce', 'Headless CMS'],
    },
    {
      title: 'Flutter Development',
      description: 'Cross-platform mobile apps for iOS, Android, and web from one Dart codebase. Flutter delivers native-level performance with expressive UIs, hot reload for rapid iteration, and a growing ecosystem of plugins — perfect for startups looking to launch on multiple platforms fast.',
      icon: <SiFlutter className="text-white text-3xl" />,
      href: '/services/web-technologies/flutter',
      features: ['Cross-Platform', 'Beautiful UI', 'Fast Development', 'Native Performance'],
    },
    {
      title: 'React Native Development',
      description: 'Build native mobile apps for iOS and Android using JavaScript and React. Share up to 90% of your codebase across platforms while accessing native device APIs. Ideal for teams already using React on the web who want to extend to mobile without learning Swift or Kotlin.',
      icon: <FaMobileAlt className="text-white text-3xl" />,
      href: '/services/web-technologies/react-native',
      features: ['Code Reuse', 'Native Performance', 'Large Community', 'Fast Development'],
    },
  ];

export  const whyChooseUs = [
    'Deep expertise in modern JavaScript frameworks',
    'Performance-optimized implementations',
    'SEO-friendly development practices',
    'Scalable and maintainable code',
    'Comprehensive testing and QA',
    'Ongoing support and maintenance',
  ];

export const webDesignservices = [
  {
    title: 'UI/UX Design',
    description: 'We create intuitive, user-centered designs backed by research and data. Our process includes user interviews, persona development, wireframing, interactive prototyping in Figma, and usability testing — ensuring every screen solves a real user problem and drives measurable engagement.',
    icon: <FaUserCheck className="text-primary-500 text-2xl" />,
    features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing'],
  },
  {
    title: 'Responsive Web Design',
    description: 'Mobile-first designs that look and perform beautifully across every screen size — from 320px smartphones to 4K monitors. We use fluid grid layouts, responsive typography, and touch-optimized interactions tested across all major browsers and devices.',
    icon: <FaMobileAlt className="text-primary-500  text-2xl" />,
    features: ['Mobile-First', 'Fluid Layouts', 'Touch Friendly', 'Cross-Browser'],
  },
  {
    title: 'Brand Identity Design',
    description: 'Build a strong, cohesive visual identity that sets your business apart. We design logos, define color palettes and typography systems, and deliver comprehensive brand guidelines that ensure consistency across your website, app, social media, and print materials.',
    icon: <FaPalette className="text-primary-500  text-2xl" />,
    features: ['Logo Design', 'Color Palette', 'Typography', 'Brand Guidelines'],
  },
  {
    title: 'Landing Page Design',
    description: 'High-converting landing pages engineered to turn visitors into leads and customers. We combine persuasive copywriting, strategic CTA placement, fast load times, and A/B testing to maximize conversion rates for your marketing campaigns, product launches, and lead generation funnels.',
    icon: <FaMagic className="text-primary-500  text-2xl" />,
    features: ['Conversion Focus', 'A/B Testing', 'Fast Loading', 'CTA Optimization'],
  },
  {
    title: 'Design Systems',
    description: 'Scalable design systems that ensure visual and functional consistency across your entire product suite. We build reusable component libraries in Figma with detailed documentation, spacing tokens, and interaction patterns — so your team ships faster without design drift.',
    icon: <FaLayerGroup className="text-primary-500 text-2xl" />,
    features: ['Component Library', 'Style Guide', 'Documentation', 'Figma/Sketch'],
  },
  {
    title: 'Redesign Services',
    description: 'Modernize your existing website with a complete UX audit, updated visual design, improved accessibility, and a modern tech stack. We identify conversion bottlenecks, refresh your brand presence, and deliver a faster, cleaner experience that outperforms your current site.',
    icon: <FaPencilRuler className="text-primary-500 text-2xl" />,
    features: ['UX Audit', 'Visual Refresh', 'Performance Boost', 'Modern Stack'],
  },
];


 export const SEOfaqs = [
    { q: 'How long does SEO take to show results?', a: 'Most clients see measurable ranking improvements within 60–90 days. Significant organic traffic growth typically happens at the 4–6 month mark. SEO is a long-term investment — the compounding returns make it the highest-ROI channel.' },
    { q: 'Do you offer local SEO?', a: 'Yes. Local SEO is a core service — Google Business Profile optimization, local citations, NAP consistency, and geo-targeted content for city/region-specific rankings.' },
    { q: 'Will you write the content too?', a: 'Yes. Our in-house content team creates SEO-optimized blogs, landing pages, and pillar pages as part of the content marketing SEO package.' },
    { q: 'What do you track and report?', a: 'Keyword rankings, organic traffic, CTR, impressions (Search Console), backlink profile, Core Web Vitals, and conversions. You get a live dashboard plus monthly reports.' },
  ];

 export const SEOserviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'SEO Services',
    description: 'Expert SEO services — technical audits, keyword strategy, on-page optimization & link building. 420% avg organic traffic growth.',
    provider: { '@id': 'https://www.kodionsoftwares.com/#organization' },
    serviceType: 'Search Engine Optimization',
    areaServed: 'Worldwide',
    url: 'https://www.kodionsoftwares.com/services/seo',
  };

 export const SEOfaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SEOfaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

export  const Appservices = [
    {
      title: 'Android App Development',
      description: 'We build native Android applications using Kotlin and Java, optimized for the full range of Android devices. From Material You design implementation to Play Store optimization and background service management, our Android team delivers apps that perform smoothly across 10,000+ device configurations.',
      images: '/Mobile-development-services/android-app-development.jpg',
      icon: <FaAndroid className="text-white text-3xl" />,
      href: '/services/android-development',
      features: ['Native Android', 'Material Design', 'Play Store optimization', 'Performance tuning'],
    },
    {
      title: 'iOS App Development',
      description: 'Our iOS engineers build native apps using Swift and SwiftUI, following Apple Human Interface Guidelines for a polished user experience on iPhone, iPad, and Apple Watch. We handle everything from App Store submission and review compliance to push notifications, in-app purchases, and HealthKit or ARKit integrations.',
      images: '/Mobile-development-services/ios-app-development.jpg',
      icon: <FaApple className="text-white text-3xl" />,
      href: '/services/ios-development',
      features: ['Swift & SwiftUI', 'App Store guidelines', 'iOS ecosystem', 'Security best practices'],
    },
    {
      title: 'Flutter Development',
      description: 'Ship to iOS, Android, and web from a single Dart codebase with Flutter. Our Flutter team builds pixel-perfect UIs with hot reload for rapid iteration, native-level performance through Skia rendering, and seamless integration with platform-specific APIs. Ideal for startups looking to launch on both platforms simultaneously.',
      images: '/Mobile-development-services/flutter-app-development.jpg',
      icon: <SiFlutter className="text-white text-3xl" />,
      href: '/services/flutter-development',
      features: ['Single codebase', 'Fast development', 'Beautiful UI', 'Hot reload'],
    },
    {
      title: 'React Native Development',
      description: 'Build iOS and Android apps simultaneously using React Native and JavaScript — sharing up to 90% of your codebase across platforms. Our React Native developers leverage the same React patterns your web team already knows, reducing ramp-up time and enabling faster feature delivery with native bridge modules for platform-specific functionality.',
      images: '/Mobile-development-services/react-native-app-development.jpg',
      icon: <FaReact className="text-white text-3xl" />,
      href: '/services/react-native-development',
      features: ['Cross-platform', 'Code reusability', 'Large community', 'Native performance'],
    },
    {
      title: 'Cross-Platform Development',
      description: 'Maximize your development ROI with a single codebase that runs on iOS, Android, and web. We help you choose the right cross-platform framework based on your project needs — whether that is Flutter for pixel-perfect UIs or React Native for code sharing with your web team — and deliver consistent user experiences across every platform.',
      images: '/Mobile-development-services/cross-platform-app-development.jpg',
      icon: <FaCode className="text-white text-3xl" />,
      href: '/services/cross-platform-development',
      features: ['Cost-effective', 'Faster delivery', 'Consistent UX', 'Easy maintenance'],
    },
    {
      title: 'AR/VR Development',
      description: 'Create immersive augmented and virtual reality experiences for mobile devices using ARKit, ARCore, and Unity. We build AR product visualizers for e-commerce, VR training simulations for enterprises, and interactive 3D experiences that engage users in ways traditional interfaces cannot.',
      images: '/Mobile-development-services/ar-vr-app-development.jpg',
      icon: <FaRocket className="text-white text-3xl" />,
      href: '/services/ar-vr-development',
      features: ['ARKit & ARCore', 'Unity integration', '3D experiences', 'Interactive features'],
    },
  ];

export  const appTypes = [
    { name: 'E-commerce Apps', icon: <FaShoppingCart className="text-primary-500" /> },
    { name: 'Healthcare Apps', icon: <FaHeartbeat className="text-red-500" /> },
    { name: 'Education & E-Learning', icon: <FaBook className="text-green-500" /> },
    { name: 'Food Delivery', icon: <FaTruck className="text-amber-500" /> },
  ];


export const modules = [
    {
      title: 'Financial Management',
      description: 'Our Financial Management module provides complete accounting, budgeting, and real-time financial reporting for mid-size and enterprise businesses. We build custom general ledger, accounts payable/receivable, and budget management features integrated with your existing banking and payment systems. Automated financial reports give stakeholders instant visibility into P&L, cash flow, and balance sheets.',
      icon: <FaMoneyBillWave className="text-white text-3xl" />,
      features: ['General Ledger', 'Accounts Payable/Receivable', 'Budget Management', 'Financial Reporting'],
    },
    {
      title: 'Human Resource Management',
      description: 'Streamline your entire HR lifecycle — from recruitment and onboarding to payroll, attendance, and performance reviews. Our HRM module centralizes employee data, automates leave management, and generates compliance-ready reports so your HR team spends less time on admin and more time on people.',
      icon: <FaUsers className="text-white text-3xl" />,
      features: ['Employee Database', 'Payroll Processing', 'Attendance Tracking', 'Performance Reviews'],
    },
    {
      title: 'Inventory Management',
      description: 'Track stock levels, warehouse operations, and order fulfillment in real time across multiple locations. Our inventory module supports barcode and QR scanning, automated reorder alerts, and integrates directly with your sales and procurement systems to eliminate stockouts and overstocking.',
      icon: <FaWarehouse className="text-white text-3xl" />,
      features: ['Stock Management', 'Warehouse Operations', 'Order Fulfillment', 'Barcode Scanning'],
    },
    {
      title: 'Sales & CRM',
      description: 'Manage your entire sales pipeline from lead capture to deal closure with a custom-built CRM. Track customer interactions, automate follow-ups, generate quotes, and give your sales team a 360-degree view of every opportunity — all integrated with your ERP for seamless data flow between sales, finance, and fulfillment.',
      icon: <FaChartLine className="text-white text-3xl" />,
      features: ['Lead Management', 'Sales Pipeline', 'Customer Portal', 'Quote Generation'],
    },
    {
      title: 'Project Management',
      description: 'Plan, track, and deliver projects on time and within budget with built-in task management, resource allocation, and milestone tracking. Our project management module provides Gantt charts, workload views, and time-tracking features that integrate with your finance module for accurate project costing and billing.',
      icon: <FaClipboardList className="text-white text-3xl" />,
      features: ['Task Management', 'Resource Planning', 'Time Tracking', 'Milestone Tracking'],
    },
    {
      title: 'Manufacturing',
      description: 'Digitize your production floor with custom manufacturing execution systems. Our module covers bill of materials (BOM) management, production scheduling, quality control checkpoints, and work order tracking — giving plant managers real-time visibility into production status, defect rates, and equipment utilization.',
      icon: <FaCogs className="text-white text-3xl" />,
      features: ['BOM Management', 'Production Planning', 'Quality Control', 'Work Orders'],
    },
  ];

export const benefits = [
  'Centralized data management',
  'Real-time business insights',
  'Improved operational efficiency',
  'Reduced manual errors',
  'Better decision making',
  'Streamlined workflows',
  'Enhanced collaboration',
  'Scalable architecture',
];

export const tools = [
  'Docker', 'Kubernetes', 'Terraform', 'Ansible',
  'Jenkins', 'GitHub', 'GitLab CI', 'ArgoCD',
  'Prometheus', 'Grafana', 'ELK Stack', 'Vault',
];

export  const DBservices = [
    {
      title: 'Database Design',
      description: 'Scalable database architecture tailored to your application needs.',
      icon: <FaDatabase className="text-white text-3xl" />,
      features: ['Schema Design', 'Data Modeling', 'Normalization', 'Index Optimization'],
      stats: [
        { label: 'Projects Completed', value: '120+' },
        { label: 'Design Hours', value: '8k+' },
      ],
    },
    {
      title: 'Database Migration',
      description: 'Seamless migration between database systems with zero downtime.',
      icon: <FaSync className="text-white text-3xl" />,
      features: ['MySQL to PostgreSQL', 'On-Prem to Cloud', 'Legacy Modernization', 'Data Validation'],
      stats: [
        { label: 'Successful Migrations', value: '95%' },
        { label: 'Systems Migrated', value: '50+' },
      ],
    },
    {
      title: 'Performance Optimization',
      description: 'Optimize database performance for faster queries and reduced costs.',
      icon: <FaSearch className="text-white text-3xl" />,
      features: ['Query Optimization', 'Index Tuning', 'Caching Strategies', 'Connection Pooling'],
      stats: [
        { label: 'Avg. Speedup', value: '3x' },
        { label: 'Cost Savings', value: '40%' },
      ],
    },
    {
      title: 'Database Security',
      description: 'Protect your data with comprehensive security measures.',
      icon: <FaShieldAlt className="text-white text-3xl" />,
      features: ['Encryption', 'Access Control', 'Audit Logging', 'Backup & Recovery'],
      stats: [
        { label: 'Security Audits', value: '50+' },
        { label: 'Zero Breaches', value: '✓' },
      ],
    },
    {
      title: 'Data Analytics',
      description: 'Transform your data into actionable business insights.',
      icon: <FaChartBar className="text-white text-3xl" />,
      features: ['Data Warehousing', 'ETL Pipelines', 'Reporting', 'BI Integration'],
      stats: [
        { label: 'Dashboards Built', value: '80+' },
        { label: 'Datasets Processed', value: '1M+' },
      ],
    },
    {
      title: 'Database Administration',
      description: 'Ongoing database management and support services.',
      icon: <FaCogs className="text-white text-3xl" />,
      features: ['Monitoring', 'Maintenance', 'Scaling', '24/7 Support'],
      stats: [
        { label: 'Uptime', value: '99.99%' },
        { label: 'Tickets Resolved', value: '10k+' },
      ],
    },
  ];

export const databaseTechnologies = [
  // SQL Databases
  { name: 'PostgreSQL', category: 'SQL', icon: <FaDatabase  />, description: 'Powerful open-source relational database' },
  { name: 'MySQL', category: 'SQL', icon: <FaDatabase />, description: 'Reliable and easy-to-use SQL database' },
  { name: 'Microsoft SQL Server', category: 'SQL', icon: <FaMicrosoft />, description: 'Enterprise-grade relational database' },
  { name: 'Oracle', category: 'SQL', icon: <FaDatabase />, description: 'High-performance enterprise database' },
  
  // NoSQL Databases
  { name: 'MongoDB', category: 'NoSQL', icon: <FaDatabase  />, description: 'Flexible document-based database' },
  { name: 'DynamoDB', category: 'NoSQL', icon: <FaAws />, description: 'AWS fully managed NoSQL database' },
  { name: 'Cassandra', category: 'NoSQL', icon: <FaDatabase />, description: 'Distributed wide-column store' },
  { name: 'Firebase', category: 'NoSQL', icon: <FaGoogle />, description: 'Google\'s real-time database' },
  
  // Caching
  { name: 'Redis', category: 'Caching', icon: <SiRedis />, description: 'In-memory data structure store' },
  
  // Search & Analytics
  { name: 'Elasticsearch', category: 'Search', icon: <FaSearch />, description: 'Full-text search and analytics' },
  { name: 'InfluxDB', category: 'Search', icon: <FaChartLine />, description: 'Time-series database for metrics' },
  { name: 'Neo4j', category: 'Search', icon: <FaCube />, description: 'Graph database for relationships' },
];

export const CloudServices = [
  {
    title: 'AWS Services',
    description: 'Comprehensive Amazon Web Services solutions for your business.',
    icon: <FaAws className="text-white text-3xl" />,
    href: '/services/cloud-services#aws',
    features: ['EC2 & Lambda', 'S3 Storage', 'RDS Databases', 'CloudFront CDN'],
  },
  {
    title: 'Azure Services',
    description: 'Microsoft Azure cloud solutions for enterprise applications.',
    icon: <FaMicrosoft className="text-white text-3xl" />,
    href: '/services/cloud-services#azure',
    features: ['Azure VMs', 'Azure Functions', 'Azure DevOps', 'Azure AD'],
  },
  {
    title: 'Google Cloud',
    description: 'Google Cloud Platform services for modern applications.',
    icon: <FaGoogle className="text-white text-3xl" />,
    href: '/services/cloud-services#google-cloud',
    features: ['Compute Engine', 'Cloud Functions', 'BigQuery', 'Kubernetes'],
  },
  {
    title: 'Cloud Migration',
    description: 'Seamless migration of your infrastructure to the cloud.',
    icon: <FaExchangeAlt className="text-white text-3xl" />,
    href: '/services/cloud-services#cloud-migration',
    features: ['Assessment', 'Migration Planning', 'Data Transfer', 'Optimization'],
  },
  {
    title: 'DevOps Services',
    description: '24/7 cloud infrastructure management and support.',
    icon: <FaServer className="text-white text-3xl" />,
    href: '/services/cloud-services#devops',
    features: ['CI/CD Pipelines', 'Infrastructure as Code', 'Monitoring', 'Cost Optimization'],
  },
  ];

 export const cloudBenefits = [
  'Scalability on demand',
  'Reduced infrastructure costs',
  'Enhanced security',
  'Global availability',
  'Disaster recovery',
  'Automatic updates',
  ];

  export const processSteps = [
  {
    title: "Requirement Analysis",
    description: "We analyze your workflows, departments, and business challenges.",
    icon: FaSearch
  },
  {
    title: "System Architecture Planning",
    description: "We design scalable ERP architecture tailored to your growth.",
    icon: FaDraftingCompass
  },
  {
    title: "UI/UX Design",
    description: "User-friendly dashboards and intuitive interfaces.",
    icon: FaPalette
  },
  {
    title: "Development & Integration",
    description: "Core module development with third-party integrations.",
    icon: FaCode
  },
  {
    title: "Testing & Deployment",
    description: "Rigorous testing and secure deployment.",
    icon: FaRocket
  },
];

export  const AIServices = [
    {
      icon: FaBrain,
      title: 'Machine Learning',
      href: '/services/machine-learning',
      tagline: 'Data that learns, predicts, and improves',
      desc: 'Custom ML models for classification, regression, clustering, and time series. From scikit-learn pipelines to distributed GPU training — we cover the entire MLOps lifecycle.',
      highlights: ['Supervised, unsupervised & reinforcement learning', 'AutoML & hyperparameter tuning', 'Model serving as REST APIs', 'Automated retraining pipelines'],
    },
    {
      icon: FaComments,
      title: 'Natural Language Processing',
      href: '/services/nlp',
      tagline: 'AI that reads, understands & generates text',
      desc: 'Sentiment analysis, entity recognition, machine translation, text classification, summarization, and RAG-powered chatbots — built on the latest transformer architectures.',
      highlights: ['50+ languages supported', 'Fine-tuned BERT / GPT / Llama', 'On-premise deployment (no API keys)', 'Real-time & batch processing'],
    },
    {
      icon: FaEye,
      title: 'Computer Vision',
      href: '/services/computer-vision',
      tagline: 'AI that sees, reads & understands images',
      desc: 'Object detection, image segmentation, OCR, and anomaly detection for real-world visual data — built for accuracy and real-time inference across industries.',
      highlights: ['Object detection & tracking', 'OCR & document parsing', 'Image segmentation', 'Real-time inference'],
    },
    {
      icon: FaChartLine,
      title: 'Predictive Analytics',
      href: '/contact',
      tagline: 'Turn historical data into future advantage',
      desc: 'Demand forecasting, churn prediction, fraud detection, revenue attribution, and risk scoring — powered by statistical models and gradient-boosted ensembles.',
      highlights: ['Time-series forecasting (Prophet, LSTM)', 'Real-time scoring APIs', 'Explainable AI (SHAP, LIME)', 'Dashboard & alert integration'],
    },
    {
      icon: FaRocket,
      title: 'AI Chatbots',
      href: '/contact',
      tagline: 'Intelligent assistants that work 24/7',
      desc: 'Deploy context-aware AI assistants for customer support, internal knowledge search, and sales qualification — grounded in your documents and integrated into your platforms.',
      highlights: ['RAG + LLM knowledge grounding', 'Slack, Teams, WhatsApp integrations', 'Human escalation & live handoff', 'Multilingual support out of the box'],
    },
    {
      icon: FaCode,
      title: 'AI Integration',
      href: '/contact',
      tagline: 'Plug intelligence into your existing stack',
      desc: 'Connect AI capabilities to your CRM, ERP, mobile app, or web platform via clean REST or GraphQL APIs — with authentication, rate limiting, and monitoring included.',
      highlights: ['OpenAI, Anthropic & open-weight models', 'Webhook & event-driven pipelines', 'SDK libraries for Python, JS, Java', 'SOC 2 / GDPR compliance by design'],
    },
  ];

export  const AIprocessSteps = [
    { n: '01', icon: FaDatabase, t: 'Discovery & Data Audit', d: 'Understand your business goals, map data sources, assess data quality, and identify the highest-ROI AI opportunities to prioritize.' },
    { n: '02', icon: FaBrain, t: 'Model Design & Prototyping', d: 'Select algorithms, design the training pipeline, and build a working prototype with measurable accuracy on your data within days.' },
    { n: '03', icon: FaCogs, t: 'Training & Optimization', d: 'Full-scale training with hyperparameter tuning, cross-validation, and evaluation against your business KPIs — not just academic benchmarks.' },
    { n: '04', icon: FaCode, t: 'Deployment & Integration', d: 'Package the model as a production API, integrate into your systems, and deploy with blue/green strategies for zero-downtime launches.' },
    { n: '05', icon: FaChartLine, t: 'Monitoring & Improvement', d: 'Automated drift detection, performance dashboards, and scheduled retraining keep your model accurate as your data evolves.' },
  ];

export  const AIwhyUs = [
    'End-to-end delivery — from data to production API',
    'Explainable AI for regulated industries (HIPAA, GDPR)',
    'On-premise & private cloud deployments available',
    'GPU-accelerated training on cloud infrastructure',
    'Real-time and batch inference architectures',
    'Model versioning, A/B testing, and rollback',
    'Business KPI-aligned evaluation, not just accuracy',
    'Dedicated ML engineer per project — no hand-offs',
  ];
  
export const AIindustries = [
  {
    emoji: '🛒',
    title: 'E-Commerce',
    use: 'Recommendation engines, demand forecasting, visual search, dynamic pricing',
  },
  {
    emoji: '🎓',
    title: 'Education',
    use: 'Adaptive learning systems, automated grading, student performance prediction, content summarization',
  },
  {
    emoji: '🏥',
    title: 'Healthcare',
    use: 'Diagnostic imaging, clinical NLP, patient risk prediction, drug discovery support',
  },
  {
    emoji: '🍽️',
    title: 'Food & Restaurant',
    use: 'Demand forecasting, menu optimization, customer behavior analysis, smart ordering systems',
  },
];

export  const AIfaqs = [
    { question: 'How do I know if AI is right for my specific business problem?', answer: 'Not every problem needs AI — sometimes a simpler rule-based system or analytics dashboard is better. We start every engagement with a free consultation to assess data availability, problem complexity, and expected ROI. If AI is not the right fit, we will tell you upfront.' },
    { question: 'Do I need a large dataset to get started with AI?', answer: 'No. Transfer learning, few-shot learning, and synthetic data generation allow us to build useful models with surprisingly small datasets. We have deployed accurate classifiers with as few as 200 labeled examples. Data strategy is always the first conversation.' },
    { question: 'Can you integrate AI into our existing software without a full rewrite?', answer: 'Absolutely. We package every model as a standalone REST API that plugs into your existing system via standard HTTP calls. Your team does not need to understand ML — they just call an endpoint and get predictions back. We also provide client SDKs in Python, JavaScript, and Java.' },
    { question: 'How do you ensure AI models are fair and unbiased?', answer: 'We audit training data for representation gaps, test models across demographic subgroups, and apply bias mitigation techniques (reweighting, adversarial debiasing). For regulated use cases, we provide an Explainable AI report with SHAP values explaining every prediction.' },
    { question: 'What is the typical cost of an AI development project?', answer: 'A focused proof-of-concept (single model, one use case) typically runs $5,000–$20,000. A production system with MLOps pipeline, monitoring, and API integration ranges from $20,000–$100,000+. Enterprise programs with multiple models are scoped per engagement. We provide fixed-price quotes after discovery.' },
  ];


// ─── Tool icons (scattered/chaotic — Before side) ─────────────────────────────
export const scatteredTools = [
  { label: "Figma",    bg: "bg-white dark:bg-gray-800",   text: "🎨" },
  { label: "Notion",   bg: "bg-white dark:bg-gray-800",   text: "📝" },
  { label: "Slack",    bg: "bg-white dark:bg-gray-800",   text: "💬" },
  { label: "Jira",     bg: "bg-white dark:bg-gray-800",   text: "🗂️" },
  { label: "Zeplin",   bg: "bg-white dark:bg-gray-800",   text: "🖥️" },
  { label: "Drive",    bg: "bg-white dark:bg-gray-800",   text: "📁" },
];

// ─── Before items ─────────────────────────────────────────────────────────────
export const beforeItems = [
  "Jumping between 6+ design tools daily",
  "Endless back-and-forth with clients",
  "Design files lost across Slack & email",
  "Inconsistent brand across every page",
  "Paying for tools you barely use",
  "Revisions with no clear process",
  "Delays from poor developer handoff",
  "No single source of design truth",
];

// ─── After items ─────────────────────────────────────────────────────────────
export const afterItems = [
  "One workspace for every project",
  "One link to share designs & feedback",
  "One place to manage brand guidelines",
  "One system for consistent UI components",
  "One handoff flow developers actually love",
  "One dashboard to track all revisions",
  "One process from wireframe to launch",
  "One studio. Everything included.",
];

export  const WDTechnologies = [
    // Frontend
    { name: 'React', category: 'Frontend', icon: <FaReact className="text-4xl text-blue-500" /> },
    { name: 'Next.js', category: 'Frontend', icon: <SiNextdotjs className="text-4xl text-gray-800 dark:text-white" /> },
    { name: 'Vue.js', category: 'Frontend', icon: <SiVuedotjs className="text-4xl text-emerald-500" /> },
    { name: 'TypeScript', category: 'Frontend', icon: <SiTypescript className="text-4xl text-blue-600" /> },
    { name: 'Tailwind CSS', category: 'Frontend', icon: <SiTailwindcss className="text-4xl text-cyan-500" /> },

    // Backend
    { name: 'Node.js', category: 'Backend', icon: <FaNodeJs className="text-4xl text-green-500" /> },
    { name: 'Express.js', category: 'Backend', icon: <SiExpress className="text-4xl text-gray-700 dark:text-gray-300" /> },
    { name: 'Python', category: 'Backend', icon: <SiPython className="text-4xl text-yellow-500" /> },
    { name: 'GraphQL', category: 'Backend', icon: <SiGraphql className="text-4xl text-pink-500" /> },

    // Database & ORM
    { name: 'PostgreSQL', category: 'Database', icon: <SiPostgresql className="text-4xl text-blue-500" /> },
    { name: 'MongoDB', category: 'Database', icon: <SiMongodb className="text-4xl text-green-500" /> },
    { name: 'MySQL', category: 'Database', icon: <SiMysql className="text-4xl text-blue-600" /> },
    { name: 'Redis', category: 'Database', icon: <SiRedis className="text-4xl text-red-500" /> },

    // CMS / Platforms
    { name: 'WordPress', category: 'CMS', icon: <SiWordpress className="text-4xl text-blue-600" /> },
    { name: 'ColdFusion', category: 'CMS', icon: <FaCode className="text-4xl text-blue-500" /> },

    // Cloud & DevOps
    { name: 'AWS', category: 'Cloud', icon: <SiAmazon className="text-4xl text-orange-500" /> },
    { name: 'Google Cloud', category: 'Cloud', icon: <SiGooglecloud className="text-4xl text-blue-500" /> },
    { name: 'Vercel', category: 'Cloud', icon: <SiVercel className="text-4xl text-gray-800 dark:text-white" /> },
    { name: 'Docker', category: 'DevOps', icon: <SiDocker className="text-4xl text-blue-400" /> },
    { name: 'GitHub Actions', category: 'DevOps', icon: <SiGithubactions className="text-4xl text-blue-500" /> },

    // Payments
    { name: 'Stripe', category: 'Payments', icon: <SiStripe className="text-4xl text-purple-600" /> },
  ];

export  const WDprojectTypes = [
    { name: 'Enterprise Web Applications', icon: <FaBuilding className="text-white text-xl" /> },
    { name: 'SaaS Platforms', icon: <FaCloud className="text-white text-xl" /> },
    { name: 'E-Commerce Websites', icon: <FaShoppingCart className="text-white text-xl" /> },
    { name: 'Content Management Systems', icon: <FaFileAlt className="text-white text-xl" /> },
    { name: 'Custom Dashboards', icon: <FaChartBar className="text-white text-xl" /> },
    { name: 'Progressive Web Apps', icon: <FaShieldAlt className="text-white text-xl" /> },
    { name: 'Real-Time Applications', icon: <FaSync className="text-white text-xl" /> },
    { name: 'Social Platforms', icon: <FaUsers className="text-white text-xl" /> },
  ];

export  const WDwhyChooseUs = [
    {
      title: 'Modern Tech Stack',
      description: 'We use the latest technologies and best practices for optimal performance.',
      image: '/kodion-modern-tech-stack.png',
    },
    {
      title: 'Scalable Architecture',
      description: 'Build applications that grow seamlessly with your business.',
      image: '/kodion-scalable-software-architecture.png',
    },
    {
      title: 'SEO Optimized',
      description: 'Server-side rendering and best practices for search engine visibility.',
      image: '/kodion-seo-optimized-development.png',
    },
    {
      title: 'Security First',
      description: 'Enterprise-grade security measures to protect your data and users.',
      image: '/kodion-enterprise-security-development.png',
    },
    {
      title: 'Performance Focused',
      description: 'Optimized for speed with code splitting, lazy loading, and caching.',
      image: '/kodion-performance-focused-development.png',
    },
    {
      title: 'Responsive Design',
      description: 'Perfect experience across all devices and screen sizes.',
      image: '/kodion-responsive-design-services.png',
    },
  ];

export  const WDprocessSteps = [
    {
      icon: <FaCompass className="text-white text-2xl" />,
      title: 'Requirements Analysis',
      description: 'Understanding your business goals and technical requirements.',
      step: '01',
    },
    {
      icon: <FaPaintBrush className="text-white text-2xl" />,
      title: 'Architecture Design',
      description: 'Planning scalable, maintainable system architecture.',
      step: '02',
    },
    {
      icon: <FaCog className="text-white text-2xl" />,
      title: 'Agile Development',
      description: 'Iterative development with continuous testing and feedback.',
      step: '03',
    },
    {
      icon: <FaFlask className="text-white text-2xl" />,
      title: 'Deployment & Support',
      description: 'Cloud deployment, monitoring, and ongoing maintenance.',
      step: '04',
    },
  ];

    export const trustStatsSC = [
    { value: '800+',  label: 'Projects Delivered',     icon: FaRocket },
    { value: '100+',  label: 'Clients Worldwide',      icon: FaUsers },
    { value: '4.9/5', label: 'Avg. Client Rating',     icon: FaStar },
    { value: yearsExperience, label: 'Years of Experience', icon: FaShieldAlt },
  ];
  
  export const whyChooseSC = [
    {
      title: 'Senior engineers, no juniors learning on your dime',
      body: 'Every project is led by engineers with 5+ years on production systems. You get experienced judgment, not bootcamp speed.',
    },
    {
      title: 'Fixed-price estimates within 24 hours',
      body: 'You get a clear scope, timeline, and price after the first call — not a vague hourly bucket that balloons mid-project.',
    },
    {
      title: 'Designed and built for SEO from day one',
      body: 'Performance budgets, semantic HTML, structured data, and Core-Web-Vitals targets baked into every build, not bolted on.',
    },
    {
      title: 'Long-term partnership, not throw-it-over-the-wall delivery',
      body: '60% of our clients return for a second project. We stay invested through launch, iteration, and scale.',
    },
  ];
  
  export const processStepsSC = [
    { n: '01', title: 'Discovery', body: 'We map your goals, users, and constraints into a clear product spec.' },
    { n: '02', title: 'Design',    body: 'Wireframes, prototypes, and a design system you sign off on before code.' },
    { n: '03', title: 'Build',     body: 'Two-week sprints with live demos and shared staging — no surprises.' },
    { n: '04', title: 'Test & QA', body: 'Cross-device, performance, and accessibility tested before launch.' },
    { n: '05', title: 'Launch & Support', body: 'Production deployment, monitoring, and an ongoing iteration plan.' },
  ];