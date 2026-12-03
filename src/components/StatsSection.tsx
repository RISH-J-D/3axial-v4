import React from 'react';
import { ScrollReveal } from './ScrollReveal';

interface StatsSectionProps {
  flush?: boolean;
}

export const StatsSection: React.FC<StatsSectionProps> = ({ flush = false }) => {
  const stats = [
    {
      number: 'PE / SE',
      label: 'Licensed Connection Design',
      desc: 'AISC 360/341 stamped calculation books across 50 US States and Canada'
    },
    {
      number: 'High accurate',
      label: 'Shop Floor Rework (QA/QC)',
      desc: 'Strict 3-tier internal checking protocol guarantees high accuracy'
    },
    {
      number: '1200+',
      label: 'Delivered Projects',
      desc: 'Commercial towers, industrial plants, stadiums & complex infrastructure'
    },
    {
      number: '100%',
      label: 'AISC & CISC Code Rigor',
      desc: 'Clash-free Tekla 3D BIM models with automated DSTV/NC1 CNC data'
    }
  ];

  const cardStyles = [
    { bg: 'bg-[#e3f1ff]', border: 'border-t-[#0099ff]', badge: 'bg-[#0099ff]', kicker: 'text-[#007acc]', title: 'text-[#0c2340]', desc: 'text-[#1e3a5f]' },
    { bg: 'bg-[#fff0e2]', border: 'border-t-[#f47106]', badge: 'bg-[#f47106]', kicker: 'text-[#c95000]', title: 'text-[#2c1506]', desc: 'text-[#4a2511]' },
    { bg: 'bg-[#ebf1f7]', border: 'border-t-[#0099ff]', badge: 'bg-[#14213D]', kicker: 'text-[#007acc]', title: 'text-[#0f172a]', desc: 'text-[#334155]' },
    { bg: 'bg-[#e6f7ec]', border: 'border-t-[#28A44A]', badge: 'bg-[#28A44A]', kicker: 'text-[#166534]', title: 'text-[#0b3b1e]', desc: 'text-[#14532d]' },
  ];

  const grid = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#929da7]/50 divide-y sm:divide-y-0 sm:divide-x divide-[#929da7]/35">
      {stats.map((item, index) => {
        const s = cardStyles[index % cardStyles.length];
        return (
          <ScrollReveal
            key={index}
            delay={index * 0.12}
            className={`${s.bg} p-6 sm:p-7 border-t-4 ${s.border}`}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <span className={`arch-step-badge ${s.badge}`}>
                {index + 1}
              </span>
              <span className={`font-mono text-xs font-bold uppercase tracking-[0.14em] ${s.kicker}`}>
                {item.number}
              </span>
            </div>
            <h3 className={`font-display font-bold uppercase ${s.title} text-base sm:text-lg mb-2 tracking-tight`}>
              {item.label}
            </h3>
            <p className={`text-sm leading-relaxed ${s.desc}`}>
              {item.desc}
            </p>
          </ScrollReveal>
        );
      })}
    </div>
  );

  if (flush) return grid;

  return (
    <div className="py-8 sm:py-10 border-b border-[#929da7]/35 bg-transparent">
      <div className="shell">
        {grid}
      </div>
    </div>
  );
};
