import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface HeroVideoBannerProps {
  onOpenEnquire: () => void;
  onExploreProjects: () => void;
}

const STANDARDS_TICKER = [
  'PE/SE Stamped Connection Design',
  '3-Tier Zero-Rework QA/QC Protocol',
  'IDEA StatiCa 3D Joint FEA',
  'AISC 303 & 360',
  'AISC 341 Seismic Connections',
  'CISC S16 Standards',
  'Tekla Structures 3D BIM',
  'ADSC Connection Calculations',
  'Clash-Free Shop Drawings',
  'Advance Bill of Materials (ABM)',
  'Zero Shop Floor Rework',
  'DSTV & NC1 Automated CNC Files',
  'Eurocode 3 & AS 4100',
];

export const HeroVideoBanner: React.FC<HeroVideoBannerProps> = ({ onOpenEnquire, onExploreProjects }) => {
  return (
    <div
      style={{ minHeight: 'calc(100svh - var(--header-offset, 124px))' }}
      className="relative w-full overflow-x-clip flex flex-col justify-between border-b border-[#929da7]/30 bg-slate-950"
    >
      {/* Autoplay Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/Untitled-1280-x-600-px.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-75 z-0 pointer-events-none"
      >
        <source src="https://www.3axialsteeldetail.com/wp-content/uploads/2025/08/Untitled-1280-x-600-px.mp4" type="video/mp4" />
        Your browser does not support HTML5 video.
      </video>

      {/* Subtle Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/30 to-slate-950/70 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_35%,rgba(0,153,255,0.07),transparent_70%)] z-10 pointer-events-none" />

      {/* Hero Content Container - Vertically Centered with Generous Spacing */}
      <div className="relative z-20 max-w-5xl 2xl:max-w-6xl w-full mx-auto px-4 sm:px-8 text-center flex-grow flex flex-col items-center justify-center py-5 sm:py-8 xl:py-10">
        {/* Hero Title with Blocky Capital Typography */}
        <ScrollReveal delay={0.04} y={32}>
          <h1 className="display-xl uppercase text-white mb-3 sm:mb-5 xl:mb-6 drop-shadow-xl text-[clamp(2rem,min(4.6vw,6.2svh),4.35rem)] font-display font-extrabold leading-[1.04] tracking-[0.015em] break-words">
            PRECISION STEEL DETAILING,<br />
            <span className="text-[#38bdf8]">ENGINEERED FOR FABRICATION</span>
            <span className="text-[#f47106]">.</span>
          </h1>
        </ScrollReveal>

        {/* Subtitle with Increased Readability */}
        <ScrollReveal delay={0.1} y={32}>
          <p className="text-sm sm:text-lg md:text-xl text-slate-200 max-w-3xl mb-5 sm:mb-7 xl:mb-9 leading-relaxed font-normal">
            Licensed connection engineering, 3D Tekla BIM modeling, pre-bid estimation, and clash-free shop drawings with guaranteed zero shop-floor rework across North America, Europe and Australia.
          </p>
        </ScrollReveal>

        {/* CTA Buttons (Reference-matched: Sharp Primary Solid + Sharp 1px Hairline Outline) */}
        <ScrollReveal
          delay={0.14}
          y={28}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 xl:mb-10"
        >
          <button
            onClick={onOpenEnquire}
            className="btn btn-accent px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={onExploreProjects}
            className="btn btn-outline-dark px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold"
          >
            <span>View Our Projects</span>
          </button>
        </ScrollReveal>

        {/* Key Stats Strip (Translucent Frosted Glass Cards Matching the Video Backdrop) */}
        <div className="w-full max-w-5xl grid grid-cols-2 lg:grid-cols-4 border border-white/20 divide-y lg:divide-y-0 lg:divide-x divide-white/15 backdrop-blur-md">
          <ScrollReveal delay={0} className="p-4 sm:p-5 bg-slate-950/30 text-left border-t-4 border-t-[#0099ff]">
            <div className="flex items-center gap-2 mb-2">
              <span className="arch-step-badge bg-[#0099ff] text-xs w-6 h-6">01</span>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#38bdf8]">Track Record</span>
            </div>
            <span className="display-sm block text-white font-bold text-2xl sm:text-3xl tabular-nums">1200+</span>
            <span className="text-xs sm:text-sm text-slate-200 font-mono font-medium block mt-0.5">Projects Delivered</span>
          </ScrollReveal>

          <ScrollReveal delay={0.06} className="p-4 sm:p-5 bg-slate-950/30 text-left border-t-4 border-t-[#f47106] border-l border-white/15 lg:border-l-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="arch-step-badge bg-[#f47106] text-xs w-6 h-6">02</span>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#fb923c]">Engineering</span>
            </div>
            <span className="display-sm block text-white font-bold text-xl sm:text-2xl tabular-nums">PE / SE</span>
            <span className="text-xs sm:text-sm text-slate-200 font-mono font-medium block mt-0.5">Stamped Connections</span>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="p-4 sm:p-5 bg-slate-950/30 text-left border-t-4 border-t-[#38bdf8]">
            <div className="flex items-center gap-2 mb-2">
              <span className="arch-step-badge bg-[#0099ff] text-xs w-6 h-6">03</span>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#38bdf8]">Zero Rework</span>
            </div>
            <span className="display-sm block text-white font-bold text-lg sm:text-xl leading-snug">3-Tier QA/QC</span>
            <span className="text-xs sm:text-sm text-slate-200 font-mono font-medium block mt-0.5">Verified Protocol</span>
          </ScrollReveal>

          <ScrollReveal delay={0.18} className="p-4 sm:p-5 bg-slate-950/30 text-left border-t-4 border-t-[#28A44A] border-l border-white/15 lg:border-l-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="arch-step-badge bg-[#28A44A] text-xs w-6 h-6">04</span>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#4ade80]">Coverage</span>
            </div>
            <span className="display-sm block text-white font-bold text-2xl sm:text-3xl tabular-nums">24/7</span>
            <span className="text-xs sm:text-sm text-slate-200 font-mono font-medium block mt-0.5">Dual-Shift Support</span>
          </ScrollReveal>
        </div>
      </div>

      {/* Marquee Standards / Software Ticker Docked at Bottom */}
      <div className="relative z-20 w-full shrink-0 bg-slate-950/95 backdrop-blur-md border-t border-[#929da7]/30 py-3.5 overflow-hidden marquee-wrap">
        <div className="animate-marquee-ltr gap-12 pr-12 items-center">
          {[...STANDARDS_TICKER, ...STANDARDS_TICKER].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3 text-sm sm:text-base font-mono font-semibold text-slate-200 tracking-wider uppercase whitespace-nowrap">
              <span className="w-2 h-2 rounded-none bg-[#0099ff] shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
