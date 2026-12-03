import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface ContactQuoteSectionProps {
  onShowToast: (msg: string) => void;
}

export const ContactQuoteSection: React.FC<ContactQuoteSectionProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    scope: 'Structural Steel Detailing',
    standards: 'AISC 360-16 / AISC 341',
    tonnage: '500 - 1500 Tons',
    turnaround: 'Standard Milestone Plan',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      onShowToast('Engineering inquiry transmitted. An estimation lead will review within 2 to 4 business hours.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        scope: 'Structural Steel Detailing',
        standards: 'AISC 360-16 / AISC 341',
        tonnage: '500 - 1500 Tons',
        turnaround: 'Standard Milestone Plan',
        notes: ''
      });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1200);
  };

  return (
    <div className="section pt-4 pb-20 border-b border-[#929da7]/35 bg-transparent">
      <div className="shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* Left Column: Interactive Project Quotation Form + Direct Contact Card */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal delay={0} className="bg-[#ebf1f7] text-slate-900 border border-[#929da7]/55 border-t-4 border-t-[#0099ff] rounded-none p-6 sm:p-10 relative">
            <div className="mb-8">
              <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-[#007acc] font-bold block mb-2">Direct Estimation Desk</span>
              <h3 className="display-sm text-2xl sm:text-3xl uppercase text-slate-900">
                Submit Project Specification<span className="dot">.</span>
              </h3>
              <p className="text-slate-700 text-base mt-2 leading-relaxed">
                Connect directly with our senior detailing managers to discuss your project scope, request a pre-bid estimation quote, or review connection compliance.
              </p>
            </div>

            {isSuccess && (
              <div className="mb-6 p-4 sm:p-5 rounded-none bg-[#e6f7ec] border border-[#28A44A]/40 text-[#0b3b1e]">
                <h4 className="font-display font-bold uppercase text-base text-[#0b3b1e]">Inquiry Transmitted Successfully</h4>
                <p className="text-sm text-[#14532d] mt-0.5">Our senior estimator will contact you within 2 to 4 business hours.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-xs uppercase tracking-[0.12em] block mb-1.5 text-slate-800 font-bold">Contact Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-[#929da7]/55 rounded-none px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#0099ff]"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs uppercase tracking-[0.12em] block mb-1.5 text-slate-800 font-bold">Corporate Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="john@fabricator.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#929da7]/55 rounded-none px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#0099ff]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-xs uppercase tracking-[0.12em] block mb-1.5 text-slate-800 font-bold">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-[#929da7]/55 rounded-none px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#0099ff]"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs uppercase tracking-[0.12em] block mb-1.5 text-slate-800 font-bold">Company / Fabricator Name</label>
                  <input
                    type="text"
                    placeholder="Apex Steel Works LLC"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-white border border-[#929da7]/55 rounded-none px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#0099ff]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-xs uppercase tracking-[0.12em] block mb-1.5 text-slate-800 font-bold">Detailing Scope</label>
                  <select
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    className="w-full bg-white border border-[#929da7]/55 rounded-none px-4 py-3 text-sm sm:text-base text-slate-900 outline-none focus:border-[#0099ff] cursor-pointer"
                  >
                    <option value="Structural Steel Detailing">Structural Steel Detailing</option>
                    <option value="Miscellaneous Steel (Stairs & Rails)">Miscellaneous Steel (Stairs & Rails)</option>
                    <option value="Pre-Bid Estimation & ABM Takeoff">Pre-Bid Estimation & ABM Takeoff</option>
                    <option value="Connection Design & PE Stamping">Connection Design & PE Stamping</option>
                    <option value="Industrial Piping & Piperacks">Industrial Piping & Piperacks</option>
                    <option value="Full Turnkey Detailing Package">Full Turnkey Detailing Package</option>
                  </select>
                </div>
                <div>
                  <label className="font-mono text-xs uppercase tracking-[0.12em] block mb-1.5 text-slate-800 font-bold">Applicable Code Standard</label>
                  <select
                    value={formData.standards}
                    onChange={(e) => setFormData({ ...formData, standards: e.target.value })}
                    className="w-full bg-white border border-[#929da7]/55 rounded-none px-4 py-3 text-sm sm:text-base text-slate-900 outline-none focus:border-[#0099ff] cursor-pointer"
                  >
                    <option value="AISC 360-16 / AISC 341">AISC 360-16 / AISC 341 (USA)</option>
                    <option value="CISC S16 Specification">CISC S16 (Canada)</option>
                    <option value="Eurocode 3 (EN 1993)">Eurocode 3 (Europe / UK)</option>
                    <option value="AS 4100 / AS/NZS 5131">AS 4100 / AS/NZS (Australia)</option>
                    <option value="Multi-Regional Specification">Multi-Regional Specification</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-[0.12em] block mb-1.5 text-slate-800 font-bold">Project Requirements &amp; Timeline</label>
                <textarea
                  rows={4}
                  placeholder="Estimated structural tonnage, drawing delivery schedule, connection engineer stamping needs..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white border border-[#929da7]/55 rounded-none px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#0099ff] resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary w-full justify-center py-4 text-sm sm:text-base font-semibold"
              >
                {isSubmitting ? (
                  <span>Transmitting Project Scope...</span>
                ) : (
                  <>
                    <span>Transmit Project Bid Request</span>
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </>
                )}
              </button>
            </form>
            </ScrollReveal>

            {/* Direct Phone & Email (Moved Left to Balance Column Height) */}
            <ScrollReveal delay={0.08} className="bg-[#e3f1ff] text-[#0c2340] border border-[#0099ff]/40 border-l-4 border-l-[#0099ff] rounded-none p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="font-display font-bold uppercase text-[#0c2340] text-base">Direct Phone</h4>
                <a href="tel:+16506956923" className="text-base sm:text-lg font-mono font-bold text-[#007acc] hover:text-[#c95000] transition-colors block mt-0.5">
                  +1 (650) 695-6923
                </a>
                <span className="text-xs sm:text-sm text-[#1e3a5f] font-mono">24/7 dual-shift operations across US &amp; APAC hours</span>
              </div>

              <div className="pt-4 sm:pt-0 sm:pl-6 border-t sm:border-t-0 sm:border-l border-[#0099ff]/20">
                <h4 className="font-display font-bold uppercase text-[#0c2340] text-base">Email Enquiries</h4>
                <a href="mailto:info@3axialsteeldetail.com" className="text-base sm:text-lg font-mono font-bold text-[#007acc] hover:text-[#c95000] transition-colors block mt-0.5">
                  info@3axialsteeldetail.com
                </a>
                <span className="text-xs sm:text-sm text-[#1e3a5f] font-mono">Drawing files &amp; RFQ submissions</span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Google Maps Office Locations & Capabilities Brochure */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Global Headquarters (Bangalore) Card (Solid Sky Tint) */}
            <ScrollReveal delay={0}>
              <a
                href="https://maps.app.goo.gl/iiVEUYgx1TT73sG36"
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-[#dff0ff] border border-[#0099ff]/40 hover:border-[#006bb3] rounded-none p-6 sm:p-7 transition-all border-l-4 border-l-[#006bb3]"
                title="Open Bengaluru HQ on Google Maps"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="font-mono text-[#006bb3] font-bold block text-xs uppercase tracking-[0.12em]">Global Headquarters</span>
                    <h4 className="font-display font-bold text-[#0b2545] text-lg sm:text-xl group-hover:text-[#006bb3] transition-colors mt-0.5">
                      3Axial Steel Detailing Services Pvt Ltd
                    </h4>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#006bb3] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                </div>
                <p className="text-sm text-[#1e3a5f] leading-relaxed font-normal mt-2">
                  17B, 3rd floor, Tech Mahindra Road,<br />
                  Opp. Tata Power Gate No. 01, Electronic City Phase 2,<br />
                  Bengaluru, Karnataka - 560100, India
                </p>

                <div className="mt-3 pt-3 border-t border-[#006bb3]/20 flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-[#006bb3]">
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </a>
            </ScrollReveal>

            {/* Coimbatore Branch Office Card (Solid Mint Tint) */}
            <ScrollReveal delay={0.06}>
              <a
                href="https://maps.app.goo.gl/gKHvPtPitJQvQEdZ9?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-[#e2f5e9] border border-emerald-600/40 hover:border-[#166534] rounded-none p-6 sm:p-7 transition-all border-l-4 border-l-[#166534]"
                title="Open Coimbatore Branch on Google Maps"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="font-mono text-[#166534] font-bold block text-xs uppercase tracking-[0.12em]">Branch Office (India)</span>
                    <h4 className="font-display font-bold text-[#0b3b1e] text-lg sm:text-xl group-hover:text-[#166534] transition-colors mt-0.5">
                      Coimbatore Engineering Branch
                    </h4>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#166534] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                </div>

                <p className="text-sm text-[#14532d] leading-relaxed font-normal mt-2">
                  Door No 438 A, 1st Floor, Kamarajar Rd,<br />
                  Peelamedu, Lakshmipuram,<br />
                  Coimbatore, Tamil Nadu - 641004, India
                </p>

                <div className="mt-3 pt-3 border-t border-[#166534]/20 flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-[#166534]">
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </a>
            </ScrollReveal>

            {/* USA Branch Office Card (Solid Warm Amber Tint) */}
            <ScrollReveal delay={0.1}>
              <a
                href="https://maps.app.goo.gl/QZQ683EXPvxZHiecA"
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-[#ffeedd] border border-[#f47106]/45 hover:border-[#c95000] rounded-none p-6 sm:p-7 transition-all border-l-4 border-l-[#c95000]"
                title="Open Austin USA Branch Office on Google Maps"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="font-mono text-[#c95000] font-bold block text-xs uppercase tracking-[0.12em]">USA Branch Office</span>
                    <h4 className="font-display font-bold text-[#2c1506] text-lg sm:text-xl group-hover:text-[#c95000] transition-colors mt-0.5">
                      North American Operations (Austin, TX)
                    </h4>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#c95000] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                </div>

                <p className="text-sm text-[#4a2511] leading-relaxed font-normal mt-2">
                  5900 BALCONES DR STE 100,<br />
                  AUSTIN, TX 78731, USA
                </p>

                <div className="mt-3 pt-3 border-t border-[#c95000]/20 flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-[#c95000]">
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </a>
            </ScrollReveal>

            {/* Download Corporate Brochure Card (Moved Up Directly Under Offices) */}
            <ScrollReveal delay={0.14} className="bg-[#e6eef7] border border-[#929da7]/55 rounded-none p-6 sm:p-7 space-y-3">
              <span className="font-mono text-xs text-[#006bb3] block font-bold uppercase tracking-[0.12em]">Capabilities Deck</span>
              <h4 className="font-display font-bold text-[#0f172a] text-lg sm:text-xl">Corporate Brochure &amp; Samples</h4>
              <p className="text-sm text-[#1e293b] leading-relaxed font-normal">
                Download our detailed capabilities deck, Tekla environment setups, and sample structural drawing sheets.
              </p>
              <button
                onClick={() => onShowToast('Brochure download initiated (3Axial-Corporate-Deck.pdf)')}
                className="btn btn-secondary w-full justify-center py-3.5 text-sm sm:text-base font-semibold"
              >
                <span>Download Capability Deck (PDF)</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </button>
            </ScrollReveal>

          </div>

        </div>
      </div>
    </div>
  );
};
