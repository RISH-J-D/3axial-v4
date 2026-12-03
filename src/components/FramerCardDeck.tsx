import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export interface DeckCardItem {
  id: string | number;
  num: string;
  title: string;
  desc: string;
  tag?: string;
  accentColor: string; // Logo colors: #1270F9, #F47106, #28A44A
  detailedScope?: string[];
  deliverables?: string[];
  standards?: string;
  software?: string;
}

interface FramerCardDeckProps {
  items: DeckCardItem[];
  onAction?: (serviceTitle?: string) => void;
}

export const FramerCardDeck: React.FC<FramerCardDeckProps> = ({
  items,
  onAction,
}) => {
  const [flippedCardId, setFlippedCardId] = useState<string | number | null>(null);
  const lastPointerType = React.useRef<string>('mouse');

  return (
    <div className="w-full overflow-visible flex flex-col items-center justify-center select-none">
      {/* Evenly Distributed Responsive Grid (1 col mobile, 2 tablet, 3 small laptop, 5 single-line desktop) */}
      <div
        className="w-full max-w-[100rem] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 xl:gap-4 py-4 items-stretch"
        style={{ perspective: 1400 }}
      >
        {items.map((item, idx) => {
          const isFlipped = flippedCardId === item.id;
          const solidThemes = [
            { bg: '#e3f1ff', border: '#99ccff', borderTop: '#1270F9', title: '#0c2340', sub: '#1e3a5f', kicker: '#1270F9', badge: '#1270F9', btnBg: '#1270F9', divider: 'rgba(18,112,249,0.18)' },
            { bg: '#fff0e2', border: '#ffcfa3', borderTop: '#F47106', title: '#2c1506', sub: '#4a2511', kicker: '#c95000', badge: '#F47106', btnBg: '#F47106', divider: 'rgba(244,113,6,0.18)' },
            { bg: '#e6f7ec', border: '#9ee0b8', borderTop: '#28A44A', title: '#0b3b1e', sub: '#14532d', kicker: '#166534', badge: '#28A44A', btnBg: '#28A44A', divider: 'rgba(40,164,74,0.18)' },
            { bg: '#ebf1f7', border: '#b8c7d9', borderTop: '#1270F9', title: '#0f172a', sub: '#334155', kicker: '#007acc', badge: '#14213D', btnBg: '#1270F9', divider: 'rgba(15,23,42,0.14)' },
            { bg: '#eceeff', border: '#bdc4ff', borderTop: '#F47106', title: '#141b4d', sub: '#2b3467', kicker: '#c95000', badge: '#F47106', btnBg: '#F47106', divider: 'rgba(20,27,77,0.15)' },
          ];
          const theme = solidThemes[idx % solidThemes.length];

          return (
            <ScrollReveal
              key={item.id}
              delay={idx * 0.06}
              className="relative h-full min-h-[395px] w-full"
            >
            <div
              onPointerEnter={(e) => {
                lastPointerType.current = e.pointerType;
                if (e.pointerType === 'mouse') {
                  setFlippedCardId(item.id);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setFlippedCardId((prev) => (prev === item.id ? null : prev));
                }
              }}
              onPointerDown={(e) => {
                lastPointerType.current = e.pointerType;
              }}
              onClick={() => {
                if (lastPointerType.current !== 'mouse') {
                  setFlippedCardId((prev) => (prev === item.id ? null : item.id));
                }
              }}
              onFocus={() => setFlippedCardId(item.id)}
              onBlur={() => setFlippedCardId((prev) => (prev === item.id ? null : prev))}
              tabIndex={0}
              role="button"
              aria-label={`${item.title} - Hover or focus to flip card and view full details`}
              className="relative w-full h-full cursor-pointer outline-none"
              style={{ perspective: 1400 }}
            >
              <motion.div
                style={{
                  transformStyle: 'preserve-3d',
                  display: 'grid',
                }}
                animate={{
                  y: isFlipped ? -6 : 0,
                  scale: isFlipped ? 1.02 : 1,
                  rotateY: isFlipped ? 180 : 0,
                  boxShadow: isFlipped
                    ? '0 22px 45px -12px rgba(15, 23, 42, 0.20)'
                    : '0 8px 22px -6px rgba(15, 23, 42, 0.08)',
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative w-full h-full rounded-none"
              >
                {/* ================= CARD FRONT FACE ================= */}
                <div
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                    borderTopColor: theme.borderTop,
                    color: theme.title,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="[grid-area:1/1] w-full h-full p-5 xl:p-6 rounded-none border border-t-[4px] flex flex-col justify-between text-left"
                >
                  {/* Top: Step Badge, Tag, Title & Content */}
                  <div className="space-y-3.5 relative z-10">
                    {item.tag && (
                      <div className="flex items-center gap-2.5">
                        <span
                          style={{ backgroundColor: theme.badge }}
                          className="arch-step-badge w-6 h-6 text-[11px]"
                        >
                          {idx + 1}
                        </span>
                        <span
                          style={{ color: theme.kicker }}
                          className="font-mono text-xs uppercase tracking-[0.12em] font-bold truncate"
                        >
                          {item.tag}
                        </span>
                      </div>
                    )}

                    <h3 style={{ color: theme.title }} className="font-display font-bold uppercase text-xl leading-[1.15] tracking-tight">
                      {item.title}
                    </h3>

                    <p style={{ color: theme.sub }} className="text-sm xl:text-[15px] leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>

                  {/* Bottom: Hover to flip prompt */}
                  <div style={{ borderTopColor: theme.divider }} className="relative z-10 pt-3 mt-4 border-t flex items-center justify-between gap-1">
                    <span style={{ color: theme.kicker }} className="text-xs font-mono font-bold">
                      <span className="hidden sm:inline">Hover to flip</span>
                      <span className="sm:hidden">Tap to flip</span>
                    </span>
                    <span style={{ color: theme.sub }} className="text-[11px] uppercase font-mono tracking-wider font-semibold shrink-0 opacity-75">
                      Details ↻
                    </span>
                  </div>
                </div>

                {/* ================= CARD BACK FACE (FLIPPED 180 DEG) ================= */}
                <div
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                    borderTopColor: theme.borderTop,
                    color: theme.title,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="[grid-area:1/1] w-full h-full p-5 xl:p-5 rounded-none border border-t-[4px] flex flex-col justify-between text-left"
                >
                  {/* Top Content Wrapper */}
                  <div className="space-y-2.5">
                    <div style={{ borderBottomColor: theme.divider }} className="space-y-1 pb-2 border-b">
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          style={{ color: theme.kicker }}
                          className="font-mono text-[11px] uppercase tracking-wider font-bold leading-tight"
                        >
                          {item.standards ?? 'AISC · CISC'}
                        </span>
                      </div>
                      <h4 style={{ color: theme.title }} className="font-display font-bold uppercase text-lg leading-snug">
                        {item.title}
                      </h4>
                    </div>

                    {item.detailedScope && item.detailedScope.length > 0 && (
                      <div className="space-y-1.5">
                        <span style={{ color: theme.kicker }} className="text-[11px] font-mono uppercase tracking-wider font-bold block">
                          Core Capabilities
                        </span>
                        <ul className="space-y-1.5">
                          {item.detailedScope.map((scope, sIdx) => (
                            <li key={sIdx} style={{ color: theme.sub }} className="flex items-start gap-2 text-xs xl:text-[13px] leading-snug font-medium">
                              <span
                                style={{ backgroundColor: theme.borderTop }}
                                className="w-1.5 h-1.5 rounded-none shrink-0 mt-1.5"
                              />
                              <span>{scope}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.software && (
                      <div style={{ borderTopColor: theme.divider }} className="pt-1.5 border-t">
                        <span style={{ color: theme.sub }} className="text-[11px] font-mono uppercase tracking-wider font-bold block leading-snug">
                          Tools: <span style={{ color: theme.title }} className="font-semibold">{item.software}</span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Bottom: Direct Action CTA */}
                  <div style={{ borderTopColor: theme.divider }} className="pt-2 border-t">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onAction) onAction(item.title);
                      }}
                      style={{ backgroundColor: theme.btnBg }}
                      className="w-full py-2.5 px-3 rounded-none text-white font-semibold text-xs xl:text-sm hover:brightness-110 transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer leading-tight text-center"
                    >
                      <span>Discuss {item.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Single Unified Action Button Below All Cards - Visible and Neat */}
      {onAction && (
        <ScrollReveal delay={0.12} className="mt-6 sm:mt-8 flex justify-center">
          <button
            onClick={() => onAction()}
            className="btn btn-accent px-8 sm:px-9 py-3.5 text-sm sm:text-base font-semibold inline-flex items-center gap-2"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </ScrollReveal>
      )}
    </div>
  );
};
