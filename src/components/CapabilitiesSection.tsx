import React, { useState } from 'react';
import { Flame, Cpu, Box, Gauge, ArrowRight, Check } from 'lucide-react';
import { FOUNDRY_SPECS, MOULDING_BOXES, MACHINE_PARK } from '../data/companyData';

export const CapabilitiesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'foundry' | 'machining'>('foundry');
  const [selectedBoxIdx, setSelectedBoxIdx] = useState(2); // Default largest 1500x1000x350
  const [castingWeight, setCastingWeight] = useState(450);

  const totalMachines = MACHINE_PARK.reduce((acc, m) => acc + m.count, 0);

  const getRecommendedBox = (kg: number) => {
    if (kg <= 160) return MOULDING_BOXES[0];
    if (kg <= 550) return MOULDING_BOXES[1];
    return MOULDING_BOXES[2];
  };

  const recommendedBox = getRecommendedBox(castingWeight);

  return (
    <section id="capabilities" className="relative py-20 sm:py-28 bg-[#08090B] border-t border-white/[0.06] overflow-hidden">
      <div className="absolute inset-0 bg-blueprint-grid opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-amber-400 mb-3">
              <Gauge className="w-4 h-4" />
              Infrastructure &amp; Manufacturing Muscle
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Automated Foundry &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-500">
                40+ CNC Machine Park
              </span>
            </h2>
          </div>

          <div className="inline-flex p-1.5 rounded-xl bg-white/[0.04] border border-white/10 self-start">
            <button
              onClick={() => setActiveTab('foundry')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'foundry'
                  ? 'bg-amber-500 text-slate-950 shadow-lg'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Flame className="w-4 h-4" />
              Foundry Infrastructure
            </button>
            <button
              onClick={() => setActiveTab('machining')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'machining'
                  ? 'bg-amber-500 text-slate-950 shadow-lg'
                  : 'text-slate-300 hover:text-white'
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
              {FOUNDRY_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="p-6 rounded-2xl glass-panel border border-white/10 hover:border-amber-500/40 transition-all group"
                >
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400">
                    {spec.label}
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-white mt-2 group-hover:text-amber-400 transition-colors">
                    {spec.value}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">{spec.detail}</p>
                </div>
              ))}
            </div>

            {/* Interactive Moulding Box & Casting Weight Configurator */}
            <div className="rounded-3xl glass-panel border border-white/10 p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-[11px] font-mono-tech text-amber-300 mb-3">
                    <Box className="w-3.5 h-3.5" />
                    INTERACTIVE MOULDING &amp; WEIGHT SIZER
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Automated No-Bake / CO₂ Box Capacities
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Slide your target component weight (40 kg – 1,000 kg) or click a box size to preview tooling fit.
                  </p>
                </div>

                {/* Weight Slider */}
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono-tech">
                    <span className="text-slate-400">TARGET SINGLE CASTING WEIGHT</span>
                    <span className="text-lg font-bold text-amber-400">{castingWeight} kg</span>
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
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono-tech text-slate-500">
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
                            ? 'bg-amber-500/15 border-amber-500/60'
                            : 'bg-white/[0.02] border-white/10 hover:border-white/25'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono-tech text-xs font-bold text-amber-400">{box.code}</span>
                            <span className="font-display font-bold text-white text-base">{box.dimensions}</span>
                            {isRecommended && (
                              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono-tech">
                                OPTIMAL FIT
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400 mt-1">{box.application}</div>
                        </div>
                        <ArrowRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-400' : 'text-slate-600'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Visual Blueprint Box Scaling Diagram */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-[#060709] border border-white/10 p-6 sm:p-8 relative overflow-hidden">
                  <div className="flex items-center justify-between text-[11px] font-mono-tech text-slate-400 mb-6">
                    <span>MOULDING FLASK ENVELOPE // {MOULDING_BOXES[selectedBoxIdx].code}</span>
                    <span className="text-amber-400">NO-BAKE / CO₂ PROCESS</span>
                  </div>

                  {/* Proportional Visual Frame */}
                  <div className="h-64 flex items-center justify-center relative bg-micro-grid rounded-xl border border-white/[0.06]">
                    <div
                      className="border-2 border-amber-400/80 bg-amber-500/10 rounded-lg flex flex-col items-center justify-center transition-all duration-500 relative shadow-[0_0_30px_rgba(245,158,11,0.18)]"
                      style={{
                        width: selectedBoxIdx === 0 ? '42%' : selectedBoxIdx === 1 ? '66%' : '88%',
                        height: selectedBoxIdx === 0 ? '52%' : selectedBoxIdx === 1 ? '72%' : '84%',
                      }}
                    >
                      <span className="font-mono-tech text-xs sm:text-sm font-bold text-white">
                        {MOULDING_BOXES[selectedBoxIdx].dimensions}
                      </span>
                      <span className="text-[10px] font-mono-tech text-amber-300 mt-1">
                        {selectedBoxIdx === 0
                          ? 'Compact High-Precision Line'
                          : selectedBoxIdx === 1
                          ? 'Medium Structural Line'
                          : 'Heavy 1-Ton Capacity Line'}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mt-5 text-center">
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.07]">
                      <div className="text-[10px] font-mono-tech text-slate-400">FURNACE</div>
                      <div className="text-xs font-semibold text-white mt-0.5">500 kW MF</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.07]">
                      <div className="text-[10px] font-mono-tech text-slate-400">SHOT BLAST</div>
                      <div className="text-xs font-semibold text-white mt-0.5">500 kg Y-Hanger</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.07]">
                      <div className="text-[10px] font-mono-tech text-slate-400">ALLOYS</div>
                      <div className="text-xs font-semibold text-white mt-0.5">SG &amp; Grey Iron</div>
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
            <div className="rounded-3xl glass-panel border border-white/10 p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-white/10 h-72 lg:h-full min-h-[280px]">
                <img
                  src="/images/machining-vmc.jpg"
                  alt="JD Group CNC VMC Machining Park"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="text-3xl font-display font-bold text-white">40+ Machines</div>
                  <div className="text-xs text-amber-300 font-mono-tech mt-1">
                    {totalMachines} CORE CNC/SPM ASSETS + GRINDING, BORING &amp; BALANCING CELLS
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {MACHINE_PARK.map((machine) => (
                  <div
                    key={machine.code}
                    className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-500/40 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[11px] font-mono-tech font-bold">
                        {machine.code}
                      </span>
                      <span className="font-display text-2xl font-bold text-white">
                        {machine.count} <span className="text-xs font-normal text-slate-400">Units</span>
                      </span>
                    </div>
                    <h4 className="font-display text-base font-bold text-white">{machine.name}</h4>
                    <div className="text-[11px] text-amber-400/90 mt-0.5">{machine.fullName}</div>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{machine.specs}</p>

                    {/* Capacity Progress Visual */}
                    <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500"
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
                <div key={card.title} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex gap-3">
                  <Check className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-white text-sm">{card.title}</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{card.desc}</p>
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
