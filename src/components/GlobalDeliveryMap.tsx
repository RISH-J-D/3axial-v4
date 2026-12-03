import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, MapPin, ArrowUpRight } from 'lucide-react';
import type { SiteDef } from './globalMap/WorldScene';
import { ErrorBoundary } from './ErrorBoundary';
import { ScrollReveal } from './ScrollReveal';

// three.js is only downloaded once the map is about to scroll into view.
const WorldScene = lazy(() => import('./globalMap/WorldScene'));

// at: lon/lat where each site's structure stands, set clear of its neighbours; a leader runs back to the city.
const SITES: SiteDef[] = [
  { city: 'California', country: 'United States', regionKey: 'california', lon: -118.24, lat: 34.05, at: [-146, 18] },
  { city: 'Denver', country: 'United States', regionKey: 'denver', lon: -104.99, lat: 39.74, at: [-128, 64] },
  { city: 'Chicago', country: 'United States', regionKey: 'chicago', lon: -87.63, lat: 41.88, at: [-97, 66] },
  { city: 'Toronto', country: 'Canada', regionKey: 'toronto', lon: -79.38, lat: 43.65, at: [-66, 64] },
  { city: 'New York', country: 'United States', regionKey: 'newyork', lon: -74.0, lat: 40.71, at: [-48, 26] },
  { city: 'Frankfurt', country: 'Europe', regionKey: 'europe', lon: 8.68, lat: 50.11, at: [14, 57] },
  { city: 'Sydney', country: 'Australia', regionKey: 'sydney', lon: 151.21, lat: -33.87, at: [165, -15] }
];

interface CountryProjectItem {
  title: string;
  location: string;
  sector: string;
  tonnage: string;
  standard: string;
  image: string;
}

interface RegionGallery {
  country: string;
  hubLabel: string;
  standard: string;
  projects: CountryProjectItem[];
}

const REGION_GALLERIES: Record<string, RegionGallery> = {
  california: {
    country: 'United States — West Coast',
    hubLabel: 'California Delivery Hub',
    standard: 'AISC 360-16 · AISC 341 Seismic · OSHPD',
    projects: [
      {
        title: 'Pacific Gateway Air Cargo Facility',
        location: 'Oakland, CA',
        sector: 'Logistics & Aviation',
        tonnage: '1,820 Tons',
        standard: 'AISC 341 Seismic',
        image: '/upcoming/image copy 21.png',
      },
      {
        title: 'Sierra Vista Tech Research Center',
        location: 'San Jose, CA',
        sector: 'Corporate Innovation & AESS',
        tonnage: '2,050 Tons',
        standard: 'AISC 360-16',
        image: '/upcoming/image copy 26.png',
      },
      {
        title: 'Solstice Renewable Substation',
        location: 'Bakersfield, CA',
        sector: 'Power & Energy',
        tonnage: '640 Tons',
        standard: 'AISC · ASTM',
        image: '/upcoming/image copy 13.png',
      },
      {
        title: 'Aegis Maritime Port Derrick',
        location: 'Long Beach, CA',
        sector: 'Marine & Port Infrastructure',
        tonnage: '2,400 Tons',
        standard: 'AISC 360-16',
        image: '/upcoming/image copy 14.png',
      },
    ],
  },
  denver: {
    country: 'United States — Mountain & Central',
    hubLabel: 'Denver Delivery Hub',
    standard: 'AISC 360-16 · IBC 2021 · SJI / SDI',
    projects: [
      {
        title: 'Summit Valley Aviation Hangar',
        location: 'Denver, CO',
        sector: 'Aviation & Long-Span Trusses',
        tonnage: '1,320 Tons',
        standard: 'AISC 360-16',
        image: '/upcoming/image copy 9.png',
      },
      {
        title: 'Yukon 10th Retail Store',
        location: 'Oklahoma, USA',
        sector: 'Commercial Retail Complex',
        tonnage: '920 Tons',
        standard: 'AISC 360-16 / SJI',
        image: '/projects/Yukon 10th Retail Store preview.png',
      },
      {
        title: 'First Baptist Church Newcastle',
        location: 'Newcastle, USA',
        sector: 'Institutional Long-Span Trusses',
        tonnage: '1,150 Tons',
        standard: 'AISC 360-16 / IBC',
        image: '/projects/First Baptist Church Newcastle preview.png',
      },
    ],
  },
  chicago: {
    country: 'United States — Midwest & South',
    hubLabel: 'Chicago Delivery Hub',
    standard: 'AISC 360-16 · AESS Level 3 · OSHA',
    projects: [
      {
        title: 'Camden Park Pavilion',
        location: 'USA (Midwest Corridor)',
        sector: 'Civic AESS Exposed Steel',
        tonnage: '680 Tons',
        standard: 'AESS Level 3',
        image: '/projects/Camden Park preview.png',
      },
      {
        title: 'One Core Health Hospital',
        location: 'USA (Risk Category IV)',
        sector: 'Healthcare & Seismic Framing',
        tonnage: '2,200 Tons',
        standard: 'AISC 341 Seismic',
        image: '/projects/One core health hospital preview.png',
      },
      {
        title: 'River Parishes Community College',
        location: 'Louisiana, USA',
        sector: 'Higher Education Campus',
        tonnage: '1,380 Tons',
        standard: 'AISC 360-16 / OSHA',
        image: '/projects/River parishes community college preview.png',
      },
      {
        title: 'Liberty Regional Distribution Center',
        location: 'Indianapolis, IN',
        sector: 'E-Commerce Logistics',
        tonnage: '2,300 Tons',
        standard: 'AISC 360-16',
        image: '/upcoming/image copy 32.png',
      },
    ],
  },
  newyork: {
    country: 'United States — East Coast',
    hubLabel: 'New York Delivery Hub',
    standard: 'AISC 360-16 · NYC Building Code · PE Stamped',
    projects: [
      {
        title: 'Bronx Animal Care',
        location: 'Bronx, New York, USA',
        sector: 'Civic & Veterinary Facility',
        tonnage: '960 Tons',
        standard: 'AISC 360-16 / NYC Code',
        image: '/projects/Bronx Animal Care preview.png',
      },
      {
        title: 'Bronx Animal Care — Frame Assembly',
        location: 'Bronx, New York, USA',
        sector: 'Acoustic Floor & Screen Steelwork',
        tonnage: '960 Tons',
        standard: 'Tekla 3D BIM',
        image: '/projects/Bronx Animal Care 1.png',
      },
      {
        title: 'Bronx Animal Care — Shop Framing',
        location: 'Bronx, New York, USA',
        sector: 'Rooftop Mechanical Framing',
        tonnage: '960 Tons',
        standard: 'PE Stamped Connections',
        image: '/projects/Bronx Animal Care 2.png',
      },
      {
        title: 'St. Tammany Fire Station',
        location: 'Louisiana, USA',
        sector: 'Emergency & Municipal Facility',
        tonnage: '840 Tons',
        standard: 'AISC 360-16 / 341',
        image: '/projects/St. Tammany Fire Station preview.png',
      },
    ],
  },
  toronto: {
    country: 'Canada',
    hubLabel: 'Toronto · Canadian Hub',
    standard: 'CISC S16 · CSA S16 · AISC 360',
    projects: [
      {
        title: 'The Campbell Bldg.B',
        location: 'North America (CISC S16 Scope)',
        sector: 'Commercial Office Tower',
        tonnage: '1,450 Tons',
        standard: 'CISC S16 / AISC 360',
        image: '/projects/The Campbell Bldg.B preview.png',
      },
      {
        title: 'The Campbell Bldg.B — Erection View',
        location: 'North America (CISC S16 Scope)',
        sector: 'Multi-Story Core & Canopy Steelwork',
        tonnage: '1,450 Tons',
        standard: 'PE / P.Eng Connections',
        image: '/projects/The Campbell Bldg.B.png',
      },
      {
        title: 'Camden Park — Curved AESS Geometry',
        location: 'Canada / North America',
        sector: 'Architecturally Exposed Steel',
        tonnage: '680 Tons',
        standard: 'AESS Level 3',
        image: '/projects/Camden Park 1.png',
      },
      {
        title: 'Metropolitan Commercial Tower',
        location: 'Toronto Corridor, Canada',
        sector: 'Commercial High-Rise',
        tonnage: '2,150 Tons',
        standard: 'CISC S16',
        image: '/upcoming/image copy 6.png',
      },
    ],
  },
  sydney: {
    country: 'Australia',
    hubLabel: 'Sydney · ANZ Hub',
    standard: 'AS 4100 · AS/NZS 5131 · Metric Tekla BIM',
    projects: [
      {
        title: 'Cascade Multi-Modal Transit Terminal',
        location: 'Sydney Corridor, Australia',
        sector: 'Long-Span Bowstring Trusses',
        tonnage: '3,100 Tons',
        standard: 'AS 4100 / AS/NZS 5131',
        image: '/upcoming/image copy 4.png',
      },
      {
        title: 'Olympus Athletic Arena Concourse',
        location: 'Australia',
        sector: 'Tubular Spatial Steel Trusses',
        tonnage: '2,650 Tons',
        standard: 'AS 4100',
        image: '/upcoming/image copy 10.png',
      },
      {
        title: 'Long-Span Sanctuary Truss Assembly',
        location: 'Australia',
        sector: 'Heavy Truss Detailing',
        tonnage: '1,150 Tons',
        standard: 'Metric Shop Drawings',
        image: '/projects/First Baptist Church Newcastle 2.png',
      },
    ],
  },
  europe: {
    country: 'Europe',
    hubLabel: 'European Delivery Region',
    standard: 'Eurocode 3 (EN 1993) · Metric Fabrication',
    projects: [
      {
        title: 'Ironwood Mixed-Use Podium',
        location: 'Europe (Eurocode 3 Scope)',
        sector: 'Mixed-Use Transfer Girders',
        tonnage: '1,980 Tons',
        standard: 'EN 1993 · Tekla BIM',
        image: '/upcoming/image copy 17.png',
      },
      {
        title: 'Beacon Point AESS Waterfront Canopy',
        location: 'Europe (Metric Detailing)',
        sector: 'Architecturally Exposed Steel',
        tonnage: '730 Tons',
        standard: 'Eurocode 3 · EXC3',
        image: '/upcoming/image copy 24.png',
      },
      {
        title: 'Altair High-Tech Cleanroom Facility',
        location: 'Europe',
        sector: 'Micro-Vibration Waffle Framing',
        tonnage: '5,100 Tons',
        standard: 'EN 1993',
        image: '/upcoming/image copy 31.png',
      },
    ],
  },
  india: {
    country: 'India · Global HQ',
    hubLabel: '3 Axial · Bengaluru Engineering Hub',
    standard: 'AISC · CISC · Eurocode 3 · AS 4100 Detailing Center',
    projects: [
      {
        title: 'Structural Steel Detailing Division',
        location: 'Bengaluru & Coimbatore, India',
        sector: 'Tekla 3D BIM & Shop Packages',
        tonnage: '1,200+ Global Projects',
        standard: '3-Tier Zero-Rework QA/QC',
        image: '/serve/Structural Steel Detailing.png',
      },
      {
        title: 'Connection Design & PE/SE Stamping',
        location: 'Bengaluru HQ · Austin TX Desk',
        sector: 'IDEA StatiCa & ADSC Engineering',
        tonnage: 'PE / SE Stamped',
        standard: 'AISC 360 / 341 · Eurocode 3',
        image: '/serve/Connection Design & Stamping.png',
      },
      {
        title: 'Tekla Open API R&D Studio',
        location: 'Electronic City Phase 2, Bengaluru',
        sector: 'Custom C# Automation & Checking',
        tonnage: 'In-House Software Lab',
        standard: 'Tekla C# Open API',
        image: '/serve/Research & Development.png',
      },
      {
        title: 'Pre-Bid Estimation & ABM Division',
        location: 'Bengaluru HQ, India',
        sector: '3D Tender Models & Material Take-Off',
        tonnage: '24/7 Dual-Shift Support',
        standard: 'ABM & Tonnage Audits',
        image: '/serve/Estimation.png',
      },
    ],
  },
};

const noop = () => {};

export const GlobalDeliveryMap: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLElement | null)[]>([]);
  const [load, setLoad] = useState(true);
  const [active, setActive] = useState(false);
  const [hoveredRegionKey, setHoveredRegionKey] = useState<string | null>(null);
  const [selectedRegionKey, setSelectedRegionKey] = useState<string | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const selectedGallery = selectedRegionKey ? REGION_GALLERIES[selectedRegionKey] ?? null : null;
  const hoveredGallery = hoveredRegionKey ? REGION_GALLERIES[hoveredRegionKey] ?? null : null;

  const openRegion = (regionKey: string) => {
    if (!REGION_GALLERIES[regionKey]) return;
    setSelectedRegionKey(regionKey);
    setActiveSlideIndex(0);
  };

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setLoad(true), { rootMargin: '600px 0px' });
    const visible = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    near.observe(el);
    visible.observe(el);
    return () => {
      near.disconnect();
      visible.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!selectedGallery) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedRegionKey(null);
      } else if (e.key === 'ArrowRight') {
        setActiveSlideIndex((prev) => (prev + 1) % selectedGallery.projects.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveSlideIndex((prev) => (prev - 1 + selectedGallery.projects.length) % selectedGallery.projects.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedGallery]);

  return (
    <section
      className="section overflow-hidden bg-transparent border-b border-[#929da7]/30 lg:flex lg:h-[calc(100svh-var(--header-offset,124px))] lg:min-h-[540px] lg:flex-col lg:py-8 xl:py-10"
    >
      <div className="container-x">
        <div className="grid grid-cols-1 gap-6 lg:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ScrollReveal delay={0}>
              <span className="eyebrow">Global Delivery</span>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <h2 className="h-section mt-3 sm:mt-4">Aligned with your <em className="text-brand">working day.</em></h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.1} className="lead lg:col-span-6 lg:col-start-7 lg:pt-8">
            Our dual-shift engineering teams overlap with office hours across North America, Europe and
            Australia — click any country or hub on the map to preview project packages delivered there.
          </ScrollReveal>
        </div>
      </div>

      <div ref={mapRef} className="mt-6 overflow-x-auto overflow-y-hidden lg:mt-4 lg:min-h-0 lg:flex-1 lg:overflow-hidden">
        {/* Horizontal pan on small screens; fills viewport cleanly on desktop */}
        <div className="relative h-[380px] min-w-[640px] sm:h-[clamp(440px,42vw,820px)] sm:min-w-[820px] lg:h-full lg:min-w-0">
          {load ? (
            <ErrorBoundary fallback={<div className="h-full flex items-center justify-center text-slate-400 font-mono text-sm">3D Global Delivery Map Loading...</div>}>
              <Suspense fallback={null}>
                <WorldScene
                  sites={SITES}
                  active={active}
                  hoveredRegion={hoveredRegionKey}
                  onHoverRegion={setHoveredRegionKey}
                  onIssue={noop}
                  onSelectRegion={openRegion}
                  labels={labelRefs}
                />
              </Suspense>
            </ErrorBoundary>
          ) : null}
          {/* Positioned every frame by the scene; clickable country/hub badges */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {SITES.map((s, i) => {
              const isPop = hoveredRegionKey === s.regionKey;
              return (
                <button
                  key={s.city}
                  type="button"
                  onClick={() => openRegion(s.regionKey)}
                  onMouseEnter={() => setHoveredRegionKey(s.regionKey)}
                  onMouseLeave={() => setHoveredRegionKey((prev) => (prev === s.regionKey ? null : prev))}
                  ref={(el) => void (labelRefs.current[i] = el)}
                  title={`View ${s.city} (${s.country}) project pictures`}
                  className={`pointer-events-auto cursor-pointer absolute left-0 top-0 opacity-0 focus:outline-none ${isPop ? 'z-30' : 'z-10'}`}
                >
                  <span
                    className={`block whitespace-nowrap border px-2.5 py-1.5 text-center transition-all duration-200 origin-center ${
                      isPop
                        ? '-translate-y-1.5 scale-110 border-[#0099ff] bg-[#e3f1ff] shadow-[0_14px_28px_-6px_rgba(0,153,255,0.45)] ring-2 ring-[#0099ff]/60'
                        : 'border-line bg-white/95 shadow-[0_4px_14px_-6px_rgba(20,33,61,0.25)]'
                    }`}
                  >
                    <span className="block font-display text-[13px] font-semibold leading-tight tracking-[-0.01em] text-ink">
                      {s.city}
                    </span>
                    <span className="mt-0.5 block text-[11px] uppercase tracking-[0.08em] text-muted">
                      {s.country}
                    </span>
                    {isPop && (
                      <span className="mt-1 inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-[#f47106] text-white font-mono text-[9px] font-bold uppercase tracking-wider">
                        <span>View Projects</span>
                        <ArrowUpRight className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
            {(() => {
              const isHqPop = hoveredRegionKey === 'india';
              return (
                <button
                  type="button"
                  onClick={() => openRegion('india')}
                  onMouseEnter={() => setHoveredRegionKey('india')}
                  onMouseLeave={() => setHoveredRegionKey((prev) => (prev === 'india' ? null : prev))}
                  ref={(el) => void (labelRefs.current[SITES.length] = el)}
                  title="View Bengaluru Engineering HQ capabilities & projects"
                  className={`pointer-events-auto cursor-pointer absolute left-0 top-0 opacity-0 focus:outline-none ${isHqPop ? 'z-30' : 'z-10'}`}
                >
                  <span
                    className={`relative block whitespace-nowrap bg-ink px-3.5 py-2 text-left transition-all duration-200 origin-center ${
                      isHqPop
                        ? '-translate-y-1.5 scale-110 ring-2 ring-[#f47106] shadow-[0_16px_30px_-6px_rgba(244,113,6,0.45)]'
                        : 'shadow-[0_8px_22px_-8px_rgba(20,33,61,0.55)]'
                    }`}
                  >
                    <span className="logo-stripe absolute inset-x-0 top-0 h-[3px] block" />
                    <span className="block text-[11px] uppercase tracking-[0.08em] text-accent">Headquarters</span>
                    <span className="mt-0.5 block font-display text-[14px] font-semibold leading-tight tracking-[-0.01em] text-white">
                      3 Axial · Bengaluru
                    </span>
                    <span className="mt-0.5 block text-[11px] uppercase tracking-[0.08em] text-white/65">
                      India · Engineering hub
                    </span>
                    {isHqPop && (
                      <span className="mt-1 inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-[#0099ff] text-white font-mono text-[9px] font-bold uppercase tracking-wider">
                        <span>View Projects</span>
                        <ArrowUpRight className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </span>
                </button>
              );
            })()}
          </div>

          {/* Floating Country Hover Indicator Pill */}
          {hoveredGallery && (
            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-30">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-950/90 border border-[#0099ff] text-white font-mono text-xs font-bold uppercase tracking-wider shadow-lg whitespace-nowrap">
                <span className="w-2 h-2 bg-[#f47106] shrink-0" />
                <span>{hoveredGallery.country}</span>
                <span className="text-[#38bdf8]">· Click to view project pictures</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#f47106]" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Country / Hub Project Pictures Modal (Portaled to body so navbar never clips it) */}
      {selectedGallery &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto overscroll-contain"
            onClick={() => setSelectedRegionKey(null)}
          >
            <div
              className="w-full max-w-4xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2.5rem)] flex flex-col bg-[#fdfdfe] border border-[#929da7]/60 border-t-4 border-t-[#0099ff] rounded-none shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="shrink-0 px-4 py-3 sm:px-6 sm:py-3.5 border-b border-[#929da7]/35 bg-[#e3f1ff] flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#007acc]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{selectedGallery.country}</span>
                  </div>
                  <h3 className="text-lg sm:text-2xl font-display font-extrabold uppercase text-[#0c2340] mt-0.5 leading-tight">
                    {selectedGallery.hubLabel}
                  </h3>
                </div>

                <button
                  type="button"
                  aria-label="Close project pictures"
                  onClick={() => setSelectedRegionKey(null)}
                  className="w-9 h-9 rounded-none border border-[#929da7]/55 bg-white text-slate-800 hover:bg-[#f47106] hover:text-white hover:border-[#f47106] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Active Project Picture */}
              {(() => {
                const current = selectedGallery.projects[activeSlideIndex] ?? selectedGallery.projects[0];
                return (
                  <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-4">
                    <div className="relative w-full h-[clamp(200px,42vh,380px)] bg-slate-950 border border-[#929da7]/45 overflow-hidden flex items-center justify-center">
                      <img
                        src={current.image}
                        alt={current.title}
                        className="w-full h-full object-contain"
                      />

                      {selectedGallery.projects.length > 1 && (
                        <>
                          <button
                            type="button"
                            aria-label="Previous project picture"
                            onClick={() =>
                              setActiveSlideIndex(
                                (prev) => (prev - 1 + selectedGallery.projects.length) % selectedGallery.projects.length
                              )
                            }
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-none bg-slate-950/80 border border-white/25 text-white hover:bg-[#0099ff] hover:border-[#0099ff] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Next project picture"
                            onClick={() =>
                              setActiveSlideIndex((prev) => (prev + 1) % selectedGallery.projects.length)
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-none bg-slate-950/80 border border-white/25 text-white hover:bg-[#0099ff] hover:border-[#0099ff] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </>
                      )}

                      <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-slate-950/85 border border-white/20 text-white font-mono text-xs font-bold">
                        {activeSlideIndex + 1} / {selectedGallery.projects.length}
                      </div>
                    </div>

                    {/* Active Project Metadata */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#929da7]/40 bg-[#ebf1f7] p-3.5 sm:p-4">
                      <div>
                        <h4 className="font-display font-bold uppercase text-base sm:text-xl text-slate-950">
                          {current.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 font-mono mt-0.5">
                          {current.location} · {current.sector}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <span className="px-3 py-1 bg-white border border-[#929da7]/45 text-xs font-mono font-bold text-slate-900">
                          {current.tonnage}
                        </span>
                        <span className="px-3 py-1 bg-[#0099ff] text-xs font-mono font-bold text-white">
                          {current.standard}
                        </span>
                      </div>
                    </div>

                    {/* Project Picture Thumbnails */}
                    {selectedGallery.projects.length > 1 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                        {selectedGallery.projects.map((proj, idx) => {
                          const isSelected = idx === activeSlideIndex;
                          return (
                            <button
                              key={`${proj.title}-${idx}`}
                              type="button"
                              onClick={() => setActiveSlideIndex(idx)}
                              className={`text-left border transition-all cursor-pointer overflow-hidden ${
                                isSelected
                                  ? 'border-[#0099ff] ring-2 ring-[#0099ff] bg-[#e3f1ff]'
                                  : 'border-[#929da7]/45 bg-white hover:border-[#0099ff]'
                              }`}
                            >
                              <div className="w-full h-14 sm:h-16 bg-slate-900 overflow-hidden">
                                <img
                                  src={proj.image}
                                  alt={proj.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="p-2">
                                <div className="font-display font-bold text-xs text-slate-900 truncate uppercase">
                                  {proj.title}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
