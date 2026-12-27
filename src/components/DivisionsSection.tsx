import React, { useState } from 'react';
import { Building2, MapPin, UserCheck, CheckCircle2, ArrowUpRight, Layers } from 'lucide-react';
import { SUBSIDIARIES, COMPANY_INFO } from '../data/companyData';
import { CountUpNumber } from './CountUpNumber';

interface DivisionsSectionProps {
  onOpenRfq: (presetDivision?: string) => void;
}

export const DivisionsSection: React.FC<DivisionsSectionProps> = ({ onOpenRfq }) => {
  const [selectedId, setSelectedId] = useState<'ferrocast' | 'lotus' | 'hitech'>('ferrocast');
  const active = SUBSIDIARIES.find((s) => s.id === selectedId) ?? SUBSIDIARIES[0];

  return (
    <section id="divisions" className="relative py-20 sm:py-28 bg-white border-t border-[#E5E7EB]">
      <div className="absolute inset-0 bg-blueprint-grid opacity-70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mission Banner */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7" data-reveal="mask">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#B91C1C] font-semibold mb-3">
              <Layers className="w-4 h-4" />
              Three Specialized Manufacturing Entities
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight">
              Vertically Integrated from{' '}
              <span className="text-[#B91C1C]">Molten Iron to Global OEM Delivery</span>
            </h2>
          </div>
          <div className="lg:col-span-5" data-reveal="right">
            <div className="p-4 sm:p-5 rounded-xl bg-[#F3F4F6] border-l-4 border-[#B91C1C] text-xs sm:text-sm text-[#4B5563] italic leading-relaxed shadow-sm">
              “{COMPANY_INFO.mission}”
              <div className="not-italic text-[11px] font-mono-tech font-semibold text-[#B91C1C] mt-2">
                — JD GROUP INDIA CORPORATE MISSION
              </div>
            </div>
          </div>
        </div>

        {/* 3 Subsidiary Selector Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {SUBSIDIARIES.map((unit, idx) => {
            const isSelected = unit.id === selectedId;
            return (
              <button
                key={unit.id}
                onClick={() => setSelectedId(unit.id)}
                data-reveal="pop"
                style={{ '--reveal-delay': `${idx * 100}ms` } as React.CSSProperties}
                className={`luxury-card text-left p-6 rounded-2xl transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? '!border-[#B91C1C] !bg-[#F3F4F6] ring-1 ring-[#B91C1C]/30 shadow-lg'
                    : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono-tech font-semibold ${
                      isSelected
                        ? 'bg-[#B91C1C] text-white'
                        : 'bg-[#F3F4F6] text-[#B91C1C] border border-[#D1D5DB]'
                    }`}
                  >
                    EST. {unit.established}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isSelected ? 'bg-[#B91C1C] ring-4 ring-[#B91C1C]/20' : 'bg-[#D1D5DB]'
                    }`}
                  />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#111827] group-hover:text-[#B91C1C] transition-colors">
                  {unit.name}
                </h3>
                {unit.formerName && (
                  <div className="text-[11px] font-mono-tech text-[#4B5563] mt-0.5">{unit.formerName}</div>
                )}
                <p className="text-sm text-[#B91C1C] font-semibold mt-1.5">{unit.tagline}</p>
                <div className="mt-5 pt-4 border-t border-[#D1D5DB] flex items-center justify-between text-xs text-[#4B5563]">
                  <span className="font-medium">
                    {unit.id === 'ferrocast' ? (
                      <CountUpNumber end={10000} suffix=" MT/yr" />
                    ) : unit.id === 'lotus' ? (
                      <CountUpNumber end={40} suffix="+ Machines" formatLocale={false} />
                    ) : (
                      <CountUpNumber end={30} suffix="+ Years" formatLocale={false} />
                    )}
                  </span>
                  <span className={`font-mono-tech font-semibold ${isSelected ? 'text-[#B91C1C]' : 'text-[#111827]'}`}>
                    {isSelected ? 'ACTIVE VIEW' : 'CLICK TO INSPECT →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Deep-Dive Panel for Active Subsidiary */}
        <div
          data-reveal="rise"
          className="rounded-3xl bg-white border border-[#D1D5DB] shadow-[0_18px_48px_-16px_rgba(17,24,39,0.12)] overflow-hidden grid lg:grid-cols-12"
        >
          {/* Image & Telemetry Overlay */}
          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[440px]">
            <img
              src={active.image}
              alt={active.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/45 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B91C1C] text-xs font-mono-tech text-white shadow">
                <Building2 className="w-3.5 h-3.5" />
                {active.role}
              </div>
              <div className="text-2xl sm:text-3xl font-display font-bold text-white">{active.heroStat.value}</div>
              <div className="text-xs text-[#E5E7EB]">{active.heroStat.label}</div>
            </div>
          </div>

          {/* Technical & Operational Breakdown */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111827]">{active.name}</h3>
                  {active.formerName && (
                    <span className="text-xs font-mono-tech text-[#4B5563]">{active.formerName}</span>
                  )}
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F3F4F6] border border-[#D1D5DB] text-xs">
                  <UserCheck className="w-4 h-4 text-[#B91C1C]" />
                  <span className="text-[#4B5563]">Plant Head:</span>
                  <span className="font-bold text-[#111827]">{active.plantHead}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-6">{active.description}</p>

              {/* Key Capabilities */}
              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                {active.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#111827] leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              {/* Sectors & OEMs */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#4B5563] font-semibold mb-2">
                    Industries Served
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {active.sectors.map((sec) => (
                      <span
                        key={sec}
                        className="px-2.5 py-1 rounded-md bg-[#F3F4F6] border border-[#D1D5DB] text-xs font-medium text-[#111827]"
                      >
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#4B5563] font-semibold mb-2">
                    Key OEM Associations
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {active.oems.map((oem) => (
                      <span
                        key={oem}
                        className="px-2.5 py-1 rounded-md bg-[#B91C1C]/10 border border-[#B91C1C]/30 text-xs font-bold text-[#B91C1C]"
                      >
                        {oem}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Address + Direct Contact + Inquiry */}
            <div className="pt-5 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 text-xs text-[#4B5563]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                  <span>{active.address}</span>
                </div>
                <div className="pl-6 font-mono-tech text-[11px] text-[#111827] font-medium">
                  {COMPANY_INFO.email} &nbsp;|&nbsp; {COMPANY_INFO.phone}
                </div>
              </div>
              <button
                onClick={() => onOpenRfq(active.name)}
                className="btn-brass inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs shrink-0 cursor-pointer"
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
