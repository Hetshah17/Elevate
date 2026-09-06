import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';

const NODES = [
  { id: 'ingest', label: 'Ingest', sub: 'Events', x: 24, y: 68, core: false },
  { id: 'llm', label: 'LLM', sub: 'Reasoning', x: 156, y: 40, core: true },
  { id: 'agents', label: 'Agents', sub: 'Orchestrate', x: 304, y: 68, core: true },
  { id: 'apps', label: 'Apps', sub: 'Products', x: 156, y: 188, core: false },
  { id: 'auto', label: 'Automate', sub: 'Workflows', x: 24, y: 236, core: false },
  { id: 'scale', label: 'Scale', sub: 'Cloud', x: 304, y: 236, core: false },
] as const;

const LINKS: { from: string; to: string; curve?: string }[] = [
  { from: 'ingest', to: 'llm' },
  { from: 'llm', to: 'agents' },
  { from: 'agents', to: 'apps' },
  { from: 'ingest', to: 'auto' },
  { from: 'auto', to: 'apps' },
  { from: 'apps', to: 'scale' },
  { from: 'agents', to: 'scale' },
];

function nodeById(id: string) {
  return NODES.find((n) => n.id === id)!;
}

function linkPath(from: string, to: string) {
  const a = nodeById(from);
  const b = nodeById(to);
  const x1 = a.x + 56;
  const y1 = a.y + 26;
  const x2 = b.x + 56;
  const y2 = b.y + 26;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - 12;
  return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
}

export const HeroVisual: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 50, damping: 20 });
  const springY = useSpring(my, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(springY, [-36, 36], [5, -5]);
  const rotateY = useTransform(springX, [-36, 36], [-6, 6]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 72);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 72);
  };

  return (
    <motion.div
      ref={ref}
      className="hero-visual relative mx-auto w-full max-w-[500px]"
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={
        reduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }
      }
      initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute -inset-6 rounded-[28px] bg-[radial-gradient(circle_at_50%_40%,rgba(11,156,74,0.14),transparent_65%)] blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/60 bg-white/55 shadow-[0_24px_80px_-28px_rgba(22,37,57,0.28),0_0_0_1px_rgba(22,37,57,0.04)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-[#162539]/06 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0B9C4A] opacity-30" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0B9C4A]" />
            </span>
            <span className="font-display text-[12px] font-medium tracking-[-0.01em] text-on-surface">
              Intelligence Graph
            </span>
          </div>
          <span className="rounded-full bg-[#0B9C4A]/10 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#0B9C4A]">
            Live
          </span>
        </div>

        <svg viewBox="0 0 432 320" className="h-auto w-full px-1 pt-1" fill="none">
          <defs>
            <linearGradient id="viz-flow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0B9C4A" stopOpacity="0" />
              <stop offset="50%" stopColor="#0B9C4A" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0B9C4A" stopOpacity="0" />
            </linearGradient>
            <filter id="node-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {LINKS.map((link, i) => {
            const d = linkPath(link.from, link.to);
            return (
              <g key={`${link.from}-${link.to}`}>
                <motion.path
                  d={d}
                  stroke="#162539"
                  strokeOpacity="0.1"
                  strokeWidth="1.25"
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 1.25 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                />
                {!reduceMotion && (
                  <>
                    <motion.path
                      d={d}
                      stroke="url(#viz-flow)"
                      strokeWidth="1.75"
                      strokeDasharray="8 20"
                      initial={{ strokeDashoffset: 0 }}
                      animate={{ strokeDashoffset: -64 }}
                      transition={{
                        duration: 2.4 + i * 0.2,
                        repeat: Infinity,
                        ease: 'linear',
                        delay: 1.8 + i * 0.1,
                      }}
                    />
                    <circle r="2.25" fill="#0B9C4A" opacity="0.7">
                      <animateMotion
                        dur={`${3.2 + i * 0.35}s`}
                        repeatCount="indefinite"
                        path={d}
                        begin={`${1.6 + i * 0.12}s`}
                      />
                    </circle>
                  </>
                )}
              </g>
            );
          })}

          {NODES.map((node, i) => (
            <motion.g
              key={node.id}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.35 + i * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: `${node.x + 56}px ${node.y + 26}px` }}
            >
              <rect
                x={node.x}
                y={node.y}
                width="112"
                height="52"
                rx="12"
                fill={node.core ? 'rgba(11,156,74,0.06)' : 'rgba(255,255,255,0.92)'}
                stroke={node.core ? '#0B9C4A' : 'rgba(22,37,57,0.12)'}
                strokeWidth="1"
                filter={node.core ? 'url(#node-glow)' : undefined}
              />
              <text
                x={node.x + 56}
                y={node.y + 22}
                textAnchor="middle"
                fill="#162539"
                style={{
                  fontFamily: 'Geist, Inter, sans-serif',
                  fontSize: 12,
                  fontWeight: 560,
                  letterSpacing: '-0.02em',
                }}
              >
                {node.label}
              </text>
              <text
                x={node.x + 56}
                y={node.y + 38}
                textAnchor="middle"
                fill="#64707a"
                style={{
                  fontFamily: 'Geist, Inter, sans-serif',
                  fontSize: 10,
                  letterSpacing: '0.01em',
                }}
              >
                {node.sub}
              </text>
              {node.core && (
                <motion.circle
                  cx={node.x + 100}
                  cy={node.y + 12}
                  r="3"
                  fill="#0B9C4A"
                  animate={
                    reduceMotion ? undefined : { opacity: [0.35, 1, 0.35], scale: [1, 1.35, 1] }
                  }
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
            </motion.g>
          ))}
        </svg>

        <div className="flex flex-wrap gap-2 border-t border-[#162539]/06 px-5 py-3.5">
          {['< 120ms hop', 'Multi-agent', 'Encrypted'].map((chip, i) => (
            <motion.span
              key={chip}
              className="rounded-full border border-[#162539]/08 bg-white/70 px-3 py-1 text-[11px] tracking-[-0.01em] text-on-surface-variant backdrop-blur-sm"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9 + i * 0.08 }}
            >
              {chip}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
