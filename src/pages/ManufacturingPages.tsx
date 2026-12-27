import React from 'react';
import { Flame, Cpu, GitBranch, CheckCircle2, Layers, Cog, Box } from 'lucide-react';
import { TopicPreloader } from '../components/TopicPreloader';
import { SubPageHeader } from '../components/SubPageShell';
import { FOUNDRY_SPECS, MOULDING_BOXES, MACHINE_PARK } from '../data/companyData';

interface PageProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenRfq: (presetDivision?: string) => void;
}

/* ============================================================================
   1. PRODUCTION PAGE (/manufacturing/production)
   ============================================================================ */
export const ProductionPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => (
  <div className="editorial-subpage-theme">
    <TopicPreloader title="PRODUCTION" subtitle="Automated No-Bake Moulding & Induction Melting" />

    <SubPageHeader
      breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'MANUFACTURING' }, { label: 'PRODUCTION' }]}
      eyebrow="10,000 MT/YR AUTOMATED FOUNDRY"
      title="Foundry"
      accentWord="Production Lines"
      subtitle="High-repeatability No-Bake / CO₂ moulding combined with 500 kW Medium Frequency Induction Furnaces and Y-Hanger shot blasting for castings up to 1 Ton."
      onNavigate={onNavigate}
      onOpenRfq={onOpenRfq}
      rfqDivision="JD Ferrocast (Foundry)"
    />

    <section className="py-16 sm:py-24 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4" data-reveal="left">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold">
              <Flame className="w-4 h-4" />
              Automated Melting &amp; Pouring Workflow
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0D241E]">
              Precision Metallurgical Control at Every Batch Stage
            </h2>
            <p className="text-sm sm:text-base text-[#3F4643] leading-relaxed">
              Our production line at KIADB Machhe Industrial Area integrates automated sand mixing, core shooting,
              real-time spectrometer melt checks, and 500 kg Y-Hanger shot blasting to produce dense, stress-relieved
              ductile and grey iron castings.
            </p>
            <div className="space-y-2.5 pt-2">
              {MOULDING_BOXES.map((box) => (
                <div key={box.code} className="p-4 rounded-xl bg-white border border-[#E2DFD7] flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-mono-tech font-bold text-[#0F5132]">{box.code} • {box.dimensions}</div>
                    <div className="text-xs text-[#3F4643] mt-0.5">{box.application}</div>
                  </div>
                  <Box className="w-5 h-5 text-[#B59449] shrink-0" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid gap-4" data-reveal="zoom-right">
            <img
              src="/images/hero-foundry.jpg"
              alt="500 kW Induction Furnace Pouring"
              className="w-full h-64 object-cover rounded-2xl border border-[#E2DFD7] shadow-sm"
            />
            <img
              src="/images/jd-ferrocast-building.jpg"
              alt="JD Ferrocast Foundry Facility"
              className="w-full h-56 object-cover rounded-2xl border border-[#E2DFD7] shadow-sm"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FOUNDRY_SPECS.map((spec, idx) => (
            <div
              key={spec.label}
              data-reveal="wave"
              style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
              className="subpage-card p-6 rounded-2xl"
            >
              <div className="text-[11px] font-mono-tech uppercase text-[#B59449] font-semibold">{spec.label}</div>
              <div className="font-display text-xl font-bold text-[#0D241E] mt-1">{spec.value}</div>
              <p className="text-xs text-[#3F4643] mt-2">{spec.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   2. MACHINE SHOP PAGE (/manufacturing/machine-shop)
   ============================================================================ */
export const MachineShopPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => (
  <div className="editorial-subpage-theme">
    <TopicPreloader title="MACHINE SHOP" subtitle="40+ CNC VMC, VTL, HMC & SPM Machining Centers" />

    <SubPageHeader
      breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'MANUFACTURING' }, { label: 'MACHINE SHOP' }]}
      eyebrow="40+ PRECISION CNC MACHINES"
      title="High-Precision"
      accentWord="Machine Shop"
      subtitle="Multi-axis CNC Vertical Machining Centers (4th Axis), Vertical Turning Lathes, Twin-Pallet HMCs, and dedicated SPM cells delivering ready-to-assemble OEM components."
      onNavigate={onNavigate}
      onOpenRfq={onOpenRfq}
      rfqDivision="Lotus Engineering"
    />

    <section className="py-16 sm:py-24 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6" data-reveal="left">
            <img
              src="/images/hero-cnc-floor.jpg"
              alt="JD Group CNC Shop Floor"
              className="w-full h-80 object-cover rounded-2xl border border-[#E2DFD7] shadow-sm"
            />
          </div>
          <div className="lg:col-span-6 space-y-4" data-reveal="right">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold">
              <Cpu className="w-4 h-4" />
              Micron-Tolerance Finishing
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0D241E]">
              From Raw Heavy Castings to Finished OEM Sub-Assemblies
            </h2>
            <p className="text-sm sm:text-base text-[#3F4643] leading-relaxed">
              Our Udyambagh machine shops eliminate multi-vendor handoffs. Castings poured at JD Ferrocast move directly
              into 4th-axis VMC, VTL, and HMC cells for boring, grooving, tapping, dynamic balancing, and CMM
              certification.
            </p>
            <img
              src="/images/machining-vmc.jpg"
              alt="4-Axis VMC Milling Heavy Housing"
              className="w-full h-48 object-cover rounded-2xl border border-[#E2DFD7] shadow-sm"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MACHINE_PARK.map((m, idx) => (
            <div
              key={m.code}
              data-reveal="wave"
              style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
              className="subpage-card p-6 rounded-2xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-1 rounded bg-[#0F5132] text-white text-xs font-mono-tech font-bold">
                  {m.code}
                </span>
                <span className="font-display text-2xl font-bold text-[#0D241E]">{m.count} Units</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#0D241E]">{m.name}</h3>
              <div className="text-xs text-[#B59449] font-semibold mt-0.5">{m.fullName}</div>
              <p className="text-xs text-[#3F4643] mt-2 leading-relaxed">{m.capability} — {m.specs}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   3. DEVELOPMENT PROCESS PAGE (/manufacturing/development-process)
   ============================================================================ */
export const DevelopmentProcessPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => {
  const steps = [
    {
      step: '01',
      title: 'CAD Review & Pattern Design',
      desc: 'In-house 3D CAD analysis, gating/risering layout, and high-precision tooling design led by Design & Development Head Abhay Hattarki.',
    },
    {
      step: '02',
      title: 'Solidification Simulation & Methoding',
      desc: 'Virtual thermal and shrinkage simulation before cutting metal patterns, preventing porosity in complex heavy-wall sections.',
    },
    {
      step: '03',
      title: 'Rapid Prototyping & Sample Pouring',
      desc: 'Pilot batch casting in our automated No-Bake line with spectrometer alloy verification and digital sand lab validation.',
    },
    {
      step: '04',
      title: 'CNC Fixture Design & First-Article Machining',
      desc: 'Custom SPM/VMC fixture fabrication in our tool room followed by 4th-axis CNC trial machining and 3D CMM dimensional layout.',
    },
    {
      step: '05',
      title: 'PPAP Approval, Mass Production & Dispatch',
      desc: 'Full mechanical UTM, hardness, and pressure qualification leading into high-volume scheduled OEM JIT deliveries.',
    },
  ];

  return (
    <div className="editorial-subpage-theme">
      <TopicPreloader title="DEVELOPMENT PROCESS" subtitle="CAD • Simulation • Prototyping • Mass Production" />

      <SubPageHeader
        breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'MANUFACTURING' }, { label: 'DEVELOPMENT PROCESS' }]}
        eyebrow="NPD & RAPID PROTOTYPING"
        title="New Product"
        accentWord="Development Process"
        subtitle="A structured five-stage engineering workflow taking OEM drawings from CAD methoding and solidification simulation to PPAP-approved mass production."
        onNavigate={onNavigate}
        onOpenRfq={onOpenRfq}
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {steps.map((s, idx) => (
                <div
                  key={s.step}
                  data-reveal="wave"
                  style={{ '--reveal-delay': `${idx * 75}ms` } as React.CSSProperties}
                  className="subpage-card p-6 rounded-2xl flex items-start gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0F5132] text-white font-display font-bold text-lg flex items-center justify-center shrink-0">
                    {s.step}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0D241E]">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-[#3F4643] mt-1 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-5" data-reveal="zoom-right">
              <div className="subpage-card rounded-2xl overflow-hidden">
                <img src="/images/castings-quality.jpg" alt="Prototype Castings & CMM Verification" className="w-full h-64 object-cover" />
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono-tech font-semibold text-[#B59449]">
                    <GitBranch className="w-4 h-4" />
                    AWARD-WINNING NPD SUPPORT
                  </div>
                  <p className="text-xs text-[#3F4643] leading-relaxed">
                    Recognized with the OEM <strong className="text-[#0D241E]">Active Support for New Development</strong>{' '}
                    award for rapid sample turnaround and fixture engineering.
                  </p>
                  <div className="space-y-1.5 text-xs text-[#0D241E]">
                    {['STEP / IGES / Parasolid CAD intake', 'In-house tool room & SPM fixtures', 'Complete PPAP & CMM dossier'].map((t) => (
                      <div key={t} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0F5132]" />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E2DFD7] flex items-center gap-4">
                <Cog className="w-8 h-8 text-[#0F5132] shrink-0" />
                <div>
                  <div className="text-xs font-mono-tech text-[#B59449] font-semibold">DESIGN &amp; DEVELOPMENT HEAD</div>
                  <div className="font-display font-bold text-[#0D241E]">Abhay Hattarki</div>
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E2DFD7] flex items-center gap-4">
                <Layers className="w-8 h-8 text-[#0F5132] shrink-0" />
                <div>
                  <div className="text-xs font-mono-tech text-[#B59449] font-semibold">SUPPORTED FORMATS</div>
                  <div className="font-display font-bold text-[#0D241E] text-sm">STEP, IGES, DWG &amp; SolidWorks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
