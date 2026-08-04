import React, { useState, useMemo, useEffect } from 'react';
import {
  AI_SERVICES,
  SOFTWARE_SERVICES,
  INTEGRATIONS,
  DATA_ANALYTICS,
  ServiceGroup,
  IntegrationItem,
  DataAnalyticsItem
} from '../data/servicesData';
import { HeroAmbient } from './HeroAmbient';

interface ServicesPageProps {
  initialCategory?: 'all' | 'ai' | 'software' | 'integrations' | 'analytics';
  initialSearchQuery?: string;
  onSelectServiceForContact: (serviceName: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialCategory = 'all',
  initialSearchQuery = '',
  onSelectServiceForContact
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'ai' | 'software' | 'integrations' | 'analytics'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync initialCategory when it changes from the parent component
  useEffect(() => {
    setActiveTab(initialCategory);
  }, [initialCategory]);

  // Sync initialSearchQuery when it changes from the parent component
  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  // Monitor scroll for back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tab: 'all' | 'ai' | 'software' | 'integrations' | 'analytics') => {
    setActiveTab(tab);
    // Don't clear search query, but filter within the context
  };

  // Filtering Logic
  const filteredAiServices = useMemo(() => {
    if (!searchQuery) return AI_SERVICES;
    const query = searchQuery.toLowerCase();
    return AI_SERVICES.filter((group) => {
      const matchTitle = group.title.toLowerCase().includes(query);
      const matchDesc = group.description.toLowerCase().includes(query);
      const matchSub = group.subservices.some(
        (sub) =>
          sub.name.toLowerCase().includes(query) ||
          sub.items.some((item) => item.toLowerCase().includes(query))
      );
      return matchTitle || matchDesc || matchSub;
    });
  }, [searchQuery]);

  const filteredSoftwareServices = useMemo(() => {
    if (!searchQuery) return SOFTWARE_SERVICES;
    const query = searchQuery.toLowerCase();
    return SOFTWARE_SERVICES.filter((group) => {
      const matchTitle = group.title.toLowerCase().includes(query);
      const matchDesc = group.description.toLowerCase().includes(query);
      const matchSub = group.subservices.some(
        (sub) =>
          sub.name.toLowerCase().includes(query) ||
          sub.items.some((item) => item.toLowerCase().includes(query))
      );
      return matchTitle || matchDesc || matchSub;
    });
  }, [searchQuery]);

  const filteredIntegrations = useMemo(() => {
    if (!searchQuery) return INTEGRATIONS;
    const query = searchQuery.toLowerCase();
    return INTEGRATIONS.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const filteredDataAnalytics = useMemo(() => {
    if (!searchQuery) return DATA_ANALYTICS;
    const query = searchQuery.toLowerCase();
    return DATA_ANALYTICS.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.details.some((detail) => detail.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const hasResults =
    (activeTab === 'all' && (filteredAiServices.length > 0 || filteredSoftwareServices.length > 0 || filteredIntegrations.length > 0 || filteredDataAnalytics.length > 0)) ||
    (activeTab === 'ai' && filteredAiServices.length > 0) ||
    (activeTab === 'software' && filteredSoftwareServices.length > 0) ||
    (activeTab === 'integrations' && filteredIntegrations.length > 0) ||
    (activeTab === 'analytics' && filteredDataAnalytics.length > 0);

  return (
    <section className="relative min-h-[70vh] bg-surface pb-24 pt-12 lg:pb-32 overflow-hidden">
      <HeroAmbient />

      <div className="relative z-10 mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
        
        {/* Header Title Section */}
        <div className="mb-14 text-center sm:text-left">
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            Capabilities & Catalog
          </p>
          <h1 className="hero-display text-on-surface mb-5">
            Our Services
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl">
            We offer comprehensive, enterprise-ready solutions from AI consulting and multi-agent development to custom software design and production cloud DevOps.
          </p>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="bg-surface-container-low border border-outline/10 p-5 rounded-2xl mb-12 shadow-sm flex flex-col gap-6 md:flex-row md:items-center md:justify-between sticky top-[4.5rem] lg:top-[5.25rem] z-40 backdrop-blur-md bg-opacity-95">
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 md:pb-0" role="tablist">
            {[
              { id: 'all', label: 'All Services', icon: 'apps' },
              { id: 'ai', label: 'AI Services', icon: 'psychology' },
              { id: 'software', label: 'Software Development', icon: 'code' },
              { id: 'integrations', label: 'AI Integrations', icon: 'hub' },
              { id: 'analytics', label: 'Data & Analytics', icon: 'query_stats' }
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => handleTabChange(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 text-[13px] font-medium transition-all duration-300 rounded-lg cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline/60 text-[18px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search capabilities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2 bg-surface border border-outline/15 rounded-lg text-[13px] focus:outline-none focus:border-primary transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-outline/60 hover:text-on-surface cursor-pointer flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
          </div>
        </div>

        {/* No Results Fallback */}
        {!hasResults && (
          <div className="text-center py-20 border border-dashed border-outline/20 rounded-2xl bg-surface-container-lowest">
            <span className="material-symbols-outlined text-[48px] text-outline/40 mb-4">search_off</span>
            <h3 className="text-headline-md text-on-surface mb-2">No matching services found</h3>
            <p className="text-body-md text-on-surface-variant mb-6 max-w-md mx-auto">
              We couldn't find any results matching "{searchQuery}". Try adjusting your keywords or clearing the search.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="btn-navy rounded-lg"
            >
              Reset Search
            </button>
          </div>
        )}

        {/* Services Listings */}
        <div className="space-y-16">
          {/* AI SERVICES SECTION */}
          {(activeTab === 'all' || activeTab === 'ai') && filteredAiServices.length > 0 && (
            <div>
              {activeTab === 'all' && (
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-headline-md font-semibold text-primary flex items-center gap-2">
                    <span className="material-symbols-outlined text-[24px]">psychology</span>
                    🤖 AI Services
                  </h2>
                  <div className="h-px bg-outline/10 flex-1" />
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredAiServices.map((service) => (
                  <div
                    key={service.id}
                    className="group relative flex flex-col bg-surface border border-outline/10 rounded-2xl p-7 hover:border-primary/20 hover:bg-surface-container-lowest transition-all duration-500 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between mb-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                          <span className="material-symbols-outlined text-[24px]">{service.icon}</span>
                        </div>
                        <h3 className="text-[19px] font-semibold text-on-surface tracking-[-0.015em] group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-[14px] text-on-surface-variant leading-[1.6] mb-6">
                      {service.description}
                    </p>

                    {/* Sub-services list */}
                    <div className="space-y-5 flex-1">
                      {service.subservices.map((sub, idx) => (
                        <div key={idx} className="border-t border-outline/5 pt-3.5">
                          <h4 className="text-[14px] font-semibold text-on-surface mb-2.5">
                            {sub.name}
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pl-4">
                            {sub.items.map((item, itemIdx) => (
                              <li
                                key={itemIdx}
                                className="text-[12.5px] text-on-surface-variant flex items-start gap-2"
                              >
                                <span className="text-primary text-[14px] font-bold mt-0.5">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForContact(service.title)}
                      className="mt-8 flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-lg border border-outline/15 text-[12px] font-medium font-mono uppercase tracking-[0.08em] text-on-surface-variant hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 cursor-pointer"
                    >
                      Inquire about this capability
                      <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SOFTWARE DEVELOPMENT SERVICES */}
          {(activeTab === 'all' || activeTab === 'software') && filteredSoftwareServices.length > 0 && (
            <div className={activeTab === 'all' ? 'pt-8' : ''}>
              {activeTab === 'all' && (
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-headline-md font-semibold text-primary flex items-center gap-2">
                    <span className="material-symbols-outlined text-[24px]">code</span>
                    💻 Software Development
                  </h2>
                  <div className="h-px bg-outline/10 flex-1" />
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredSoftwareServices.map((service) => (
                  <div
                    key={service.id}
                    className="group relative flex flex-col bg-surface border border-outline/10 rounded-2xl p-7 hover:border-primary/20 hover:bg-surface-container-lowest transition-all duration-500 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between mb-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                          <span className="material-symbols-outlined text-[24px]">{service.icon}</span>
                        </div>
                        <h3 className="text-[19px] font-semibold text-on-surface tracking-[-0.015em] group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-[14px] text-on-surface-variant leading-[1.6] mb-6">
                      {service.description}
                    </p>

                    {/* Sub-services list */}
                    <div className="space-y-5 flex-1">
                      {service.subservices.map((sub, idx) => (
                        <div key={idx} className="border-t border-outline/5 pt-3.5">
                          <h4 className="text-[14px] font-semibold text-on-surface mb-2.5">
                            {sub.name}
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pl-4">
                            {sub.items.map((item, itemIdx) => (
                              <li
                                key={itemIdx}
                                className="text-[12.5px] text-on-surface-variant flex items-start gap-2"
                              >
                                <span className="text-primary text-[14px] font-bold mt-0.5">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForContact(service.title)}
                      className="mt-8 flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-lg border border-outline/15 text-[12px] font-medium font-mono uppercase tracking-[0.08em] text-on-surface-variant hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 cursor-pointer"
                    >
                      Inquire about this capability
                      <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI INTEGRATIONS */}
          {(activeTab === 'all' || activeTab === 'integrations') && filteredIntegrations.length > 0 && (
            <div className={activeTab === 'all' ? 'pt-8' : ''}>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-headline-md font-semibold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-[24px]">hub</span>
                  🔗 AI Integrations
                </h2>
                <div className="h-px bg-outline/10 flex-1" />
              </div>
              <p className="text-body-md text-on-surface-variant mb-8 max-w-2xl">
                We design connectors and build custom workflows integrating industry-leading platforms directly into your codebase.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredIntegrations.map((integration, idx) => (
                  <div
                    key={idx}
                    className="group bg-surface border border-outline/10 p-5 rounded-xl hover:border-primary/20 hover:bg-surface-container-lowest transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-[15px] font-semibold text-on-surface group-hover:text-primary transition-colors">
                          {integration.name}
                        </h3>
                        <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant uppercase tracking-wider">
                          {integration.category}
                        </span>
                      </div>
                      <p className="text-[12px] text-on-surface-variant leading-relaxed">
                        {integration.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForContact(`Integration: ${integration.name}`)}
                      className="mt-4 flex items-center gap-1 text-[11px] font-bold font-mono uppercase tracking-wider text-outline group-hover:text-primary transition-colors cursor-pointer w-fit"
                    >
                      Connect API
                      <span className="material-symbols-outlined text-[12px]">arrow_outward</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DATA & ANALYTICS */}
          {(activeTab === 'all' || activeTab === 'analytics') && filteredDataAnalytics.length > 0 && (
            <div className={activeTab === 'all' ? 'pt-8' : ''}>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-headline-md font-semibold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-[24px]">query_stats</span>
                  📊 Data & Analytics
                </h2>
                <div className="h-px bg-outline/10 flex-1" />
              </div>
              <p className="text-body-md text-on-surface-variant mb-8 max-w-2xl">
                Raw data holds your organization's greatest advantages. We build ETL, warehousing, and visual dashboards to unlock real-time intelligence.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDataAnalytics.map((item, idx) => (
                  <div
                    key={idx}
                    className="group bg-surface border border-outline/10 p-6 rounded-2xl hover:border-primary/20 hover:bg-surface-container-lowest transition-all duration-300 flex flex-col"
                  >
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                      </div>
                      <h3 className="text-[16px] font-semibold text-on-surface group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    
                    <p className="text-[13px] text-on-surface-variant leading-relaxed mb-5 flex-1">
                      {item.description}
                    </p>

                    <div className="border-t border-outline/5 pt-4">
                      <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-outline/70 block mb-2">Capabilities:</span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-1.5">
                        {item.details.map((detail, dIdx) => (
                          <li key={dIdx} className="text-[11.5px] text-on-surface-variant flex items-center gap-1.5">
                            <span className="text-primary text-[12px] font-bold">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForContact(item.name)}
                      className="mt-6 flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg border border-outline/10 text-[11px] font-medium font-mono uppercase tracking-[0.08em] text-on-surface-variant hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 cursor-pointer"
                    >
                      Inquire about Analytics
                      <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA Block */}
        <div className="mt-24 border border-outline/10 bg-surface-container-low rounded-2xl p-8 lg:p-12 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b9c4a]/5 to-transparent blur-2xl opacity-40" />
          <h2 className="text-headline-md text-on-surface mb-3 font-semibold">
            Need a custom digital framework?
          </h2>
          <p className="text-body-md text-on-surface-variant max-w-xl mx-auto mb-8">
            Tell us about your technical stack, architecture goals, and operational roadblocks. We'll design a customized solution tailored for your team.
          </p>
          <button
            onClick={() => onSelectServiceForContact('Custom AI / Software Solution')}
            className="btn-navy rounded-lg py-3 px-6 cursor-pointer"
          >
            Start a Custom Inquiry
          </button>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-container transition-all duration-300 cursor-pointer hover:scale-105 border border-white/10"
          aria-label="Scroll back to top"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_upward</span>
        </button>
      )}
    </section>
  );
};
