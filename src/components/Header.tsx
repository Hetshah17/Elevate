import React, { useEffect, useState } from 'react';
import { LOGO_URL } from '../data/agencyData';

interface HeaderProps {
  currentPage: 'home' | 'services' | 'service-detail' | 'portfolio' | 'project-detail';
  onNavigate: (
    page: 'home' | 'services' | 'service-detail' | 'portfolio' | 'project-detail',
    hash?: string,
    category?: 'all' | 'ai' | 'software' | 'integrations' | 'analytics',
    searchKeyword?: string,
    itemId?: string
  ) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
        setMobileServicesOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navLinks = [
    { name: 'Work', page: 'portfolio' as const },
    { name: 'About', page: 'home' as const, hash: '#about' },
    { name: 'Contact', page: 'home' as const, hash: '#contact' },
  ];

  const getHref = (page: 'home' | 'services' | 'service-detail' | 'portfolio' | 'project-detail', hash?: string, itemId?: string) => {
    if (page === 'service-detail') {
      const id = itemId === 'ai-strategy-consulting' ? 'ai-consulting-services' : (itemId === 'analytics' || itemId === 'data-analytics' ? 'data-analytics' : itemId);
      return `/${id}.html`;
    }
    if (page === 'project-detail') {
      return `/${itemId}.html`;
    }
    if (page === 'services') {
      return '/services.html';
    }
    if (page === 'portfolio') {
      return '/portfolio.html';
    }
    return `/${hash || ''}`;
  };

  const handleLinkClick = (e: React.MouseEvent, page: 'home' | 'services' | 'service-detail' | 'portfolio' | 'project-detail', hash?: string) => {
    e.preventDefault();
    onNavigate(page, hash);
  };

  const handleServiceDetailSelect = (e: React.MouseEvent, serviceId: string) => {
    e.preventDefault();
    onNavigate('service-detail', undefined, undefined, '', serviceId);
  };

  const handleViewAllServices = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('services', undefined, 'all');
  };


  const aiServicesList = [
    { name: 'AI Strategy & Consulting', id: 'ai-strategy-consulting' },
    { name: 'AI Agent Development', id: 'ai-agent-development' },
    { name: 'AI Chatbot Development', id: 'ai-chatbot-development' },
    { name: 'Voice AI Solutions', id: 'voice-ai-solutions' },
    { name: 'Generative AI Development', id: 'generative-ai-dev' },
    { name: 'RAG Systems (Document Chat)', id: 'rag-systems' },
    { name: 'AI Automation & Workflows', id: 'ai-automation-workflows' },
    { name: 'Document AI & OCR', id: 'document-ai' },
    { name: 'Computer Vision', id: 'computer-vision' },
    { name: 'Machine Learning Solutions', id: 'machine-learning-solutions' }
  ];

  const softwareServicesList = [
    { name: 'Custom Software & SaaS', id: 'custom-software-dev' },
    { name: 'Web Development', id: 'web-development' },
    { name: 'Mobile App Development', id: 'mobile-app-development' },
    { name: 'Backend & APIs', id: 'backend-development' },
    { name: 'Frontend React/Next.js', id: 'frontend-development' },
    { name: 'Cloud Solutions & DevOps', id: 'cloud-solutions' },
    { name: 'API Integrations', id: 'integrations' },
    { name: 'Data & Analytics', id: 'data-analytics' }
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-outline/10 bg-surface">
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-margin-mobile lg:h-[5.25rem] lg:px-margin-desktop">
        <a
          href={getHref('home')}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex shrink-0 items-center cursor-pointer"
          aria-label="Elevate Info home"
        >
          <img
            alt="Elevate Info logo"
            className="h-12 w-auto max-w-[200px] object-contain object-left sm:h-14 sm:max-w-[240px] lg:h-16 lg:max-w-[280px]"
            src={LOGO_URL}
          />
        </a>

        {/* Primary Navigation */}
        <nav className="hidden items-center gap-gutter md:flex" aria-label="Primary">
          {/* Services Dropdown Trigger */}
          <div className="relative group py-4">
            <button
              type="button"
              onClick={handleViewAllServices}
              className={`flex items-center gap-1 text-body-md transition-colors hover:text-on-surface cursor-pointer ${
                currentPage === 'services' || currentPage === 'service-detail' ? 'text-primary font-semibold' : 'text-on-surface-variant'
              }`}
            >
              Services
              <span className="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:rotate-180">
                expand_more
              </span>
            </button>
            
            {/* Desktop Rectangular 2-Column Dropdown Box */}
            <div className="absolute left-1/2 -translate-x-[40%] top-full mt-0 w-[620px] origin-top scale-95 opacity-0 invisible group-hover:scale-100 group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-out bg-white border border-outline/10 rounded-2xl shadow-xl p-8 z-50">
              <div className="grid grid-cols-2 gap-x-10 gap-y-4">
                
                {/* Column 1: AI Services */}
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-[0.15em] text-primary/80 mb-3.5 border-b border-outline/5 pb-1">
                    AI Services
                  </div>
                  <div className="space-y-3">
                    {aiServicesList.map((service) => (
                      <a
                        key={service.id}
                        href={getHref('service-detail', undefined, service.id)}
                        onClick={(e) => handleServiceDetailSelect(e, service.id)}
                        className="text-[13.5px] font-medium text-on-surface hover:text-primary transition-colors cursor-pointer block leading-tight"
                      >
                        {service.name}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Column 2: Software Dev & Intelligence */}
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-[0.15em] text-primary/80 mb-3.5 border-b border-outline/5 pb-1">
                    Software & Analytics
                  </div>
                  <div className="space-y-3">
                    {softwareServicesList.map((service) => (
                      <a
                        key={service.id}
                        href={getHref('service-detail', undefined, service.id)}
                        onClick={(e) => handleServiceDetailSelect(e, service.id)}
                        className="text-[13.5px] font-medium text-on-surface hover:text-primary transition-colors cursor-pointer block leading-tight"
                      >
                        {service.name}
                      </a>
                    ))}
                    <div className="pt-2 border-t border-outline/5 mt-3">
                      <a
                        href={getHref('services')}
                        onClick={handleViewAllServices}
                        className="text-[12px] font-bold font-mono uppercase tracking-[0.08em] text-primary hover:text-primary-container transition-colors cursor-pointer flex items-center gap-1"
                      >
                        Explore Services Catalog
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {navLinks.map((link) => {
            const isActive =
              (link.page === 'portfolio' && (currentPage === 'portfolio' || currentPage === 'project-detail')) ||
              (link.page === 'home' && currentPage === 'home' && link.hash && window.location.hash === link.hash);
            return (
              <a
                key={link.name}
                href={getHref(link.page, link.hash)}
                onClick={(e) => handleLinkClick(e, link.page, link.hash)}
                className={`text-body-md transition-colors hover:text-on-surface cursor-pointer ${
                  isActive ? 'text-primary font-semibold' : 'text-on-surface-variant'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href={getHref('home', '#contact')}
            onClick={(e) => handleLinkClick(e, 'home', '#contact')}
            className="btn-navy hidden sm:inline-flex cursor-pointer"
          >
            Start a Project
          </a>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center text-on-surface md:hidden cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-outline/10 bg-surface px-margin-mobile py-4 md:hidden max-h-[85vh] overflow-y-auto"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-4">
            {/* Services Mobile Accordion */}
            <li>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((open) => !open)}
                className={`flex w-full items-center justify-between text-body-md transition-colors hover:text-on-surface cursor-pointer ${
                  currentPage === 'services' || currentPage === 'service-detail' ? 'text-primary font-semibold' : 'text-on-surface-variant'
                }`}
              >
                Services
                <span className={`material-symbols-outlined text-[20px] transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}>
                  expand_more
                </span>
              </button>
              
              {mobileServicesOpen && (
                <ul className="mt-2.5 ml-4 pl-3.5 border-l border-outline/10 flex flex-col gap-4">
                  <li>
                    <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-outline/80 block mb-2">AI Services</span>
                    <div className="flex flex-col gap-2.5 pl-1">
                      {aiServicesList.map((service) => (
                        <a
                          key={service.id}
                          href={getHref('service-detail', undefined, service.id)}
                          onClick={(e) => {
                            setMobileMenuOpen(false);
                            setMobileServicesOpen(false);
                            handleServiceDetailSelect(e, service.id);
                          }}
                          className="text-[12.5px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <span className="h-1 w-1 rounded-full bg-primary" /> {service.name}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li>
                    <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-outline/80 block mb-2">Software & Analytics</span>
                    <div className="flex flex-col gap-2.5 pl-1">
                      {softwareServicesList.map((service) => (
                        <a
                          key={service.id}
                          href={getHref('service-detail', undefined, service.id)}
                          onClick={(e) => {
                            setMobileMenuOpen(false);
                            setMobileServicesOpen(false);
                            handleServiceDetailSelect(e, service.id);
                          }}
                          className="text-[12.5px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <span className="h-1 w-1 rounded-full bg-primary" /> {service.name}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li className="pt-2 border-t border-outline/5">
                    <a
                      href={getHref('services')}
                      onClick={(e) => {
                        setMobileMenuOpen(false);
                        setMobileServicesOpen(false);
                        handleViewAllServices(e);
                      }}
                      className="text-[12.5px] text-primary flex items-center gap-2 cursor-pointer font-bold"
                    >
                      <span className="material-symbols-outlined text-[15px]">apps</span>
                      View All Services Catalog
                    </a>
                  </li>
                </ul>
              )}
            </li>

            {navLinks.map((link) => {
              const isActive =
                (link.page === 'portfolio' && (currentPage === 'portfolio' || currentPage === 'project-detail')) ||
                (link.page === 'home' && currentPage === 'home' && link.hash && window.location.hash === link.hash);
              return (
                <li key={link.name}>
                  <a
                    href={getHref(link.page, link.hash)}
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      handleLinkClick(e, link.page, link.hash);
                    }}
                    className={`block text-body-md transition-colors hover:text-on-surface cursor-pointer ${
                      isActive ? 'text-primary font-semibold' : 'text-on-surface-variant'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
            
            <li className="pt-2">
              <a
                href={getHref('home', '#contact')}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleLinkClick(e, 'home', '#contact');
                }}
                className="btn-navy w-full text-center cursor-pointer"
              >
                Start a Project
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
