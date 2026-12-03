import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenEnquire: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenEnquire }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and listen for Escape key when mobile menu is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { id: 'home', label: 'Home', note: 'Global Detailing HQ' },
    { id: 'about', label: 'About', note: 'Company & Vision' },
    { id: 'services', label: 'Services', note: 'AISC / CISC Detailing' },
    { id: 'projects', label: 'Projects', note: '800+ Executed Builds' },
    { id: 'drawings', label: 'Drawings', note: 'Sample Shop Packages' },
    { id: 'team', label: 'Team', note: 'Leadership & Engineers' },
    { id: 'careers', label: 'Careers', note: 'Open Engineering Roles' },
    { id: 'contact', label: 'Contact', note: 'Direct Project Inquiry' },
  ];

  return (
    <>
      <div
        className={`w-full transition-all duration-300 border-b border-[#929da7]/35 bg-[#fdfdfe]/95 backdrop-blur-xl ${isScrolled ? 'py-1.5 sm:py-2 shadow-[0_6px_30px_rgba(0,0,0,0.08)]' : 'py-1.5 sm:py-2'
          }`}
      >
        <div className="w-full max-w-[112rem] mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3 xl:gap-4">

          {/* Brand Logo / Identity + Certified Badges (AISC First, then NISD) */}
          <div
            className="flex items-center gap-1.5 min-[400px]:gap-2 sm:gap-3 cursor-pointer select-none shrink-0"
            onClick={() => {
              setActiveTab('home');
              setMobileMenuOpen(false);
            }}
          >
            <img
              src="https://www.3axialsteeldetail.com/wp-content/uploads/2025/06/3axial-logo.png"
              alt="3Axial Steel Detailing"
              className="h-6 min-[360px]:h-7 min-[420px]:h-7.5 sm:h-8 lg:h-9 xl:h-10 2xl:h-11 w-auto object-contain transition-all"
            />
            <div className="h-4 sm:h-6 w-px bg-[#929da7]/40 shrink-0" />
            <img
              src="/aisc-badge.png"
              alt="American Institute of Steel Construction"
              title="AISC Member"
              className="h-6 min-[360px]:h-6.5 min-[420px]:h-7 sm:h-7.5 lg:h-8 xl:h-9 2xl:h-10 w-auto object-contain shrink-0 hover:scale-105 transition-transform"
            />
            <div className="h-4 sm:h-6 w-px bg-[#929da7]/40 shrink-0" />
            <img
              src="/nisd-badge.png"
              alt="National Institute of Steel Detailing"
              title="NISD Member"
              className="h-6 min-[360px]:h-6.5 min-[420px]:h-7 sm:h-7.5 lg:h-8 xl:h-9 2xl:h-10 w-auto object-contain shrink-0 hover:scale-105 transition-transform"
            />
          </div>

          {/* Desktop Navigation (Fits cleanly from 1024px small laptops up to 4K TVs) */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1 2xl:gap-1.5">
            {navItems.map(item => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-2.5 xl:px-3 2xl:px-3.5 py-1.5 text-[13px] xl:text-sm 2xl:text-[15px] font-sans font-semibold transition-colors duration-200 tracking-normal whitespace-nowrap ${isActive ? 'text-[#0099ff]' : 'text-slate-800 hover:text-[#0099ff]'
                    }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#f47106]"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href="tel:+16506956923"
              className="hidden xl:inline-flex items-center px-3.5 2xl:px-4 py-1.5 rounded-none text-xs 2xl:text-[13px] font-mono font-semibold text-slate-800 bg-white border border-[#929da7]/55 hover:border-[#0099ff] hover:text-[#0099ff] transition-colors whitespace-nowrap"
              title="Call Senior Estimation Desk"
            >
              <span>+1 (650) 695-6923</span>
            </a>

            <button
              onClick={onOpenEnquire}
              className="inline-flex items-center gap-1.5 px-3 min-[380px]:px-3.5 sm:px-4 xl:px-5 py-1.5 sm:py-2 rounded-none text-[11px] min-[380px]:text-xs sm:text-[13px] font-sans font-semibold tracking-wide text-white bg-[#f47106] hover:bg-[#dc6000] transition-all active:translate-y-[1px] whitespace-nowrap cursor-pointer"
            >
              <span>Get Quote</span>
              <ArrowUpRight className="w-3 h-3 min-[380px]:w-3.5 min-[380px]:h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Mobile Menu Hamburger (< lg) */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-none border border-[#929da7]/50 bg-white text-slate-800 transition-colors hover:border-[#0099ff] cursor-pointer"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-[2.5px] w-5 bg-slate-900 transition-all duration-300 ${mobileMenuOpen ? 'top-1/2 rotate-45' : 'top-0'
                    }`}
                />
                <span
                  className={`absolute left-0 h-[2.5px] w-5 bg-slate-900 transition-all duration-300 ${mobileMenuOpen ? 'top-1/2 -rotate-45' : 'bottom-0'
                    }`}
                />
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            style={{ maxHeight: 'calc(100dvh - var(--header-offset, 96px))' }}
            className="lg:hidden absolute top-full left-0 right-0 bg-[#fdfdfe] border-b border-[#929da7]/35 shadow-2xl z-40 p-5 sm:p-6 overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col gap-2">
              {navItems.map(item => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-between p-3.5 rounded-none border-l-2 text-left text-base font-medium transition-colors ${isActive ? 'bg-[#0099ff]/10 border-l-[#0099ff] text-[#0099ff] font-bold' : 'border-l-transparent text-slate-800 hover:bg-slate-50'
                      }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-mono text-slate-400">{item.note}</span>
                  </button>
                );
              })}

              {/* Mobile Language Selector */}
              <div className="pt-2">
                <LanguageSelector variant="mobile" />
              </div>

              <div className="pt-4 border-t border-[#929da7]/25 mt-2 flex flex-col gap-3">
                <a
                  href="tel:+16506956923"
                  className="flex items-center justify-center py-3.5 rounded-none text-sm font-mono font-semibold text-slate-800 bg-slate-50 border border-[#929da7]/50"
                >
                  <span>+1 (650) 695-6923</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEnquire();
                  }}
                  className="btn btn-primary w-full py-4 text-base font-semibold"
                >
                  <span>Request Detailing Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
