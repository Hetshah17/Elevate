import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { HeroAmbient } from './HeroAmbient';
import { HeroVisual } from './HeroVisual';

const BADGES = ['AI Agents', 'Enterprise Software', 'Automation', 'Cloud Native'] as const;

const HEADLINE = ['Build AI Systems', 'That Scale', 'Businesses.'] as const;

const ease = [0.16, 1, 0.3, 1] as const;

export const Hero: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(40);
  const smoothX = useSpring(mouseX, { stiffness: 35, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 35, damping: 22 });
  const spotlight = useMotionTemplate`radial-gradient(700px circle at ${smoothX}% ${smoothY}%, rgba(11,156,74,0.06), transparent 50%)`;

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMove}
      className="hero-section relative isolate min-h-[calc(100svh-4.5rem)] overflow-hidden lg:min-h-[calc(100svh-5.25rem)]"
    >
      <HeroAmbient />
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={reduceMotion ? undefined : { background: spotlight }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-center px-margin-mobile py-16 sm:py-20 lg:px-margin-desktop lg:py-24 xl:py-28">
        <div className="grid grid-cols-12 items-center gap-x-8 gap-y-14 lg:gap-x-14 xl:gap-x-20">
          <div className="col-span-12 lg:col-span-6 xl:col-span-7">
            <motion.p
              className="mb-7 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#0B9C4A] sm:mb-8"
              initial={reduceMotion ? false : { opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.15, ease }}
            >
              AI Engineering · Automation · Enterprise Software
            </motion.p>

            <h1 className="hero-display text-on-surface">
              {HEADLINE.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className={`block ${i === HEADLINE.length - 1 ? 'text-primary' : ''}`}
                    initial={reduceMotion ? false : { y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.85, delay: 0.32 + i * 0.14, ease }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="mt-7 max-w-[32rem] font-display text-[15px] font-normal leading-[1.7] tracking-[-0.01em] text-on-surface-variant sm:mt-8 sm:text-[17px] sm:leading-[1.75]"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85, ease }}
            >
              We engineer AI agents, enterprise applications, and intelligent platforms that
              automate operations and compound growth, built with precision for ambitious teams.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-3"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0, ease }}
            >
              <a href="#contact" className="hero-btn-primary group">
                <span>Start a Project</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>
              <a href="#work" className="hero-btn-secondary">
                View Our Work
              </a>
            </motion.div>

            <motion.div
              className="mt-9 flex flex-wrap gap-2 sm:mt-10"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.15, ease }}
            >
              {BADGES.map((badge, i) => (
                <motion.span
                  key={badge}
                  className="hero-badge"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + i * 0.06, duration: 0.45, ease }}
                >
                  {badge}
                </motion.span>
              ))}
            </motion.div>
          </div>

          <div className="col-span-12 hidden lg:col-span-6 lg:block xl:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
};
