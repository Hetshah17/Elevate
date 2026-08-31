import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROJECTS_DATA } from '../data/agencyData';
import type { ProjectItem } from '../types';

interface ProjectsSectionProps {
  onViewProject?: (projectId: string) => void;
  onViewAllProjects?: () => void;
}

const ease = [0.16, 1, 0.3, 1] as const;

const FEATURED = PROJECTS_DATA[0];
const SUPPORTING = PROJECTS_DATA.slice(1);

/** Quiet, art-directed panel. Atmosphere, not a fake product UI */
const FeaturedArt: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="work-art" aria-hidden="true">
      <div className="work-art__glow" />
      <svg className="work-art__svg" viewBox="0 0 480 560" fill="none">
        <circle cx="240" cy="260" r="118" stroke="rgba(250,249,246,0.14)" strokeWidth="1" />
        <circle cx="240" cy="260" r="78" stroke="rgba(11,156,74,0.28)" strokeWidth="1" />
        <circle cx="240" cy="260" r="8" fill="rgba(250,249,246,0.9)" />
        {[0, 72, 144, 216, 288].map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const x = 240 + Math.cos(rad) * 118;
          const y = 260 + Math.sin(rad) * 118;
          return (
            <g key={deg}>
              <line
                x1="240"
                y1="260"
                x2={x}
                y2={y}
                stroke="rgba(250,249,246,0.12)"
                strokeWidth="1"
              />
              <circle cx={x} cy={y} r="5" fill="rgba(250,249,246,0.55)" />
            </g>
          );
        })}
        {!reduceMotion && (
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '240px 260px' }}
          >
            <circle cx="240" cy="142" r="3.5" fill="#0B9C4A" />
          </motion.g>
        )}
      </svg>
      <div className="work-art__metric">
        <span className="work-art__value">{FEATURED.metric}</span>
        <span className="work-art__label">{FEATURED.metricLabel}</span>
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onViewProject,
  onViewAllProjects,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      className="relative isolate overflow-hidden bg-surface py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-outline/10" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-outline/10" />
        <div className="hero-noise absolute inset-0 opacity-[0.22]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
        {/* Intro: quiet, spacious */}
        <div className="mb-14 max-w-2xl lg:mb-20">
          <motion.p
            className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#0B9C4A]"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease }}
          >
            Work
          </motion.p>
          <motion.h2
            className="section-display text-on-surface"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.06, ease }}
          >
            Built for teams who
            <span className="text-primary"> can&apos;t afford downtime.</span>
          </motion.h2>
          <motion.p
            className="mt-6 max-w-[36ch] text-[16px] leading-[1.7] tracking-[-0.01em] text-on-surface-variant sm:text-[17px]"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.14, ease }}
          >
            A few systems we&apos;ve taken to production, and the results that followed.
          </motion.p>
        </div>

        {/* Featured: one composition */}
        <motion.article
          className="work-spotlight group"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, delay: 0.18, ease }}
        >
          <div className="work-spotlight__media relative overflow-hidden bg-surface-container-high min-h-[300px] lg:min-h-full">
            {FEATURED.imageUrl ? (
              <>
                <img
                  src={FEATURED.imageUrl}
                  alt={FEATURED.imageAlt}
                  className="h-full w-full object-cover absolute inset-0"
                />
                <div className="absolute right-6 bottom-6 text-right z-10 bg-black/45 px-4 py-2.5 rounded-xl backdrop-blur-md border border-white/10 shadow-lg">
                  <span className="block font-display text-[2rem] font-bold leading-none tracking-[-0.045em] text-[#faf9f6]">{FEATURED.metric}</span>
                  <span className="block mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#faf9f6]/70">{FEATURED.metricLabel}</span>
                </div>
              </>
            ) : (
              <FeaturedArt />
            )}
          </div>

          <div className="work-spotlight__body">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-outline">
              {FEATURED.industry}
              <span className="mx-2 text-outline/40">/</span>
              {FEATURED.category}
            </p>

            <h3 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-on-surface">
              {FEATURED.title}
            </h3>

            <p className="mt-5 max-w-[34rem] text-[15px] leading-[1.75] text-on-surface-variant sm:text-[16px]">
              {FEATURED.summary}
            </p>

            <p className="mt-8 text-[15px] text-on-surface">
              <span className="font-medium tracking-[-0.02em]">{FEATURED.impact}</span>
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {FEATURED.tags.map((tag) => (
                <span key={tag} className="work-chip">
                  {tag}
                </span>
              ))}
            </div>

            <button
              type="button"
              className="work-cta mt-10"
              onClick={() => onViewProject?.(FEATURED.id)}
            >
              View case study
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </motion.article>

        {/* Supporting: metric-led, calm */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:mt-6 md:grid-cols-2 lg:gap-6">
          {SUPPORTING.map((project, i) => (
            <SupportCase
              key={project.id}
              project={project}
              delay={0.28 + i * 0.1}
              onView={onViewProject}
            />
          ))}
        </div>

        {onViewAllProjects && (
          <div className="mt-12 flex justify-center sm:justify-start">
            <button
              type="button"
              onClick={onViewAllProjects}
              className="inline-flex items-center gap-2 rounded-full border border-outline/15 bg-surface px-6 py-3 text-[14px] font-medium text-on-surface transition-all hover:border-primary/30 hover:bg-surface-container-low cursor-pointer"
            >
              View all case studies
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

const SupportCase: React.FC<{
  project: ProjectItem;
  delay: number;
  onView?: (projectId: string) => void;
}> = ({ project, delay, onView }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="work-support group cursor-pointer flex flex-col justify-between"
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay, ease }}
      onClick={() => onView?.(project.id)}
    >
      <div>
        {project.imageUrl ? (
          <div className="relative mb-6 h-56 overflow-hidden rounded-2xl border border-outline/10 bg-surface-container-high shadow-inner">
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              className="h-full w-full object-cover absolute inset-0"
            />
            <div className="absolute right-4 bottom-4 text-right z-10 bg-black/40 px-3 py-1.5 rounded-xl backdrop-blur-md border border-white/10">
              <span className="block font-display text-[1.5rem] font-semibold leading-none tracking-[-0.04em] text-[#faf9f6]">{project.metric}</span>
              <span className="block mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#faf9f6]/70">{project.metricLabel}</span>
            </div>
            <div className="absolute left-4 bottom-4 z-10 bg-black/40 px-3 py-1.5 rounded-xl backdrop-blur-md border border-white/10">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#faf9f6]">{project.industry}</span>
            </div>
          </div>
        ) : (
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-display text-[clamp(2rem,3.5vw,2.75rem)] font-medium leading-none tracking-[-0.045em] text-on-surface">
                {project.metric}
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-outline">
                {project.metricLabel}
              </p>
            </div>
            <p className="pb-1 font-mono text-[11px] uppercase tracking-[0.12em] text-outline/70">
              {project.industry}
            </p>
          </div>
        )}

        <h3 className="font-display text-[1.25rem] font-medium tracking-[-0.03em] text-on-surface sm:text-[1.35rem]">
          {project.title}
        </h3>

        <p className="mt-3 max-w-[36ch] text-[14px] leading-[1.7] text-on-surface-variant sm:text-[15px]">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="work-chip">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <button type="button" className="work-cta mt-8" onClick={() => onView?.(project.id)}>
        View case study
        <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
          arrow_forward
        </span>
      </button>
    </motion.article>
  );
};
