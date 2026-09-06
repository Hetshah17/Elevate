import type { ProjectItem } from '../types';

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'voicera',
    title: 'Voicera – AI Voice Agent Platform',
    category: 'Voice Automation',
    portfolioCategory: 'voice-automation',
    industry: 'Telephony & SaaS',
    summary:
      'An AI-powered platform for automated inbound and outbound voice calls with campaign management, real-time conversations, and deep analytics.',
    metric: '6+',
    metricLabel: 'industries served',
    impact: 'End-to-end voice automation for sales, support, and appointment booking',
    tags: ['React', 'Python', 'FastAPI', 'VAPI'],
    visual: 'voice',
    imageUrl: '/voicera-cover.png',
    imageAlt: 'Voicera AI Voice Agent Platform',
    overview:
      'Voicera is an AI-powered platform for automated inbound and outbound voice calls using VAPI and Large Language Models. It enables businesses to run calling campaigns, manage bulk contacts via Excel/CSV uploads, and conduct real-time natural language conversations with customizable prompts and multilingual voices, supporting appointment booking, lead qualification, and customer support automation.',
    services: [
      'AI voice agent development and VAPI integration',
      'Inbound and outbound call campaign management',
      'Bulk contact management with Excel/CSV import',
      'Knowledge base integration for contextual responses',
      'REST API and webhook development for workflow automation',
      'Call analytics dashboard with transcripts and recordings',
    ],
    technologies: [
      'React.js',
      'Python',
      'FastAPI',
      'Flask',
      'VAPI',
      'REST APIs',
      'Webhooks',
    ],
    challenges: [
      {
        title: 'Real-time AI voice conversations at scale',
        description:
          'Voice calls demand sub-second latency for natural dialogue while LLM inference and tool calls add processing overhead.',
      },
      {
        title: 'Campaign and contact orchestration',
        description:
          'Businesses needed to upload thousands of contacts, schedule outbound campaigns, and track outcomes per call without manual intervention.',
      },
      {
        title: 'Multi-industry workflow customization',
        description:
          'Sales, healthcare, recruitment, and real estate each required distinct conversation flows, prompts, and business logic integrations.',
      },
    ],
    results: [
      'Delivered a production platform supporting automated calling workflows across sales, customer support, healthcare, recruitment, real estate, and education.',
      'Enabled real-time natural language voice interactions with customizable prompts and multilingual voice support.',
      'Built comprehensive analytics with call logs, transcripts, recordings, and performance dashboards.',
      'Integrated REST APIs and webhooks for seamless workflow automation with third-party business systems.',
    ],
  },
  {
    id: 'loan-document-management',
    title: 'Loan Document Management Framework',
    category: 'AI Document Processing',
    portfolioCategory: 'ai-ml',
    industry: 'Finance & Banking',
    summary:
      'An agentic AI document processing pipeline that classifies and extracts structured details from 200k to 700k loan and mortgage documents in 2-3 weeks.',
    metric: '2-3 wks',
    metricLabel: 'processing window',
    impact: 'Agentic loan document classification and structured extraction at scale with detailed performance reports',
    tags: ['Python', 'FastAPI', 'Document AI', 'OCR', 'LangGraph'],
    visual: 'pipeline',
    imageUrl: '/loan-docs-cover.png',
    imageAlt: 'Loan Document Management Framework',
    overview:
      'The Agentic Loan Document Classification and Extraction Framework is designed to automate the processing of massive volumes of mortgage and loan papers (ranging from 200k to 700k documents within a 2-3 week window). By leveraging an AI document processing pipeline, the system identifies boundaries of different categories nested within a single document, splits the files accordingly, extracts specified fields with high precision, and stores them in structured databases.',
    services: [
      'Category boundary identification within composite loan documents',
      'Automatic document splitting based on category boundaries',
      'Structured and free-flow data extraction using domain-specific schemas',
      'Database ingestion and detailed classification/extraction reporting',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'LangGraph',
      'LlamaIndex',
      'Tesseract / Cloud OCR',
      'PostgreSQL',
      'Apache Kafka',
    ],
    challenges: [
      {
        title: 'Processing high volumes under tight deadlines',
        description:
          'Ingesting and analyzing 200k to 700k complex mortgage files in a 2-3 week timeframe required highly parallelized pipelines and robust queue management.',
      },
      {
        title: 'Composite document splitting',
        description:
          'Loan applications often come as single PDF packages containing multiple document types (e.g., tax returns, bank statements, IDs). The system had to identify boundary pages to split them cleanly.',
      },
      {
        title: 'Flexible and schema-adhering extraction',
        description:
          'Extracting key data points required support for both structured extraction (matching specific fields per category) and free-flow unstructured queries.',
      },
    ],
    results: [
      'Developed and deployed an agentic AI document processing pipeline to handle 200k–700k documents within 2-3 weeks.',
      'Implemented page-boundary detection to group, combine, and split composite loan and mortgage documents.',
      'Integrated a dual extraction module (structured schema-based fields and free-flow extraction) matching financial compliance standards.',
      'Engineered database persistence and generated detailed, time-indexed classification/extraction audit reports.',
    ],
  },
  {
    id: 'investor360-chat',
    title: 'Investor360 Chat Application',
    category: 'Orchestrated AI Agents',
    portfolioCategory: 'ai-ml',
    industry: 'Investment & Wealth Management',
    summary:
      'An intelligent chat platform utilizing 8 domain-specialized agents connected by a query orchestrator to answer investor allocation, fund details, and profiling queries.',
    metric: '8',
    metricLabel: 'specialized agents',
    impact: 'Unified investor profiling and domain-specific routing with context-aware fallback handling',
    tags: ['React', 'Node.js', 'LangChain', 'Python', 'Orchestrator'],
    visual: 'commerce',
    imageUrl: '/investor360-cover.png',
    imageAlt: 'Investor360 Chat Application',
    overview:
      'The Investor360 Chat Application is built to deliver comprehensive insights across various investor domains. We developed eight domain-specialized AI agents covering allocation gaps, fund details, investor profiling, and more. A centralized orchestrator evaluates incoming queries, sets up data pipelines, and routes queries to the correct domain agent, providing smart fallback responses for incomplete queries or unavailable data.',
    services: [
      'Multi-agent architecture design and development',
      'Centralized orchestrator routing and query evaluation',
      'Real-time data pipeline setup for agent-specific knowledge bases',
      'Conversational flow design for investor profiling and allocation gap analysis',
    ],
    technologies: [
      'React',
      'Python',
      'LangChain',
      'FastAPI',
      'Vector Databases (Pinecone)',
      'SQL Databases',
      'WebSockets',
    ],
    challenges: [
      {
        title: 'Routing complex query intents',
        description:
          'Investors ask questions covering multiple domains (allocation gaps, profiling, fund metrics). The orchestrator had to accurately map and route the query to the correct domain agent.',
      },
      {
        title: 'Real-time data synchronization',
        description:
          'Connecting multiple domain agents to dynamic fund databases and profile registries required building real-time data pipelines on top of the available storage.',
      },
      {
        title: 'Handling missing or incomplete data',
        description:
          'When queries were ambiguous or request details that were not in the database, the agent had to gracefully request clarification rather than hallucinate.',
      },
    ],
    results: [
      'Developed 8 domain-specialized agents (allocation gap, fund details, investor profiling, etc.) connected to live data pipelines.',
      'Built an intelligent query evaluation and routing orchestrator to direct users to the appropriate agent.',
      'Set up automated pipelines that ingest and update the underlying investment data sources in real time.',
      'Implemented fallback conversational policies that reply with relevant and clarifying prompts when data is unavailable or queries are incomplete.',
    ],
  },
  {
    id: 'multimodal-rag-system',
    title: 'Multi-Modal Question-Answering System',
    category: 'Retrieval-Augmented Generation',
    portfolioCategory: 'ai-ml',
    industry: 'Enterprise AI',
    summary:
      'An advanced multi-modal RAG system that processes text, image, and audio inputs to deliver accurate, context-aware answers across channels.',
    metric: '+18%',
    metricLabel: 'answer accuracy',
    impact: 'Unified voice, web, and WhatsApp assistant with real-time admin monitoring',
    tags: ['Python', 'FastAPI', 'React', 'Azure', 'OpenAI'],
    visual: 'pipeline',
    imageUrl: '/multimodal-qa-cover.png',
    imageAlt: 'Multi-Modal RAG System',
    overview:
      'We developed an advanced multi-modal Retrieval-Augmented Generation system to enhance question-answering capabilities using text, image, and audio inputs. The platform combines transformer-based NLP models with image captioning pipelines to handle diverse input formats, and integrates a voice assistant with a dynamic knowledge base supporting both textual and spoken queries, similar to ChatGPT and Vapi-style experiences.',
    services: [
      'Multi-modal AI pipeline design and implementation',
      'Voice assistant integration with STT/TTS capabilities',
      'Custom admin panel for conversation monitoring and analytics',
      'WhatsApp and web chat channel integration',
      'Knowledge base architecture and contextual augmentation',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'ReactJS',
      'Hugging Face Transformers',
      'OpenAI API',
      'Azure Cognitive Services (Vision, Speech, Language)',
      'ElevenLabs',
      'MongoDB',
      'Twilio (WhatsApp)',
      'WebSockets',
    ],
    challenges: [
      {
        title: 'Handling diverse input formats',
        description:
          'Users submitted questions as text, images, and voice recordings, each requiring different preprocessing and model routing before retrieval.',
      },
      {
        title: 'Enabling natural voice interaction',
        description:
          'The system needed low-latency speech-to-text and text-to-speech with multilingual support while maintaining conversational context across turns.',
      },
      {
        title: 'Cross-channel conversation management',
        description:
          'Web, WhatsApp, and voice sessions had to be monitored centrally with real-time logs and analytics for operations teams.',
      },
    ],
    results: [
      'Achieved an 18% improvement in answer accuracy through multi-modal input integration and contextual augmentation.',
      'Deployed a voice assistant integrated with a dynamic knowledge base supporting both textual and spoken queries.',
      'Built a custom admin panel to monitor web and WhatsApp conversations, manage voice interactions, and view usage analytics in real time.',
      'Successfully integrated Azure Vision, Language, and Speech services alongside OpenAI GPT models for production-grade responses.',
    ],
  },
  {
    id: 'soc-ai-mcp',
    title: 'SOC AI MCP Framework',
    category: 'Agentic Security',
    portfolioCategory: 'enterprise-security',
    industry: 'Cybersecurity',
    summary:
      'An agentic AI framework integrating SIEM/SOAR platforms with modular MCP servers for phishing detection, alert enrichment, and remediation.',
    metric: '45%',
    metricLabel: 'faster integrations',
    impact: 'Centralized security tooling with guardrails against prompt-injection misuse',
    tags: ['FastAPI', 'LangGraph', 'MCP', 'Python'],
    visual: 'security',
    imageUrl: '/soc-ai-mcp-framework-cover.png',
    imageAlt: 'SOC AI MCP Framework',
    overview:
      'We designed and shipped an agentic AI framework that integrates SIEM/SOAR platforms using FastAPI, LangGraph, and the Model Context Protocol (MCP). The system provides modular MCP servers for phishing detection, alert enrichment, and automated remediation, with guardrails including schema-validated arguments, allow-lists, and human-in-the-loop approval to reduce prompt-injection-driven tool misuse.',
    services: [
      'Agentic AI framework architecture and development',
      'MCP server design for security tooling integration',
      'SIEM/SOAR platform connectivity and orchestration',
      'Guardrail implementation for safe tool execution',
      'Phishing detection and alert enrichment pipelines',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'LangGraph',
      'Model Context Protocol (MCP)',
      'SIEM/SOAR Integrations',
    ],
    challenges: [
      {
        title: 'Safe autonomous tool execution in security contexts',
        description:
          'Security automation requires strict controls: agents must not execute destructive actions without validation and human approval.',
      },
      {
        title: 'Fragmented security tooling landscape',
        description:
          'Each SIEM/SOAR integration was built from scratch, causing duplicated effort and inconsistent interfaces across teams.',
      },
      {
        title: 'Prompt injection and tool misuse risks',
        description:
          'LLM-driven agents connecting to live security systems needed robust guardrails against adversarial prompt manipulation.',
      },
    ],
    results: [
      'Centralizing common security tools cut new-integration build time by 45%.',
      'Built modular MCP servers for phishing detection, alert enrichment, and remediation workflows.',
      'Implemented schema-validated arguments, allow-lists, and human-in-the-loop approval for safe autonomous operations.',
      'Delivered a reusable agentic framework that scales across multiple SIEM/SOAR platform integrations.',
    ],
  },
  {
    id: 'nl-to-dashboard',
    title: 'NL-to-Dashboard Agent',
    category: 'Natural Language Analytics',
    portfolioCategory: 'data-analytics',
    industry: 'Business Intelligence',
    summary:
      'A 5-stage LangGraph pipeline that converts natural-language requirements into live Tableau dashboards on Snowflake data.',
    metric: '4 hrs',
    metricLabel: 'turnaround time',
    impact: 'Replaced a 15–20 day manual multi-team build process with self-service automation',
    tags: ['LangGraph', 'Snowflake', 'Tableau', 'Python'],
    visual: 'analytics',
    imageUrl: '/nl-to-dashboard-agent-cover.png',
    imageAlt: 'NL-to-Dashboard Agent',
    overview:
      'We built a 5-stage LangGraph pipeline (Intent Extraction, Panel Planner, SQL Generator, SQL Validator, and Publisher) that converts natural-language requirements into live Tableau dashboards on Snowflake data. The system includes a validator layer to block DDL/DML and enforce read-only, cost-bounded queries, plus a schema-aware template layer for auto-assembling dashboards via the Tableau REST API.',
    services: [
      'Natural language to SQL pipeline development',
      'LangGraph multi-stage agent orchestration',
      'Tableau dashboard auto-assembly via REST API',
      'SQL validation and cost-bounding layer',
      'Snowflake data warehouse integration',
    ],
    technologies: [
      'Python',
      'LangGraph',
      'Snowflake',
      'Tableau REST API',
      'SQL',
    ],
    challenges: [
      {
        title: 'Lengthy manual dashboard creation process',
        description:
          'Building a single executive dashboard required 15–20 days of coordination across data, analytics, and visualization teams.',
      },
      {
        title: 'Unsafe SQL generation risks',
        description:
          'LLM-generated SQL could accidentally execute DDL/DML operations or run expensive queries against production warehouses.',
      },
      {
        title: 'Dashboard layout and panel planning complexity',
        description:
          'Translating vague natural-language requests into structured, visually coherent dashboard layouts required intelligent panel planning.',
      },
    ],
    results: [
      'Replaced a manual 15–20 day multi-team build process with a self-service pipeline that cuts turnaround to under 4 hours.',
      'Implemented a validator layer blocking DDL/DML and enforcing read-only, cost-bounded queries.',
      'Built a schema-aware template layer for auto-assembling dashboards via the Tableau REST API.',
      'Maintained an offline evaluation set of 40 requests to continuously validate pipeline accuracy.',
    ],
  },
  {
    id: 'devsecops-maturity',
    title: 'DevSecOps Maturity Platform',
    category: 'Security Engineering',
    portfolioCategory: 'enterprise-security',
    industry: 'DevSecOps',
    summary:
      'A FastAPI service that ingests CI/CD pipeline metadata and calculates security-maturity scores with AI-powered tooling recommendations.',
    metric: '40%',
    metricLabel: 'adoption improvement',
    impact: 'Consistent security tooling adoption across 12 engineering teams',
    tags: ['FastAPI', 'LangChain', 'Python', 'CI/CD'],
    visual: 'security',
    imageUrl: '/devsecops-maturity-platform-cover.png',
    imageAlt: 'DevSecOps Maturity Platform',
    overview:
      'We built a FastAPI service that ingests CI/CD pipeline metadata and calculates security-maturity scores for engineering teams. Using LangChain to parse tool-configuration inputs, the platform recommends Snyk tooling changes and tracks adoption consistency, helping organizations standardize DevSecOps practices across distributed teams.',
    services: [
      'CI/CD metadata ingestion and parsing',
      'Security maturity scoring engine',
      'AI-powered tooling recommendation system',
      'Team adoption tracking and reporting dashboard',
      'Snyk integration and configuration analysis',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'LangChain',
      'Snyk',
      'CI/CD Pipeline Integrations',
    ],
    challenges: [
      {
        title: 'Inconsistent security tooling across teams',
        description:
          'Twelve engineering teams used different security tools and configurations, making organization-wide maturity assessment difficult.',
      },
      {
        title: 'Manual CI/CD configuration review',
        description:
          'Reviewing pipeline configurations for security gaps was time-consuming and required deep expertise in each team\'s setup.',
      },
      {
        title: 'Actionable recommendations at scale',
        description:
          'Raw maturity scores were not enough. Teams needed specific, prioritized recommendations for tooling and configuration changes.',
      },
    ],
    results: [
      'Improved security tooling adoption consistency across 12 teams by 40%.',
      'Automated CI/CD pipeline metadata ingestion and security-maturity score calculation.',
      'Delivered AI-powered Snyk tooling recommendations using LangChain for configuration parsing.',
      'Provided a centralized platform for tracking DevSecOps maturity progress over time.',
    ],
  },
  {
    id: 'ai-legal-notice',
    title: 'AI Legal Notice Generator',
    category: 'Legal Document Automation',
    portfolioCategory: 'ai-ml',
    industry: 'Legal Tech',
    summary:
      'An agent-based system that automates legal notice generation with statute retrieval, clause drafting, and compliance review.',
    metric: '65%',
    metricLabel: 'faster turnaround',
    impact: 'Indexed 500+ Bare Acts with traceable source clause logging',
    tags: ['LangGraph', 'LlamaIndex', 'Pinecone', 'Pydantic'],
    visual: 'legal',
    imageUrl: '/ai-legal-notice-generator-cover.png',
    imageAlt: 'AI Legal Notice Generator',
    overview:
      'We built a sophisticated agent-based system to automate legal notice generation using LangGraph for state machine architecture and LlamaIndex for RAG implementation. The system indexes 500+ Bare Acts and legal templates in Pinecone, with specialized agents for Intake, Statute-Retrieval, Clause-Drafting, and Compliance-Review, including conditional routing to flag notices requiring manual legal oversight.',
    services: [
      'Multi-agent legal document automation pipeline',
      'Legal corpus indexing and vector search (RAG)',
      'Jurisdiction-specific formatting and validation',
      'Compliance review and manual oversight routing',
      'Source clause traceability and audit logging',
    ],
    technologies: [
      'Python',
      'LangGraph',
      'LlamaIndex',
      'Pinecone',
      'Pydantic',
      'Recursive Chunking Strategies',
    ],
    challenges: [
      {
        title: 'Legal accuracy and jurisdiction compliance',
        description:
          'Generated notices must reference correct statutes and follow jurisdiction-specific formatting. Errors carry significant legal risk.',
      },
      {
        title: 'Large legal corpus retrieval precision',
        description:
          'Searching across 500+ Bare Acts and templates required high retrieval precision to surface the most relevant clauses.',
      },
      {
        title: 'Knowing when human review is required',
        description:
          'Certain notice types and edge cases must be flagged for manual legal oversight rather than fully automated generation.',
      },
    ],
    results: [
      'Cut document turnaround time by 65% compared to manual drafting.',
      'Indexed a database of 500+ Bare Acts and legal templates with recursive chunking strategies.',
      'Verified retrieval precision against a hand-labeled set of 100 queries.',
      'Implemented traceability through source clause logging and conditional routing for manual legal oversight.',
    ],
  },
  {
    id: 'social-commerce-support',
    title: 'AI Customer Support for Social Commerce',
    category: 'Conversational AI',
    portfolioCategory: 'ai-ml',
    industry: 'Social Commerce',
    summary:
      'A multi-channel conversational AI agent handling customer inquiries across WhatsApp, Instagram, and Facebook Messenger with fine-tuned intent classification.',
    metric: '3',
    metricLabel: 'channels unified',
    impact: 'Real-time multi-turn conversations with intelligent Claude API escalation',
    tags: ['Llama 3', 'LangGraph', 'Meta API', 'Redis'],
    visual: 'commerce',
    imageUrl: '/ai-customer-support-social-commerce-cover.png',
    imageAlt: 'AI Customer Support for Social Commerce',
    overview:
      'We developed a conversational AI agent designed to handle customer inquiries across WhatsApp, Instagram, and Facebook Messenger for social commerce businesses. The system includes a semantic search pipeline matching customer intent to creator reels and posts, a fine-tuned Llama 3 8B model for intent classification and reply drafting, and an intelligent escalation mechanism routing high-stakes queries to the Claude API.',
    services: [
      'Multi-channel chatbot development (WhatsApp, Instagram, Messenger)',
      'LLM fine-tuning for domain-specific intent classification',
      'Semantic search pipeline for product and content matching',
      'Intelligent escalation to Claude API for high-stakes queries',
      'Session management with low-latency Redis caching',
    ],
    technologies: [
      'Llama 3 8B',
      'Claude API',
      'QLoRA (4-bit NF4 via bitsandbytes)',
      'Hugging Face PEFT + TRL',
      'Meta Graph API',
      'WhatsApp Business API',
      'LangGraph',
      'Firebase',
      'Redis',
    ],
    challenges: [
      {
        title: 'Multi-platform message orchestration',
        description:
          'WhatsApp, Instagram, and Facebook Messenger each have distinct APIs, message formats, and rate limits requiring unified handling.',
      },
      {
        title: 'Domain-specific intent accuracy',
        description:
          'Generic LLMs struggled with social commerce-specific queries about products, orders, and creator content, requiring fine-tuning.',
      },
      {
        title: 'High-stakes query handling',
        description:
          'Refund disputes, order issues, and ambiguous requests needed reliable escalation to a more capable model without disrupting the user experience.',
      },
    ],
    results: [
      'Enabled real-time, multi-turn conversations at scale across three social commerce channels.',
      'Fine-tuned Llama 3 8B on historical support transcripts and FAQs for accurate intent classification.',
      'Built a semantic search pipeline matching customer intent to creator reels and posts.',
      'Implemented intelligent escalation sending ambiguous or high-stakes queries to the Claude API.',
    ],
  },
  {
    id: 'universal-automation',
    title: 'Universal Automation Platform',
    category: 'Automation Control Plane',
    portfolioCategory: 'ai-ml',
    industry: 'Job Application Automation',
    summary:
      'A local control plane that unifies two existing job-application automation workers (LinkedIn with Python/Selenium and Wellfound with Node.js/Playwright) under one React operator UI without rewriting either CLI.',
    metric: '2',
    metricLabel: 'automation workers',
    impact: 'Unified local operator experience for start/stop control while preserving independent worker CLIs',
    tags: ['React', 'FastAPI', 'Selenium', 'Playwright', 'TypeScript'],
    visual: 'infra',
    imageUrl: '/universal_automation.png',
    imageAlt: 'Universal Automation Platform',
    overview:
      'Universal Automation Platform is a local control plane for two independently runnable job-application workers: a LinkedIn worker (Python, Selenium) for application automation and HR scraping, and a Wellfound worker (Node.js, Playwright) for Wellfound application automation. The existing workers are not rewritten. A FastAPI control API starts and stops their CLIs as subprocesses, reads their existing files, and exposes a unified interface. A React + TypeScript operator UI communicates only with that control API, never directly with the workers, so operators can supervise both systems from one dashboard while each CLI remains runnable on its own.',
    services: [
      'FastAPI control API for process lifecycle (start, stop, single active automation process)',
      'React + TypeScript operator UI with Vite proxy to the control API',
      'LinkedIn apply and HR scrape supervision via existing Python/Selenium CLIs',
      'Wellfound login, dry-run, and live apply control via existing Node.js/Playwright CLI',
      'Subprocess supervision and configuration adapters over unchanged worker codebases',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Vite',
      'Selenium',
      'Node.js',
      'Playwright',
      'Subprocess / process management',
      'Chrome automation',
      'REST APIs',
    ],
    challenges: [
      {
        title: 'Unifying two systems without rewriting either',
        description:
          'LinkedIn and Wellfound automation each had their own CLI, runtime, configuration, and execution flow. The goal was a single local control layer that supervises both without tightly coupling to or rewriting worker implementations.',
      },
      {
        title: 'Preserving independent CLI execution',
        description:
          'Both workers needed to remain independently executable from the command line (including LinkedIn apply/HR scrape and Wellfound login, dry-run, and live modes) while also being launchable as subprocesses from the control API.',
      },
      {
        title: 'One browser-based automation process at a time',
        description:
          'Both workers launch real Chrome sessions. The control plane enforces that only one automation process (LinkedIn Apply, LinkedIn HR Scraper, or Wellfound) runs at a time to avoid conflicting browser automation.',
      },
    ],
    results: [
      'Delivered a unified local operator UI for controlling two independent job-application automation workers.',
      'Introduced a FastAPI control API that spawns existing worker CLIs as subprocesses and reads their existing files.',
      'Kept LinkedIn and Wellfound workers unchanged and independently runnable from the command line.',
      'Enforced a single active automation process at the control plane because both workers drive real Chrome sessions.',
    ],
  },
];

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'All Projects', icon: 'apps' },
  { id: 'ai-ml', label: 'AI & Machine Learning', icon: 'psychology' },
  { id: 'voice-automation', label: 'Voice & Automation', icon: 'mic' },
  { id: 'enterprise-security', label: 'Enterprise & Security', icon: 'shield' },
  { id: 'data-analytics', label: 'Data & Analytics', icon: 'query_stats' },
] as const;

export type PortfolioFilterCategory = (typeof PORTFOLIO_CATEGORIES)[number]['id'];

export function getProjectById(id: string): ProjectItem | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.id === id);
}

export const PROJECT_IDS = PORTFOLIO_PROJECTS.map((p) => p.id);
