import {
  Code2, Smartphone, Cloud, Palette, ShieldCheck, TrendingUp,
  Database, Settings, Bot
} from 'lucide-react';

export const company = {
  name: 'NovaMind SMC',
  tagline: 'Engineering Digital Products That Scale',
  phone: '+92 300 0000000',
  email: 'info@novamindsmc.com',
  address: 'Lahore, Pakistan',
};

export const services = [
  {
    icon: Code2,
    title: 'Web Application Development',
    desc: 'Scalable web platforms built on React, Next.js and Node.js — engineered for speed, security and long-term maintainability.',
    points: ['Custom SaaS platforms', 'Progressive web apps', 'API-first architecture'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Native and cross-platform apps for iOS and Android that feel fast, look sharp and ship on schedule.',
    points: ['React Native & Flutter', 'App Store deployment', 'Offline-first design'],
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    desc: 'Cloud migration, CI/CD pipelines and infrastructure automation on AWS, Azure and Google Cloud.',
    points: ['Kubernetes & Docker', 'Automated deployments', 'Cost optimisation'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'Research-led interface design that turns complex workflows into products people actually enjoy using.',
    points: ['Design systems', 'Interactive prototypes', 'Usability testing'],
  },
  {
    icon: Bot,
    title: 'AI & Data Solutions',
    desc: 'Machine learning models, intelligent automation and analytics dashboards that turn raw data into decisions.',
    points: ['Predictive analytics', 'Process automation', 'Custom AI integrations'],
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    desc: 'SEO, paid media and content strategy that puts your product in front of the people who will pay for it.',
    points: ['Technical SEO', 'Performance campaigns', 'Conversion optimisation'],
  },
  {
    icon: Database,
    title: 'Enterprise Software',
    desc: 'ERP, CRM and internal tooling tailored to how your business actually operates — not the other way around.',
    points: ['Workflow automation', 'Third-party integrations', 'Legacy modernisation'],
  },
  {
    icon: ShieldCheck,
    title: 'QA & Security Testing',
    desc: 'Manual and automated testing plus vulnerability assessment before your users find the bugs first.',
    points: ['Automated test suites', 'Penetration testing', 'Compliance audits'],
  },
  {
    icon: Settings,
    title: 'Support & Maintenance',
    desc: 'Ongoing monitoring, updates and performance tuning so your product keeps running while you keep growing.',
    points: ['24/7 monitoring', 'SLA-backed response', 'Version upgrades'],
  },
];

export const stats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '40+', label: 'Expert Engineers' },
  { value: '12+', label: 'Countries Served' },
  { value: '98%', label: 'Client Retention' },
];

export const process = [
  { step: '01', title: 'Discover', desc: 'We map your goals, users and constraints before a single line of code is written.' },
  { step: '02', title: 'Design', desc: 'Wireframes, prototypes and a design system your team signs off on.' },
  { step: '03', title: 'Develop', desc: 'Agile sprints with weekly demos — you see progress, not promises.' },
  { step: '04', title: 'Deploy', desc: 'Automated release pipelines, monitoring and post-launch support.' },
];

export const values = [
  { title: 'Transparency', desc: 'Weekly demos, shared boards and honest timelines. No surprises at invoice time.' },
  { title: 'Engineering Quality', desc: 'Peer-reviewed code, automated tests and documentation as a default, not an add-on.' },
  { title: 'Partnership', desc: 'We think like stakeholders, not vendors — pushing back when a feature will not serve you.' },
];

export const technologies = [
  'React', 'Next.js', 'Node.js', 'Python', 'Laravel', '.NET',
  'React Native', 'Flutter', 'AWS', 'Azure', 'PostgreSQL', 'MongoDB',
];

export const testimonials = [
  {
    quote: 'They rebuilt our platform in four months and cut page load times by more than half. Communication was consistently clear.',
    name: 'Operations Director',
    role: 'Logistics Client, UAE',
  },
  {
    quote: 'The team understood our compliance requirements from day one. Delivery was on time and the handover documentation was excellent.',
    name: 'Product Manager',
    role: 'Fintech Client, UK',
  },
];
