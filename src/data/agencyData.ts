import { ServiceItem, TeamMember } from '../types';
import { PORTFOLIO_PROJECTS } from './portfolioData';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ai-automation',
    title: 'AI Automation',
    category: 'Data Intelligence',
    description:
      'Custom LLM integrations and workflow automation designed to eliminate operational friction.',
    iconName: 'psychology',
  },
  {
    id: 'saas-development',
    title: 'SaaS Development',
    category: 'Infrastructure',
    description:
      'Cloud-native software architectures built for infinite horizontal scalability and resilience.',
    iconName: 'layers',
  },
  {
    id: 'end-to-end-delivery',
    title: 'End-to-End Delivery',
    category: 'Engineering',
    description:
      'Comprehensive lifecycle management from initial discovery through production deployment.',
    iconName: 'precision_manufacturing',
  },
  {
    id: 'website-systems',
    title: 'Website Systems',
    category: 'Interface Design',
    description:
      'Editorial-grade digital experiences that prioritize performance, typography, and accessibility.',
    iconName: 'grid_view',
  },
];

/** Featured projects shown on the homepage work section */
export const PROJECTS_DATA = PORTFOLIO_PROJECTS.slice(0, 3);

export const PROCESS_STEPS = [
  {
    id: 'discovery',
    number: '01',
    title: 'Discovery',
    description:
      "Deep immersion into your technical debt, business goals, and user requirements. We identify the 'why' before the 'how'.",
    progress: 'partial' as const,
  },
  {
    id: 'architecture',
    number: '02',
    title: 'Architecture',
    description:
      'Drafting the structural blueprint. We prioritize modularity and clean separation of concerns for future-proof growth.',
    progress: 'half' as const,
  },
  {
    id: 'execution',
    number: '03',
    title: 'Execution',
    description:
      'Precision-led development sprints. Constant testing, iterative refinement, and obsession with the final 1% of polish.',
    progress: 'full' as const,
  },
];

export const STATS_DATA = [
  {
    id: 'velocity',
    label: 'Velocity',
    value: '40%',
    description: 'Reduction in time-to-market compared to traditional agency cycles.',
  },
  {
    id: 'precision',
    label: 'Precision',
    value: '99.9%',
    description: 'Uptime and performance standards we design for in production.',
  },
  {
    id: 'scale',
    label: 'Scale',
    value: '10×',
    description: 'Capacity increase engineered into platforms we rebuild.',
  },
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: 'het-shah',
    name: 'Het Shah',
    role: 'Full-Stack Developer & Systems Designer',
    quote:
      '"5+ years designing and implementing scalable systems, from architecture and APIs through reliable full-stack delivery."',
    imageUrl: '/Het_professional.png',
  },
  {
    id: 'heli',
    name: 'Heli Shah',
    role: 'AI Architect',
    quote:
      '"6+ years designing and shipping AI systems, from model orchestration and RAG pipelines to production-ready agent workflows."',
    imageUrl: '/Heli_image.png',
  },
  {
    id: 'marcus-chen',
    name: 'Prince Thakkar',
    role: 'AI Systems & Solutions Designer',
    quote:
      '"6+ years building practical AI solutions, translating complex requirements into reliable systems that perform in real-world use."',
    imageUrl: '/Marcus_Chen.png',
  },
];

export const PROJECT_TYPES = [
  'AI / Automation Integration',
  'SaaS Product Development',
  'Digital Interface System',
  'Full Technical Audit',
];

export const LOGO_URL = '/ElevateInfo-logo2.png';
