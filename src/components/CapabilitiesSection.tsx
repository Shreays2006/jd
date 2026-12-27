import React, { useState } from 'react';
import { Flame, Cpu, Box, Gauge, ArrowRight, Check } from 'lucide-react';
import { FOUNDRY_SPECS, MOULDING_BOXES, MACHINE_PARK } from '../data/companyData';
import { CountUpNumber } from './CountUpNumber';

export const CapabilitiesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'foundry' | 'machining'>('foundry');
  const [selectedBoxIdx, setSelectedBoxIdx] = useState(2);
  const [castingWeight, setCastingWeight] = useState(450);

  const totalMachines = MACHINE_PARK.reduce((acc, m) => acc + m.count, 0);

  const getRecommendedBox = (kg: number) => {
    if (kg <= 160) return MOULDING_BOXES[0];
    if (kg <= 550) return MOULDING_BOXES[1];
    return MOULDING_BOXES[2];
  };

  const recommendedBox = getRecommendedBox(castingWeight);

  return (
    <section id="capabilities" className="relative py-20 sm:py-28 bg-[#F3F4F6] border-t border-[#E5E7EB] overflow-hidden">
      <div className="absolute inset-0 bg-blueprint-grid opacity-70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div data-reveal="mask">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#B91C1C] font-semibold mb-3">
              <Gauge className="w-4 h-4" />
              Infrastructure &amp; Manufacturing Muscle
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight">
              Automated Foundry &amp;{' '}
              <span className="text-[#B91C1C]">
                <CountUpNumber end={40} suffix="+ CNC Machine Park" formatLocale={false} />
              </span>
            </h2>
          </div>

          <div className="inline-flex p-1.5 rounded-xl bg-white border border-[#D1D5DB] shadow-sm self-start">
            <button
              onClick={() => setActiveTab('foundry')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'foundry'
                  ? 'bg-[#B91C1C] text-white shadow-sm'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              <Flame className="w-4 h-4" />
              Foundry Infrastructure
            </button>
            <button
              onClick={() => setActiveTab('machining')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'machining'
                  ? 'bg-[#B91C1C] text-white shadow-sm'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              <Cpu className="w-4 h-4" />
              CNC &amp; Machining Fleet
            </button>
          </div>
        </div>

        {/* FOUNDRY TAB */}
        {activeTab === 'foundry' && (
          <div className="space-y-8">
            {/* 6 Core Foundry Telemetry Specs */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {FOUNDRY_SPECS.map((spec, idx) => (
                <div
                  key={spec.label}
                  data-reveal="wave"
                  style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                  className="luxury-card p-6 rounded-2xl bg-white group"
                >
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#4B5563] font-semibold">
                    {spec.label}
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#111827] mt-2 group-hover:text-[#B91C1C] transition-colors">
                    {spec.label === 'Annual Melting Capacity' ? (
                      <CountUpNumber end={10000} suffix=" Tons / Year" />
                    ) : spec.label === 'Induction Furnace' ? (
                      <CountUpNumber end={500} suffix=" kW Medium Frequency" formatLocale={false} />
                    ) : (
                      spec.value
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[#4B5563] mt-2 leading-relaxed">{spec.detail}</p>
                </div>
              ))}
            </div>

            {/* Interactive Moulding Box & Casting Weight Configurator */}
            <div className="rounded-3xl bg-white border border-[#D1D5DB] shadow-md p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-6" data-reveal="left">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#B91C1C]/10 border border-[#B91C1C]/25 text-[11px] font-mono-tech font-semibold text-[#B91C1C] mb-3">
                    <Box className="w-3.5 h-3.5" />
                    INTERACTIVE MOULDING &amp; WEIGHT SIZER
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#111827]">
                    Automated No-Bake / CO₂ Box Capacities
                  </h3>
                  <p className="text-sm text-[#4B5563] mt-1">
                    Slide your target component weight (40 kg – 1,000 kg) or click a box size to preview tooling fit.
                  </p>
                </div>

                {/* Weight Slider */}
                <div className="p-4 rounded-xl bg-[#F3F4F6] border border-[#D1D5DB] space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono-tech">
                    <span className="text-[#4B5563] font-semibold">TARGET SINGLE CASTING WEIGHT</span>
                    <span className="text-lg font-bold text-[#B91C1C]">{castingWeight} kg</span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={1000}
                    step={10}
                    value={castingWeight}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setCastingWeight(val);
                      if (val <= 160) setSelectedBoxIdx(0);
                      else if (val <= 550) setSelectedBoxIdx(1);
                      else setSelectedBoxIdx(2);
                    }}
                    className="w-full accent-[#B91C1C] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono-tech text-[#4B5563]">
                    <span>40 KG MIN</span>
                    <span>500 KG SHOT BLAST UNIT</span>
                    <span>1,000 KG (1 TON MAX)</span>
                  </div>
                </div>

                {/* 3 Box Selectors */}
                <div className="space-y-2.5">
                  {MOULDING_BOXES.map((box, idx) => {
                    const isActive = idx === selectedBoxIdx;
                    const isRecommended = box.code === recommendedBox.code;
                    return (
                      <button
                        key={box.code}
                        onClick={() => setSelectedBoxIdx(idx)}
                        className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                          isActive
                            ? 'bg-[#F3F4F6] border-[#B91C1C] ring-1 ring-[#B91C1C]/25'
                            : 'bg-white border-[#D1D5DB] hover:border-[#B91C1C]/50'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono-tech text-xs font-bold text-[#B91C1C]">{box.code}</span>
                            <span className="font-display font-bold text-[#111827] text-base">{box.dimensions}</span>
                            {isRecommended && (
                              <span className="px-2 py-0.5 rounded bg-[#B91C1C] text-white text-[10px] font-mono-tech">
                                OPTIMAL FIT
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-[#4B5563] mt-1">{box.application}</div>
                        </div>
                        <ArrowRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#B91C1C]' : 'text-[#9CA3AF]'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Visual Blueprint Box Scaling Diagram */}
              <div className="lg:col-span-6" data-reveal="zoom-right">
                <div className="rounded-2xl bg-[#F3F4F6] border border-[#D1D5DB] p-6 sm:p-8 relative overflow-hidden">
                  <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#4B5563] mb-6">
                    <span>MOULDING FLASK ENVELOPE // {MOULDING_BOXES[selectedBoxIdx].code}</span>
                    <span className="text-[#B91C1C] font-semibold">NO-BAKE / CO₂ PROCESS</span>
                  </div>

                  {/* Proportional Visual Frame */}
                  <div className="h-64 flex items-center justify-center relative bg-white bg-micro-grid rounded-xl border border-[#D1D5DB]">
                    <div
                      className="border-2 border-[#B91C1C] bg-[#B91C1C]/10 rounded-lg flex flex-col items-center justify-center transition-all duration-500 relative shadow-sm"
                      style={{
                        width: selectedBoxIdx === 0 ? '42%' : selectedBoxIdx === 1 ? '66%' : '88%',
                        height: selectedBoxIdx === 0 ? '52%' : selectedBoxIdx === 1 ? '72%' : '84%',
                      }}
                    >
                      <span className="font-mono-tech text-xs sm:text-sm font-bold text-[#111827]">
                        {MOULDING_BOXES[selectedBoxIdx].dimensions}
                      </span>
                      <span className="text-[10px] font-mono-tech font-semibold text-[#B91C1C] mt-1">
                        {selectedBoxIdx === 0
                          ? 'Compact High-Precision Line'
                          : selectedBoxIdx === 1
                          ? 'Medium Structural Line'
                          : 'Heavy 1-Ton Capacity Line'}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mt-5 text-center">
                    <div className="p-2.5 rounded-lg bg-white border border-[#D1D5DB]">
                      <div className="text-[10px] font-mono-tech text-[#4B5563]">FURNACE</div>
                      <div className="text-xs font-bold text-[#111827] mt-0.5">500 kW MF</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white border border-[#D1D5DB]">
                      <div className="text-[10px] font-mono-tech text-[#4B5563]">SHOT BLAST</div>
                      <div className="text-xs font-bold text-[#111827] mt-0.5">500 kg Y-Hanger</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white border border-[#D1D5DB]">
                      <div className="text-[10px] font-mono-tech text-[#4B5563]">ALLOYS</div>
                      <div className="text-xs font-bold text-[#111827] mt-0.5">SG &amp; Grey Iron</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MACHINING TAB */}
        {activeTab === 'machining' && (
          <div className="space-y-8">
            <div className="rounded-3xl bg-white border border-[#D1D5DB] shadow-md p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
              <div
                data-reveal="left"
                className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#D1D5DB] h-72 lg:h-full min-h-[280px]"
              >
                <img
                  src="/images/machining-vmc.jpg"
                  alt="JD Group CNC VMC Machining Park"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="text-3xl font-display font-bold text-white">
                    <CountUpNumber end={40} suffix="+ Machines" formatLocale={false} />
                  </div>
                  <div className="text-xs text-[#E5E7EB] font-mono-tech mt-1">
                    {totalMachines} CORE CNC/SPM ASSETS + GRINDING, BORING &amp; BALANCING CELLS
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {MACHINE_PARK.map((machine, idx) => (
                  <div
                    key={machine.code}
                    data-reveal="wave"
                    style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                    className="p-5 rounded-2xl bg-[#F3F4F6] border border-[#D1D5DB] hover:border-[#B91C1C] transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 rounded bg-[#B91C1C] text-white text-[11px] font-mono-tech font-bold">
                        {machine.code}
                      </span>
                      <span className="font-display text-2xl font-bold text-[#111827]">
                        <CountUpNumber end={machine.count} formatLocale={false} />{' '}
                        <span className="text-xs font-normal text-[#4B5563]">Units</span>
                      </span>
                    </div>
                    <h4 className="font-display text-base font-bold text-[#111827]">{machine.name}</h4>
                    <div className="text-[11px] text-[#B91C1C] font-semibold mt-0.5">{machine.fullName}</div>
                    <p className="text-xs text-[#4B5563] mt-2 leading-relaxed">{machine.specs}</p>

                    {/* Capacity Progress Visual */}
                    <div className="mt-3 h-1.5 rounded-full bg-[#D1D5DB] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#B91C1C]"
                        style={{ width: `${Math.min(100, (machine.count / 10) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Integrated End-to-End Machining Highlights */}
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  title: '4th-Axis VMC Complex Geometry',
                  desc: '9 Vertical Machining Centers fitted with 4th-axis rotary tables for single-setup multi-face accuracy.',
                },
                {
                  title: 'Heavy Sheave & Drum VTL Turning',
                  desc: '7 Vertical Turning Lathes dedicated to 200 mm – 1200 mm elevator pulleys, brake drums, and earthmoving hubs.',
                },
                {
                  title: 'In-House SPM & Fixture Engineering',
                  desc: '7 Special Purpose Machines plus Design & Development tooling support for high-repeatability OEM schedules.',
                },
              ].map((card) => (
                <div key={card.title} className="p-5 rounded-2xl bg-white border border-[#D1D5DB] flex gap-3 shadow-sm">
                  <Check className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-[#111827] text-sm">{card.title}</h4>
                    <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
