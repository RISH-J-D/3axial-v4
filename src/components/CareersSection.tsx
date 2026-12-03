import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { JobOpening } from '../types';
import { JOB_OPENINGS } from '../data/siteData';
import { ScrollReveal } from './ScrollReveal';

interface CareersSectionProps {
  onShowToast: (msg: string) => void;
}

export const CareersSection: React.FC<CareersSectionProps> = ({ onShowToast }) => {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onShowToast(`Application submitted successfully for ${selectedJob?.title}!`);
      setSelectedJob(null);
    }, 1200);
  };

  return (
    <div className="section border-b border-[#929da7]/35 bg-transparent">
      <div className="shell">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <ScrollReveal delay={0}>
            <p className="eyebrow mb-2">
              Join 3 Axial Engineering
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="display-md">
              Shape Global Steel Structures<span className="dot">.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede mt-3">
              Build your career with an enterprise team delivering world-class Tekla 3D modeling and connection design.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#929da7]/50 divide-y md:divide-y-0 md:divide-x divide-[#929da7]/35">
          {JOB_OPENINGS.map((job, idx) => {
            const themes = [
              { bg: 'bg-[#e3f1ff]', border: 'border-t-[#0099ff]', badge: 'bg-[#0099ff]', chip: 'bg-white/85 border-[#0099ff]/35 text-[#007acc]', loc: 'text-[#c95000]', title: 'text-[#0c2340]', desc: 'text-[#1e3a5f]', dot: 'bg-[#0099ff]', divider: 'border-[#0099ff]/20' },
              { bg: 'bg-[#fff0e2]', border: 'border-t-[#f47106]', badge: 'bg-[#f47106]', chip: 'bg-white/85 border-[#f47106]/35 text-[#c95000]', loc: 'text-[#007acc]', title: 'text-[#2c1506]', desc: 'text-[#4a2511]', dot: 'bg-[#f47106]', divider: 'border-[#f47106]/20' },
              { bg: 'bg-[#e6f7ec]', border: 'border-t-[#28A44A]', badge: 'bg-[#28A44A]', chip: 'bg-white/85 border-[#28A44A]/35 text-[#166534]', loc: 'text-[#166534]', title: 'text-[#0b3b1e]', desc: 'text-[#14532d]', dot: 'bg-[#28A44A]', divider: 'border-[#28A44A]/20' },
              { bg: 'bg-[#ebf1f7]', border: 'border-t-[#0099ff]', badge: 'bg-[#14213D]', chip: 'bg-white/85 border-[#929da7]/50 text-[#0f172a]', loc: 'text-[#c95000]', title: 'text-[#0f172a]', desc: 'text-[#334155]', dot: 'bg-[#0099ff]', divider: 'border-slate-900/10' },
            ];
            const t = themes[idx % themes.length];
            return (
              <ScrollReveal
                key={job.id}
                delay={(idx % 2) * 0.14}
                className={`${t.bg} p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-t-4 ${t.border} ${idx >= 2 ? 'md:border-t md:border-t-[#929da7]/35' : ''}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className={`arch-step-badge ${t.badge}`}>
                        {idx + 1}
                      </span>
                      <span className={`px-3 py-1 rounded-none border text-xs font-mono font-bold uppercase tracking-wider ${t.chip}`}>
                        {job.department}
                      </span>
                    </div>
                    <span className={`font-mono text-xs font-bold uppercase tracking-wider ${t.loc}`}>
                      {job.location}
                    </span>
                  </div>

                  <h3 className={`font-display font-bold uppercase text-xl sm:text-2xl mb-3 ${t.title}`}>
                    {job.title}
                  </h3>

                  <p className={`text-sm sm:text-base leading-relaxed mb-6 font-normal ${t.desc}`}>
                    {job.description}
                  </p>

                  <div className={`space-y-2.5 mb-6 border-t ${t.divider} pt-4`}>
                    <span className={`font-mono text-xs uppercase tracking-wider font-bold block mb-2 ${t.loc}`}>Requirements</span>
                    <ul className={`space-y-2 text-sm ${t.title}`}>
                      {job.requirements.map((req, i) => (
                        <li key={i} className="flex items-center gap-2.5">
                          <span className={`w-1.5 h-1.5 rounded-none shrink-0 ${t.dot}`} />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={`pt-4 border-t ${t.divider} flex flex-wrap items-center justify-between gap-3`}>
                  <span className={`text-xs font-mono font-semibold ${t.desc}`}>Full-Time · {job.location}</span>
                  <button
                    onClick={() => setSelectedJob(job)}
                    className="btn btn-primary"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Application Modal */}
        <AnimatePresence>
          {selectedJob && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md overflow-y-auto">
              <div className="bg-white rounded-none max-w-lg w-full max-h-[92dvh] overflow-y-auto p-6 sm:p-8 border border-[#929da7]/50 border-t-4 border-t-[#f47106] shadow-2xl relative">
                <button
                  onClick={() => setSelectedJob(null)}
                  className="absolute top-5 right-5 p-2 rounded-none border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <span className="eyebrow block mb-1">Career Application</span>
                <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{selectedJob.title}</h3>
                <p className="label text-slate-500 mb-6">{selectedJob.department} · {selectedJob.location}</p>

                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <label className="label block mb-1 text-slate-600">Full Name *</label>
                    <input type="text" required placeholder="John Doe" className="w-full px-4 py-2.5 bg-slate-50 border border-[#929da7]/50 rounded-none text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label block mb-1 text-slate-600">Email *</label>
                      <input type="email" required placeholder="john@example.com" className="w-full px-4 py-2.5 bg-slate-50 border border-[#929da7]/50 rounded-none text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white" />
                    </div>
                    <div>
                      <label className="label block mb-1 text-slate-600">Phone *</label>
                      <input type="tel" required placeholder="+91 90000 00000" className="w-full px-4 py-2.5 bg-slate-50 border border-[#929da7]/50 rounded-none text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white" />
                    </div>
                  </div>

                  <div>
                    <label className="label block mb-1 text-slate-600">Years of Tekla Experience</label>
                    <input type="text" placeholder="e.g. 5 Years in Commercial Detailing" className="w-full px-4 py-2.5 bg-slate-50 border border-[#929da7]/50 rounded-none text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0099ff] focus:bg-white" />
                  </div>

                  <div>
                    <label className="label block mb-1 text-slate-600">Attach Resume / CV (PDF)</label>
                    <div className="border border-dashed border-slate-300 hover:border-[#0099ff] bg-slate-50 rounded-none p-4 text-center cursor-pointer">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0099ff] block mb-1">PDF Upload</span>
                      <span className="label text-slate-500 block">Click to browse resume PDF</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary w-full justify-center mt-2"
                  >
                    {submitting ? 'Submitting Application...' : 'Send Application'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
