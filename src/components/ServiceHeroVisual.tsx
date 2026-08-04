import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';

interface ServiceHeroVisualProps {
  serviceId: string;
  serviceType: 'ai' | 'software' | 'integrations' | 'analytics';
}

export const ServiceHeroVisual: React.FC<ServiceHeroVisualProps> = ({
  serviceId,
  serviceType
}) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 50, damping: 20 });
  const springY = useSpring(my, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(springY, [-36, 36], [4, -4]);
  const rotateY = useTransform(springX, [-36, 36], [-5, 5]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 60);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 60);
  };

  // Render specific SVG visual based on serviceId
  const renderVisual = () => {
    switch (serviceId) {
      case 'ai-strategy-consulting':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Roadmap Timeline */}
            <path d="M 40 180 Q 160 80 280 180" stroke="#162539" strokeOpacity="0.1" strokeWidth="2" strokeDasharray="4 4" />
            <motion.path
              d="M 40 180 Q 160 80 280 180"
              stroke="#0B9C4A"
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            {/* Nodes along the path */}
            {[
              { label: 'Readiness', x: 40, y: 180, delay: 0.1 },
              { label: 'Discovery', x: 100, y: 135, delay: 0.3 },
              { label: 'Architecture', x: 160, y: 110, delay: 0.5 },
              { label: 'PoC Build', x: 220, y: 135, delay: 0.7 },
              { label: 'Roadmap', x: 280, y: 180, delay: 0.9 }
            ].map((node, i) => (
              <g key={i}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="6"
                  fill="#fff"
                  stroke="#0B9C4A"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: node.delay, duration: 0.4 }}
                />
                <motion.text
                  x={node.x}
                  y={node.y - 12}
                  textAnchor="middle"
                  fill="#162539"
                  className="font-mono text-[9px] font-bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: node.delay + 0.1 }}
                >
                  {node.label}
                </motion.text>
              </g>
            ))}
            <rect x="80" y="210" width="160" height="32" rx="6" fill="rgba(11,156,74,0.05)" stroke="#0B9C4A" strokeOpacity="0.15" />
            <text x="160" y="230" textAnchor="middle" fill="#0B9C4A" className="text-[10px] font-bold">Strategic ROI Plan Generated</text>
          </svg>
        );

      case 'ai-agent-development':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Multi-Agent Orchestrator */}
            <circle cx="160" cy="110" r="45" fill="rgba(11,156,74,0.04)" stroke="#0B9C4A" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="160" cy="110" r="14" fill="#0B9C4A" />
            <text x="160" y="113" textAnchor="middle" fill="#fff" className="font-mono text-[9px] font-bold">Orchestrator</text>

            {[
              { label: 'Ingest Agent', x: 75, y: 70, icon: 'download' },
              { label: 'LLM Reasoner', x: 245, y: 70, icon: 'psychology' },
              { label: 'Tool Caller', x: 75, y: 160, icon: 'build' },
              { label: 'Output Agent', x: 245, y: 160, icon: 'check_circle' }
            ].map((node, i) => (
              <g key={i}>
                <line x1="160" y1="110" x2={node.x} y2={node.y} stroke="#162539" strokeOpacity="0.1" strokeWidth="1.5" />
                <motion.line
                  x1="160"
                  y1="110"
                  x2={node.x}
                  y2={node.y}
                  stroke="#0B9C4A"
                  strokeWidth="2"
                  strokeDasharray="4 8"
                  initial={{ strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: -24 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <rect x={node.x - 45} y={node.y - 18} width="90" height="36" rx="8" fill="#fff" stroke="rgba(22,37,57,0.12)" strokeWidth="1" />
                <text x={node.x} y={node.y - 4} textAnchor="middle" fill="#162539" className="text-[10px] font-semibold">{node.label}</text>
                <text x={node.x} y={node.y + 10} textAnchor="middle" fill="rgba(11,156,74,0.8)" className="font-mono text-[8px] uppercase tracking-wider">Active</text>
              </g>
            ))}
          </svg>
        );

      case 'ai-chatbot-development':
        return (
          <div className="p-5 h-[230px] flex flex-col justify-end gap-3.5 bg-surface-container-low/30 rounded-xl m-2 border border-outline/5 overflow-hidden">
            {/* Mock Chat bubbles */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-surface border border-outline/10 text-[12px] p-3 rounded-2xl rounded-bl-none max-w-[80%] shadow-sm self-start"
            >
              <div className="font-semibold text-[10px] text-outline mb-0.5">User</div>
              Can you extract invoice details from my file?
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-primary text-white text-[12px] p-3 rounded-2xl rounded-br-none max-w-[85%] shadow-sm self-end"
            >
              <div className="font-mono font-bold text-[9px] text-[#c0d5c2] mb-0.5 flex items-center gap-1">
                <span className="material-symbols-outlined text-[10px]">smart_toy</span>
                Elevate AI Assistant
              </div>
              Absolutely. Document parsed. Total: **$1,420.50** (Tax matched). Uploaded to CRM database.
            </motion.div>
          </div>
        );

      case 'voice-ai-solutions':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Audio Wave Visualizer */}
            <g transform="translate(40, 110)">
              {[8, 16, 28, 48, 72, 96, 64, 48, 36, 18, 24, 48, 84, 52, 28, 12, 6].map((h, i) => (
                <motion.rect
                  key={i}
                  x={i * 14}
                  y={-h / 2}
                  width="5.5"
                  height={h}
                  rx="2.5"
                  fill={i % 2 === 0 ? "#0B9C4A" : "#162539"}
                  fillOpacity={i % 2 === 0 ? 0.95 : 0.2}
                  animate={{
                    height: [h, h * 0.4, h * 1.3, h],
                    y: [-h / 2, -h * 0.2, -h * 0.65, -h / 2]
                  }}
                  transition={{
                    duration: 1.2 + (i % 3) * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </g>
            <text x="160" y="210" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Latency Index: &lt; 145ms</text>
            <text x="160" y="226" textAnchor="middle" fill="#0B9C4A" className="font-mono text-[9px] font-bold uppercase tracking-widest">Bi-directional Speech</text>
          </svg>
        );

      case 'generative-ai-dev':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* AI Generator Canvas */}
            <rect x="40" y="40" width="240" height="150" rx="10" fill="#fff" stroke="rgba(22,37,57,0.1)" strokeWidth="1.25" />
            <path d="M 50 50 L 120 50" stroke="#0B9C4A" strokeWidth="3" strokeLinecap="round" />
            
            {/* Generating text lines */}
            {[70, 95, 120, 145].map((y, idx) => (
              <motion.line
                key={idx}
                x1="60"
                y1={y}
                x2="260"
                y2={y}
                stroke="#162539"
                strokeWidth="2.5"
                strokeOpacity="0.08"
                strokeDasharray="200"
                initial={{ strokeDashoffset: 200 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ delay: idx * 0.3, duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
              />
            ))}
            
            <circle cx="230" cy="80" r="16" fill="rgba(11,156,74,0.06)" stroke="#0B9C4A" strokeOpacity="0.15" />
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <path d="M 230 72 L 230 88 M 222 80 L 238 80" stroke="#0B9C4A" strokeWidth="1.5" />
            </motion.span>
            <text x="160" y="215" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Structured Copywriting Pipeline</text>
          </svg>
        );

      case 'rag-systems':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Vector index lookup */}
            <rect x="30" y="60" width="75" height="42" rx="6" fill="#fff" stroke="rgba(22,37,57,0.12)" />
            <text x="67.5" y="86" textAnchor="middle" fill="#162539" className="text-[11px] font-semibold">PDF Files</text>

            <rect x="215" y="60" width="75" height="42" rx="6" fill="#fff" stroke="rgba(22,37,57,0.12)" />
            <text x="252.5" y="86" textAnchor="middle" fill="#162539" className="text-[11px] font-semibold">Vector DB</text>

            <line x1="105" y1="81" x2="215" y2="81" stroke="#162539" strokeOpacity="0.1" strokeWidth="2" strokeDasharray="3 3" />
            <motion.circle
              cx="105"
              cy="81"
              r="4"
              fill="#0B9C4A"
              animate={{ cx: [105, 215] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            <rect x="95" y="150" width="130" height="46" rx="8" fill="rgba(11,156,74,0.06)" stroke="#0B9C4A" strokeWidth="1" />
            <text x="160" y="171" textAnchor="middle" fill="#162539" className="text-[10px] font-semibold">RAG Retrieval Answer</text>
            <text x="160" y="184" textAnchor="middle" fill="#0B9C4A" className="font-mono text-[8px]">Source Citation Validated</text>
          </svg>
        );

      case 'ai-automation-workflows':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Logic flowchart triggers */}
            <g transform="translate(10, 20)">
              <rect x="20" y="80" width="70" height="34" rx="6" fill="#fff" stroke="rgba(22,37,57,0.12)" />
              <text x="55" y="101" textAnchor="middle" fill="#162539" className="text-[10px] font-semibold">CRM Trigger</text>

              <line x1="90" y1="97" x2="130" y2="97" stroke="#162539" strokeOpacity="0.1" strokeWidth="1.5" />
              <motion.circle cx="90" cy="97" r="3" fill="#0B9C4A" animate={{ cx: [90, 130] }} transition={{ duration: 1.5, repeat: Infinity }} />

              <rect x="130" y="72" width="60" height="50" rx="8" fill="rgba(11,156,74,0.05)" stroke="#0B9C4A" strokeWidth="1" />
              <text x="160" y="94" textAnchor="middle" fill="#0B9C4A" className="text-[10px] font-bold">AI Reason</text>
              <text x="160" y="107" textAnchor="middle" fill="#162539" className="text-[8px] opacity-75">Router</text>

              <line x1="190" y1="97" x2="230" y2="97" stroke="#162539" strokeOpacity="0.1" strokeWidth="1.5" />
              <motion.circle cx="190" cy="97" r="3" fill="#0B9C4A" animate={{ cx: [190, 230] }} transition={{ duration: 1.5, repeat: Infinity }} />

              <rect x="230" y="80" width="70" height="34" rx="6" fill="#fff" stroke="rgba(22,37,57,0.12)" />
              <text x="265" y="101" textAnchor="middle" fill="#162539" className="text-[10px] font-semibold">Slack Alert</text>
            </g>
            <text x="160" y="210" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Automated Action Engine</text>
          </svg>
        );

      case 'document-ai':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Scanned Document Scanner */}
            <rect x="70" y="30" width="180" height="150" rx="8" fill="#fff" stroke="rgba(22,37,57,0.12)" strokeWidth="1.5" />
            
            {/* Glowing Scan highlight boxes */}
            <rect x="85" y="50" width="70" height="16" rx="3" fill="rgba(11,156,74,0.08)" stroke="#0B9C4A" strokeWidth="1" />
            <text x="120" y="61" textAnchor="middle" fill="#0B9C4A" className="font-mono text-[8px] font-bold">VENDOR NAME</text>

            <rect x="85" y="80" width="150" height="36" rx="4" fill="rgba(22,37,57,0.03)" />
            <line x1="95" y1="90" x2="225" y2="90" stroke="#162539" strokeOpacity="0.15" />
            <line x1="95" y1="106" x2="185" y2="106" stroke="#162539" strokeOpacity="0.15" />

            <rect x="175" y="132" width="60" height="18" rx="3" fill="rgba(11,156,74,0.08)" stroke="#0B9C4A" strokeWidth="1" />
            <text x="205" y="144" textAnchor="middle" fill="#0B9C4A" className="font-mono text-[8px] font-bold">TOTAL: $1,420</text>

            {/* Horizontal scan line */}
            <motion.line
              x1="65"
              y1="40"
              x2="255"
              y2="40"
              stroke="#0B9C4A"
              strokeWidth="2.25"
              animate={{ y: [0, 130, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <text x="160" y="215" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Invoice OCR Extract System</text>
          </svg>
        );

      case 'computer-vision':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Vision detector mapping */}
            <rect x="60" y="40" width="200" height="130" rx="10" fill="rgba(22,37,57,0.03)" stroke="rgba(22,37,57,0.1)" />
            
            {/* Bounding box mapping */}
            <motion.rect
              x="90"
              y="60"
              width="100"
              height="80"
              rx="4"
              stroke="#0B9C4A"
              strokeWidth="2"
              fill="rgba(11,156,74,0.05)"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <rect x="90" y="44" width="70" height="16" fill="#0B9C4A" rx="2" />
            <text x="125" y="55" textAnchor="middle" fill="#fff" className="font-mono text-[9px] font-bold">Defect [99%]</text>

            <circle cx="140" cy="100" r="4" fill="#0B9C4A" />
            <line x1="90" y1="100" x2="190" y2="100" stroke="#0B9C4A" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="140" y1="60" x2="140" y2="140" stroke="#0B9C4A" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="2 2" />

            <text x="160" y="205" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Assembly Inspection Model</text>
          </svg>
        );

      case 'machine-learning-solutions':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Trend regression chart */}
            <line x1="50" y1="180" x2="270" y2="180" stroke="#162539" strokeOpacity="0.2" strokeWidth="1.5" />
            <line x1="50" y1="60" x2="50" y2="180" stroke="#162539" strokeOpacity="0.2" strokeWidth="1.5" />

            {/* Regression curve */}
            <motion.path
              d="M 50 170 Q 150 150 270 70"
              stroke="#0B9C4A"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />

            {/* Scattered dots */}
            {[
              { x: 75, y: 155 }, { x: 100, y: 165 }, { x: 125, y: 130 },
              { x: 160, y: 142 }, { x: 190, y: 105 }, { x: 220, y: 110 },
              { x: 250, y: 76 }
            ].map((pt, idx) => (
              <circle key={idx} cx={pt.x} cy={pt.y} r="4.5" fill="#162539" fillOpacity="0.4" />
            ))}

            <text x="160" y="215" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Predictive Demand Forecast</text>
          </svg>
        );

      case 'custom-software-dev':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* SaaS Admin panel */}
            <rect x="40" y="40" width="240" height="150" rx="10" fill="#fff" stroke="rgba(22,37,57,0.12)" strokeWidth="1.5" />
            
            {/* Header bar */}
            <rect x="40" y="40" width="240" height="24" fill="rgba(22,37,57,0.03)" rx="10" />
            <circle cx="55" cy="52" r="3" fill="#ea580c" />
            <circle cx="65" cy="52" r="3" fill="#eab308" />
            <circle cx="75" cy="52" r="3" fill="#16a34a" />

            {/* Sidebar & content mockups */}
            <rect x="50" y="74" width="40" height="106" rx="4" fill="rgba(22,37,57,0.02)" />
            <rect x="100" y="74" width="170" height="42" rx="6" fill="rgba(11,156,74,0.05)" stroke="#0B9C4A" strokeOpacity="0.1" />
            <line x1="110" y1="95" x2="220" y2="95" stroke="#0B9C4A" strokeWidth="2.5" />

            <rect x="100" y="126" width="80" height="54" rx="4" fill="rgba(22,37,57,0.02)" />
            <rect x="190" y="126" width="80" height="54" rx="4" fill="rgba(22,37,57,0.02)" />
            <text x="160" y="215" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Custom SaaS Framework</text>
          </svg>
        );

      case 'web-development':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Editorial Website Mockup */}
            <rect x="30" y="40" width="260" height="150" rx="10" fill="#fff" stroke="rgba(22,37,57,0.12)" />
            
            {/* Grid structure lines */}
            <line x1="110" y1="40" x2="110" y2="190" stroke="rgba(22,37,57,0.06)" />
            <line x1="210" y1="40" x2="210" y2="190" stroke="rgba(22,37,57,0.06)" />

            <rect x="45" y="55" width="50" height="34" rx="4" fill="rgba(11,156,74,0.06)" stroke="#0B9C4A" strokeOpacity="0.15" />
            <rect x="125" y="55" width="145" height="12" rx="2" fill="rgba(22,37,57,0.04)" />
            <rect x="125" y="75" width="105" height="8" rx="2" fill="rgba(22,37,57,0.03)" />

            <rect x="45" y="105" width="230" height="70" rx="6" fill="rgba(22,37,57,0.02)" />
            <text x="160" y="215" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Speed-Optimized Next.js Node</text>
          </svg>
        );

      case 'mobile-app-development':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Phone Frame */}
            <rect x="110" y="20" width="100" height="190" rx="18" fill="#162539" />
            <rect x="115" y="25" width="90" height="180" rx="14" fill="#fff" />
            
            <circle cx="160" cy="35" r="4.5" fill="#162539" />
            <rect x="130" y="52" width="60" height="12" rx="3" fill="rgba(11,156,74,0.08)" stroke="#0B9C4A" strokeWidth="0.75" />
            
            <rect x="125" y="75" width="70" height="42" rx="6" fill="rgba(22,37,57,0.03)" />
            <circle cx="140" cy="96" r="8" fill="rgba(22,37,57,0.06)" />
            
            <rect x="125" y="127" width="70" height="32" rx="4" fill="rgba(22,37,57,0.03)" />
            <circle cx="160" cy="190" r="6" stroke="rgba(22,37,57,0.15)" strokeWidth="1" />
            <text x="160" y="234" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Native iOS & Android App</text>
          </svg>
        );

      case 'backend-development':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* IDE Console */}
            <rect x="40" y="40" width="240" height="150" rx="8" fill="#1c2a22" />
            
            {/* Window Controls */}
            <circle cx="55" cy="52" r="3" fill="#ea580c" />
            <circle cx="65" cy="52" r="3" fill="#eab308" />
            <circle cx="75" cy="52" r="3" fill="#16a34a" />

            {/* Mock API Request Badges */}
            <rect x="90" y="46" width="34" height="12" rx="3" fill="#0B9C4A" />
            <text x="107" y="55" textAnchor="middle" fill="#fff" className="font-mono text-[8px] font-bold">POST</text>
            
            <text x="132" y="55" fill="#fff" className="font-mono text-[9px] font-bold">/v1/query</text>
            
            <rect x="220" y="46" width="45" height="12" rx="3" fill="rgba(11,156,74,0.15)" stroke="#0B9C4A" strokeWidth="0.5" />
            <text x="242.5" y="55" textAnchor="middle" fill="#0B9C4A" className="font-mono text-[7.5px] font-bold">200 OK</text>

            <line x1="40" y1="66" x2="280" y2="66" stroke="rgba(255,255,255,0.08)" strokeWidth="0.75" />

            {/* JSON Response lines */}
            {[
              { text: "{", color: "#fff" },
              { text: "  \"status\": \"success\",", color: "#b7ccb9" },
              { text: "  \"latency\": \"14ms\",", color: "#0B9C4A" },
              { text: "  \"model\": \"elevate-v1\",", color: "#b7ccb9" },
              { text: "  \"active\": true", color: "#b7ccb9" },
              { text: "}", color: "#fff" }
            ].map((line, idx) => (
              <text
                key={idx}
                x="55"
                y={84 + idx * 16}
                fill={line.color}
                className="font-mono text-[9px] font-medium leading-none"
              >
                {line.text}
              </text>
            ))}
            <text x="160" y="215" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Type-Safe API Router</text>
          </svg>
        );

      case 'frontend-development':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Component Tree */}
            <rect x="120" y="40" width="80" height="28" rx="6" fill="#fff" stroke="#0B9C4A" strokeWidth="1.5" />
            <text x="160" y="57" textAnchor="middle" fill="#162539" className="font-mono text-[10px] font-bold">&lt;App /&gt;</text>

            <line x1="160" y1="68" x2="160" y2="105" stroke="#162539" strokeOpacity="0.1" strokeWidth="1.5" />
            <line x1="90" y1="105" x2="230" y2="105" stroke="#162539" strokeOpacity="0.1" strokeWidth="1.5" />

            <line x1="90" y1="105" x2="90" y2="120" stroke="#162539" strokeOpacity="0.1" strokeWidth="1.5" />
            <line x1="230" y1="105" x2="230" y2="120" stroke="#162539" strokeOpacity="0.1" strokeWidth="1.5" />

            <rect x="50" y="120" width="80" height="28" rx="6" fill="#fff" stroke="rgba(22,37,57,0.12)" />
            <text x="90" y="137" textAnchor="middle" fill="#162539" className="font-mono text-[9px] font-semibold">&lt;Header /&gt;</text>

            <rect x="190" y="120" width="80" height="28" rx="6" fill="#fff" stroke="rgba(22,37,57,0.12)" />
            <text x="230" y="137" textAnchor="middle" fill="#162539" className="font-mono text-[9px] font-semibold">&lt;Grid /&gt;</text>

            <line x1="230" y1="148" x2="230" y2="175" stroke="#162539" strokeOpacity="0.1" strokeWidth="1.5" />
            <rect x="190" y="175" width="80" height="28" rx="6" fill="rgba(11,156,74,0.05)" stroke="#0B9C4A" strokeOpacity="0.2" />
            <text x="230" y="192" textAnchor="middle" fill="#0B9C4A" className="font-mono text-[9px] font-bold">&lt;Button /&gt;</text>
          </svg>
        );

      case 'cloud-solutions':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* DevOps container cluster */}
            <circle cx="160" cy="110" r="50" fill="rgba(22,37,57,0.02)" stroke="rgba(22,37,57,0.06)" />
            
            {/* Floating Kubernetes pods */}
            {[
              { label: 'Ingress', x: 160, y: 60, icon: 'dns' },
              { label: 'Service A', x: 110, y: 130, icon: 'deployed_code' },
              { label: 'Service B', x: 210, y: 130, icon: 'deployed_code' }
            ].map((pod, i) => (
              <g key={i}>
                <circle cx={pod.x} cy={pod.y} r="22" fill="#fff" stroke="rgba(22,37,57,0.12)" strokeWidth="1" />
                <span className="material-symbols-outlined text-primary text-[15px] absolute" style={{ left: pod.x - 7.5, top: pod.y - 7.5 }} />
                <motion.circle
                  cx={pod.x}
                  cy={pod.y}
                  r="24"
                  stroke="#0B9C4A"
                  strokeWidth="1"
                  strokeDasharray="2 6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "linear" }}
                />
                <text x={pod.x} y={pod.y + 34} textAnchor="middle" fill="#162539" className="font-mono text-[8px] font-bold">{pod.label}</text>
              </g>
            ))}
            <text x="160" y="215" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">DevOps CI/CD Kubernetes Pods</text>
          </svg>
        );

      case 'integrations':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* Logo synchronization flows */}
            <rect x="30" y="90" width="80" height="36" rx="6" fill="#fff" stroke="rgba(22,37,57,0.1)" />
            <text x="70" y="112" textAnchor="middle" fill="#162539" className="font-display text-[12px] font-bold">Stripe</text>

            <rect x="210" y="90" width="80" height="36" rx="6" fill="#fff" stroke="rgba(22,37,57,0.1)" />
            <text x="250" y="112" textAnchor="middle" fill="#162539" className="font-display text-[12px] font-bold">HubSpot</text>

            <path d="M 110 108 Q 160 88 210 108" stroke="#162539" strokeOpacity="0.1" strokeWidth="1.5" />
            <path d="M 110 108 Q 160 128 210 108" stroke="#162539" strokeOpacity="0.1" strokeWidth="1.5" />

            <motion.path
              d="M 110 108 Q 160 88 210 108"
              stroke="#0B9C4A"
              strokeWidth="2"
              strokeDasharray="5 15"
              animate={{ strokeDashoffset: -20 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 210 108 Q 160 128 110 108"
              stroke="#0B9C4A"
              strokeWidth="2"
              strokeDasharray="5 15"
              animate={{ strokeDashoffset: -20 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <text x="160" y="170" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Secure API Sync Channels</text>
          </svg>
        );

      case 'data-analytics':
      case 'analytics':
        return (
          <svg viewBox="0 0 320 260" className="w-full h-auto px-2 pt-2" fill="none">
            {/* BI Analytics graph */}
            <rect x="40" y="40" width="240" height="140" rx="8" fill="#fff" stroke="rgba(22,37,57,0.1)" />
            
            {/* Bar charts */}
            {[
              { x: 60, h: 60 }, { x: 90, h: 90 }, { x: 120, h: 70 },
              { x: 150, h: 110 }, { x: 180, h: 100 }, { x: 210, h: 130 },
              { x: 240, h: 80 }
            ].map((bar, i) => (
              <motion.rect
                key={i}
                x={bar.x}
                y={150 - bar.h}
                width="16"
                height={bar.h}
                rx="3"
                fill="#0B9C4A"
                fillOpacity="0.85"
                initial={{ height: 0, y: 150 }}
                animate={{ height: bar.h, y: 150 - bar.h }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              />
            ))}
            <text x="160" y="215" textAnchor="middle" fill="#162539" className="text-[12px] font-semibold">Real-Time Intelligence Dashboard</text>
          </svg>
        );

      default:
        // Elegant Green Shade Placeholder
        return (
          <div className="relative h-[230px] w-full rounded-2xl bg-gradient-to-tr from-[#0b9c4a]/10 to-[#162539]/5 overflow-hidden flex items-center justify-center border border-outline/10 m-2 shadow-inner">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(11,156,74,0.15),transparent_60%)]" />
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.7, 0.9, 0.7]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-32 h-32 rounded-full bg-[#0b9c4a]/8 blur-xl"
            />
            <span className="material-symbols-outlined text-[64px] text-primary/30 relative z-10">
              deployed_code
            </span>
          </div>
        );
    }
  };

  return (
    <motion.div
      ref={ref}
      className="relative mx-auto w-full max-w-[450px]"
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={
        reduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }
      }
      initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute -inset-4 rounded-[24px] bg-[radial-gradient(circle_at_50%_40%,rgba(11,156,74,0.1),transparent_65%)] blur-xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-[0_20px_50px_-24px_rgba(22,37,57,0.2),0_0_0_1px_rgba(22,37,57,0.02)] backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-[#162539]/06 px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0B9C4A] opacity-35" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0B9C4A]" />
            </span>
            <span className="font-display text-[11px] font-semibold tracking-[-0.01em] text-on-surface">
              Capability Visualizer
            </span>
          </div>
          <span className="rounded-full bg-[#0B9C4A]/10 px-2 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-[#0B9C4A]">
            Active
          </span>
        </div>

        {/* Dynamic Graphic Render */}
        <div className="bg-surface/30">
          {renderVisual()}
        </div>
      </div>
    </motion.div>
  );
};
