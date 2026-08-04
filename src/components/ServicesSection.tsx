import React from 'react';
import { SERVICES_DATA } from '../data/agencyData';

interface ServicesSectionProps {
  onSelectServiceForContact?: (title: string) => void;
  onViewAllServices?: (category: 'all' | 'ai' | 'software' | 'integrations' | 'analytics') => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForContact,
  onViewAllServices,
}) => {
  return (
    <section
      id="services"
      className="border-y border-outline/10 bg-surface-container-low py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
        <div className="mb-16 flex flex-col items-end justify-between gap-8 lg:flex-row">
          <div className="max-w-xl">
            <h2 className="section-display mb-4 text-on-surface">Core Capabilities</h2>
            <p className="text-body-md text-on-surface-variant">
              We specialize in translating complex business logic into high-performance digital
              infrastructure. Our approach is defined by architectural rigor and aesthetic
              restraint.
            </p>
          </div>
          <span className="mb-2 font-label-caps text-on-surface-variant opacity-50">
            01 / Services
          </span>
        </div>

        <div className="grid grid-cols-1 border-l border-t border-outline/10 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              className="group border-b border-r border-outline/10 p-8 transition-colors duration-500 hover:bg-surface"
            >
              <span
                className="material-symbols-outlined mb-6 text-[32px] text-primary"
                aria-hidden="true"
              >
                {service.iconName}
              </span>
              <h3 className="mb-4 text-[20px] font-medium tracking-[0.02em] text-on-surface">
                {service.title}
              </h3>
              <p className="mb-8 text-caption text-on-surface-variant">{service.description}</p>
              <button
                type="button"
                onClick={() => {
                  const categoryMap: Record<string, 'all' | 'ai' | 'software' | 'integrations' | 'analytics'> = {
                    'ai-automation': 'ai',
                    'saas-development': 'software',
                    'end-to-end-delivery': 'software',
                    'website-systems': 'software',
                  };
                  onViewAllServices?.(categoryMap[service.id] || 'all');
                }}
                className="flex items-center gap-1 font-label-caps text-[10px] uppercase tracking-widest text-outline transition-colors group-hover:text-primary cursor-pointer"
              >
                View Details
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  arrow_outward
                </span>
              </button>
            </article>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <button
            onClick={() => onViewAllServices?.('all')}
            className="hero-btn-secondary flex items-center gap-2 cursor-pointer hover:scale-102"
          >
            Explore Full Services Catalog
            <span className="material-symbols-outlined text-[18px]">apps</span>
          </button>
        </div>
      </div>
    </section>
  );
};
/*
 * --- Previous premium redesign (commented for A/B comparison) ---
 *
 * Features: "What We Build" title, glass cards, featured AI Automation card,
 * custom SVG icons, Framer Motion stagger, Explore Service CTAs.
 * Restore from git history or ask to re-enable if preferred.
 */

