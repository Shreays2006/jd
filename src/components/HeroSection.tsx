import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Flame, Cpu, Cog, ChevronRight, Award } from 'lucide-react';
import { COMPANY_INFO, OEM_PARTNERS, SUBSIDIARIES, FOUNDRY_SPECS, MACHINE_PARK } from '../data/companyData';

interface HeroSectionProps {
  onOpenRfq: (presetDivision?: string) => void;
}

const downloadCapabilitiesDossier = () => {
  const lines = [
    'JD GROUP INDIA — CORPORATE CAPABILITIES DOSSIER',
    'Established: 1989 by Mr. J. D. Desai | Belagavi, Karnataka, India',
    'Contact: marketing@jdgroupindia.com | +91 9611808001 | www.jdgroupindia.com',
    '========================================================================',
    '',
    `MISSION: ${COMPANY_INFO.mission}`,
    '',
    'DIVISIONS:',
    ...SUBSIDIARIES.map(
      (s) => `- ${s.name} (Est. ${s.established}): ${s.tagline}\n  Head: ${s.plantHead} | Address: ${s.address}`
    ),
    '',
    'FOUNDRY INFRASTRUCTURE (JD FERROCAST):',
    ...FOUNDRY_SPECS.map((f) => `- ${f.label}: ${f.value} (${f.detail})`),
    '- Moulding Box Sizes: 600x600x200 mm | 1000x900x350 mm | 1500x1000x350 mm',
    '',
    'CNC & MACHINING PARK (40+ MACHINES):',
    ...MACHINE_PARK.map((m) => `- ${m.count}x ${m.name} (${m.fullName}): ${m.specs}`),
    '',
    'QUALITY & DIGITAL SAND LAB:',
    '- Spectrometer, 3D CMM, UTM, Metallurgical Image Analyzer, Impact & Pressure Testing',
    '- Digital Sand Testing Lab: Universal Strength Machine, Digital Permeability Meter, Sieve Shaker, AFS Grain Size Calculator, Core Hardness Tester',
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'JD-Group-India-Capabilities-Dossier.txt';
  a.click();
  URL.revokeObjectURL(url);
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenRfq }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Auto-rotate hero spotlight every 6.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SUBSIDIARIES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // Subtle interactive molten ember & precision coordinate particle field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const embers = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.55 + 0.15),
      alpha: Math.random() * 0.55 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of embers) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 158, 11, ${p.alpha})`;
        ctx.fill();
      }
      animationId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const currentUnit = SUBSIDIARIES[activeSlide];

  const getUnitIcon = (id: string) => {
    if (id === 'ferrocast') return <Flame className="w-4 h-4 text-amber-400" />;
    if (id === 'lotus') return <Cog className="w-4 h-4 text-sky-400" />;
    return <Cpu className="w-4 h-4 text-emerald-400" />;
  };

  return (
    <section
      id="overview"
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-32 pb-8 overflow-hidden bg-[#08090B]"
    >
      {/* Dynamic Background Photography Layers */}
      {SUBSIDIARIES.map((unit, idx) => (
        <div
          key={unit.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out pointer-events-none ${
            idx === activeSlide ? 'opacity-40' : 'opacity-0'
          }`}
        >
          <img
            src={unit.image}
            alt={unit.name}
            className="w-full h-full object-cover object-center scale-105"
          />
        </div>
      ))}

      {/* Dark Vignette + Blueprint Grid + Ember Canvas */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#08090B] via-[#08090B]/88 to-[#08090B]/55 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-transparent to-[#08090B]/85 pointer-events-none" />
      <div className="absolute inset-0 bg-blueprint-grid pointer-events-none" />
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-80" />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-mono-tech tracking-wider uppercase">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              EST. 1989 • BELAGAVI, INDIA
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[3.85rem] font-bold tracking-tight text-white leading-[1.05]">
              Engineering Excellence Across{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-500 to-orange-500">
                Castings, Machining &amp; Vertical Mobility.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              JD Group unites automated ductile &amp; grey iron foundry operations, heavy-duty CNC machining, and
              precision elevator traction systems under one roof — serving global OEMs from Belagavi since 1989.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#divisions"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/25 transition-all cursor-pointer"
              >
                Explore Companies
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={downloadCapabilitiesDossier}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-white font-semibold text-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-400" />
                Download Capabilities
              </button>
              <button
                type="button"
                onClick={() => onOpenRfq()}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 text-amber-400 hover:text-amber-300 font-semibold text-sm transition-colors cursor-pointer"
              >
                Request RFQ →
              </button>
            </div>

            {/* 4 Key Telemetry KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6">
              {COMPANY_INFO.keyMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-3.5 rounded-xl glass-panel border border-white/10 hover:border-amber-500/40 transition-colors"
                >
                  <div className="font-display text-xl sm:text-2xl font-bold text-white">{metric.value}</div>
                  <div className="text-[11px] font-medium text-amber-400 mt-0.5">{metric.label}</div>
                  <div className="text-[10px] font-mono-tech text-slate-400 mt-0.5">{metric.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive 3-Division Live Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl glass-panel p-5 sm:p-6 molten-glow relative overflow-hidden">
              {/* Subtle Scan Line */}
              <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-amber-500/10 to-transparent animate-scan pointer-events-none" />

              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-slate-400">
                  Group Architecture // 0{activeSlide + 1}
                </span>
                <div className="flex gap-1.5">
                  {SUBSIDIARIES.map((unit, idx) => (
                    <button
                      key={unit.id}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Select ${unit.name}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeSlide ? 'w-8 bg-amber-400' : 'w-3 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Unit Visual Window */}
              <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden border border-white/10 mb-5 group">
                <img
                  src={currentUnit.image}
                  alt={currentUnit.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/20 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-mono-tech text-amber-300">
                  EST. {currentUnit.established}
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      {getUnitIcon(currentUnit.id)}
                      <h3 className="font-display text-xl font-bold text-white">{currentUnit.name}</h3>
                    </div>
                    <p className="text-xs text-slate-300">{currentUnit.tagline}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-mono-tech text-sm font-bold text-amber-400">
                      {currentUnit.heroStat.value}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">{currentUnit.description}</p>

              {/* Quick Division Switcher Pills */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {SUBSIDIARIES.map((unit, idx) => (
                  <button
                    key={unit.id}
                    onClick={() => setActiveSlide(idx)}
                    className={`px-2.5 py-2 rounded-lg text-left border transition-all cursor-pointer ${
                      idx === activeSlide
                        ? 'bg-amber-500/15 border-amber-500/50 text-white'
                        : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-[11px] font-semibold truncate">{unit.name}</div>
                    <div className="text-[9px] font-mono-tech text-slate-400 truncate">{unit.established}</div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                <span className="text-slate-400">
                  Plant Head: <span className="text-white font-medium">{currentUnit.plantHead}</span>
                </span>
                <a
                  href="#divisions"
                  className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold"
                >
                  Inspect Unit <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite OEM Trust Marquee */}
      <div className="relative z-10 border-t border-b border-white/[0.07] bg-black/40 backdrop-blur-md py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-12">
          {[...OEM_PARTNERS, ...OEM_PARTNERS, ...OEM_PARTNERS].map((oem, i) => (
            <div key={`${oem.name}-${i}`} className="flex items-center gap-3 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-amber-500/70" />
              <span className="font-display font-bold text-sm sm:text-base tracking-wide text-slate-200">
                {oem.name}
              </span>
              <span className="text-[11px] font-mono-tech uppercase tracking-widest text-slate-500">
                [{oem.sector}]
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
