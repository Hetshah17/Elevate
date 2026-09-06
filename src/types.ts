export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
}

export type ProjectCategory = 'ai-ml' | 'voice-automation' | 'enterprise-security' | 'data-analytics';
export type ProjectVisual = 'infra' | 'pipeline' | 'commerce' | 'voice' | 'security' | 'legal' | 'analytics';

export interface ProjectChallenge {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  portfolioCategory: ProjectCategory;
  industry: string;
  summary: string;
  metric: string;
  metricLabel: string;
  impact: string;
  tags: string[];
  visual: ProjectVisual;
  imageUrl: string;
  imageAlt: string;
  overview: string;
  services: string[];
  technologies: string[];
  challenges: ProjectChallenge[];
  results: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  quote: string;
  imageUrl: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  newsletter: boolean;
}
