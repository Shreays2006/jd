import React from 'react';
import { Building2, MapPin, UserCheck, CheckCircle2, Flame, Cpu, ArrowUpDown, ArrowUpRight } from 'lucide-react';
import { TopicPreloader } from '../components/TopicPreloader';
import { SubPageHeader } from '../components/SubPageShell';
import { SUBSIDIARIES, FOUNDRY_SPECS, MACHINE_PARK, PRODUCTS_CATALOG } from '../data/companyData';

interface PageProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenRfq: (presetDivision?: string, presetProduct?: string) => void;
}

/* ============================================================================
   1. JD FERROCAST PAGE (/companies/jd-ferrocast)
   ============================================================================ */
export const JdFerrocastPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => {
  const unit = SUBSIDIARIES.find((s) => s.id === 'ferrocast')!;

  return (
    <div className="editorial-subpage-theme">
      <TopicPreloader title="JD FERROCAST" subtitle="Automated Ductile & Grey Iron Foundry • 10,000 MT/yr" />

      <SubPageHeader
        breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'COMPANIES' }, { label: 'JD FERROCAST' }]}
        eyebrow={`EST. ${unit.established} • ${unit.role}`}
        title="JD Ferrocast"
        accentWord="Private Limited"
        subtitle={unit.description}
        onNavigate={onNavigate}
        onOpenRfq={onOpenRfq}
        rfqDivision="JD Ferrocast (Foundry)"
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5" data-reveal="left">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold">
                <Flame className="w-4 h-4" />
                Automated Foundry Division
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0D241E]">
                10,000 MT Annual Capacity • 40 kg to 1 Ton Castings
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {unit.highlights.map((h) => (
                  <div key={h} className="p-4 rounded-xl bg-white border border-[#E2DFD7] flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#0D241E]">{h}</span>
                  </div>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E2DFD7] space-y-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-[#0D241E] font-semibold">
                  <UserCheck className="w-4 h-4 text-[#0F5132]" />
                  Plant Head: {unit.plantHead}
                </div>
                <div className="flex items-start gap-2 text-[#3F4643]">
                  <MapPin className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5" />
                  <span>Sy. No. 592, KIADB Industrial Area, Machhe, Belagavi – 590014, Karnataka, India</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4" data-reveal="zoom-right">
              <div className="subpage-card rounded-2xl overflow-hidden">
                <img
                  src="/images/jd-ferrocast-building.jpg"
                  alt="JD Ferrocast Pvt. Ltd. Building"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="subpage-card rounded-2xl overflow-hidden">
                <img
                  src="/images/hero-foundry.jpg"
                  alt="Molten Ductile Iron Induction Furnace Pouring"
                  className="w-full h-56 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FOUNDRY_SPECS.map((spec, idx) => (
              <div
                key={spec.label}
                data-reveal="wave"
                style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                className="subpage-card p-5 rounded-2xl"
              >
                <div className="text-[11px] font-mono-tech uppercase text-[#B59449] font-semibold">{spec.label}</div>
                <div className="font-display text-xl font-bold text-[#0D241E] mt-1">{spec.value}</div>
                <p className="text-xs text-[#3F4643] mt-1.5">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   2. LOTUS ENGINEERING PAGE (/companies/lotus-engineering)
   ============================================================================ */
export const LotusEngineeringPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => {
  const unit = SUBSIDIARIES.find((s) => s.id === 'lotus')!;

  return (
    <div className="editorial-subpage-theme">
      <TopicPreloader title="LOTUS ENGINEERING" subtitle="Heavy-Duty Precision CNC Machining • Est. 1989" />

      <SubPageHeader
        breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'COMPANIES' }, { label: 'LOTUS ENGINEERING' }]}
        eyebrow={`EST. ${unit.established} • FOUNDATIONAL ENTITY`}
        title="Lotus"
        accentWord="Engineering"
        subtitle={unit.description}
        onNavigate={onNavigate}
        onOpenRfq={onOpenRfq}
        rfqDivision="Lotus Engineering"
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5" data-reveal="left">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold">
                <Cpu className="w-4 h-4" />
                40+ VMC / VTL / HMC / SPM Machining Park
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0D241E]">
                Trusted OEM Partner for Tata Hitachi, Kobelco &amp; TAFE
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {unit.highlights.map((h) => (
                  <div key={h} className="p-4 rounded-xl bg-white border border-[#E2DFD7] flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#0D241E]">{h}</span>
                  </div>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E2DFD7] space-y-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-[#0D241E] font-semibold">
                  <UserCheck className="w-4 h-4 text-[#0F5132]" />
                  Plant Head: {unit.plantHead}
                </div>
                <div className="flex items-start gap-2 text-[#3F4643]">
                  <MapPin className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5" />
                  <span>{unit.address}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4" data-reveal="zoom-right">
              <div className="subpage-card rounded-2xl overflow-hidden">
                <img src="/images/machining-vmc.jpg" alt="4-Axis VMC Machining" className="w-full h-64 object-cover" />
              </div>
              <div className="subpage-card rounded-2xl overflow-hidden">
                <img src="/images/hero-cnc-floor.jpg" alt="Lotus Engineering CNC Shop Floor" className="w-full h-56 object-cover" />
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MACHINE_PARK.map((m, idx) => (
              <div
                key={m.code}
                data-reveal="wave"
                style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                className="subpage-card p-5 rounded-2xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded bg-[#0F5132] text-white text-[11px] font-mono-tech font-bold">
                    {m.code}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#0D241E]">{m.count} Units</span>
                </div>
                <h3 className="font-display font-bold text-[#0D241E] text-base">{m.name}</h3>
                <p className="text-xs text-[#3F4643] mt-1.5">{m.specs}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   3. HITECH ENGINEERING PAGE (/companies/hitech-engineering)
   ============================================================================ */
export const HitechEngineeringPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => {
  const unit = SUBSIDIARIES.find((s) => s.id === 'hitech')!;
  const elevatorProducts = PRODUCTS_CATALOG.filter((p) => p.sector === 'Elevators & Escalators');

  return (
    <div className="editorial-subpage-theme">
      <TopicPreloader title="HITECH ENGINEERING" subtitle="Elevator Traction & Gearless Drive Systems • Est. 2002" />

      <SubPageHeader
        breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'COMPANIES' }, { label: 'HITECH ENGINEERING' }]}
        eyebrow={`EST. ${unit.established} • FORMERLY UNIVERSAL TRANSMISSIONS`}
        title="Hitech"
        accentWord="Engineering"
        subtitle={unit.description}
        onNavigate={onNavigate}
        onOpenRfq={onOpenRfq}
        rfqDivision="Hitech Engineering"
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5" data-reveal="left">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold">
                <ArrowUpDown className="w-4 h-4" />
                Vertical Transportation Division
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0D241E]">
                Supplying Global Elevator Giants: OTIS, Schindler &amp; TKE
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {unit.highlights.map((h) => (
                  <div key={h} className="p-4 rounded-xl bg-white border border-[#E2DFD7] flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#0D241E]">{h}</span>
                  </div>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E2DFD7] space-y-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-[#0D241E] font-semibold">
                  <UserCheck className="w-4 h-4 text-[#0F5132]" />
                  Plant Head: {unit.plantHead}
                </div>
                <div className="flex items-start gap-2 text-[#3F4643]">
                  <MapPin className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5" />
                  <span>{unit.address}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6" data-reveal="zoom-right">
              <div className="subpage-card rounded-2xl overflow-hidden">
                <img
                  src="/images/gearless-elevator.jpg"
                  alt="Indigenous Gearless Elevator Traction Motor"
                  className="w-full h-80 object-cover"
                />
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <div className="font-display font-bold text-[#0D241E]">Indigenous Gearless Traction Drives</div>
                    <div className="text-xs text-[#3F4643]">Heidenhain Encoder Sync • Certified Dual Brakes</div>
                  </div>
                  <Building2 className="w-6 h-6 text-[#0F5132]" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {elevatorProducts.map((prod, idx) => (
              <div
                key={prod.id}
                data-reveal="wave"
                style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
                className="subpage-card rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="text-[10px] font-mono-tech uppercase text-[#B59449] font-semibold">
                    {prod.weightOrSize}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0D241E] mt-1">{prod.name}</h3>
                  <p className="text-xs text-[#3F4643] mt-2 leading-relaxed">{prod.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenRfq('Hitech Engineering', prod.name)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F5132] hover:underline cursor-pointer"
                >
                  Request Specification Quote <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
