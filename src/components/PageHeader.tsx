import React from 'react';
import { ScrollReveal } from './ScrollReveal';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge: string;
  currentTab: string;
  onNavigateHome: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  badge,
  currentTab,
  onNavigateHome
}) => {
  return (
    <div className="relative bg-[#f8fafc] border-b border-[#cbd5e1] py-8 sm:py-11 overflow-hidden">
      <div className="shell relative z-10">
        {/* Breadcrumb Trail (Reference-matched clean slash breadcrumbs) */}
        <ScrollReveal delay={0} y={24} className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-3">
          <button 
            onClick={onNavigateHome}
            className="hover:text-[#0099ff] transition-colors underline-offset-2 hover:underline font-medium cursor-pointer"
          >
            Home
          </button>
          <span className="text-slate-400">/</span>
          <span className="text-[#0099ff] font-semibold">
            {currentTab}
          </span>
        </ScrollReveal>

        {/* Page Overline Eyebrow */}
        <ScrollReveal delay={0.05} y={28} className="mb-2.5">
          <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-none text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#f47106] bg-white border border-[#f47106]/35">
            <span className="w-1.5 h-1.5 rounded-none bg-[#f47106]" />
            {badge}
          </span>
        </ScrollReveal>

        {/* Page Title */}
        <ScrollReveal delay={0.1} y={36}>
          {(() => {
            const hasDoubleExclamation = title.endsWith('!!');
            const cleanTitle = hasDoubleExclamation
              ? title.slice(0, -2)
              : title.endsWith('.')
              ? title.slice(0, -1)
              : title;
            const punctuation = hasDoubleExclamation ? '!!' : '.';
            return (
              <h1 className="display-md text-slate-900 font-bold">
                {cleanTitle}<span className="text-[#0099ff]">{punctuation}</span>
              </h1>
            );
          })()}
        </ScrollReveal>

        {/* Subtitle */}
        {subtitle && (
          <ScrollReveal delay={0.15} y={32}>
            <p className="text-slate-700 text-base sm:text-lg max-w-3xl mt-3 font-normal leading-relaxed">
              {subtitle}
            </p>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
};
