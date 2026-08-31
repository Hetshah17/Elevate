import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { TEAM_DATA } from '../data/agencyData';

const ease = [0.16, 1, 0.3, 1] as const;

export const TeamSection: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="team"
      className="team-section relative isolate overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="team-section__bg absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_80%_10%,rgba(11,156,74,0.1),transparent_55%)]" />
        <div className="hero-noise absolute inset-0 opacity-[0.35] mix-blend-soft-light" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
        <div className="mb-12 flex flex-col gap-5 sm:mb-14 lg:mb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <motion.p
              className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#0B9C4A]/85"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, ease }}
            >
              Team
            </motion.p>
            <motion.h2
              className="section-display text-[#faf9f6]"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: 0.04, ease }}
            >
              Meet the Architects
            </motion.h2>
            <motion.p
              className="mt-3 max-w-[40ch] text-[14px] leading-[1.65] text-[#faf9f6]/55 sm:text-[15px]"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: 0.08, ease }}
            >
              Engineers, designers, and strategists committed to the craft of digital
              infrastructure.
            </motion.p>
          </div>
          <motion.span
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#faf9f6]/35"
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1, ease }}
          >
            04 / Team
          </motion.span>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-10 max-w-5xl mx-auto">
          {TEAM_DATA.map((member, i) => (
            <motion.article
              key={member.id}
              className="team-card group flex flex-col"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: 0.08 + i * 0.05, ease }}
            >
              <div className="team-card__photo mb-5 aspect-square overflow-hidden">
                <img
                  alt={member.name}
                  src={member.imageUrl}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#0B9C4A]/80">
                {member.role}
              </span>
              <h3 className="font-display text-[16px] font-medium tracking-[-0.02em] text-[#faf9f6] sm:text-[17px]">
                {member.name}
              </h3>
              <p className="mt-3 border-l border-[#0B9C4A]/35 pl-3 text-[12px] leading-[1.55] text-[#faf9f6]/45">
                {member.quote}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
