import React from 'react';
import { TEAM_MEMBERS } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';

const CARD_THEMES = [
  { bg: 'bg-[#e3f1ff]', border: 'border-t-[#0099ff]', name: 'text-[#0c2340]', role: 'text-[#007acc]' },
  { bg: 'bg-[#fff0e2]', border: 'border-t-[#f47106]', name: 'text-[#2c1506]', role: 'text-[#c95000]' },
  { bg: 'bg-[#ebf1f7]', border: 'border-t-[#0099ff]', name: 'text-[#0f172a]', role: 'text-[#007acc]' },
  { bg: 'bg-[#e6f7ec]', border: 'border-t-[#28A44A]', name: 'text-[#0b3b1e]', role: 'text-[#166534]' },
];

export const TeamSection: React.FC = () => {
  const topRow = TEAM_MEMBERS.slice(0, 4);
  const bottomRow = TEAM_MEMBERS.slice(4);

  const renderMemberCard = (member: (typeof TEAM_MEMBERS)[number], idx: number) => {
    const t = CARD_THEMES[idx % CARD_THEMES.length];
    return (
      <ScrollReveal
        key={member.id}
        delay={(idx % 4) * 0.08}
        className={`${t.bg} p-7 text-center border-t-4 ${t.border}`}
      >
        <div className="w-28 h-28 rounded-none overflow-hidden mx-auto mb-5 border-2 border-white shadow-xs bg-white">
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        <h3 className={`font-display font-bold uppercase text-lg mb-1 ${t.name}`}>
          {member.name}
        </h3>
        <span className={`font-mono text-xs font-bold uppercase tracking-[0.12em] block ${t.role}`}>
          {member.role}
        </span>
      </ScrollReveal>
    );
  };

  return (
    <div className="section border-b border-[#929da7]/35 bg-transparent">
      <div className="shell">

        <div className="text-center max-w-3xl mx-auto mb-12">
          <ScrollReveal delay={0}>
            <p className="eyebrow mb-2">
              Driving Our Excellence
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="display-md">
              Leadership &amp; Engineering Direction<span className="dot">.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede mt-3">
              Our leadership combines decades of shop-floor fabrication experience with advanced 3D Tekla engineering acumen.
            </p>
          </ScrollReveal>
        </div>

        {/* Top Row: 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#929da7]/50 divide-y sm:divide-y-0 sm:divide-x divide-[#929da7]/35">
          {topRow.map((member, idx) => renderMemberCard(member, idx))}
        </div>

        {/* Bottom Row: 3 Cards Neatly Centered */}
        {bottomRow.length > 0 && (
          <div className="w-full lg:w-3/4 mx-auto grid grid-cols-1 sm:grid-cols-3 border border-t-0 border-[#929da7]/50 divide-y sm:divide-y-0 sm:divide-x divide-[#929da7]/35">
            {bottomRow.map((member, idx) => renderMemberCard(member, topRow.length + idx))}
          </div>
        )}

      </div>
    </div>
  );
};
