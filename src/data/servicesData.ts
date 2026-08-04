export interface SubService {
  name: string;
  items: string[];
  description?: string;
}

export interface ServiceGroup {
  id: string;
  title: string;
  icon: string;
  description: string;
  subservices: SubService[];
}

export interface IntegrationItem {
  name: string;
  category: 'llm' | 'communication' | 'payment' | 'crm' | 'collaboration' | 'automation';
  description: string;
  icon: string;
}

export interface DataAnalyticsItem {
  name: string;
  description: string;
  icon: string;
  details: string[];
}

export const AI_SERVICES: ServiceGroup[] = [
  {
    id: 'ai-strategy-consulting',
    title: 'AI Strategy & Consulting',
    icon: 'forum',
    description: 'We assess, design, and roadmap your transition to an AI-first operating model, ensuring technical viability and clear business returns.',
    subservices: [
      {
        name: 'AI Readiness Assessment',
        items: ['Infrastructure audit', 'Data pipeline validation', 'Security & compliance review', 'Operational bottleneck mapping']
      },
      {
        name: 'AI Transformation Roadmap',
        items: ['Phase-by-phase implementation plan', 'ROI analysis & projections', 'Resource & talent planning', 'Technology stack selection']
      },
      {
        name: 'AI Use Case Discovery',
        items: ['Opportunity workshop', 'Feasibility mapping', 'Value vs. complexity matrix', 'User impact analysis']
      },
      {
        name: 'Proof of Concept (PoC)',
        items: ['Rapid prototype development', 'Key metric tracking', 'Core architecture validation', 'Stakeholder alignment demos']
      },
      {
        name: 'AI Solution Architecture',
        items: ['Scalable deployment diagrams', 'Integration topologies', 'Model selection & benchmarking', 'Security boundary design']
      }
    ]
  },
  {
    id: 'ai-agent-development',
    title: 'AI Agent Development',
    icon: 'smart_toy',
    description: 'Custom autonomous agents capable of analyzing data, executing workflows, and self-correcting to achieve complex operational goals.',
    subservices: [
      {
        name: 'Custom AI Agents',
        items: ['Single-purpose task solvers', 'Human-in-the-loop triggers', 'Long-term memory integration', 'Tool-calling API bindings']
      },
      {
        name: 'Multi-Agent Systems',
        items: ['Collaborative agent networks', 'Supervisor-worker topologies', 'State-sharing protocols', 'Conflict resolution layers']
      },
      {
        name: 'Autonomous Task Automation',
        items: ['End-to-end background processes', 'Scheduler-driven execution', 'Error recovery & retry loops', 'Audit logging & output verification']
      },
      {
        name: 'AI Research Assistants',
        items: ['Deep web scraping & synthesis', 'Competitor tracking engines', 'Literature & document review', 'Automated report compilation']
      },
      {
        name: 'Personal Productivity Agents',
        items: ['Calendar & email scheduling', 'Daily digest creation', 'Context-aware drafting', 'Action item extraction']
      },
      {
        name: 'Enterprise AI Agents',
        items: ['Cross-department process solvers', 'ERP & internal tool controllers', 'Secure role-based execution', 'Volume-ready job queues']
      }
    ]
  },
  {
    id: 'ai-chatbot-development',
    title: 'AI Chatbot Development',
    icon: 'chat',
    description: 'Natural language interfaces that go beyond generic responses, utilizing your enterprise knowledge base to guide sales and support.',
    subservices: [
      {
        name: 'Customer Support Chatbots',
        items: ['24/7 automated ticket resolution', 'CRM sync & history lookup', 'Seamless human handoff', 'Sentiment-based routing']
      },
      {
        name: 'Sales Chatbots',
        items: ['Interactive lead qualification', 'Product recommendation engines', 'Demo booking integrations', 'Instant price calculator bots']
      },
      {
        name: 'WhatsApp AI Chatbots',
        items: ['Official API configuration', 'Media/document exchange support', 'Location-based responses', 'Session-state retention']
      },
      {
        name: 'Website AI Assistants',
        items: ['Interactive page navigation guides', 'Product walkthrough bots', 'Dynamic FAQ answering', 'Embedded inline help desk']
      },
      {
        name: 'Internal Knowledge Assistants',
        items: ['Slack/Teams chat interfaces', 'HR & policy search engines', 'IT troubleshooting bots', 'Developer onboarding assistants']
      },
      {
        name: 'FAQ Automation',
        items: ['Dynamic FAQ generation', 'Multi-lingual response support', 'Instant search index sync', 'Unanswered query routing']
      }
    ]
  },
  {
    id: 'voice-ai-solutions',
    title: 'Voice AI Solutions',
    icon: 'record_voice_over',
    description: 'Human-like conversational voice bots that handle incoming reception, customer service, or outbound calls with ultra-low latency.',
    subservices: [
      {
        name: 'AI Voice Agents & Receptionists',
        items: ['Natural greeting & call routing', 'Hours & basic information response', 'Live transfer handling', 'Message transcription']
      },
      {
        name: 'Outbound Calling Automation',
        items: ['Automated follow-ups', 'Consent-based lead vetting', 'Appointment confirmation', 'Survey & feedback collection']
      },
      {
        name: 'Appointment Booking Agents',
        items: ['Real-time calendar lookup', 'Slot reservation & holding', 'Rescheduling conversational flows', 'SMS reminder dispatch']
      },
      {
        name: 'Customer Support Voice Bots',
        items: ['Voice-guided self-service', 'Account lookup by phone number', 'Secure identity validation', 'Common issue troubleshooting']
      },
      {
        name: 'IVR Automation & Analytics',
        items: ['Conversational IVR directories', 'Drop-off point analysis', 'Speech-to-text path analysis', 'Call duration & quality monitoring']
      },
      {
        name: 'Call Analytics & Transcription',
        items: ['High-accuracy transcription', 'Sentiment & topic classification', 'Compliance keyword alerts', 'CRM conversation logging']
      }
    ]
  },
  {
    id: 'generative-ai-dev',
    title: 'Generative AI Development',
    icon: 'auto_awesome',
    description: 'Bespoke applications leveraging Large Language Models (LLMs) and diffusion models to generate content, code, or images.',
    subservices: [
      {
        name: 'GPT-Based Applications',
        items: ['Bespoke SaaS wrappers', 'Text rewriting & style transfer', 'Structured JSON extraction', 'Prompt engineering templates']
      },
      {
        name: 'Custom LLM Solutions',
        items: ['Fine-tuning & training pipelines', 'Domain-specific model optimization', 'Local/private model deployment', 'Quantization for hardware']
      },
      {
        name: 'AI Content Generation',
        items: ['Multi-channel copy creation', 'SEO blog outline & drafting', 'Social media caption engines', 'Content variant generators']
      },
      {
        name: 'AI Email & Proposal Writing',
        items: ['Hyper-personalized outbound drafts', 'RFP response compilers', 'Customer reply recommendations', 'Tone matching engines']
      },
      {
        name: 'AI Image Generation Integration',
        items: ['Custom design generation', 'Product placement synthesis', 'Creative marketing asset generation', 'Style consistent icon generation']
      },
      {
        name: 'AI Document Summarization',
        items: ['Executive summary generation', 'Multi-document compilation', 'Key takeaway extraction', 'Legal boilerplate summaries']
      }
    ]
  },
  {
    id: 'rag-systems',
    title: 'RAG (Retrieval-Augmented Generation)',
    icon: 'find_in_page',
    description: 'Connect models to your private files securely, enabling context-rich question answering without model retraining.',
    subservices: [
      {
        name: 'Enterprise Knowledge Base Chatbots',
        items: ['Multi-source vector index', 'Role-based access permissions', 'Document source citation link', 'Chunking strategy tuning']
      },
      {
        name: 'PDF & Document Chat',
        items: ['Drag-and-drop parsing', 'Scanned PDF OCR integration', 'Table & chart data extraction', 'In-browser quote highlights']
      },
      {
        name: 'Internal Search Assistants',
        items: ['Semantic corporate wiki search', 'Cross-repository source indexing', 'Auto-complete query helper', 'Related document suggestions']
      },
      {
        name: 'AI Documentation Assistants',
        items: ['API documentation chat', 'Code repository code search', 'Developer reference compiler', 'Auto-updating code doc links']
      },
      {
        name: 'Semantic Search Systems',
        items: ['Vector database configuration', 'Embedding model selection', 'Hybrid search (lexical + semantic)', 'Re-ranking algorithm setup']
      }
    ]
  },
  {
    id: 'ai-automation-workflows',
    title: 'AI Automation & Workflows',
    icon: 'bolt',
    description: 'End-to-end business process orchestration that combines LLM reasoning with classic integration triggers.',
    subservices: [
      {
        name: 'Workflow & Process Automation',
        items: ['Cross-app data flows', 'Conditional branching steps', 'Manual approval gates', 'System event listening']
      },
      {
        name: 'AI-Powered CRM Automation',
        items: ['Lead classification & routing', 'Next-action suggestion cards', 'Auto-filled interaction notes', 'Customer lifecycle updating']
      },
      {
        name: 'Lead Qualification Automation',
        items: ['Data scraping from lead domains', 'Persona & fit evaluation', 'Dynamic score updates', 'Initial outreach draft generation']
      },
      {
        name: 'HR & Finance Automation',
        items: ['Onboarding document checkers', 'Expense receipt categorization', 'Invoice matching logic', 'Resume parsing queues']
      },
      {
        name: 'Email & Ticket Routing',
        items: ['Inbound email intent classification', 'Auto-replies for simple issues', 'Priority score escalation', 'Smart assignee recommendations']
      },
      {
        name: 'Data Processing Automation',
        items: ['Bulk sheet normalization', 'Data enrichment pipelines', 'Anomalous record flagging', 'Scheduled cloud sync jobs']
      }
    ]
  },
  {
    id: 'document-ai',
    icon: 'text_snippet',
    title: 'Document AI',
    description: 'Transform dark document data into actionable, structured database entries with high-precision extractors.',
    subservices: [
      {
        name: 'OCR Solutions',
        items: ['Handwriting recognition', 'Rotated & blurry text cleanup', 'Multi-lingual text capture', 'Layout-preserving extraction']
      },
      {
        name: 'Invoice Processing',
        items: ['Line-item table extraction', 'Vendor name/tax ID matching', 'Total sum validation check', 'ERP system auto-upload']
      },
      {
        name: 'Resume & CV Parsing',
        items: ['Experience extraction', 'Skills & contact classification', 'Candidate scoring weights', 'ATS system serialization']
      },
      {
        name: 'Contract Analysis',
        items: ['Liability clause identification', 'Key date & milestone extraction', 'Governing law lookup', 'Deviating terms alerting']
      },
      {
        name: 'Document Classification',
        items: ['Document type sorting', 'Confidentiality tag labelling', 'Multi-page document splitting', 'Metadata extraction tagging']
      }
    ]
  },
  {
    id: 'computer-vision',
    icon: 'visibility',
    title: 'Computer Vision',
    description: 'Extract rich information from images, video feeds, and spatial environments to power automated decisions.',
    subservices: [
      {
        name: 'Image Recognition & Classification',
        items: ['Product photo tagging', 'Scene & context understanding', 'Logo & trademark detection', 'Damaged goods classification']
      },
      {
        name: 'Object Detection & Tracking',
        items: ['Inventory counting systems', 'Pedestrian & vehicle tracking', 'Spatial boundary alerts', 'Bounding box coordinates API']
      },
      {
        name: 'Face & Security Analytics',
        items: ['Identity verification (KYC)', 'Facial emotion mapping', 'Attendance tracking logging', 'Authorized zone validation']
      },
      {
        name: 'Quality Inspection',
        items: ['Defect detection in assembly lines', 'Dimensional measurement checks', 'Label alignment checking', 'Real-time video error alerts']
      },
      {
        name: 'Video Analytics',
        items: ['Security feed anomaly detection', 'Store foot-traffic analysis', 'Heatmap generation', 'Event trigger generation']
      }
    ]
  },
  {
    id: 'machine-learning-solutions',
    icon: 'query_stats',
    title: 'Machine Learning Solutions',
    description: 'Core ML algorithms built and trained specifically on your data to identify trends, recommend items, and predict outcomes.',
    subservices: [
      {
        name: 'Predictive Analytics',
        items: ['Churn risk indicators', 'Customer lifetime value modeling', 'Dynamic pricing models', 'Risk assessment frameworks']
      },
      {
        name: 'Recommendation Systems',
        items: ['Collaborative filtering engines', 'Content-based suggestions', 'Session-based recommendation', 'Upsell/cross-sell triggers']
      },
      {
        name: 'Fraud Detection',
        items: ['Anomalous transaction tagging', 'Account takeover prevention', 'Identity theft indicators', 'Real-time alert queues']
      },
      {
        name: 'Forecasting Models',
        items: ['Inventory demand predictions', 'Financial revenue projections', 'Energy usage estimates', 'Seasonality adjustment curves']
      },
      {
        name: 'Classification Models',
        items: ['Multi-class tag predictions', 'Risk tier categorization', 'Topic classification tags', 'Clinical/domain scoring models']
      }
    ]
  }
];

export const SOFTWARE_SERVICES: ServiceGroup[] = [
  {
    id: 'custom-software-dev',
    title: 'Custom Software Development',
    icon: 'developer_mode',
    description: 'End-to-end design and coding of custom tools tailored specifically to solve your unique business challenges.',
    subservices: [
      {
        name: 'Enterprise Software',
        items: ['Multi-department workflows', 'Role-based access systems', 'Audit logs & security', 'Legacy database integrations']
      },
      {
        name: 'Business Applications',
        items: ['Internal process tools', 'Asset management trackers', 'Collaborative workspaces', 'Reporting dashboards']
      },
      {
        name: 'SaaS Products',
        items: ['Multi-tenant databases', 'Subscription billing systems', 'Client portal dashboards', 'Public API documentation']
      },
      {
        name: 'CRM Development',
        items: ['Custom pipeline trackers', 'Sales history dashboards', 'Call & email log systems', 'Task assignment triggers']
      },
      {
        name: 'ERP Development',
        items: ['Inventory tracking modules', 'Order processing logs', 'Supply chain integrations', 'Unified corporate ledger']
      },
      {
        name: 'Admin Dashboards',
        items: ['System health metrics', 'User management grids', 'Content management portals', 'Activity stream reports']
      }
    ]
  },
  {
    id: 'web-development',
    title: 'Web Development',
    icon: 'web',
    description: 'Modern, high-performance web applications built for speed, SEO, and flawless mobile experiences.',
    subservices: [
      {
        name: 'Corporate Websites',
        items: ['Editorial-grade interfaces', 'Ultra-fast loading times', 'Modern CMS integrations', 'SEO content foundations']
      },
      {
        name: 'Business Portals',
        items: ['Secure partner portals', 'Document upload hubs', 'Self-service support', 'Interactive calculators']
      },
      {
        name: 'AI-Powered Websites',
        items: ['Dynamic user personalization', 'Interactive chat widgets', 'Smart search inputs', 'Custom asset generation']
      },
      {
        name: 'Customer Portals',
        items: ['Subscription manager panels', 'Usage tracking stats', 'Support ticket systems', 'Invoicing & payment archives']
      },
      {
        name: 'Progressive Web Apps (PWAs)',
        items: ['Offline usage support', 'Homescreen install prompts', 'Background data sync', 'Push notifications integration']
      }
    ]
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    icon: 'phone_iphone',
    description: 'Native and cross-platform mobile apps combining rich animations with absolute hardware performance.',
    subservices: [
      {
        name: 'iOS Apps',
        items: ['Swift & SwiftUI native dev', 'App Store publication', 'Apple health & sensor sync', 'Push notification pipelines']
      },
      {
        name: 'Android Apps',
        items: ['Kotlin native development', 'Google Play optimization', 'Background service runtime', 'Material Design components']
      },
      {
        name: 'Cross-Platform Apps',
        items: ['React Native frameworks', 'Flutter development tools', 'Unified single codebase', 'Platform-specific UI adjustments']
      },
      {
        name: 'AI Mobile Apps',
        items: ['On-device model processing', 'Voice-to-text input widgets', 'Camera view analysis', 'Local embedding searches']
      }
    ]
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    icon: 'dns',
    description: 'Secure, resilient, and highly-scalable server architectures to power heavy business workloads.',
    subservices: [
      {
        name: 'REST APIs',
        items: ['Standardized endpoint routes', 'Request validation schemas', 'Rate-limiting & security', 'Interactive OpenAPI docs']
      },
      {
        name: 'GraphQL APIs',
        items: ['Unified query endpoint', 'Strict TypeScript schema', 'Federated schema stitching', 'Optimized resolver caching']
      },
      {
        name: 'Microservices',
        items: ['Decoupled service design', 'Message broker events (Kafka/RabbitMQ)', 'Independent deploy pipelines', 'Service mesh connectivity']
      },
      {
        name: 'Authentication Systems',
        items: ['Single Sign-On (SSO)', 'OAuth2 / OpenID Connect', 'Multi-factor auth (MFA)', 'JSON Web Token (JWT) handling']
      },
      {
        name: 'Database Design',
        items: ['Relational schema design (PostgreSQL)', 'NoSQL configuration (MongoDB/Redis)', 'Query index optimization', 'Read-replica synchronization']
      }
    ]
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    icon: 'code',
    description: 'Pixel-perfect UI translation featuring micro-interactions, responsive styling, and fast interactivity.',
    subservices: [
      {
        name: 'React Applications',
        items: ['Clean state management', 'Modular component architecture', 'Virtual DOM optimizations', 'Custom hook utility libraries']
      },
      {
        name: 'Next.js Development',
        items: ['Server-Side Rendering (SSR)', 'Incremental Static Regeneration', 'App Router optimizations', 'Server actions implementation']
      },
      {
        name: 'Responsive UI/UX',
        items: ['Mobile-first design styling', 'CSS variables design system', 'A11y/WCAG compliance standards', 'Smooth scroll & transitions']
      }
    ]
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Solutions & DevOps',
    icon: 'cloud_done',
    description: 'Modern hosting, container orchestration, and CI/CD pipelines to guarantee high availability and fast iterations.',
    subservices: [
      {
        name: 'AWS, Azure & Google Cloud',
        items: ['IAM security policies', 'Virtual private clouds (VPCs)', 'Relational database services', 'Serverless execution setups']
      },
      {
        name: 'DevOps & CI/CD Pipelines',
        items: ['GitHub Actions scripting', 'Docker container building', 'Kubernetes cluster configs', 'Infrastructure as Code (Terraform)']
      },
      {
        name: 'Monitoring & Logging',
        items: ['Centralized logs (ELK/Datadog)', 'Real-time alert integrations', 'APM latency tracking', 'Infrastructure health checks']
      }
    ]
  }
];

export const INTEGRATIONS: IntegrationItem[] = [
  {
    name: 'OpenAI',
    category: 'llm',
    description: 'GPT-4o/o1 custom agents, fine-tuning, embeddings, and real-time assistants API implementation.',
    icon: 'psychology'
  },
  {
    name: 'Anthropic Claude',
    category: 'llm',
    description: 'Claude 3.5 Sonnet integrations for advanced logical reasoning, document analysis, and coding agents.',
    icon: 'brain'
  },
  {
    name: 'Google Gemini',
    category: 'llm',
    description: 'Gemini 1.5 Pro integrations featuring ultra-long 2M+ context window analysis and multimodal capabilities.',
    icon: 'auto_awesome'
  },
  {
    name: 'Microsoft Azure OpenAI',
    category: 'llm',
    description: 'Enterprise-grade GPT model deployment inside secure, isolated virtual private networks with strict compliance.',
    icon: 'cloud'
  },
  {
    name: 'Twilio',
    category: 'communication',
    description: 'Programmable SMS pipelines, automated voice IVRs, and custom SIP trunks to route calls to AI voice agents.',
    icon: 'call'
  },
  {
    name: 'WhatsApp Business API',
    category: 'communication',
    description: 'Official verified business account setup for automated customer chat notifications, customer support bots, and marketing catalog lists.',
    icon: 'chat'
  },
  {
    name: 'Stripe Payment',
    category: 'payment',
    description: 'Subscription billing checkout, customer billing portals, recurring revenue metrics, and secure payment processing.',
    icon: 'credit_card'
  },
  {
    name: 'HubSpot CRM',
    category: 'crm',
    description: 'Real-time sync of lead contacts, sales deals pipeline, and automatic logging of chatbot conversations into HubSpot timeline notes.',
    icon: 'group'
  },
  {
    name: 'Salesforce',
    category: 'crm',
    description: 'Apex triggers, flows integrations, custom object syncing, and AI-assisted data enrichment for sales pipelines.',
    icon: 'cloud_queue'
  },
  {
    name: 'Slack',
    category: 'collaboration',
    description: 'Custom Slack apps, alert notifications, message listener pipelines, and conversational commands for internal automation.',
    icon: 'hub'
  },
  {
    name: 'Microsoft Teams',
    category: 'collaboration',
    description: 'Bots for corporate Teams channels, single-sign-on integration, tab applications, and automated workspace setup.',
    icon: 'groups'
  },
  {
    name: 'Google Workspace',
    category: 'collaboration',
    description: 'Gmail automation, Google Calendar real-time booking, Google Drive document parsing, and automatic Sheets updates.',
    icon: 'folder_open'
  },
  {
    name: 'Zapier',
    category: 'automation',
    description: 'Quick triggers connecting over 6,000+ public apps to your custom workflows without custom backend builds.',
    icon: 'bolt'
  },
  {
    name: 'Make (Integromat)',
    category: 'automation',
    description: 'Advanced visual multi-branch scenarios, JSON data parsers, and custom webhook listener channels.',
    icon: 'alt_route'
  }
];

export const DATA_ANALYTICS: DataAnalyticsItem[] = [
  {
    name: 'Business Intelligence Dashboards',
    description: 'Design and deployment of executive dashboards delivering clear, high-level business KPIs and trends.',
    icon: 'dashboard',
    details: ['Executive scorecards', 'Department dashboards', 'Metric definition models', 'Access permission tiers']
  },
  {
    name: 'Power BI & Tableau Integration',
    description: 'Creating custom data models and visual sheets inside industry-standard BI reporting environments.',
    icon: 'analytics',
    details: ['DAX query optimization', 'Incremental scheduled updates', 'Custom visual extensions', 'Embedded dashboard tokens']
  },
  {
    name: 'Data Warehousing',
    description: 'Aggregating all your operational data sources into a single, clean database repository optimized for analytics.',
    icon: 'storage',
    details: ['Snowflake / BigQuery setups', 'Schema design (star/snowflake)', 'Columnar database tuning', 'Data retention rules']
  },
  {
    name: 'ETL Pipelines',
    description: 'Extracting, transforming, and loading raw data from production databases, APIs, and logs into analysis tables.',
    icon: 'filter_list',
    details: ['dbt models for clean data', 'Airflow pipeline schedulers', 'Data validation checks', 'Error detection alerts']
  },
  {
    name: 'Data Visualization',
    description: 'Transforming complex datasets into clear, interactive charts, graphs, and maps inside custom web interfaces.',
    icon: 'bubble_chart',
    details: ['D3.js / Recharts components', 'Real-time charts', 'Geospatial mapping overlays', 'Interactive filter panels']
  },
  {
    name: 'Real-Time Analytics',
    description: 'Processing high-frequency event logs and stream records to deliver instant dashboard updates.',
    icon: 'bolt',
    details: ['Kafka event streams', 'Clickhouse/TimescaleDB tuning', 'Websockets server push', 'Real-time alert rules']
  }
];
