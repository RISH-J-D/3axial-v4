import React from 'react';
import { PageHeader } from './PageHeader';
import { ServicesSection } from './ServicesSection';
import { StickySpiralStandards } from './StickySpiralStandards';
import { Backdrop } from './Backdrop';
import { ScrollReveal } from './ScrollReveal';
import { ArrowUpRight } from 'lucide-react';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onOpenEnquire: () => void;
  onShowToast: (msg: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigateHome,
  onOpenEnquire,
}) => {
  const qualityTiers = [
    {
      tier: 'Model Audit',
      title: 'Automated Model Audit & Clash Scripts',
      desc: 'Custom Tekla C# Open API macros audit every beam, column, and plate against spatial clearances, minimum bolt edge distances, and 3D architectural clashes.',
      highlight: 'Tekla Open API Automation',
      color: '#1270F9'
    },
    {
      tier: 'Peer Review',
      title: 'Senior Peer Review & Fabrication Checker',
      desc: 'Independent seasoned checkers verify shop fit-up, assembly piece marks, weld throat callouts, paint masks, and shipping envelope transport limits.',
      highlight: 'Shop Fit-Up Verification',
      color: '#F47106'
    },
    {
      tier: 'Final Sign-Off',
      title: 'Structural PE & PM Final Sign-Off',
      desc: 'Project Manager and Licensed Professional Engineers conduct final contract alignment audits and validate automated DSTV, NC1, and DXF machine data.',
      highlight: 'PE / SE Stamped Sign-Off',
      color: '#28A44A'
    }
  ];

  return (
    <Backdrop src="/steel-construction-bg.jpg" opacity={0.20}>
      {/* Sub Header Banner */}
      <PageHeader
        title="Comprehensive Steel Detailing & Engineering Services"
        subtitle="PE stamped connection engineering, 3D Tekla BIM modeling, and fabrication shop drawings delivered with guaranteed zero clash tolerance."
        badge="Our Capabilities"
        currentTab="Services"
        onNavigateHome={onNavigateHome}
      />

      <div className="space-y-0">
        {/* Services Stacking Deck */}
        <ServicesSection onOpenEnquire={onOpenEnquire} />

        {/* 3-Tier Quality Assurance & Connection Engineering Spotlight */}
        <div className="section border-b border-[#929da7]/35 bg-transparent">
          <div className="shell space-y-8">
            <div className="bg-[#f4f7fb] border border-[#929da7]/50 rounded-none p-8 sm:p-12 space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#929da7]/35">
                <div>
                  <ScrollReveal delay={0} className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] font-bold text-[#166534] px-3 py-1 rounded-none bg-[#e6f7ec] border border-[#28A44A]/35">
                      Quality Control Architecture
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] font-bold text-[#007acc] px-3 py-1 rounded-none bg-[#e3f1ff] border border-[#0099ff]/35">
                      PE / SE Stamped
                    </span>
                  </ScrollReveal>
                  <ScrollReveal delay={0.05}>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold uppercase text-slate-900 leading-tight tracking-tight">
                      3-Tier Quality Assurance<span className="text-[#28A44A]">.</span>
                    </h2>
                  </ScrollReveal>
                  <ScrollReveal delay={0.1}>
                    <p className="text-slate-700 text-base mt-2.5 max-w-3xl leading-relaxed">
                      Every structural assembly drawing and calculation book undergoes rigorous three-stage independent auditing before issuance to guarantee 100% shop floor fit-up.
                    </p>
                  </ScrollReveal>
                </div>
                <ScrollReveal delay={0.12} className="self-start shrink-0">
                  <button
                    onClick={onOpenEnquire}
                    className="btn btn-accent"
                  >
                    <span>Request Quality Brief</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </ScrollReveal>
              </div>

              {/* 3 Tiers Joined Light Pleasant Solid Colored Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 border border-[#929da7]/50 divide-y md:divide-y-0 md:divide-x divide-[#929da7]/35">
                {qualityTiers.map((t, idx) => {
                  const themes = [
                    { bg: 'bg-[#e3f1ff]', border: 'border-t-[#0099ff]', badge: 'bg-[#0099ff]', kicker: 'text-[#007acc]', title: 'text-[#0c2340]', desc: 'text-[#1e3a5f]', divider: 'border-[#0099ff]/20' },
                    { bg: 'bg-[#fff0e2]', border: 'border-t-[#f47106]', badge: 'bg-[#f47106]', kicker: 'text-[#c95000]', title: 'text-[#2c1506]', desc: 'text-[#4a2511]', divider: 'border-[#f47106]/20' },
                    { bg: 'bg-[#e6f7ec]', border: 'border-t-[#28A44A]', badge: 'bg-[#28A44A]', kicker: 'text-[#166534]', title: 'text-[#0b3b1e]', desc: 'text-[#14532d]', divider: 'border-[#28A44A]/20' },
                  ];
                  const th = themes[idx % themes.length];
                  return (
                    <ScrollReveal
                      key={idx}
                      delay={idx * 0.08}
                      className={`p-6 sm:p-8 rounded-none ${th.bg} border-t-4 ${th.border} flex flex-col justify-between text-left space-y-5`}
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center gap-2.5">
                          <span className={`arch-step-badge ${th.badge}`}>
                            {idx + 1}
                          </span>
                          <span className={`font-mono text-xs font-bold uppercase tracking-[0.14em] ${th.kicker}`}>
                            {t.tier}
                          </span>
                        </div>
                        <h3 className={`font-display font-bold uppercase ${th.title} text-lg sm:text-xl leading-snug`}>
                          {t.title}
                        </h3>
                        <p className={`text-sm sm:text-base leading-relaxed ${th.desc}`}>
                          {t.desc}
                        </p>
                      </div>

                      <div className={`pt-3.5 border-t ${th.divider} flex items-center justify-between text-xs font-mono font-semibold`}>
                        <span className={`${th.desc} opacity-75 uppercase tracking-wider`}>Standard</span>
                        <span className={`${th.kicker} font-bold`}>{t.highlight}</span>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Global Structural Code Compliance — Sticky Spiral 3D Steps Component */}
        <StickySpiralStandards onOpenEnquire={onOpenEnquire} />
      </div>
    </Backdrop>
  );
};
