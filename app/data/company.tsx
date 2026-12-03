import {
  FaShieldAlt, FaRocket,
  FaLightbulb, FaTrophy,
  FaUsers, FaHeart,  FaBolt, FaHandshake, FaEye, FaStar } from "react-icons/fa";
import { yearsSinceFounding, yearsExperience } from "@/app/utils/companyAge";

export const teamMembers = [
  {
    name: 'Navtej Singh',
    role: 'CEO & Founder',
    experience: '9+ Years Experience',
    companyDuration: `${yearsSinceFounding} Years at Kodion`,
    image: '/teams/navtej.jfif',
    bio: 'Visionary leader with extensive experience in software development, cloud infrastructure, and business strategy.',
    linkedin: '#',
    twitter: '#',
    github: '#',
  },
  {
    name: 'Ahmed Raza',
    role: 'Lead Developer',
    experience: '6 Years Experience',
    companyDuration: '6 Years at Kodion',
    image: 'https://ui-avatars.com/api/?name=Ahmed+Raza&background=facc15&color=000&size=200',
    bio: 'Full-stack developer passionate about building scalable web applications.',
    linkedin: '#',
    github: '#',
  },
  {
    name: 'Fatima Ali',
    role: 'UI/UX Lead',
    experience: '5 Years Experience',
    companyDuration: '4 Years at Kodion',
    image: 'https://ui-avatars.com/api/?name=Fatima+Ali&background=fb923c&color=fff&size=200',
    bio: 'Creative designer focused on user-centered design and seamless experiences.',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Usman Malik',
    role: 'Mobile Lead',
    experience: '4 Years Experience',
    companyDuration: '4 Years at Kodion',
    image: 'https://ui-avatars.com/api/?name=Usman+Malik&background=f97316&color=fff&size=200',
    bio: 'Mobile development expert with expertise in React Native and Flutter.',
    linkedin: '#',
    github: '#',
  },
  {
    name: 'Ayesha Siddiqui',
    role: 'Project Manager',
    experience: '3 Years Experience',
    companyDuration: '3 Years at Kodion',
    image: 'https://ui-avatars.com/api/?name=Ayesha+Siddiqui&background=ef4444&color=fff&size=200',
    bio: 'Certified PMP with a track record of delivering complex projects on time.',
    linkedin: '#',
    twitter: '#',
  },
];

export const departments = [
{ name: 'Engineering', count: 8 },
{ name: 'Design', count: 3 },
{ name: 'Project Management', count: 2 },
{ name: 'Quality Assurance', count: 2 },
];

export const openPositions = [
  {
    title: 'Senior React Developer',
    department: 'Engineering',
    location: 'Remote / Mohali',
    type: 'Full-time',
    description: 'We are looking for an experienced React developer to build high-performance web applications.',
  },
  {
    title: 'Mobile App Developer (Flutter)',
    department: 'Engineering',
    location: 'Remote / Mohali',
    type: 'Full-time',
    description: 'Join our mobile team to build cross-platform applications using Flutter.',
  },
  {
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description: 'Create beautiful, user-centered designs for web and mobile applications.',
  },
  {
    title: 'Node.js Backend Developer',
    department: 'Engineering',
    location: 'Remote / Mohali',
    type: 'Full-time',
    description: 'Build scalable backend systems and APIs using Node.js and modern technologies.',
  },
  {
    title: 'QA Engineer',
    department: 'Quality Assurance',
    location: 'Remote',
    type: 'Full-time',
    description: 'Ensure the quality of our software through automated and manual testing.',
  },
  {
    title: 'Project Manager',
    department: 'Management',
    location: 'Mohali',
    type: 'Full-time',
    description: 'Lead project delivery and coordinate between clients and development teams.',
  },
];

export const stats = [
  { number: yearsExperience, label: 'Years of Excellence', icon: FaTrophy },
  { number: '800+', label: 'Projects Delivered', icon: FaRocket },
  { number: '100+', label: 'Happy Clients', icon: FaHeart },
  { number: '15+', label: 'Expert Team Members', icon: FaUsers },
];

export const values = [
  {
    title: 'Innovation',
    description: 'We embrace cutting-edge technologies and innovative solutions to stay ahead of the curve.',
    icon: FaLightbulb,
  },
  {
    title: 'Quality',
    description: 'Excellence in every line of code. We deliver solutions that exceed expectations.',
    icon: FaTrophy,
  },
  {
    title: 'Integrity',
    description: 'Transparency, honesty, and ethical practices in all our client relationships.',
    icon: FaShieldAlt,
  },
  {
    title: 'Client Success',
    description: 'Your success is our success. We are committed to delivering measurable results.',
    icon: FaHeart,
  },
];

export const aboutStats = [
  { number: '800+', label: 'Projects Delivered' },
  { number: '25+', label: 'Industries Served' },
  { number: '100+', label: 'Clients Worldwide' },
  { number: '15+', label: 'Countries Served' },
];

export const aboutValues = [
  
  {
    title: 'Innovation',
    description: 'Pushing boundaries to build smarter tech solutions.',
    icon: FaLightbulb,
  },
  {
    title: 'Reliability',
    description: 'Always dependable, no matter the challenge or deadline.',
    icon: FaHandshake,
  },
  {
    title: 'Agility',
    description: 'Adapting fast in a constantly changing tech environment.',
    icon: FaBolt,
  },
  {
    title: 'Security',
    description: 'Protecting data with strong, uncompromising digital safeguards.',
    icon: FaShieldAlt,
  },
  {
    title: 'Transparency',
    description: 'Clear communication at every project stage, always.',
    icon: FaEye,
  },
  {
    title: 'Excellence',
    description: 'Delivering quality without cutting corners or compromises.',
    icon: FaStar,
  },
];

export const aboutTeamMembers = [
  { name: 'Navtej Singh', role: 'CEO & Founder', image: '/kodion-scalable-software-architecture.png' },
  { name: 'Lakhvir Singh', role: 'Lead Designer', image: '/kodion-modern-tech-stack.png' },
  { name: 'Jaspreet Singh', role: 'Senior Web Developer', image: '/kodion-responsive-design-services.png' },
  { name: 'Aamir Raza', role: 'Senior Web Developer', image: '/kodion-responsive-design-services.png' },
  { name: 'Lovepreet Singh', role: 'Senior Web Developer', image: '/kodion-responsive-design-services.png' },
  { name: 'Brij Bala', role: 'Mobile App Developer', image: '/kodion-responsive-design-services.png' },
];

export const blogPosts = [
  {
    title: 'Tactics for Optimizing Team Productivity Remotely',
    slug: 'remote-team-productivity',
    category: 'Dashboards',
    date: 'September 30, 2025',
    image: '/kodion-modern-tech-stack.png',
    categoryColor: 'bg-gray-700',
  },
  {
    title: 'Ways to Improve Your App Integrations Seamlessly',
    slug: 'app-integration-best-practices',
    category: 'Growth',
    date: 'September 30, 2025',
    image: '/software-development-phase.png',
    categoryColor: 'bg-green-700',
  },
  {
    title: 'Steps to Strengthen Data Security Practices',
    slug: 'data-security-practices',
    category: 'Security',
    date: 'September 30, 2025',
    image: '/kodion-enterprise-security-development.png',
    categoryColor: 'bg-yellow-700',
  },
];

export const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export const aboutPageFAQs = [
  {
    question: 'Where is Kodion Softwares located?',
    answer: 'Kodion Softwares is based in Mohali, Punjab, India. We serve clients globally across North America, Europe, the Middle East, and Asia-Pacific.',
  },
  {
    question: 'What services does Kodion Softwares offer?',
    answer: 'We offer custom software development, web application development, mobile app development, AI/ML solutions, UI/UX design, cloud & DevOps, ERP systems, and digital marketing services.',
  },
  {
    question: 'How long has Kodion Softwares been in business?',
    answer: `Kodion Softwares was founded in 2017 and has over ${yearsSinceFounding} years of experience delivering custom software solutions across 25+ industries.`,
  },
  {
    question: 'What technologies does Kodion Softwares work with?',
    answer: 'Our team specializes in React, Next.js, Node.js, Python, Flutter, React Native, TensorFlow, AWS, Google Cloud, and many other modern technologies.',
  },
];

// Breadcrumb is emitted by Breadcrumbs.tsx. FAQPage is built inside AboutContent
// via buildFAQPage(aboutPageFAQs) — see app/lib/schema.ts.