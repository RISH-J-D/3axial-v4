import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import type { SampleDrawing } from '../types';
import { SAMPLE_DRAWINGS } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';

export const SampleDrawingsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'shop' | 'ab' | 'structural' | 'misc'>('all');
  const [activeDrawing, setActiveDrawing] = useState<SampleDrawing | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  const filteredDrawings = SAMPLE_DRAWINGS.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const handleDownloadBrochure = () => {
    const link = document.createElement('a');
    link.href = 'https://www.3axialsteeldetail.com/wp-content/uploads/2025/07/3axial-Elements.jpg';
    link.download = '3Axial-Sample-Drawings-Package.jpg';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="shell">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <ScrollReveal delay={0}>
          <p className="eyebrow mb-2">
            Technical Verification
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.06}>
          <h2 className="display-md">
            Sample Tekla Shop Drawings<span className="dot">.</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="lede mt-3">
            Inspect sample erection plans, anchor bolt layouts, shop member details, and miscellaneous steel drawings crafted for international fabricators.
          </p>
        </ScrollReveal>
      </div>

      {/* Category Controls & Download Brochure Button */}
      <ScrollReveal delay={0.08} className="bg-[#e6eef7] border border-[#929da7]/55 rounded-none p-4 sm:p-5 mb-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {[
              { id: 'all', label: 'All Samples' },
              { id: 'shop', label: 'Shop Drawings' },
              { id: 'ab', label: 'AB & Embed Plans' },
              { id: 'structural', label: 'Structural Steel' },
              { id: 'misc', label: 'Miscellaneous Steel' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={`px-4 py-2.5 rounded-none text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  filter === cat.id
                    ? 'bg-[#006bb3] text-white border border-[#006bb3]'
                    : 'bg-white text-slate-800 hover:text-[#006bb3] border border-[#929da7]/50 hover:border-[#006bb3]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleDownloadBrochure}
            className="btn btn-accent flex-shrink-0"
          >
            {downloaded ? (
              <span>Package Downloaded!</span>
            ) : (
              <>
                <span>Download Sample Package (PDF)</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </>
            )}
          </button>
        </div>
      </ScrollReveal>

      {/* Drawing Grid (Light Pleasant Solid Colored Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredDrawings.map((draw, idx) => {
          const themes = [
            { bg: 'bg-[#e3f1ff]', border: 'border-[#99ccff] border-t-[#0099ff]', title: 'text-[#0c2340]', kicker: 'text-[#007acc]', muted: 'text-[#1e3a5f]', link: 'text-[#007acc] group-hover:text-[#c95000]', divider: 'border-[#0099ff]/20' },
            { bg: 'bg-[#fff0e2]', border: 'border-[#ffcfa3] border-t-[#f47106]', title: 'text-[#2c1506]', kicker: 'text-[#c95000]', muted: 'text-[#4a2511]', link: 'text-[#c95000] group-hover:text-[#007acc]', divider: 'border-[#f47106]/20' },
            { bg: 'bg-[#e6f7ec]', border: 'border-[#9ee0b8] border-t-[#28A44A]', title: 'text-[#0b3b1e]', kicker: 'text-[#166534]', muted: 'text-[#14532d]', link: 'text-[#166534] group-hover:text-[#c95000]', divider: 'border-[#28A44A]/20' },
          ];
          const t = themes[idx % themes.length];
          return (
            <ScrollReveal
              key={draw.id}
              delay={(idx % 3) * 0.08}
              className={`group rounded-none ${t.bg} border ${t.border} overflow-hidden flex flex-col justify-between cursor-pointer hover:border-[#0099ff] transition-all border-t-4`}
            >
              <div onClick={() => setActiveDrawing(draw)} className="h-full flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[16/11] overflow-hidden bg-slate-950">
                    <img
                      src={draw.image}
                      alt={draw.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-white bg-slate-900/90 px-2.5 py-1 rounded-none border border-white/25">
                        {draw.category.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className={`font-mono text-xs uppercase tracking-[0.12em] font-bold block mb-1.5 ${t.kicker}`}>
                      Tekla Deliverable Sheet
                    </span>
                    <h3 className={`font-display font-bold uppercase text-lg sm:text-xl mb-4 leading-snug ${t.title}`}>
                      {draw.title}
                    </h3>
                    
                    <div className={`flex items-center justify-between text-xs sm:text-sm pt-4 border-t ${t.divider}`}>
                      <span className={`font-mono ${t.muted}`}>
                        PDF / DWG Vector Sheet
                      </span>
                      <span className={`link-line font-mono font-bold ${t.link}`}>
                        <span>Inspect</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Lightbox Drawing Sheet Modal */}
      <AnimatePresence>
        {activeDrawing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
            <div className="bg-white rounded-none max-w-4xl w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-8 border border-[#929da7]/50 border-t-4 border-t-[#0099ff] shadow-2xl relative">
              <button
                onClick={() => setActiveDrawing(null)}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-none border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[16/10] w-full rounded-none overflow-hidden mb-6 bg-slate-900 border border-slate-200">
                <img
                  src={activeDrawing.image}
                  alt={activeDrawing.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900">{activeDrawing.title}</h3>
                  <span className="label text-[#0099ff] mt-1 block">AISC / CISC Fabrication Ready Format</span>
                </div>

                <button
                  onClick={() => setActiveDrawing(null)}
                  className="btn btn-primary"
                >
                  <span>Close Preview</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
