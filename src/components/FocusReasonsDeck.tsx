import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { stepCardOnWheel } from '../utils/cardWheelNav';
import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export interface ReasonItem {
  num: string;
  title: string;
  desc: string;
  metric: string;
  accentColor: string;
  tag: string;
  iconName: string;
  points?: string[];
}

interface FocusReasonsDeckProps {
  items: ReasonItem[];
}

export const FocusReasonsDeck: React.FC<FocusReasonsDeckProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(2); // Start in middle (Reason 03)
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const [isHovered, setIsHovered] = useState(false);
  const [stageWidth, setStageWidth] = useState(1200);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const lastWheelTime = useRef<number>(0);
  const lastEdgeTime = useRef<number>(0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => {
      setStageWidth(el.getBoundingClientRect().width || document.documentElement.clientWidth);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Scoped wheel control directly on cards: pauses auto-scroll & releases natively at first/last card
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest?.('[data-focus-card="true"]')) return;

      stepCardOnWheel(e, {
        currentIdx: activeIndexRef.current,
        maxIdx: items.length - 1,
        lastWheelTime,
        lastEdgeTime,
        onStep: setActiveIndex,
      });
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [items.length]);

  // Smooth auto-scrolling every 3 seconds until the user hovers or controls it
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
    }, 3000);
    return () => clearInterval(interval);
  }, [items.length, isHovered]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [items.length]);

  // Circular distance for smooth continuous wrap in a 6-item semi-circle
  const getCircularDiff = (index: number, active: number, total: number) => {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  // Responsive Semi-Circle Arc Geometry scaled smoothly to current viewport/stage width
  const getArcPose = (diff: number) => {
    const isMobile = stageWidth < 640;
    const spread = Math.min(1.25, Math.max(0.5, stageWidth / 1180));

    if (isMobile) {
      if (diff === 0) {
        return { x: 0, y: 0, z: 0, rotateZ: 0, rotateY: 0, scale: 1, opacity: 1, zIndex: 50, filter: 'none' };
      }
      if (diff === -1 || diff === 1) {
        return {
          x: diff * Math.min(260, stageWidth * 0.72),
          y: 12,
          z: -40,
          rotateZ: diff * 6,
          rotateY: diff * -12,
          scale: 0.88,
          opacity: 0,
          zIndex: 40,
          filter: 'blur(3px)',
        };
      }
      return {
        x: diff > 0 ? 320 : -320,
        y: 24,
        z: -80,
        rotateZ: 0,
        rotateY: 0,
        scale: 0.8,
        opacity: 0,
        zIndex: 20,
        filter: 'blur(6px)',
      };
    }

    switch (diff) {
      case 0:
        return {
          x: 0,
          y: 0,
          z: 0,
          rotateZ: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          zIndex: 50,
          filter: 'none',
        };
      case -1:
        return {
          x: -270 * spread,
          y: 54 * spread,
          z: -40,
          rotateZ: -10 * spread,
          rotateY: 18,
          scale: 0.92,
          opacity: 0.85,
          zIndex: 40,
          filter: 'blur(3px)',
        };
      case 1:
        return {
          x: 270 * spread,
          y: 54 * spread,
          z: -40,
          rotateZ: 10 * spread,
          rotateY: -18,
          scale: 0.92,
          opacity: 0.85,
          zIndex: 40,
          filter: 'blur(3px)',
        };
      case -2:
        return {
          x: -510 * spread,
          y: 160 * spread,
          z: -110,
          rotateZ: -22 * spread,
          rotateY: 30,
          scale: 0.82,
          opacity: stageWidth < 900 ? 0 : 0.45,
          zIndex: 30,
          filter: 'blur(6.5px)',
        };
      case 2:
        return {
          x: 510 * spread,
          y: 160 * spread,
          z: -110,
          rotateZ: 22 * spread,
          rotateY: -30,
          scale: 0.82,
          opacity: stageWidth < 900 ? 0 : 0.45,
          zIndex: 30,
          filter: 'blur(6.5px)',
        };
      default: // diff === 3 or -3 (outermost rear)
        return {
          x: (diff > 0 ? 700 : -700) * spread,
          y: 280 * spread,
          z: -200,
          rotateZ: (diff > 0 ? 32 : -32) * spread,
          rotateY: diff > 0 ? -40 : 40,
          scale: 0.72,
          opacity: stageWidth < 1024 ? 0 : 0.15,
          zIndex: 20,
          filter: 'blur(9px)',
        };
    }
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const deltaX = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(deltaX) > 40) {
          if (deltaX > 0) {
            setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
          } else {
            setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
          }
        }
        touchStartX.current = null;
      }}
      className="relative w-full overflow-hidden pt-1 pb-2 flex flex-col items-center select-none"
    >
      {/* 3D Semi-Circle Curved Stage */}
      <div
        ref={stageRef}
        className="relative w-full max-w-[82.5rem] h-[25.5rem] sm:h-[27.5rem] md:h-[28rem] flex items-start justify-center pt-2 overflow-visible"
        style={{ perspective: 1500 }}
      >
        {/* Visual Semi-Circle Orbit Guide Arc */}
        <svg
          className="absolute top-0 w-full max-w-[71.25rem] h-[22.5rem] pointer-events-none -z-0 overflow-visible opacity-60"
          viewBox="0 0 1140 360"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="semiCircleGrad" x1="0%" y1="100%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1270F9" stopOpacity="0.05" />
              <stop offset="25%" stopColor="#1270F9" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#F47106" stopOpacity="0.5" />
              <stop offset="75%" stopColor="#28A44A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#28A44A" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path
            d="M 30,340 Q 570,-20 1110,340"
            stroke="url(#semiCircleGrad)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
        </svg>

        {items.map((item, idx) => {
          const diff = getCircularDiff(idx, activeIndex, items.length);
          const pose = getArcPose(diff);
          const isCenter = diff === 0;
          const solidThemes = [
            { bg: '#e3f1ff', border: '#99ccff', borderTop: '#1270F9', title: '#0c2340', sub: '#1e3a5f', kicker: '#1270F9', badge: '#1270F9', divider: 'rgba(18,112,249,0.18)' },
            { bg: '#fff0e2', border: '#ffcfa3', borderTop: '#F47106', title: '#2c1506', sub: '#4a2511', kicker: '#c95000', badge: '#F47106', divider: 'rgba(244,113,6,0.18)' },
            { bg: '#e6f7ec', border: '#9ee0b8', borderTop: '#28A44A', title: '#0b3b1e', sub: '#14532d', kicker: '#166534', badge: '#28A44A', divider: 'rgba(40,164,74,0.18)' },
            { bg: '#ebf1f7', border: '#b8c7d9', borderTop: '#1270F9', title: '#0f172a', sub: '#334155', kicker: '#007acc', badge: '#14213D', divider: 'rgba(15,23,42,0.14)' },
            { bg: '#fff3e6', border: '#f5be8a', borderTop: '#F47106', title: '#2c1506', sub: '#4a2511', kicker: '#c95000', badge: '#F47106', divider: 'rgba(244,113,6,0.18)' },
            { bg: '#e6f7ec', border: '#9ee0b8', borderTop: '#28A44A', title: '#0b3b1e', sub: '#14532d', kicker: '#166534', badge: '#28A44A', divider: 'rgba(40,164,74,0.18)' },
          ];
          const theme = solidThemes[idx % solidThemes.length];

          return (
            <motion.div
              key={item.num}
              data-focus-card="true"
              tabIndex={0}
              role="button"
              aria-label={`Select reason ${item.num}: ${item.title}`}
              onClick={() => setActiveIndex(idx)}
              animate={{
                x: pose.x,
                y: pose.y,
                z: pose.z,
                scale: pose.scale,
                rotateZ: pose.rotateZ,
                rotateY: pose.rotateY,
                opacity: pose.opacity,
              }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                zIndex: pose.zIndex,
                filter: isCenter ? 'blur(0px)' : pose.filter,
                WebkitFilter: isCenter ? 'blur(0px)' : pose.filter,
                transition: 'filter 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
                transformStyle: 'preserve-3d',
                backgroundColor: theme.bg,
                borderColor: theme.border,
                borderTopColor: theme.borderTop,
                color: theme.title,
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale',
                textRendering: 'optimizeLegibility',
              }}
              className={`absolute w-[calc(100%-1.5rem)] max-w-[21.5rem] sm:max-w-[22.5rem] min-h-[24.5rem] sm:h-[25.5rem] p-5 sm:p-6 rounded-none border border-t-[4px] cursor-pointer flex flex-col justify-between text-left ${
                isCenter
                  ? 'shadow-[0_20px_45px_-12px_rgba(15,23,42,0.22)] ring-1 ring-black/5'
                  : 'shadow-md hover:opacity-90'
              }`}
            >
              {/* Card Ambient Header */}
              <div className="space-y-2.5 relative z-10">
                <div className="flex items-center gap-2.5">
                  <span
                    style={{ backgroundColor: theme.badge }}
                    className="arch-step-badge w-6 h-6 text-[11px]"
                  >
                    {idx + 1}
                  </span>
                  <span
                    style={{ color: theme.kicker }}
                    className="font-mono text-xs uppercase tracking-[0.14em] font-bold"
                  >
                    {item.tag}
                  </span>
                </div>

                <div className="pt-0.5">
                  <h3 style={{ color: theme.title }} className="font-display font-bold uppercase text-xl leading-[1.18] tracking-tight">
                    {item.title}
                  </h3>
                </div>

                <p style={{ color: theme.sub }} className="text-[13.5px] leading-relaxed font-normal">
                  {item.desc}
                </p>

                {/* Filled Scope Checklist */}
                {item.points && item.points.length > 0 && (
                  <div style={{ borderTopColor: theme.divider }} className="pt-2 border-t space-y-1.5">
                    {item.points.map((pt, pIdx) => (
                      <div key={pIdx} style={{ color: theme.title }} className="flex items-center gap-2 text-xs font-medium">
                        <span
                          style={{ backgroundColor: theme.borderTop }}
                          className="w-1.5 h-1.5 rounded-none shrink-0"
                        />
                        <span className="line-clamp-1">{pt}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Architectural Spec Tag */}
              <div style={{ borderTopColor: theme.divider }} className="relative z-10 pt-2.5 border-t flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    style={{ backgroundColor: theme.borderTop }}
                    className="w-2 h-2 rounded-none"
                  />
                  <span style={{ color: theme.title }} className="font-mono text-xs font-bold">
                    {item.metric}
                  </span>
                </div>

                {isCenter && (
                  <span
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.8)',
                      color: theme.kicker,
                      borderColor: theme.border,
                    }}
                    className="px-2 py-0.5 rounded-none border text-[11px] font-mono uppercase font-bold tracking-wider"
                  >
                    Focused
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Controls & Pagination */}
      <div className="mt-2 sm:mt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-5 z-40">
        <button
          onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1))}
          className="w-10 h-10 rounded-none bg-white border border-[#929da7]/55 hover:border-[#f47106] hover:text-[#f47106] flex items-center justify-center text-slate-700 transition-all active:translate-y-[1px] cursor-pointer"
          aria-label="Previous reason"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Rectangular Bar Indicators */}
        <div className="flex items-center gap-2">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-none transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'w-8 bg-[#f47106]'
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0))}
          className="w-10 h-10 rounded-none bg-white border border-[#929da7]/55 hover:border-[#f47106] hover:text-[#f47106] flex items-center justify-center text-slate-700 transition-all active:translate-y-[1px] cursor-pointer"
          aria-label="Next reason"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
