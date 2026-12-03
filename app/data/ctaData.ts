export interface CTAContent {
  heading: string;
  headingHighlight?: string;
  description: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

export const ctaContent: Record<string, CTAContent> = {
  '/services': {
    heading: 'Ready to Build Something',
    headingHighlight: 'That Actually Ships?',
    description:
      "Tell us your goals — we'll respond within 24 hours with a clear plan, an honest timeline, and a fixed-price estimate. No commitment. No sales pressure.",
    primaryButtonText: 'Get a Free Consultation',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/services/ai-automation': {
    heading: 'Ready to Automate the Work',
    headingHighlight: 'That Slows You Down?',
    description:
      "Tell us which processes eat your team's time. We'll identify the highest-ROI automation opportunities and send a clear plan, timeline, and estimate — free, with no commitment.",
    primaryButtonText: 'Get a Free Automation Assessment',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/services/custom-software-development': {
    heading: 'Ready to Build Software',
    headingHighlight: 'Built Around Your Business?',
    description:
      "Tell us what you need to build. We'll respond within 24 hours with a clear plan, an honest timeline, and a fixed-price estimate — no commitment, no sales pressure.",
    primaryButtonText: 'Get a Free Consultation',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/': {
    heading: 'Ready to Turn Your Idea Into',
    headingHighlight: 'a Real Product?',
    description:
      "Get a free consultation with our team. We will understand your goals, suggest the right tech approach, and provide a clear timeline and cost estimate — no commitment, no pressure.",
    primaryButtonText: 'Start Your Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/portfolio': {
    heading: 'Like What You See?',
    headingHighlight: "Let Us Build Yours.",
    description:
      "Our portfolio speaks for itself. Ready to add your success story? Get a free consultation and let us discuss how we can bring your vision to life.",
    primaryButtonText: 'Start Your Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'Explore Services',
    secondaryButtonHref: '/services',
  },
  '/hire/developers': {
    heading: 'Need Expert Developers for',
    headingHighlight: 'Your Next Project?',
    description:
      'Hire skilled, pre-vetted developers ready to integrate with your team. Scale up fast with zero recruitment hassle — flexible engagement models tailored to your needs.',
    primaryButtonText: 'Hire Developers Now',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/hire/designers': {
    heading: 'Looking for Creative Designers',
    headingHighlight: 'Who Deliver Results?',
    description:
      'Our designers craft pixel-perfect interfaces and brand experiences that captivate users. Get dedicated design talent without the overhead of full-time hiring.',
    primaryButtonText: 'Hire Designers Now',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/hire/project-managers': {
    heading: 'Need a Project Manager to',
    headingHighlight: 'Keep Things on Track?',
    description:
      'Our experienced project managers ensure on-time delivery, clear communication, and seamless coordination across your development team — so you can focus on strategy.',
    primaryButtonText: 'Hire a PM Now',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/about': {
    heading: "Ready to Work With a Team",
    headingHighlight: 'That Truly Cares?',
    description:
      "We are more than a tech company — we are your long-term partner in growth. Contact us to discuss how we can help you achieve your goals.",
    primaryButtonText: 'Get in Touch',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/services/web-development': {
    heading: 'Ready to Build a Powerful',
    headingHighlight: 'Web Application?',
    description:
      "From scalable web apps to enterprise platforms — let us turn your requirements into a high-performance product built with modern technologies.",
    primaryButtonText: 'Start Your Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/services/web-design': {
    heading: 'Want a Website That',
    headingHighlight: 'Stands Out?',
    description:
      "Great design is more than aesthetics — it is about creating intuitive experiences that convert visitors into customers. Let us design something remarkable together.",
    primaryButtonText: 'Start Your Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/services/database': {
    heading: 'Need a Reliable Database',
    headingHighlight: 'Architecture?',
    description:
      'We design and optimize database solutions that scale with your business — from schema design to performance tuning and cloud migrations.',
    primaryButtonText: 'Start Your Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/industries/ecommerce': {
    heading: 'Ready to Launch Your',
    headingHighlight: 'E-Commerce Store?',
    description:
      'Build a fast, secure, and conversion-optimized online store. From product catalog to checkout — we handle the tech so you can focus on selling.',
    primaryButtonText: 'Start Your Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/industries/education': {
    heading: 'Building the Future of',
    headingHighlight: 'Digital Education?',
    description:
      'Create engaging learning platforms, LMS portals, and EdTech solutions that empower students and educators with modern technology.',
    primaryButtonText: 'Start Your Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/industries/healthcare': {
    heading: 'Innovating Healthcare With',
    headingHighlight: 'Smart Technology?',
    description:
      'We build HIPAA-aware, secure healthcare applications — from patient portals to telemedicine platforms — designed to improve care delivery.',
    primaryButtonText: 'Start Your Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/industries/food-restaurant': {
    heading: 'Ready to Digitize Your',
    headingHighlight: 'Food Business?',
    description:
      'From online ordering systems to restaurant management apps — we build tech solutions that help food businesses serve more customers, faster.',
    primaryButtonText: 'Start Your Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/services/web-technologies': {
    heading: 'Ready to Build with',
    headingHighlight: 'Modern Technologies?',
    description:
      "Let us discuss which technology is best suited for your project requirements and provide a free technical consultation.",
    primaryButtonText: 'Get a Free Technical Consultation',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'View Our Portfolio',
    secondaryButtonHref: '/portfolio',
  },
  '/services/web-technologies/react': {
    heading: 'Ready to Build with',
    headingHighlight: 'React?',
    description:
      'From component architecture to production deployment — our React team delivers scalable, high-performance applications that your users will love.',
    primaryButtonText: 'Start Your React Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'Explore All Technologies',
    secondaryButtonHref: '/services/web-technologies',
  },
  '/services/web-technologies/nextjs': {
    heading: 'Ready to Ship Your',
    headingHighlight: 'Next.js App?',
    description:
      'From architecture planning to production deployment — we build full-stack Next.js applications that are fast, scalable, and maintainable.',
    primaryButtonText: 'Start Your Next.js Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'Explore All Technologies',
    secondaryButtonHref: '/services/web-technologies',
  },
  '/services/web-technologies/nodejs': {
    heading: 'Ready to Build Your',
    headingHighlight: 'Node.js Backend?',
    description:
      'From simple REST APIs to complex real-time microservices — our Node.js engineers build backends that scale.',
    primaryButtonText: 'Start Your Node.js Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'Explore All Technologies',
    secondaryButtonHref: '/services/web-technologies',
  },
  '/services/web-technologies/flutter': {
    heading: 'Ship Your Cross-Platform App with',
    headingHighlight: 'Our Flutter Team',
    description:
      'One Flutter codebase, one team, one budget — and your app lands on iOS, Android, Web, and Desktop simultaneously.',
    primaryButtonText: 'Start Your Flutter App',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'Explore All Technologies',
    secondaryButtonHref: '/services/web-technologies',
  },
  '/services/web-technologies/react-native': {
    heading: 'Ready to Launch Your',
    headingHighlight: 'React Native App?',
    description:
      'One team, one codebase, both app stores. Let us build your cross-platform mobile app with React Native — fast, native, and budget-friendly.',
    primaryButtonText: 'Start Your App',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'Explore All Technologies',
    secondaryButtonHref: '/services/web-technologies',
  },
  '/services/web-technologies/wordpress': {
    heading: 'Ready to Build on',
    headingHighlight: 'WordPress?',
    description:
      'Whether you need a content site, a WooCommerce store, or a headless CMS — we have the expertise to deliver a solution that scales.',
    primaryButtonText: 'Start Your Project',
    primaryButtonHref: '/contact',
    secondaryButtonText: 'Explore All Technologies',
    secondaryButtonHref: '/services/web-technologies',
  },
};
