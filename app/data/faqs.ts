import type { FaqItem } from '@/app/components/FaqSection';

/**
 * Workbook-driven FAQ content for service/technology pages that previously had
 * no FAQ section. Each set is sourced from that page's keyword cluster in the
 * strategy workbook — its "Related Questions (PAA)", "Featured Snippet
 * Opportunity", and buyer-intent/cost/comparison terms. Questions are written
 * to be page-specific (no cross-page duplication) and answered in a direct,
 * snippet-friendly first sentence followed by supporting detail.
 *
 * Rendered (and turned into FAQPage schema) by <FaqSection />.
 */

// Cluster A — Web Application Development
export const webDevelopmentFaqs: FaqItem[] = [
  {
    question: 'What is web application development?',
    answer:
      'Web application development is the process of building interactive software that runs in the browser — from dashboards and SaaS platforms to customer portals and internal tools. Unlike a static website, a web app handles real user data, business logic, authentication, and integrations, and is engineered to scale as your usage grows.',
  },
  {
    question: 'How much does it cost to build a web application?',
    answer:
      'A focused MVP typically starts in the low five figures, while complex, multi-role enterprise platforms run higher depending on scope. Cost is driven by the number of features, third-party integrations, design complexity, and expected scale. We scope every project up front and give a fixed or milestone-based quote — book a free consultation for an estimate tailored to your requirements.',
  },
  {
    question: 'How long does it take to develop a web app?',
    answer:
      'Most MVPs ship in 2–4 weeks and full production platforms in 2–4 months. We work in agile sprints with a working build at the end of each one, so you see progress continuously rather than waiting until the end.',
  },
  {
    question: 'Which technologies do you use to build web applications?',
    answer:
      'We build with modern, well-supported stacks — React and Next.js on the front end, Node.js for APIs and services, and PostgreSQL or MongoDB for data. This combination delivers fast, SEO-friendly, maintainable applications that are straightforward to scale and hire for later.',
  },
  {
    question: 'Do you provide maintenance and support after launch?',
    answer:
      'Yes. We offer ongoing maintenance, security updates, performance monitoring, and feature enhancements after launch. You can choose a monthly support retainer or engage us on demand as your product evolves.',
  },
];

// Cluster B — Mobile App Development
export const mobileAppFaqs: FaqItem[] = [
  {
    question: 'How much does it cost to develop a mobile app?',
    answer:
      'Mobile app cost depends mainly on complexity: a single-platform MVP is the most affordable, while feature-rich apps with backends, payments, and real-time features cost more. Choosing cross-platform (Flutter or React Native) over two separate native builds can cut cost significantly. We provide a clear, itemised quote after a short scoping call.',
  },
  {
    question: 'How long does it take to build a mobile app?',
    answer:
      'A mobile MVP typically takes 4–8 weeks, and a full-featured app 3–5 months. Timeline depends on the number of screens, integrations, and whether you target one platform or both iOS and Android from launch.',
  },
  {
    question: 'Should I build a native or cross-platform app?',
    answer:
      'Cross-platform (Flutter or React Native) is the right choice for most products — one codebase ships to both iOS and Android, lowering cost and speeding up releases. Native development is worth it when you need heavy device-specific performance or platform-exclusive features. We help you pick based on your budget, timeline, and feature needs.',
  },
  {
    question: 'Do you publish the app to the App Store and Google Play?',
    answer:
      'Yes. We handle the full submission process for both the Apple App Store and Google Play — store listings, assets, compliance checks, and release — and support you through updates and version management afterwards.',
  },
  {
    question: 'Which technologies do you use for mobile app development?',
    answer:
      'We use Flutter and React Native for cross-platform apps, and Swift (iOS) or Kotlin (Android) when a fully native build is the better fit. Backends are built on Node.js with secure APIs and cloud infrastructure for reliability at scale.',
  },
];

// Cluster E — ERP Development
export const erpFaqs: FaqItem[] = [
  {
    question: 'What is custom ERP software development?',
    answer:
      'Custom ERP development is building an Enterprise Resource Planning system tailored to your exact workflows — finance, inventory, HR, sales, and CRM modules that match how your business actually operates. Unlike off-the-shelf ERP, a custom system has no per-seat licensing lock-in and only the features you need.',
  },
  {
    question: 'How much does custom ERP development cost?',
    answer:
      'Custom ERP cost scales with the number of modules and integrations, but it often becomes more economical than packaged ERP over time because there are no recurring per-user license fees. We typically build module by module so you can spread investment and see value early. Request a scoped quote for your specific modules.',
  },
  {
    question: 'Custom ERP vs off-the-shelf ERP — which is better?',
    answer:
      'Off-the-shelf ERP is faster to deploy but forces your processes to fit its structure and adds per-seat costs. Custom ERP fits your workflows exactly, integrates cleanly with your existing tools, and avoids license lock-in — the better choice when your operations are a competitive differentiator or don\'t map neatly onto generic software.',
  },
  {
    question: 'How long does it take to build a custom ERP?',
    answer:
      'A first usable module can be delivered in a few weeks, with a full multi-module ERP rolled out over several months. We prioritise the modules with the highest operational impact first so your team starts benefiting before the whole system is complete.',
  },
  {
    question: 'Can you integrate the ERP with our existing tools?',
    answer:
      'Yes. We integrate custom ERP with your accounting software, e-commerce platforms, payment gateways, CRMs, and third-party APIs so data flows automatically across systems instead of being re-keyed manually.',
  },
];

// Cluster H — Next.js Development (highest workbook opportunity score)
export const nextjsFaqs: FaqItem[] = [
  {
    question: 'What is Next.js used for?',
    answer:
      'Next.js is a React framework used to build fast, SEO-friendly web applications — marketing sites, SaaS products, e-commerce stores, and dashboards. It adds server-side rendering (SSR), static generation (SSG), the App Router, API routes, and image optimization on top of React, so you get performance and search visibility out of the box.',
  },
  {
    question: 'Is Next.js better than React for SEO?',
    answer:
      'Yes — Next.js is significantly better for SEO than a plain React single-page app. Because Next.js renders pages on the server (SSR) or pre-renders them at build time (SSG), search engines receive fully-formed HTML to crawl, along with built-in metadata, sitemap, and image optimization. A standard React SPA ships an empty shell that depends on client-side JavaScript, which is harder for crawlers to index reliably.',
  },
  {
    question: 'Why use Next.js for a SaaS product?',
    answer:
      'Next.js is ideal for SaaS because it combines a fast, SEO-optimized marketing front end and the authenticated product app in a single codebase. Server components, API routes, and edge rendering reduce infrastructure complexity, while incremental static regeneration keeps content fresh without full rebuilds.',
  },
  {
    question: 'How much does it cost to hire Next.js developers?',
    answer:
      'Hiring dedicated Next.js developers through Kodion is far more cost-effective than local hires, with flexible hourly, part-time, or full-time engagement models. Final cost depends on seniority and team size — we match you with pre-vetted developers and share transparent rates before you commit.',
  },
  {
    question: 'How long does it take to build a Next.js application?',
    answer:
      'A Next.js MVP usually ships in 2–4 weeks, and larger applications in 2–3 months. The framework\'s conventions and reusable components let us move quickly without sacrificing performance or maintainability.',
  },
];

// Cluster I — Flutter Development
export const flutterFaqs: FaqItem[] = [
  {
    question: 'What is Flutter app development?',
    answer:
      'Flutter is Google\'s open-source framework for building apps from a single Dart codebase that runs natively on iOS, Android, web, and desktop. It uses its own high-performance rendering engine, so apps feel native and look consistent across every platform.',
  },
  {
    question: 'How much does it cost to build a Flutter app?',
    answer:
      'Flutter is one of the most cost-effective ways to ship a mobile app because a single codebase serves both iOS and Android — you avoid paying for two separate native builds. Cost still depends on features and integrations, but most teams save 30–50% versus dual-native development. We provide a precise quote after scoping your app.',
  },
  {
    question: 'Is Flutter better than React Native?',
    answer:
      'Both are excellent cross-platform choices; the right pick depends on your project. Flutter offers more consistent UI and stronger performance for animation-heavy or pixel-perfect apps thanks to its own rendering engine, while React Native is attractive when your team already works in JavaScript/React. We help you choose based on your existing stack, design needs, and hiring plans.',
  },
  {
    question: 'Can one Flutter codebase really run on iOS, Android, web and desktop?',
    answer:
      'Yes. A single Flutter codebase compiles to native iOS and Android apps, a responsive web app, and Windows/macOS/Linux desktop builds. This dramatically reduces development and maintenance cost compared with building and maintaining separate apps per platform.',
  },
  {
    question: 'How do I hire Flutter developers from Kodion?',
    answer:
      'You can hire dedicated, pre-vetted Flutter developers from Kodion on hourly, part-time, or full-time models, typically onboarded within 48 hours. You interview shortlisted candidates first, and there\'s no commitment until you\'re satisfied with the fit.',
  },
];

// Cluster M — Managed Cloud Services (kept distinct from the AWS and DevOps pages)
export const cloudServicesFaqs: FaqItem[] = [
  {
    question: 'What are managed cloud services?',
    answer:
      'Managed cloud services mean we run, monitor, and optimize your cloud infrastructure for you — provisioning, scaling, backups, security patching, and 24/7 monitoring — so your team can focus on the product instead of operations. It covers the full lifecycle across AWS, Azure, and Google Cloud.',
  },
  {
    question: 'How long does a cloud migration take?',
    answer:
      'A straightforward lift-and-shift migration can take a few weeks, while re-architecting legacy systems for the cloud takes longer. We start with an assessment and migration plan that sequences workloads by risk and dependency, so critical systems move with zero or minimal downtime.',
  },
  {
    question: 'How do managed cloud services reduce costs?',
    answer:
      'We cut cloud spend through right-sizing, autoscaling, reserved-capacity planning, and removing idle resources — commonly reducing bills by a meaningful margin without affecting performance. Continuous cost monitoring keeps spend optimized as your usage changes.',
  },
  {
    question: 'Which cloud providers do you support?',
    answer:
      'We work across AWS, Microsoft Azure, and Google Cloud Platform, including multi-cloud and hybrid setups. We recommend the platform — or combination — that best fits your workloads, compliance needs, and budget rather than defaulting to one vendor.',
  },
  {
    question: 'Do you provide ongoing monitoring and support?',
    answer:
      'Yes. Our managed plans include proactive 24/7 monitoring, alerting, incident response, and regular security and performance reviews, with SLA-backed uptime so issues are caught and resolved before they affect your users.',
  },
];

// Database Design & Optimization (workbook LSI: database, migration, scaling, optimization)
export const databaseFaqs: FaqItem[] = [
  {
    question: 'SQL vs NoSQL — which database should I choose?',
    answer:
      'Choose SQL (PostgreSQL, MySQL) when your data is highly relational and you need strong consistency, complex queries, and transactions — typical for finance, ERP, and most business apps. Choose NoSQL (MongoDB, Redis) for flexible or rapidly-changing schemas, very high write throughput, or caching. Many production systems use both, and we help you pick the right tool per workload rather than forcing one model.',
  },
  {
    question: 'How do you migrate a database without downtime?',
    answer:
      'We migrate with zero or near-zero downtime using staged replication, dual-writes, and careful cutover windows. The process is: audit and map the schema, set up the target database, replicate live data continuously, validate integrity, then switch traffic over once the target is in sync — with a tested rollback plan at every step.',
  },
  {
    question: 'How do you optimize slow database queries?',
    answer:
      'We profile real query plans to find the bottlenecks, then apply targeted fixes: proper indexing, query rewriting, schema/normalisation adjustments, connection pooling, and caching hot reads with Redis. Most projects see a multiple-times speedup without changing application code.',
  },
  {
    question: 'How do you scale a database for high traffic?',
    answer:
      'We scale databases through read replicas, partitioning/sharding, caching layers, and right-sized cloud instances with autoscaling. The strategy depends on your read/write pattern — we design for your actual traffic profile so performance holds as you grow.',
  },
  {
    question: 'Which databases do you work with?',
    answer:
      'We work with PostgreSQL, MySQL, MongoDB, and Redis, plus managed cloud databases on AWS, Azure, and GCP. We recommend the engine that best fits your data model, consistency needs, and scale rather than defaulting to a single technology.',
  },
];

// UI/UX & Web Design (cluster: conversion-focused web design)
export const webDesignFaqs: FaqItem[] = [
  {
    question: "What's the difference between UI/UX design and web design?",
    answer:
      'Web design is the overall craft of building a website\'s look and structure, while UI (user interface) and UX (user experience) are the disciplines inside it. UX defines how the site flows and how easily users reach their goals; UI defines the visual details — colour, typography, buttons, and layout. We combine all three so your site is both attractive and easy to convert on.',
  },
  {
    question: 'How much does a website redesign cost?',
    answer:
      'Redesign cost depends on the number of pages, the depth of UX work, and whether you need a new design system or just a visual refresh. A focused landing-page or small-site redesign is the most affordable, while a full multi-page redesign with research and a component library costs more. We scope your exact pages up front and quote accordingly.',
  },
  {
    question: 'How long does web design take?',
    answer:
      'A landing page typically takes 1–2 weeks, and a full website design 3–6 weeks depending on page count and revision rounds. We work in milestones — wireframes, then visual design, then handoff — so you review and approve at each stage.',
  },
  {
    question: 'Will my website be responsive on mobile?',
    answer:
      'Yes. Every design we deliver is fully responsive and tested across mobile, tablet, and desktop. We design mobile-first, since most traffic is mobile, then scale the layout up — ensuring fast load times and accessible, tap-friendly interfaces on every screen.',
  },
  {
    question: 'Do you design for conversions, not just looks?',
    answer:
      'Yes. Our designs are built around conversion goals — clear calls to action, trust signals, fast load times, and friction-free flows — backed by UX best practices and, where useful, A/B testing. A beautiful site that doesn\'t convert isn\'t finished, so we optimise for leads and sales, not just aesthetics.',
  },
];

// WordPress Development (cluster: web-technologies/wordpress)
export const wordpressFaqs: FaqItem[] = [
  {
    question: 'What is custom WordPress development?',
    answer:
      'Custom WordPress development means building bespoke themes, plugins, and functionality rather than relying on off-the-shelf templates. You get a site tailored to your brand and workflows — faster, more secure, and free of the bloat that comes from stacking generic plugins — while keeping the familiar WordPress editor for your team.',
  },
  {
    question: 'WordPress vs a custom CMS — which is right for me?',
    answer:
      'WordPress is the better choice for content-heavy sites, blogs, and marketing sites where your team needs to publish easily and you want a huge plugin ecosystem. A custom CMS makes sense only when your content model or workflows are highly unusual. For most businesses, custom-developed WordPress (or headless WordPress) delivers the flexibility of a custom build with the ease of a proven platform.',
  },
  {
    question: 'How do you make WordPress sites fast?',
    answer:
      'We speed up WordPress through clean custom code, image optimization, caching, a CDN, minimal well-chosen plugins, and optimized hosting — and we can run WordPress headless with a Next.js front end for near-instant load times. The result is strong Core Web Vitals, which also helps SEO.',
  },
  {
    question: 'Can you build a WooCommerce store or headless WordPress?',
    answer:
      'Yes. We build full WooCommerce stores — product catalogues, payments, and checkout — and headless WordPress setups where WordPress powers content via its API and a modern front end (such as Next.js) renders the site for maximum speed and SEO.',
  },
  {
    question: 'Do you offer WordPress maintenance and support?',
    answer:
      'Yes. We provide ongoing WordPress maintenance — core, theme, and plugin updates, security hardening, backups, uptime monitoring, and performance tuning — so your site stays fast and secure. You can take a monthly care plan or engage us as needed.',
  },
];

// React Native (cluster B/I — cross-platform mobile; angled distinctly from the Flutter page)
export const reactNativeFaqs: FaqItem[] = [
  {
    question: 'When should I choose React Native over Flutter?',
    answer:
      'React Native is the better fit when your team already works in JavaScript or React, when you want to share logic with a React web app, or when you need its very mature ecosystem of libraries and native modules. It lets web and mobile teams collaborate in one language. Flutter may win for ultra-custom UI or animation-heavy apps — we help you choose based on your stack and goals.',
  },
  {
    question: 'Is React Native fast enough for production apps?',
    answer:
      'Yes. React Native powers production apps used by millions, and with the modern architecture (Hermes engine, Fabric renderer) performance is close to native for the vast majority of apps. For rare cases needing heavy native computation, React Native lets you drop down to native modules where it matters.',
  },
  {
    question: 'Can React Native share code with my React web app?',
    answer:
      'Largely, yes. Business logic, state management, API layers, and validation can be shared between a React web app and a React Native mobile app, while the UI layer is platform-specific. This code reuse is a major reason teams already invested in React choose React Native — it cuts cost and keeps behaviour consistent across platforms.',
  },
  {
    question: 'How much does React Native app development cost?',
    answer:
      'React Native is cost-effective because one codebase serves both iOS and Android, avoiding two separate native builds. Final cost depends on features, integrations, and design complexity. We provide a clear, itemised quote after a short scoping call.',
  },
  {
    question: 'How do I hire React Native developers from Kodion?',
    answer:
      'You can hire pre-vetted React Native developers on hourly, part-time, or full-time models, typically onboarded within 48 hours. You interview shortlisted candidates first, with a replacement guarantee if the fit isn\'t right — so there\'s no risk before you commit.',
  },
];

// Node.js Development (technology page — backend/API focus)
export const nodejsFaqs: FaqItem[] = [
  {
    question: 'What is Node.js used for?',
    answer:
      'Node.js is used to build fast, scalable server-side applications — REST and GraphQL APIs, real-time apps, microservices, and the backend for web and mobile products. Its non-blocking, event-driven model makes it especially strong for I/O-heavy workloads like chat, streaming, and high-concurrency APIs.',
  },
  {
    question: 'Is Node.js good for building scalable APIs?',
    answer:
      'Yes. Node.js is one of the most popular choices for scalable APIs thanks to its non-blocking architecture, which handles many concurrent connections efficiently. Combined with frameworks like Express, NestJS, or Fastify, horizontal scaling, and caching, it powers APIs serving very high request volumes.',
  },
  {
    question: 'Node.js vs other backend technologies — when should I use it?',
    answer:
      'Use Node.js when you want one language (JavaScript/TypeScript) across front end and back end, need real-time features, or are building API-driven and microservice architectures. Other stacks may fit CPU-intensive workloads better, but for most modern web and mobile backends Node.js offers speed of development, a vast package ecosystem, and easy hiring.',
  },
  {
    question: 'Can Node.js handle real-time applications?',
    answer:
      'Yes. Node.js is a top choice for real-time apps — live chat, notifications, collaborative tools, dashboards, and multiplayer features — using WebSockets and libraries like Socket.IO. Its event-driven model is purpose-built for pushing live updates to many connected clients at once.',
  },
  {
    question: 'How much does Node.js backend development cost?',
    answer:
      'Cost depends on the number of endpoints, integrations, real-time features, and expected scale. A focused API is the most affordable, while a full microservice backend costs more. We scope your requirements and provide a transparent, milestone-based quote.',
  },
];

// Cluster D — AI Automation (PAA: what is AI automation, RPA vs AI automation, cost, process automation)
export const aiAutomationFaqs: FaqItem[] = [
  {
    question: 'What is AI automation?',
    answer:
      'AI automation is the use of artificial intelligence — machine learning, natural language processing, and AI agents — to carry out tasks and decisions that previously needed a person. Unlike simple rule-based scripts, AI automation can understand unstructured data (emails, documents, chats), adapt to context, and handle exceptions, which lets it automate far more of a business process end to end.',
  },
  {
    question: 'What is the difference between RPA and AI automation?',
    answer:
      'RPA (Robotic Process Automation) follows fixed, rule-based steps — great for predictable, repetitive tasks but brittle when inputs vary. AI automation adds intelligence on top: it reads unstructured data, makes judgement-based decisions, and improves over time. In practice the strongest solutions combine both — RPA for the structured steps and AI for the parts that need understanding — and we design the right mix for your processes.',
  },
  {
    question: 'How can AI automate my business processes?',
    answer:
      'We start by mapping your workflows to find repetitive, high-volume, or error-prone steps, then automate them with the right tools — workflow orchestration, AI agents, document processing (OCR), or chatbots. Common wins include lead capture and CRM updates, invoice and document processing, customer-support responses, data sync between systems, and reporting. Each automation integrates with your existing tools so work flows without manual handoffs.',
  },
  {
    question: 'How much does AI automation cost for a business?',
    answer:
      'Cost depends on the number and complexity of processes you automate and the integrations involved. We deliberately start with the highest-ROI automation first, so the initial investment typically pays back quickly through saved hours and reduced errors. After a short assessment we give a clear, scoped quote with the expected return.',
  },
  {
    question: 'Will AI automation replace my employees?',
    answer:
      'No — our automation is designed to augment your team, not replace it. We use a human-in-the-loop approach where AI handles repetitive, high-volume work and people focus on judgement, relationships, and growth. The goal is to remove busywork and let your existing team do more without burning out or expanding headcount.',
  },
];

// Cluster L — Custom Software Development (PAA: what is it, cost, custom vs off-the-shelf, timeline)
export const customSoftwareFaqs: FaqItem[] = [
  {
    question: 'What is custom software development?',
    answer:
      'Custom software development is the process of designing and building software tailored to one organisation’s specific needs, instead of using generic off-the-shelf products. It covers web and mobile apps, SaaS platforms, enterprise systems, and integrations — built around your exact workflows, owned by you, and free of per-seat licensing limits.',
  },
  {
    question: 'How much does custom software development cost?',
    answer:
      'Cost depends on scope: a focused MVP starts in the low five figures, while complex enterprise platforms with many integrations cost more. The main drivers are feature count, integrations, design complexity, and scale. Because custom software has no recurring per-user license fees, it often costs less than packaged software over the long term. We scope your project and provide a fixed or milestone-based quote.',
  },
  {
    question: 'Custom software vs off-the-shelf — which is better?',
    answer:
      'Off-the-shelf software is faster and cheaper to start with but forces your processes to fit its limitations and adds per-seat costs. Custom software fits your workflows exactly, integrates cleanly with your other systems, scales on your terms, and is an asset you own. It is the better choice when your processes are a competitive advantage or when no existing product fits well — and we’ll tell you honestly when off-the-shelf is the smarter call.',
  },
  {
    question: 'How long does custom software development take?',
    answer:
      'A focused MVP typically ships in 2–4 weeks and a full production platform in 2–4 months, depending on scope. We work in agile sprints with a working build at the end of each one, so you see and steer progress continuously rather than waiting until the end.',
  },
  {
    question: 'Who owns the source code and IP?',
    answer:
      'You do. With custom software development at Kodion, you own 100% of the source code and intellectual property, and we sign an NDA before any work begins. You are never locked into us — the codebase is documented and handed over so your software remains fully yours.',
  },
];