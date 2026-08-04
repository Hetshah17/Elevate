/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { StatsSection } from './components/StatsSection';
import { TeamSection } from './components/TeamSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServicesPage } from './components/ServicesPage';
import { ServiceDetailView } from './components/ServiceDetailView';

export default function App() {
  const getSearchParams = () => {
    if (typeof window === 'undefined') return { category: 'all' as const, search: '' };
    const params = new URLSearchParams(window.location.search);
    const category = (params.get('category') as 'all' | 'ai' | 'software' | 'integrations' | 'analytics') || 'all';
    const search = params.get('search') || '';
    return { category, search };
  };

  const getInitialPageAndService = () => {
    if (typeof window === 'undefined') return { page: 'home' as const, serviceId: '' };
    const path = window.location.pathname.split('/').pop() || '';
    const cleanPath = path.replace(/\.html$/, '');

    // Map user requested special names
    let serviceId = cleanPath;
    if (cleanPath === 'ai-consulting-services') {
      serviceId = 'ai-strategy-consulting';
    } else if (cleanPath === 'data-analytics') {
      serviceId = 'analytics';
    }

    const allServiceIds = [
      'ai-strategy-consulting',
      'ai-agent-development',
      'ai-chatbot-development',
      'voice-ai-solutions',
      'generative-ai-dev',
      'rag-systems',
      'ai-automation-workflows',
      'document-ai',
      'computer-vision',
      'machine-learning-solutions',
      'custom-software-dev',
      'web-development',
      'mobile-app-development',
      'backend-development',
      'frontend-development',
      'cloud-solutions',
      'integrations',
      'analytics'
    ];

    if (allServiceIds.includes(serviceId)) {
      return {
        page: 'service-detail' as const,
        serviceId: serviceId === 'analytics' ? 'data-analytics' : serviceId
      };
    } else if (cleanPath === 'services') {
      return {
        page: 'services' as const,
        serviceId: ''
      };
    }

    return {
      page: 'home' as const,
      serviceId: ''
    };
  };

  const initialRoute = getInitialPageAndService();
  const initialParams = getSearchParams();

  const [currentPage, setCurrentPage] = useState<'home' | 'services' | 'service-detail'>(initialRoute.page);
  const [selectedServicesCategory, setSelectedServicesCategory] = useState<'all' | 'ai' | 'software' | 'integrations' | 'analytics'>(initialParams.category);
  const [selectedServiceId, setSelectedServiceId] = useState(initialRoute.serviceId);
  const [servicesSearchKeyword, setServicesSearchKeyword] = useState(initialParams.search);
  const [selectedServiceForContact, setSelectedServiceForContact] = useState('');
  const [initialMessage, setInitialMessage] = useState('');

  // Handle hash scrolling on page mount
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash;
      // Wait a brief tick for components to render, then scroll
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    }
  }, []);

  const handleNavigate = (
    page: 'home' | 'services' | 'service-detail',
    hash?: string,
    category: 'all' | 'ai' | 'software' | 'integrations' | 'analytics' = 'all',
    searchKeyword = '',
    serviceId = ''
  ) => {
    if (page === 'service-detail') {
      let targetId = serviceId;
      if (serviceId === 'analytics') {
        targetId = 'data-analytics';
      } else if (serviceId === 'ai-strategy-consulting') {
        // Redirect to user requested special name
        targetId = 'ai-consulting-services';
      }
      window.location.href = `/${targetId}.html`;
    } else if (page === 'services') {
      const path = window.location.pathname.split('/').pop() || '';
      const cleanPath = path.replace(/\.html$/, '');
      if (cleanPath === 'services') {
        setSelectedServicesCategory(category);
        setServicesSearchKeyword(searchKeyword);
        setCurrentPage('services');
        window.scrollTo({ top: 0, behavior: 'instant' as any });
      } else {
        const categoryParam = category !== 'all' ? `?category=${category}` : '';
        const searchParam = searchKeyword ? `${categoryParam ? '&' : '?'}search=${encodeURIComponent(searchKeyword)}` : '';
        window.location.href = `/services.html${categoryParam}${searchParam}`;
      }
    } else {
      const path = window.location.pathname.split('/').pop() || '';
      const cleanPath = path.replace(/\.html$/, '');
      if (cleanPath === '' || cleanPath === 'index') {
        setCurrentPage('home');
        if (hash) {
          const element = document.getElementById(hash.replace('#', ''));
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        window.location.href = `/${hash || ''}`;
      }
    }
  };

  const handleSelectServiceForContact = (title: string) => {
    setSelectedServiceForContact(title);
    handleNavigate('home', '#contact');
  };

  const handleSelectProjectForInquiry = (title: string) => {
    setSelectedServiceForContact(title);
    setInitialMessage(`Inquiry regarding project: ${title}`);
    handleNavigate('home', '#contact');
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main className="w-full min-h-screen pt-[4.5rem] lg:pt-[5.25rem]">
        {currentPage === 'home' ? (
          <>
            <Hero />
            <ServicesSection
              onSelectServiceForContact={handleSelectServiceForContact}
              onViewAllServices={(category) => handleNavigate('services', undefined, category)}
            />
            <ProjectsSection onSelectProjectForInquiry={handleSelectProjectForInquiry} />
            <ProcessSection />
            <StatsSection />
            <TeamSection />
            <ContactSection
              initialService={selectedServiceForContact}
              initialMessage={initialMessage}
            />
          </>
        ) : currentPage === 'services' ? (
          <ServicesPage
            initialCategory={selectedServicesCategory}
            initialSearchQuery={servicesSearchKeyword}
            onSelectServiceForContact={handleSelectServiceForContact}
          />
        ) : (
          <ServiceDetailView
            serviceId={selectedServiceId}
            onBackToHome={() => handleNavigate('home')}
            onBackToServices={() => handleNavigate('services')}
            onSelectServiceForContact={handleSelectServiceForContact}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

