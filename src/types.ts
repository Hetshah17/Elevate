export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  industry: string;
  summary: string;
  metric: string;
  metricLabel: string;
  impact: string;
  tags: string[];
  visual: 'infra' | 'pipeline' | 'commerce';
  imageUrl: string;
  imageAlt: string;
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
  projectType: string;
  message: string;
  newsletter: boolean;
}
