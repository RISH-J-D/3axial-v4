import React from 'react';
import { PageHeader } from './PageHeader';
import { TeamSection } from './TeamSection';
import { Backdrop } from './Backdrop';
import { ScrollReveal } from './ScrollReveal';

interface TeamPageProps {
  onNavigateHome: () => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({
  onNavigateHome
}) => {
  return (
    <Backdrop src="/steel-construction-bg.jpg" opacity={0.20}>
      <PageHeader
        title="Leadership & Engineering Team"
        subtitle="Combining decades of shop-floor steel fabrication expertise with advanced Tekla 3D BIM modeling and connection design engineering."
        badge="Our People"
        currentTab="Our Team"
        onNavigateHome={onNavigateHome}
      />

      <TeamSection />

      <div className="py-8 sm:py-10">
        <div className="shell">
          <div className="border border-slate-900/20 rounded-none grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-900/15">
            <ScrollReveal delay={0} className="p-7 sm:p-9 space-y-2.5 bg-[#dff0ff] border-t-4 border-t-[#006bb3]">
              <span className="display-sm text-2xl font-display font-bold text-[#0b2545] block tabular-nums">120+ In-House Detailers</span>
              <p className="text-sm sm:text-base text-[#1e3a5f] leading-relaxed">Tekla certified structural detailers operating in synchronized project pods with dedicated leads.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.06} className="p-7 sm:p-9 space-y-2.5 bg-[#ffeedd] border-t-4 border-t-[#c95000]">
              <span className="display-sm text-2xl font-display font-bold text-[#2c1506] block tabular-nums">15+ Years Avg. Experience</span>
              <p className="text-sm sm:text-base text-[#4a2511] leading-relaxed">Senior project managers with deep background in US, Canadian, and European structural erection.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.12} className="p-7 sm:p-9 space-y-2.5 bg-[#e2f5e9] md:border-t md:border-t-slate-900/15">
              <span className="display-sm text-2xl font-display font-bold text-[#0b3b1e] block">Dual-Shift Production</span>
              <p className="text-sm sm:text-base text-[#14532d] leading-relaxed">24/7 overlap coverage across US Eastern, Central, Mountain, and Pacific working hours.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.18} className="p-7 sm:p-9 space-y-2.5 bg-[#e6eef7] md:border-t md:border-t-slate-900/15">
              <span className="display-sm text-2xl font-display font-bold text-[#0f172a] block">Zero-Clash QA Standard</span>
              <p className="text-sm sm:text-base text-[#1e293b] leading-relaxed">Three-tier model validation and connection verification before releasing shop fabrication packages.</p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </Backdrop>
  );
};
