/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { StatsSection } from './components/StatsSection';
import { TeamSection } from './components/TeamSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedServiceForContact, setSelectedServiceForContact] = useState('');
  const [initialMessage, setInitialMessage] = useState('');

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    contactElem?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectServiceForContact = (title: string) => {
    setSelectedServiceForContact(title);
    scrollToContact();
  };

  const handleSelectProjectForInquiry = (title: string) => {
    setSelectedServiceForContact(title);
    setInitialMessage(`Inquiry regarding project: ${title}`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header />
      <main className="w-full min-h-screen pt-[4.5rem] lg:pt-[5.25rem]">
        <Hero />
        <ServicesSection onSelectServiceForContact={handleSelectServiceForContact} />
        <ProjectsSection onSelectProjectForInquiry={handleSelectProjectForInquiry} />
        <ProcessSection />
        <StatsSection />
        <TeamSection />
        <ContactSection
          initialService={selectedServiceForContact}
          initialMessage={initialMessage}
        />
      </main>
      <Footer />
    </div>
  );
}
