import React, { useEffect, useState, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { OEM_PARTNERS } from '../data/companyData';

interface HeroSectionProps {
  onOpenRfq: (presetDivision?: string) => void;
  resetToken?: number;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subtext: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  layout: 'portrait-split' | 'full-bleed';
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'leadership-welcome',
    eyebrow: 'EST. 1989 • BELAGAVI, INDIA',
    headline: 'Welcome To JD Ferrocast Private Limited',
    subtext:
      'Leading Manufacturers of Automated Ductile (SG) & Grey Iron Castings, serving global OEMs from Belagavi, India.',
    ctaLabel: 'Explore More',
    ctaHref: '#divisions',
    image: '/images/hero-slide1.jpg',
    layout: 'portrait-split',
  },
  {
    id: 'company-building',
    eyebrow: 'FLAGSHIP FOUNDRY FACILITY',
    headline: 'Automated Foundry & Precision Engineering',
    subtext:
      '10,000 MT/yr capacity at Sy. No. 592, KIADB Industrial Area, Machhe, Belagavi – 590014.',
    ctaLabel: 'Our Infrastructure',
    ctaHref: '#capabilities',
    image: '/images/jd-ferrocast-building.jpg',
    layout: 'full-bleed',
  },
  {
    id: 'molten-foundry',
    eyebrow: 'METALLURGICAL EXCELLENCE',
    headline: 'Expertise In Precision Casting Solutions',
    subtext:
      'Delivering consistent, defect-free Ductile and Grey Iron castings to automotive, tractor, and heavy engineering industries.',
    ctaLabel: 'View Products',
    ctaHref: '#products',
    image: '/images/hero-foundry.jpg',
    layout: 'full-bleed',
  },
  {
    id: 'quality-inspection',
    eyebrow: 'METROLOGY & DIGITAL SAND LAB',
    headline: 'Our Commitment: Zero Defects, Superior Quality',
    subtext:
      'Backed by digital sand testing labs, spectrometer certification, and CMM metrology.',
    ctaLabel: 'Quality Standards',
    ctaHref: '#quality',
    image: '/images/hero-quality-split.jpg',
    layout: 'full-bleed',
  },
  {
    id: 'cnc-machining',
    eyebrow: '40+ VMC / HMC / VTL / SPM MACHINES',
    headline: 'Excellence In Machined Cast Components',
    subtext:
      'End-to-end integration from automated casting to heavy-duty CNC machining under JD Group.',
    ctaLabel: 'Explore Capabilities',
    ctaHref: '#capabilities',
    image: '/images/hero-cnc-floor.jpg',
    layout: 'full-bleed',
  },
];

const AUTO_SLIDE_MS = 4800;

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenRfq, resetToken = 0 }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    const preloader = document.getElementById('jd-preloader');
    return !preloader || preloader.style.display === 'none' || !document.documentElement.classList.contains('jd-preload-lock');
  });

  // Wait for the 6-second homepage preloader to finish before starting carousel auto-play
  useEffect(() => {
    if (preloaderDone) return;

    const checkFinished = () => {
      const preloader = document.getElementById('jd-preloader');
      if (
        !preloader ||
        preloader.style.display === 'none' ||
        !document.documentElement.classList.contains('jd-preload-lock')
      ) {
        setPreloaderDone(true);
        return true;
      }
      return false;
    };

    if (checkFinished()) return;

    const observer = new MutationObserver(() => {
      if (checkFinished()) {
        observer.disconnect();
      }
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const preloaderEl = document.getElementById('jd-preloader');
    if (preloaderEl) {
      observer.observe(preloaderEl, { attributes: true, attributeFilter: ['style', 'class'] });
    }

    return () => observer.disconnect();
  }, [preloaderDone]);

  // Force reset back to Slide 1 (index 0) when returning to Home / clicking Overview or JD Group logo
  useEffect(() => {
    setActiveSlide(0);
  }, [resetToken]);

  const goNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (!preloaderDone || isPaused) return;
    const timer = window.setInterval(goNext, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [preloaderDone, isPaused, goNext, resetToken, activeSlide]);

  return (
    <section
      id="overview"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[88vh] lg:min-h-screen w-full flex flex-col justify-between pt-20 lg:pt-28 overflow-hidden bg-[#111827]"
    >
      {/* Full-Width, Full-Height Background Layers */}
      <div className="absolute inset-0 pointer-events-none">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;

          if (slide.layout === 'portrait-split') {
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.02] z-0'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.headline}
                  className="absolute inset-0 w-full h-full object-cover object-[75%_15%]"
                />
                {/* Smooth Left-to-Right Jet Charcoal Gradient Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to right, rgba(17, 24, 39, 0.94) 0%, rgba(17, 24, 39, 0.80) 35%, rgba(17, 24, 39, 0.32) 60%, rgba(17, 24, 39, 0.08) 100%)',
                  }}
                />
                {/* Subtle Top-to-Bottom Vignette */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(17, 24, 39, 0.55) 0%, rgba(17, 24, 39, 0) 25%)',
                  }}
                />
              </div>
            );
          }

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.02] z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.headline}
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to right, rgba(17, 24, 39, 0.92) 0%, rgba(17, 24, 39, 0.78) 42%, rgba(17, 24, 39, 0.32) 100%)',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-transparent to-[#111827]/45" />
            </div>
          );
        })}

        {/* Subtle Hairline Architectural Grid */}
        <div
          className="absolute inset-0 pointer-events-none z-10 opacity-45"
          style={{
            backgroundSize: '48px 48px',
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
          }}
        />
      </div>

      {/* Carousel Content Stage */}
      <div className="relative z-20 flex-1 flex items-center w-full max-w-7xl mx-auto px-5 sm:px-14 lg:px-16 py-10 sm:py-16">
        <div className="w-full">
          {/* Left Content Column */}
          <div className="max-w-xl relative min-h-[290px] sm:min-h-[330px] flex items-center">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] w-full ${
                    isActive
                      ? 'opacity-100 translate-y-0 relative'
                      : 'opacity-0 translate-y-4 absolute inset-0 pointer-events-none'
                  }`}
                >
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/25 bg-[#B91C1C]/90 backdrop-blur-md text-white text-[11px] font-mono-tech tracking-[0.18em] uppercase mb-5 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    {slide.eyebrow}
                  </div>

                  <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.02em] text-white leading-[1.08] mb-5 drop-shadow-[0_2px_16px_rgba(17,24,39,0.5)]">
                    {slide.headline}
                  </h1>

                  <p className="text-[15px] sm:text-base text-[#E5E7EB] leading-[1.65] max-w-lg mb-8">
                    {slide.subtext}
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={slide.ctaHref}
                      className="btn-brass inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm"
                    >
                      {slide.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenRfq()}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/35 bg-white/12 hover:bg-white/22 backdrop-blur-md text-white font-semibold text-sm transition-all cursor-pointer"
                    >
                      Request a Quote
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Left / Right Arrow Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white/95 hover:bg-[#B91C1C] text-[#111827] hover:text-white border border-[#D1D5DB] hover:border-[#B91C1C] shadow-md transition-all cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 z-30"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white/95 hover:bg-[#B91C1C] text-[#111827] hover:text-white border border-[#D1D5DB] hover:border-[#B91C1C] shadow-md transition-all cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 z-30"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Controls Bar (Dots + Slide Counter + OEM Marquee) */}
      <div className="relative z-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-14 lg:px-16 pb-5 flex items-center justify-between gap-4">
          {/* Indicator Dots */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slide selector">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-10 bg-white shadow-[0_0_12px_rgba(255,255,255,0.6)]'
                      : 'w-2.5 bg-white/40 hover:bg-white/75'
                  }`}
                />
              );
            })}
          </div>

          {/* Mobile Arrows + Telemetry Slide Counter */}
          <div className="flex items-center gap-3">
            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="p-2 rounded-full bg-white/95 border border-[#D1D5DB] text-[#111827]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="p-2 rounded-full bg-white/95 border border-[#D1D5DB] text-[#111827]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <span className="text-xs font-mono-tech text-[#111827] bg-white/95 border border-[#D1D5DB] px-3 py-1 rounded-full shadow-sm">
              <span className="text-[#B91C1C] font-bold">0{activeSlide + 1}</span> / 0{HERO_SLIDES.length}
            </span>
          </div>
        </div>

        {/* Bottom Infinite OEM Trust Marquee (Soft Ash Gray Strip) */}
        <div className="border-t border-b border-[#E5E7EB] bg-[#F3F4F6] py-3.5 overflow-hidden">
          <div className="animate-marquee flex items-center gap-12">
            {[...OEM_PARTNERS, ...OEM_PARTNERS, ...OEM_PARTNERS].map((oem, i) => (
              <div key={`${oem.name}-${i}`} className="flex items-center gap-3 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
                <span className="font-display font-bold text-sm sm:text-base tracking-wide text-[#111827]">
                  {oem.name}
                </span>
                <span className="text-[11px] font-mono-tech uppercase tracking-widest text-[#4B5563]">
                  [{oem.sector}]
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
