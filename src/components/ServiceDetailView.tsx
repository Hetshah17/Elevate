import React, { useMemo, useEffect, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useReducedMotion
} from 'motion/react';
import {
  AI_SERVICES,
  SOFTWARE_SERVICES,
  INTEGRATIONS,
  DATA_ANALYTICS,
  ServiceGroup
} from '../data/servicesData';
import { ContactSection } from './ContactSection';
import { ServiceHeroVisual } from './ServiceHeroVisual';
import { HeroAmbient } from './HeroAmbient';


interface ServiceDetailViewProps {
  serviceId: string;
  onBackToHome: () => void;
  onBackToServices: () => void;
  onSelectServiceForContact: (serviceName: string) => void;
}

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({
  serviceId,
  onBackToHome,
  onBackToServices,
  onSelectServiceForContact
}) => {
  // Sync page view scroll
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [serviceId]);

  // Find matching service data
  const serviceData = useMemo(() => {
    // 1. Check AI Services
    const aiMatch = AI_SERVICES.find((s) => s.id === serviceId);
    if (aiMatch) return { type: 'ai' as const, data: aiMatch };

    // 2. Check Software Services
    const swMatch = SOFTWARE_SERVICES.find((s) => s.id === serviceId);
    if (swMatch) return { type: 'software' as const, data: swMatch };

    // 3. Check Special cases: Integrations
    if (serviceId === 'integrations') {
      const integrationsGroup: ServiceGroup = {
        id: 'integrations',
        title: 'AI Integrations',
        icon: 'hub',
        description: 'Configure and design third-party integrations connecting your systems directly with LLMs and productivity APIs.',
        subservices: INTEGRATIONS.map((item) => ({
          name: item.name,
          items: [item.description],
          description: item.category
        }))
      };
      return { type: 'integrations' as const, data: integrationsGroup };
    }

    // 4. Check Special cases: Analytics
    if (serviceId === 'data-analytics' || serviceId === 'analytics') {
      const analyticsGroup: ServiceGroup = {
        id: 'analytics',
        title: 'Data & Analytics',
        icon: 'query_stats',
        description: 'Design and deployment of executive dashboards, warehousing setups, and real-time stream pipelines.',
        subservices: DATA_ANALYTICS.map((item) => ({
          name: item.name,
          items: item.details,
          description: item.description
        }))
      };
      return { type: 'analytics' as const, data: analyticsGroup };
    }

    return null;
  }, [serviceId]);

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    contactElem?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!serviceData) {
    return (
      <div className="mx-auto max-w-[1440px] px-margin-mobile py-24 text-center lg:px-margin-desktop">
        <span className="material-symbols-outlined text-[48px] text-error mb-4">error</span>
        <h2 className="text-headline-md text-on-surface mb-4">Service Not Found</h2>
        <p className="text-body-md text-on-surface-variant mb-8">
          The requested service page does not exist or has been moved.
        </p>
        <button onClick={onBackToServices} className="btn-navy rounded-lg cursor-pointer">
          Return to Services Catalog
        </button>
      </div>
    );
  }

  const { title, description, icon, subservices } = serviceData.data;

  // Render descriptive paragraphs tailored to specific service categories
  const introParagraph = useMemo(() => {
    if (serviceId.includes('consulting') || serviceId.includes('strategy')) {
      return `As a trusted AI consulting studio, we specialize in next-gen consulting services to integrate machine learning, predictive analytics, NLP, and intelligent automation into your business. Our AI consultancy and services optimize workflows, enhance decision-making, and drive data-driven transformation for scalable growth.`;
    }
    if (serviceId.includes('agent') || serviceId.includes('automation')) {
      return `As a leading automation team, we build custom autonomous agents and cognitive workflows that handle complex operations, schedule background processes, and orchestrate tools with minimal supervision. Our agent solutions eliminate operational friction and scale productivity.`;
    }
    if (serviceId.includes('chatbot') || serviceId.includes('voice')) {
      return `We design conversational frontends, natural language support chatbots, and conversational voice receptionists that handle queries with human-like latency. Elevate customer response speeds and sales pipelines with custom, context-aware bots.`;
    }
    if (serviceId.includes('software') || serviceId.includes('web') || serviceId.includes('mobile')) {
      return `We design and code resilient custom software systems, SaaS architectures, corporate platforms, and mobile apps built to last. Our engineers build with pixel-perfect attention, robust type-safe code, and horizontally-scalable clouds.`;
    }
    return `We build next-generation ${title.toLowerCase()} systems to integrate automation, custom engineering, and predictive insight directly into your workflows. Our architectures optimize performance, enhance team velocity, and compound organizational growth.`;
  }, [serviceId, title]);

  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(40);
  const smoothX = useSpring(mouseX, { stiffness: 35, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 35, damping: 22 });
  const spotlight = useMotionTemplate`radial-gradient(700px circle at ${smoothX}% ${smoothY}%, rgba(11,156,74,0.06), transparent 50%)`;

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <div className="bg-surface text-on-surface">
      {/* Dynamic Landing Hero */}
      <section
        ref={sectionRef}
        onMouseMove={onMouseMove}
        className="hero-section relative isolate overflow-hidden py-16 sm:py-24 bg-surface-container-lowest border-b border-outline/10"
      >
        <HeroAmbient />
        <motion.div
          className="pointer-events-none absolute inset-0 z-0"
          style={reduceMotion ? undefined : { background: spotlight }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
          {/* Breadcrumb Navigation */}
          <div className="mb-8 flex flex-wrap gap-2 text-caption text-on-surface-variant/70">
            <button onClick={onBackToHome} className="hover:text-primary transition-colors cursor-pointer">
              Home
            </button>
            <span>/</span>
            <button onClick={onBackToServices} className="hover:text-primary transition-colors cursor-pointer">
              Services
            </button>
            <span>/</span>
            <span className="text-primary font-medium">{title}</span>
          </div>

          {/* Two column layout to showcase graphics on the right (matching request) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="col-span-12 lg:col-span-7">
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">{icon}</span>
                Elevate Capabilities
              </p>
              <h1 className="hero-display text-on-surface mb-6 leading-tight">
                {title} Services for Scalable and Secure Business Growth
              </h1>
              <p className="text-body-lg text-on-surface-variant mb-9 leading-relaxed max-w-3xl">
                {introParagraph}
              </p>
              <button
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-white py-3.5 px-7 text-[14px] font-semibold hover:bg-primary-container shadow-md hover:scale-102 transition-all duration-300 cursor-pointer"
              >
                Book a FREE Consultation
                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
              </button>
            </div>

            {/* Right Graphics Column */}
            <div className="col-span-12 lg:col-span-5">
              <ServiceHeroVisual serviceId={serviceId} serviceType={serviceData.type} />
            </div>

          </div>
        </div>
      </section>

      {/* Solutions / Subservices Grid Showcase */}
      <section className="py-16 bg-surface-container-low border-y border-outline/10">
        <div className="mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
          <div className="mb-12 max-w-xl">
            <h2 className="text-headline-md font-semibold text-on-surface mb-3">
              AI-Powered Solutions Driven by Trust, Scale, and Measurable Outcomes
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Every system is configured with modular structures, strict type checks, and isolated environments to ensure security and scalability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subservices.map((sub, idx) => (
              <div
                key={idx}
                className="group bg-surface border border-outline/10 p-6 rounded-2xl hover:border-primary/20 hover:bg-surface-container-lowest hover:shadow-md transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-[16px] font-semibold text-on-surface group-hover:text-primary transition-colors flex items-center gap-1.5 mb-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {sub.name}
                  </h3>
                  {sub.description && (
                    <p className="text-[12px] text-outline mb-4 leading-normal">
                      Category: {sub.description}
                    </p>
                  )}
                  <p className="text-[13px] text-on-surface-variant leading-relaxed">
                    {sub.items[0]}
                  </p>
                </div>

                {sub.items.length > 1 && (
                  <div className="mt-5 pt-4 border-t border-outline/5">
                    <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-outline/70 block mb-2">Scope Details:</span>
                    <ul className="space-y-1.5">
                      {sub.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="text-[11.5px] text-on-surface-variant flex items-center gap-1.5">
                          <span className="text-primary text-[12px] font-bold">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Methodology Benefits section */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
          <div className="mb-14 text-center">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary/80">Methodology</span>
            <h2 className="section-display text-on-surface mt-2">Why Partner with Elevate Info</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-outline/10 p-7 rounded-2xl bg-surface-container-lowest">
              <span className="material-symbols-outlined text-[32px] text-primary mb-4">architecture</span>
              <h3 className="text-[16px] font-semibold text-on-surface mb-2">Architectural Rigor</h3>
              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                We design modular, decoupled frameworks that eliminate technical debt. Every connection is documented, typed, and built for horizontally-scalable environments.
              </p>
            </div>
            <div className="border border-outline/10 p-7 rounded-2xl bg-surface-container-lowest">
              <span className="material-symbols-outlined text-[32px] text-primary mb-4">speed</span>
              <h3 className="text-[16px] font-semibold text-on-surface mb-2">Performance-First Approach</h3>
              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                Latency is an aesthetic choice. We optimize data fetches, asset rendering, and LLM routes to guarantee loading speeds and smooth visual transitions.
              </p>
            </div>
            <div className="border border-outline/10 p-7 rounded-2xl bg-surface-container-lowest">
              <span className="material-symbols-outlined text-[32px] text-primary mb-4">shield</span>
              <h3 className="text-[16px] font-semibold text-on-surface mb-2">Enterprise-Grade Security</h3>
              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                We set up isolated sandbox clusters, enforce role-based tokens (SSO/IAM), and comply with SOC2 principles, protecting your IP and private customer records.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Lead-generation Form Section */}
      <div id="contact-wrapper">
        <ContactSection initialService={title} />
      </div>
    </div>
  );
};
