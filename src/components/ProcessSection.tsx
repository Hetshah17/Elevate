import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS } from '../data/agencyData';

const ease = [0.16, 1, 0.3, 1] as const;

const PROGRESS_WIDTH = {
  partial: '33%',
  half: '66%',
  full: '100%',
} as const;

export const ProcessSection: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="process-section relative isolate overflow-hidden bg-surface-container-lowest py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-outline/10" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-outline/10" />
        <div className="hero-noise absolute inset-0 opacity-[0.18]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-margin-mobile lg:px-margin-desktop">
        <header className="process-intro mb-8 sm:mb-9">
          <motion.p
            className="process-intro__label"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease }}
          >
            Methodology
          </motion.p>
          <motion.h2
            className="process-intro__title section-display"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.04, ease }}
          >
            A rigorous methodology.
          </motion.h2>
          <motion.p
            className="process-intro__copy"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.08, ease }}
          >
            Three phases. Clear ownership. Systems shaped before they&apos;re shipped.
          </motion.p>
        </header>

        <ol className="process-grid">
          {PROCESS_STEPS.map((step, i) => (
            <motion.li
              key={step.id}
              className="process-card group"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: 0.08 + i * 0.06, ease }}
            >
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <span className="process-card__index font-mono">{step.number}</span>
                <span className="process-card__track" aria-hidden="true">
                  <span
                    className="process-card__fill"
                    style={{ width: PROGRESS_WIDTH[step.progress] }}
                  />
                </span>
              </div>

              <h3 className="font-display text-[1.1rem] font-medium tracking-[-0.025em] text-on-surface sm:text-[1.15rem]">
                {step.title}
              </h3>

              <p className="mt-2.5 text-[13px] leading-[1.65] text-on-surface-variant sm:text-[14px]">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};
