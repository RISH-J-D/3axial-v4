import React from 'react';
import { PageHeader } from './PageHeader';
import { SampleDrawingsSection } from './SampleDrawingsSection';
import { Backdrop } from './Backdrop';
import { ScrollReveal } from './ScrollReveal';

interface DrawingsPageProps {
  onNavigateHome: () => void;
}

export const DrawingsPage: React.FC<DrawingsPageProps> = ({
  onNavigateHome
}) => {
  return (
    <Backdrop src="/steel-construction-bg.jpg" opacity={0.20}>
      <PageHeader
        title="Sample Tekla Shop Drawings & Erection Diagrams"
        subtitle="High-resolution sample drawing sheets for anchor bolt plans, assemblies, and miscellaneous metal details."
        badge="Technical Quality Check"
        currentTab="Sample Drawings"
        onNavigateHome={onNavigateHome}
      />

      <div className="section">
        <SampleDrawingsSection />

        {/* Quality Standard Note (Joined 4-column Light Solid Colored Architectural Grid) */}
        <div className="shell mt-8 sm:mt-10">
          <div className="border border-[#929da7]/50 rounded-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#929da7]/35 text-sm">
            <ScrollReveal delay={0} className="p-6 sm:p-7 space-y-2.5 bg-[#e3f1ff] border-t-4 border-t-[#0099ff]">
              <div className="flex items-center gap-2.5">
                <span className="arch-step-badge bg-[#0099ff]">1</span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#007acc]">QA / QC</span>
              </div>
              <strong className="text-[#0c2340] block font-display font-bold uppercase text-base">3-Tier Quality Control</strong>
              <p className="leading-relaxed text-[#1e3a5f]">All shop drawing sheets are audited by Senior Checker, Project Manager, and PE Engineer before issuance to ensure zero shop floor rework.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.06} className="p-6 sm:p-7 space-y-2.5 bg-[#fff0e2] border-t-4 border-t-[#f47106]">
              <div className="flex items-center gap-2.5">
                <span className="arch-step-badge bg-[#f47106]">2</span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#c95000]">Engineering</span>
              </div>
              <strong className="text-[#2c1506] block font-display font-bold uppercase text-base">PE/SE Stamped Calculations</strong>
              <p className="leading-relaxed text-[#4a2511]">Complete structural connection design packages with limit-state calculations, FEA reports, and PE stamps under AISC 360/341.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.12} className="p-6 sm:p-7 space-y-2.5 bg-[#ebf1f7] border-t-4 border-t-[#0099ff]">
              <div className="flex items-center gap-2.5">
                <span className="arch-step-badge bg-[#14213D]">3</span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#007acc]">Automation</span>
              </div>
              <strong className="text-[#0f172a] block font-display font-bold uppercase text-base">CNC &amp; KSS Output Files</strong>
              <p className="leading-relaxed text-[#334155]">Delivering DXF, NC1, DSTV, and KSS files formatted for direct loading into automated CNC beam lines and coping machines.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.18} className="p-6 sm:p-7 space-y-2.5 bg-[#e6f7ec] border-t-4 border-t-[#28A44A]">
              <div className="flex items-center gap-2.5">
                <span className="arch-step-badge bg-[#28A44A]">4</span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#166534]">Standards</span>
              </div>
              <strong className="text-[#0b3b1e] block font-display font-bold uppercase text-base">Dual System Compatibility</strong>
              <p className="leading-relaxed text-[#14532d]">Fabrication packages strictly formatted for US AISC imperial (fractions/decimals) and Canadian CISC metric standards.</p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </Backdrop>
  );
};
