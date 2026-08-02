import { ServiceItem, ProjectItem, TeamMember } from '../types';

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

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'nexus-core-cloud',
    title: 'Nexus Core Cloud',
    category: 'Enterprise Infrastructure',
    industry: 'Fintech',
    summary:
      'A brittle monolith became a multi-region platform. We cut over with zero downtime, then tuned for cost.',
    metric: '99.99%',
    metricLabel: 'uptime',
    impact: '40% lower infrastructure cost',
    tags: ['AWS', 'Kubernetes', 'Terraform', 'Go'],
    visual: 'infra',
    imageAlt: 'Nexus Core Cloud',
    imageUrl: '',
  },
  {
    id: 'alphastream-ai',
    title: 'AlphaStream AI',
    category: 'LLM Operations',
    industry: 'SaaS',
    summary:
      'An ops layer for routing, evaluation, and guardrails, so multi-agent workflows hold up in production.',
    metric: '3.2×',
    metricLabel: 'faster cycles',
    impact: 'Reliable agent orchestration at scale',
    tags: ['LangGraph', 'FastAPI', 'React', 'Redis'],
    visual: 'pipeline',
    imageAlt: 'AlphaStream AI',
    imageUrl: '',
  },
  {
    id: 'luxeflow',
    title: 'LuxeFlow',
    category: 'Commerce Platform',
    industry: 'Retail',
    summary:
      'A performance-first commerce experience with personalization and checkout that stay fast under load.',
    metric: '+28%',
    metricLabel: 'conversion',
    impact: '1.1s Largest Contentful Paint',
    tags: ['Next.js', 'Node', 'PostgreSQL', 'CDN'],
    visual: 'commerce',
    imageAlt: 'LuxeFlow',
    imageUrl: '',
  },
];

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
    id: 'julian-sterling',
    name: 'Julian Sterling',
    role: 'Founder & Design Lead',
    quote: '"Rigorous modularity is the only defense against entropy in large-scale systems."',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/AP1WRLsw7H2ejBtLLdH5ElrPXejuWTBcvXlLLydJY0c5_DjnH1hsZVGl4F8IBJYjiEUBgQ41eFxpToQNishZRzh4TYzryJqPW2mQqersvDKKl3U0hKvihrJoNFvf3Rva-29Np6PASxapK-XbgJEhPlU0TPki5GdEx4Egs23sMX3Z1Q8tXpq--JWkt94giFI9_HMYQ4b_4ffo1D3YDxFrQN8LT89k24VEPKrQujJ_yF05DgQCeNq_31oBGag1X9A',
  },
  {
    id: 'elena-vance',
    name: 'Elena Vance',
    role: 'Director of Engineering',
    quote: '"Performance is an aesthetic choice. We don\'t compromise on latency."',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/AP1WRLsbVhRcNXWk7LwCfwH22lXHO85p3w1N0h1TeQDoO6NozqYnIgI-m9SfRx11ZGbVK4lHic6iswK4swSR3P7_NplNbMQvFZ-6kqTKZDciHCjED-ezAIcqAfQj3fKAQTN4Zt3BSKuJUqdmbIXGRUKGHkt3ceLf4n7SGLwKsEibIxAQ-d5tUaj9ulZd5Q35N-oALsNzL17pko_LXHtJgSPezHfnmfyDX5wskbh2bH1SF0vN4u_i1UxB4aQdkzA',
  },
  {
    id: 'marcus-chen',
    name: 'Marcus Chen',
    role: 'Systems Specialist',
    quote: '"Architecture is about what you leave out as much as what you put in."',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWz9mpvHUpg5nvlR9q4aSWSxVGTW0P7MZyYZ409LtRk2Aqp-qTMvRJ5b9Dt_I_X1-MN91wEBQyF2AoZ8ahw3_DOyuCyt6OykakUKSxapsyrpp72LddcFd-nnNx_nqr6LF5Myuo6zmkvKckIougrsyzgWfND6byV2yJorBobg5sVQi3XtQUUA_g9k8kBWq89XfKq0P90VFci4-ZbwwmPbgnrGwqKk17noUnreMHLWR93WXJqdmFOUOq',
  },
  {
    id: 'sarah-jenkins',
    name: 'Sarah Jenkins',
    role: 'UX Infrastructure Lead',
    quote: '"Digital interfaces should feel as permanent and reliable as physical stone."',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCd7UAiqThFNR3Qg0JRslpwJeActdmO2vLTbTQJwohqmIJ_xRoJxD5TTJ9dZfoTthfuvBpZsbEgkDA2DbmTclak0yxnkLdAVEoGziElzrGAetOS-ySv0X0KFLYbs1eienv8Zuf3iyqhNKLa3UXzF7FcB36FrJmSjW7PlLEDmrB5IsbJKkViV8385pjj9AtyXlUKfFpzJYaJVGTD9sWbR5tpvwySpBWdJnAQ_tDIWYO5r6BFBudEr3WW',
  },
  {
    id: 'david-roh',
    name: 'David Roh',
    role: 'AI Integration Strategist',
    quote: '"Automation should amplify human intent, not obscure it."',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBDwUTPagqkOm9hs1A2a52NbVDnS14ONR3r3vBDNqr3Mc5U9x9MZulA-yNQ2XsYoVYgbWDdWDQ0YKBu4mXh1OWcxGExn-lTaHyX1dTKHlCZDdMki9oUQ32XzHM0r6lUkLviVyUQpX12pflkOo0eLrKBK46vbL-htm6k-0snEFnMi4ZEK8o94sSABLNqRgolT-9peY89scavEu7YCYrz8dvw29gwq3LWcQW9mAhV36-Uh5mZ-jCeGFOj',
  },
];

export const PROJECT_TYPES = [
  'AI / Automation Integration',
  'SaaS Product Development',
  'Digital Interface System',
  'Full Technical Audit',
];

export const LOGO_URL = '/ElevateInfo-logo2.png';
