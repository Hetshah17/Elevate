import React, { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { getProjectById, PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { ContactSection } from './ContactSection';
import { HeroAmbient } from './HeroAmbient';

interface ProjectDetailViewProps {
  projectId: string;
  onBackToHome: () => void;
  onBackToPortfolio: () => void;
}

const ease = [0.16, 1, 0.3, 1] as const;

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  projectId,
  onBackToHome,
  onBackToPortfolio,
}) => {
  const reduceMotion = useReducedMotion();
  const project = useMemo(() => getProjectById(projectId), [projectId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [projectId]);

  if (!project) {
    return (
      <div className="mx-auto max-w-[1440px] px-margin-mobile py-24 text-center lg:px-margin-desktop">
        <span className="material-symbols-outlined mb-4 text-[48px] text-error">error</span>
        <h2 className="mb-4 text-headline-md text-on-surface">Project Not Found</h2>
        <p className="mb-8 text-body-md text-on-surface-variant">
          The requested case study does not exist or has been moved.
        </p>
        <button onClick={onBackToPortfolio} className="btn-navy cursor-pointer rounded-lg">
          Return to Portfolio
        </button>
      </div>
    );
  }

  const relatedProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.id !== project.id && p.portfolioCategory === project.portfolioCategory
  ).slice(0, 2);

  return (
    <div className="bg-surface text-on-surface">
      {/* Hero */}
      <section className="hero-section relative isolate overflow-hidden border-b border-outline/10 bg-surface-container-lowest py-16 sm:py-24">
        <HeroAmbient />
        <div className="relative z-10 mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
          <nav className="mb-8 flex flex-wrap gap-2 text-caption text-on-surface-variant/70">
            <button
              onClick={onBackToHome}
              className="cursor-pointer transition-colors hover:text-primary"
            >
              Home
            </button>
            <span>/</span>
            <button
              onClick={onBackToPortfolio}
              className="cursor-pointer transition-colors hover:text-primary"
            >
              Portfolio
            </button>
            <span>/</span>
            <span className="font-medium text-primary">{project.title}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="col-span-12 lg:col-span-7">
              <motion.p
                className="mb-4 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B9C4A]"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease }}
              >
                {project.industry}
                <span className="text-outline/40">/</span>
                {project.category}
              </motion.p>
              <motion.h1
                className="hero-display mb-6 leading-tight text-on-surface"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06, ease }}
              >
                {project.title}
              </motion.h1>
              <motion.p
                className="mb-8 max-w-3xl text-body-lg leading-relaxed text-on-surface-variant"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease }}
              >
                {project.summary}
              </motion.p>

              <div className="mb-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="work-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-8">
                <div>
                  <p className="font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-none tracking-[-0.04em] text-on-surface">
                    {project.metric}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-outline">
                    {project.metricLabel}
                  </p>
                </div>
                <div className="h-10 w-px bg-outline/15" />
                <p className="max-w-[28ch] text-[15px] text-on-surface-variant">{project.impact}</p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5">
              <div className={`case-study-hero case-study-hero--${project.visual} relative overflow-hidden`}>
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    className="h-full w-full object-contain absolute inset-0"
                  />
                )}
                <div className="case-study-hero__glow relative z-10" />
                <div className="case-study-hero__metric relative z-10 bg-black/30 px-3.5 py-2 rounded-xl backdrop-blur-sm border border-white/5">
                  <span className="case-study-hero__value">{project.metric}</span>
                  <span className="case-study-hero__label">{project.metricLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <CaseStudySection
        label="Overview"
        title="Project Overview"
        icon="description"
        reduceMotion={reduceMotion}
      >
        <p className="max-w-3xl text-[16px] leading-[1.75] text-on-surface-variant">
          {project.overview}
        </p>
      </CaseStudySection>

      {/* Technology Used */}
      <CaseStudySection
        label="Stack"
        title="Technology Used"
        icon="code"
        variant="alt"
        reduceMotion={reduceMotion}
      >
        <div className="flex flex-wrap gap-2.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-lg border border-outline/10 bg-surface px-4 py-2.5 text-[13px] font-medium text-on-surface transition-colors hover:border-primary/20 hover:bg-surface-container-low"
            >
              {tech}
            </span>
          ))}
        </div>
      </CaseStudySection>

      {/* Services */}
      <CaseStudySection
        label="Deliverables"
        title="Services"
        icon="handyman"
        reduceMotion={reduceMotion}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {project.services.map((service, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-xl border border-outline/10 bg-surface-container-lowest p-5"
            >
              <span className="material-symbols-outlined mt-0.5 text-[20px] text-[#0B9C4A]">
                check_circle
              </span>
              <p className="text-[14px] leading-[1.65] text-on-surface-variant">{service}</p>
            </div>
          ))}
        </div>
      </CaseStudySection>

      {/* Challenges & Solutions */}
      <CaseStudySection
        label="Problem Solving"
        title="Challenges & Solutions"
        icon="lightbulb"
        variant="alt"
        reduceMotion={reduceMotion}
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {project.challenges.map((challenge, i) => (
            <div
              key={i}
              className="group flex flex-col rounded-2xl border border-outline/10 bg-surface p-6 transition-all duration-500 hover:border-primary/20 hover:shadow-md"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/5 font-mono text-[13px] font-bold text-primary">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-3 text-[16px] font-semibold text-on-surface transition-colors group-hover:text-primary">
                {challenge.title}
              </h3>
              <p className="flex-1 text-[13px] leading-[1.7] text-on-surface-variant">
                {challenge.description}
              </p>
            </div>
          ))}
        </div>
      </CaseStudySection>

      {/* Results */}
      <CaseStudySection
        label="Outcomes"
        title="Results"
        icon="trending_up"
        reduceMotion={reduceMotion}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {project.results.map((result, i) => (
            <div
              key={i}
              className="flex items-start gap-4 rounded-2xl border border-[#0B9C4A]/15 bg-[#0B9C4A]/[0.04] p-6"
            >
              <span className="material-symbols-outlined text-[22px] text-[#0B9C4A]">
                verified
              </span>
              <p className="text-[14px] leading-[1.7] text-on-surface">{result}</p>
            </div>
          ))}
        </div>
      </CaseStudySection>

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section className="border-y border-outline/10 bg-surface-container-low py-16">
          <div className="mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
            <h2 className="mb-8 text-headline-md font-semibold text-on-surface">
              Related Case Studies
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedProjects.map((related) => (
                <a
                  key={related.id}
                  href={`/${related.id}.html`}
                  className="group flex flex-col rounded-2xl border border-outline/10 bg-surface p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-md"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-outline">
                    {related.industry}
                  </p>
                  <h3 className="mt-2 font-display text-[1.15rem] font-medium tracking-[-0.025em] text-on-surface transition-colors group-hover:text-primary">
                    {related.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[14px] text-on-surface-variant">
                    {related.summary}
                  </p>
                  <span className="work-cta mt-4">
                    View case study
                    <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <div id="contact-wrapper">
        <ContactSection
          initialService={project.title}
          initialMessage={`Inquiry regarding project: ${project.title}`}
        />
      </div>
    </div>
  );
};

const CaseStudySection: React.FC<{
  label: string;
  title: string;
  icon: string;
  variant?: 'default' | 'alt';
  reduceMotion: boolean | null;
  children: React.ReactNode;
}> = ({ label, title, icon, variant = 'default', reduceMotion, children }) => (
  <section
    className={`py-16 sm:py-20 ${variant === 'alt' ? 'bg-surface-container-low border-y border-outline/10' : 'bg-surface'}`}
  >
    <div className="mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
      <motion.div
        className="mb-10 max-w-xl"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease }}
      >
        <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B9C4A]">
          <span className="material-symbols-outlined text-[16px]">{icon}</span>
          {label}
        </p>
        <h2 className="section-display text-on-surface">{title}</h2>
      </motion.div>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.65, delay: 0.08, ease }}
      >
        {children}
      </motion.div>
    </div>
  </section>
);
