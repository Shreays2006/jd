import React, { useState } from 'react';
import { Microscope, ShieldCheck, FlaskConical, Ruler, CheckCircle2 } from 'lucide-react';
import { QUALITY_LAB_EQUIPMENT } from '../data/companyData';

export const QualityLabSection: React.FC = () => {
  const [category, setCategory] = useState<'ALL' | 'Metallurgy & Metrology' | 'Digital Sand Testing Lab'>('ALL');
  const [selectedId, setSelectedId] = useState(QUALITY_LAB_EQUIPMENT[0].id);

  const visibleItems =
    category === 'ALL'
      ? QUALITY_LAB_EQUIPMENT
      : QUALITY_LAB_EQUIPMENT.filter((item) => item.category === category);

  const activeInstrument =
    QUALITY_LAB_EQUIPMENT.find((item) => item.id === selectedId) ?? QUALITY_LAB_EQUIPMENT[0];

  return (
    <section id="quality" className="relative py-20 sm:py-28 bg-[#F3F4F6] border-t border-[#E5E7EB] overflow-hidden">
      <div className="absolute inset-0 bg-blueprint-grid opacity-70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7" data-reveal="mask">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#B91C1C] font-semibold mb-3">
              <Microscope className="w-4 h-4" />
              Quality Assurance &amp; Metrology Labs
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight">
              Zero-Defect Testing from{' '}
              <span className="text-[#B91C1C]">Molten Chemistry to 3D CMM</span>
            </h2>
          </div>
          <div className="lg:col-span-5 text-sm text-[#4B5563] leading-relaxed" data-reveal="right">
            Headed by <span className="text-[#111827] font-bold">Chandrakant Angadi (Quality Systems Head)</span>, our
            in-house laboratories inspect every sand batch, melt heat, microstructure, and machined micron dimension to
            satisfy global OEM standards.
          </div>
        </div>

        {/* Visual Showcase + Interactive Instrument Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Metrology Lab Hero Card & Active Instrument Inspector */}
          <div className="lg:col-span-5 space-y-5" data-reveal="left">
            <div className="relative rounded-2xl overflow-hidden border border-[#D1D5DB] shadow-md h-64 sm:h-72">
              <img
                src="/images/castings-quality.jpg"
                alt="CMM & Heavy Castings Metrology Lab"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/35 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[#FCA5A5] font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    GLOBAL OEM VERIFIED
                  </div>
                  <div className="font-display text-lg font-bold text-white">
                    In-House Metallurgy &amp; Digital Sand Lab
                  </div>
                </div>
              </div>
            </div>

            {/* Active Instrument Telemetry Box */}
            <div className="p-6 rounded-2xl bg-white border-2 border-[#B91C1C] shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono-tech uppercase font-semibold text-[#B91C1C]">
                  {activeInstrument.category}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-[#B91C1C]/10 border border-[#B91C1C]/25 text-[#B91C1C] text-[10px] font-mono-tech font-semibold">
                  {activeInstrument.metric}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#111827]">{activeInstrument.name}</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">{activeInstrument.purpose}</p>
            </div>

            {/* 4-Stage Quality Gate Flow */}
            <div className="p-5 rounded-2xl bg-white border border-[#D1D5DB] shadow-sm space-y-3">
              <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#4B5563] font-semibold">
                4-Gate Quality Protocol
              </div>
              {[
                '01. Digital Sand Lab: AFS Grain Size, Permeability & Core Hardness',
                '02. Furnace Gate: Spectrometer Alloy Verification prior to Pour',
                '03. Metallurgical Gate: UTM Tensile, Impact & Image Nodularity',
                '04. Final Machining Gate: 3D CMM & Hydraulic Pressure Testing',
              ].map((gate) => (
                <div key={gate} className="flex items-center gap-2.5 text-xs text-[#111827] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#B91C1C] shrink-0" />
                  <span>{gate}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Filterable Lab Instruments Matrix */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap gap-2">
              {(['ALL', 'Metallurgy & Metrology', 'Digital Sand Testing Lab'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setCategory(tab)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    category === tab
                      ? 'bg-[#B91C1C] text-white border-[#B91C1C] shadow-sm'
                      : 'bg-white text-[#111827] border-[#D1D5DB] hover:border-[#B91C1C]'
                  }`}
                >
                  {tab === 'Digital Sand Testing Lab' ? (
                    <FlaskConical className="w-3.5 h-3.5" />
                  ) : (
                    <Ruler className="w-3.5 h-3.5" />
                  )}
                  {tab === 'ALL' ? 'All 9 Lab Systems' : tab}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {visibleItems.map((inst, idx) => {
                const isSelected = inst.id === selectedId;
                return (
                  <button
                    key={inst.id}
                    onClick={() => setSelectedId(inst.id)}
                    data-reveal="wave"
                    style={{ '--reveal-delay': `${idx * 60}ms` } as React.CSSProperties}
                    className={`luxury-card text-left p-5 rounded-2xl transition-all cursor-pointer ${
                      isSelected
                        ? '!border-[#B91C1C] bg-white ring-1 ring-[#B91C1C]/25 shadow-md'
                        : 'bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-mono-tech uppercase font-semibold text-[#B91C1C]">
                        {inst.category}
                      </span>
                      <span className="text-[10px] font-mono-tech text-[#4B5563]">{inst.metric}</span>
                    </div>
                    <h4 className="font-display font-bold text-[#111827] text-base leading-snug">{inst.name}</h4>
                    <p className="text-xs text-[#4B5563] mt-2 leading-relaxed">{inst.purpose}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
