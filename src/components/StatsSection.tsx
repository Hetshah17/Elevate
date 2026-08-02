import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { STATS_DATA } from '../data/agencyData';

const ease = [0.16, 1, 0.3, 1] as const;

export const StatsSection: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="stats-section relative isolate overflow-hidden bg-surface py-14 sm:py-16 lg:py-16">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-outline/10" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-outline/10" />
        <div className="hero-noise absolute inset-0 opacity-[0.2]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
        <motion.p
          className="mb-7 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary/70"
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease }}
        >
          Outcomes
        </motion.p>

        <div className="stats-grid">
          {STATS_DATA.map((stat, i) => (
            <motion.div
              key={stat.id}
              className="stats-item"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: 0.06 + i * 0.06, ease }}
            >
              <span className="stats-item__label font-mono">{stat.label}</span>
              <p className="stats-item__value">{stat.value}</p>
              <p className="stats-item__desc">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
