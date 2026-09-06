import React, { useState, useMemo, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  PORTFOLIO_PROJECTS,
  PORTFOLIO_CATEGORIES,
  type PortfolioFilterCategory,
} from '../data/portfolioData';
import type { ProjectItem } from '../types';
import { HeroAmbient } from './HeroAmbient';

interface PortfolioPageProps {
  initialCategory?: PortfolioFilterCategory;
  initialSearchQuery?: string;
  onViewProject: (projectId: string) => void;
}

const ease = [0.16, 1, 0.3, 1] as const;

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  initialCategory = 'all',
  initialSearchQuery = '',
  onViewProject,
}) => {
  const [activeTab, setActiveTab] = useState<PortfolioFilterCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setActiveTab(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    let projects = PORTFOLIO_PROJECTS;

    if (activeTab !== 'all') {
      projects = projects.filter((p) => p.portfolioCategory === activeTab);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      projects = projects.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.summary.toLowerCase().includes(query) ||
          p.industry.toLowerCase().includes(query) ||
          p.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          p.technologies.some((tech) => tech.toLowerCase().includes(query))
      );
    }

    return projects;
  }, [activeTab, searchQuery]);

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-surface pb-24 pt-12 lg:pb-32">
      <HeroAmbient />

      <div className="relative z-10 mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
        {/* Header */}
        <div className="mb-14 text-center sm:text-left">
          <motion.p
            className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B9C4A]"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            Portfolio & Case Studies
          </motion.p>
          <motion.h1
            className="hero-display mb-5 text-on-surface"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease }}
          >
            Our Success Stories
          </motion.h1>
          <motion.p
            className="max-w-2xl text-body-lg text-on-surface-variant"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease }}
          >
            From multi-modal AI systems to enterprise security frameworks, we build production-grade
            solutions that deliver measurable results for teams who can&apos;t afford downtime.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="sticky top-[4.5rem] z-40 mb-12 flex flex-col gap-6 rounded-2xl border border-outline/10 bg-surface-container-low bg-opacity-95 p-5 shadow-sm backdrop-blur-md md:flex-row md:items-center md:justify-between lg:top-[5.25rem]">
          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 md:pb-0" role="tablist">
            {PORTFOLIO_CATEGORIES.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-medium transition-all duration-300 ${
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

          <div className="relative w-full md:w-80">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-outline/60">
              search
            </span>
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-outline/15 bg-surface py-2 pl-10 pr-9 text-[13px] transition-colors focus:border-primary focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center text-outline/60 hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
          </div>
        </div>

        {/* No results */}
        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-outline/20 bg-surface-container-lowest py-20 text-center">
            <span className="material-symbols-outlined mb-4 text-[48px] text-outline/40">search_off</span>
            <h3 className="mb-2 text-headline-md text-on-surface">No matching projects found</h3>
            <p className="mx-auto mb-6 max-w-md text-body-md text-on-surface-variant">
              Try adjusting your filters or search keywords.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveTab('all');
              }}
              className="btn-navy rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Project grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onView={() => onViewProject(project.id)}
            />
          ))}
        </div>
      </div>

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-outline/15 bg-surface shadow-lg transition-all hover:border-primary/30 hover:bg-surface-container-low"
          aria-label="Scroll to top"
        >
          <span className="material-symbols-outlined text-[20px] text-on-surface">arrow_upward</span>
        </button>
      )}
    </section>
  );
};

const ProjectCard: React.FC<{
  project: ProjectItem;
  index: number;
  onView: () => void;
}> = ({ project, index, onView }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="portfolio-card group flex cursor-pointer flex-col"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.06, ease }}
      onClick={onView}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onView();
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className={`portfolio-card__visual portfolio-card__visual--${project.visual} relative`}>
        {project.imageUrl && (
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            className="h-full w-full object-cover absolute inset-0"
          />
        )}
        <div className="portfolio-card__metric relative z-10 bg-black/30 px-2.5 py-1 rounded-lg backdrop-blur-sm border border-white/5">
          <span className="portfolio-card__metric-value">{project.metric}</span>
          <span className="portfolio-card__metric-label">{project.metricLabel}</span>
        </div>
      </div>

      <div className="portfolio-card__body">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-outline">
          {project.industry}
        </p>
        <h3 className="mt-2 font-display text-[1.15rem] font-medium tracking-[-0.025em] text-on-surface transition-colors group-hover:text-primary sm:text-[1.25rem]">
          {project.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-[14px] leading-[1.65] text-on-surface-variant">
          {project.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="work-chip">
              {tag}
            </span>
          ))}
        </div>
        <span className="work-cta mt-6">
          View case study
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            arrow_forward
          </span>
        </span>
      </div>
    </motion.article>
  );
};
