import React, { useState } from 'react';
import { Building2, MapPin, UserCheck, CheckCircle2, ArrowUpRight, Layers } from 'lucide-react';
import { SUBSIDIARIES, COMPANY_INFO } from '../data/companyData';

interface DivisionsSectionProps {
  onOpenRfq: (presetDivision?: string) => void;
}

export const DivisionsSection: React.FC<DivisionsSectionProps> = ({ onOpenRfq }) => {
  const [selectedId, setSelectedId] = useState<'ferrocast' | 'lotus' | 'hitech'>('ferrocast');
  const active = SUBSIDIARIES.find((s) => s.id === selectedId) ?? SUBSIDIARIES[0];

  return (
    <section id="divisions" className="relative py-20 sm:py-28 bg-[#0A0C10] border-t border-white/[0.06]">
      <div className="absolute inset-0 bg-micro-grid opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mission Banner */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-amber-400 mb-3">
              <Layers className="w-4 h-4" />
              Three Specialized Manufacturing Entities
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Vertically Integrated from{' '}
              <span className="text-amber-400">Molten Iron to Global OEM Delivery</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border-l-2 border-amber-500 text-xs sm:text-sm text-slate-300 italic leading-relaxed">
              “{COMPANY_INFO.mission}”
              <div className="not-italic text-[11px] font-mono-tech text-amber-400 mt-2">
                — JD GROUP INDIA CORPORATE MISSION
              </div>
            </div>
          </div>
        </div>

        {/* 3 Subsidiary Selector Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {SUBSIDIARIES.map((unit) => {
            const isSelected = unit.id === selectedId;
            return (
              <button
                key={unit.id}
                onClick={() => setSelectedId(unit.id)}
                className={`text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#161A22] to-[#0E1116] border-amber-500/60 shadow-2xl shadow-amber-500/10'
                    : 'bg-[#0F1217]/70 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.06] text-[11px] font-mono-tech text-amber-300">
                    EST. {unit.established}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isSelected ? 'bg-amber-400 shadow-[0_0_10px_#f59e0b]' : 'bg-white/20'
                    }`}
                  />
                </div>
                <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-300 transition-colors">
                  {unit.name}
                </h3>
                {unit.formerName && (
                  <div className="text-[11px] font-mono-tech text-slate-400 mt-0.5">{unit.formerName}</div>
                )}
                <p className="text-sm text-amber-400/90 font-medium mt-1.5">{unit.tagline}</p>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span>{unit.heroStat.value}</span>
                  <span className="font-mono-tech text-white/80">
                    {isSelected ? 'ACTIVE VIEW' : 'CLICK TO INSPECT →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Deep-Dive Panel for Active Subsidiary */}
        <div className="rounded-3xl glass-panel border border-white/10 overflow-hidden grid lg:grid-cols-12">
          {/* Image & Telemetry Overlay */}
          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[440px]">
            <img
              src={active.image}
              alt={active.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/35 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/75 border border-amber-500/40 text-xs font-mono-tech text-amber-300">
                <Building2 className="w-3.5 h-3.5" />
                {active.role}
              </div>
              <div className="text-2xl sm:text-3xl font-display font-bold text-white">{active.heroStat.value}</div>
              <div className="text-xs text-slate-300">{active.heroStat.label}</div>
            </div>
          </div>

          {/* Technical & Operational Breakdown */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">{active.name}</h3>
                  {active.formerName && (
                    <span className="text-xs font-mono-tech text-slate-400">{active.formerName}</span>
                  )}
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs">
                  <UserCheck className="w-4 h-4 text-amber-400" />
                  <span className="text-slate-400">Plant Head:</span>
                  <span className="font-semibold text-white">{active.plantHead}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">{active.description}</p>

              {/* Key Capabilities */}
              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                {active.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.07]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-200 leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              {/* Sectors & OEMs */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 mb-2">
                    Industries Served
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {active.sectors.map((sec) => (
                      <span
                        key={sec}
                        className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs text-slate-200"
                      >
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 mb-2">
                    Key OEM Associations
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {active.oems.map((oem) => (
                      <span
                        key={oem}
                        className="px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-xs font-semibold text-amber-300"
                      >
                        {oem}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Address + Direct Contact + Inquiry */}
            <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 text-xs text-slate-400">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{active.address}</span>
                </div>
                <div className="pl-6 font-mono-tech text-[11px] text-slate-300">
                  {COMPANY_INFO.email} &nbsp;|&nbsp; {COMPANY_INFO.phone}
                </div>
              </div>
              <button
                onClick={() => onOpenRfq(active.name)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shrink-0 transition-colors cursor-pointer"
              >
                Inquire with {active.name}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
