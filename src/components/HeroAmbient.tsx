import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/** Soft ambient intelligence layer. Never the focus, always present. */
export const HeroAmbient: React.FC = () => {
  const reduceMotion = useReducedMotion();

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 7) % 97}%`,
        top: `${(i * 23 + 11) % 91}%`,
        size: 1.5 + (i % 3),
        duration: 14 + (i % 7) * 2.5,
        delay: (i % 9) * 0.8,
      })),
    []
  );

  const nodes = useMemo(
    () => [
      { x: '18%', y: '28%' },
      { x: '42%', y: '18%' },
      { x: '68%', y: '32%' },
      { x: '78%', y: '58%' },
      { x: '52%', y: '72%' },
      { x: '24%', y: '64%' },
      { x: '88%', y: '22%' },
      { x: '12%', y: '48%' },
    ],
    []
  );

  return (
    <div className="hero-ambient pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Animated mesh / soft light fields */}
      <motion.div
        className="absolute -left-[20%] top-[-10%] h-[70%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(11,156,74,0.09)_0%,transparent_68%)] blur-3xl"
        animate={
          reduceMotion
            ? undefined
            : { x: [0, 40, -20, 0], y: [0, 30, -10, 0], scale: [1, 1.08, 0.96, 1] }
        }
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-[15%] top-[10%] h-[65%] w-[60%] rounded-full bg-[radial-gradient(circle,rgba(22,37,57,0.07)_0%,transparent_70%)] blur-3xl"
        animate={
          reduceMotion
            ? undefined
            : { x: [0, -30, 20, 0], y: [0, -25, 15, 0], scale: [1, 0.94, 1.06, 1] }
        }
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-20%] left-[20%] h-[55%] w-[55%] rounded-full bg-[radial-gradient(circle,rgba(74,93,78,0.06)_0%,transparent_70%)] blur-3xl"
        animate={
          reduceMotion
            ? undefined
            : { x: [0, 25, -15, 0], y: [0, -20, 10, 0] }
        }
        transition={{ duration: 36, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Organic bezier network */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="ambient-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#162539" stopOpacity="0" />
            <stop offset="40%" stopColor="#334537" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#0B9C4A" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#162539" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[
          { d: 'M -80 220 C 180 40, 420 380, 720 160 S 1180 60, 1680 280', dur: 24 },
          { d: 'M -40 520 C 260 680, 560 360, 900 580 S 1380 700, 1720 480', dur: 30 },
          { d: 'M 200 -40 C 360 180, 520 80, 780 260 S 1100 420, 1480 180', dur: 26 },
          { d: 'M 80 780 C 340 620, 640 820, 980 640 S 1400 500, 1800 700', dur: 34 },
        ].map((path, i) => (
          <g key={path.d} opacity={0.22}>
            <path d={path.d} fill="none" stroke="#334537" strokeWidth="1" strokeOpacity="0.12" />
            {!reduceMotion && (
              <motion.path
                d={path.d}
                fill="none"
                stroke="url(#ambient-stroke)"
                strokeWidth="1.25"
                strokeDasharray="4 28"
                animate={{ strokeDashoffset: [0, -160] }}
                transition={{ duration: path.dur, repeat: Infinity, ease: 'linear', delay: i * 1.2 }}
              />
            )}
            {!reduceMotion && (
              <circle r="2.5" fill="#0B9C4A" opacity="0.35">
                <animateMotion dur={`${path.dur * 0.85}s`} repeatCount="indefinite" path={path.d} />
              </circle>
            )}
          </g>
        ))}
      </svg>

      {/* Tiny neural nodes */}
      {nodes.map((node, i) => (
        <motion.span
          key={`${node.x}-${node.y}`}
          className="absolute h-1 w-1 rounded-full bg-[#0B9C4A]/40"
          style={{ left: node.x, top: node.y }}
          animate={
            reduceMotion
              ? undefined
              : { opacity: [0.15, 0.55, 0.15], scale: [1, 1.6, 1] }
          }
          transition={{
            duration: 4.5 + i * 0.35,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        />
      ))}

      {/* Drift particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#162539]/25"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -18, 8, 0], x: [0, 10, -6, 0], opacity: [0.1, 0.35, 0.12] }
          }
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}

      {/* Ultra-soft noise */}
      <div className="hero-noise absolute inset-0" />
    </div>
  );
};
