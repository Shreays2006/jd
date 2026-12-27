import React from 'react';
import {
  History,
  Target,
  Compass,
  ShieldCheck,
  Users,
  Layers,
  Award,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { TopicPreloader } from '../components/TopicPreloader';
import { SubPageHeader } from '../components/SubPageShell';
import {
  COMPANY_INFO,
  TIMELINE,
  SUBSIDIARIES,
  FOUNDRY_SPECS,
  MOULDING_BOXES,
  MACHINE_PARK,
} from '../data/companyData';

interface PageProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenRfq: (presetDivision?: string) => void;
}

/* ============================================================================
   1. ABOUT US PAGE (/overview/about-us)
   ============================================================================ */
export const AboutUsPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => (
  <div className="editorial-subpage-theme">
    <TopicPreloader title="ABOUT US" subtitle="JD Group India • Est. 1989 • Belagavi" />

    <SubPageHeader
      breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'OVERVIEW' }, { label: 'ABOUT US' }]}
      eyebrow="ESTABLISHED 1989 • BELAGAVI, KARNATAKA"
      title="Built on Precision."
      accentWord="Driven by Engineering Legacy."
      subtitle="Founded in 1989 by Mr. J. D. Desai, JD Group has grown from a single machining unit into an integrated Indian industrial conglomerate spanning automated ferrous foundries, heavy CNC machining, and elevator traction systems."
      onNavigate={onNavigate}
      onOpenRfq={onOpenRfq}
    />

    <section className="py-16 sm:py-24 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5" data-reveal="left">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold">
              <History className="w-4 h-4" />
              Our Heritage Since 1989
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0D241E]">
              From Foundry Floor Supervision to Multi-Plant Manufacturing Powerhouse
            </h2>
            <p className="text-sm sm:text-base text-[#3F4643] leading-relaxed">
              Mr. J. D. Desai began his career as a foundry supervisor before establishing{' '}
              <strong className="text-[#0D241E]">Lotus Engineering</strong> in 1989 in Belagavi. Through relentless
              investment in metallurgy, automated moulding, and multi-axis CNC precision, the group expanded in 2002 with{' '}
              <strong className="text-[#0D241E]">Hitech Engineering</strong> and{' '}
              <strong className="text-[#0D241E]">JD Ferrocast</strong>.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="subpage-card p-5 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-[#0F5132] font-display font-bold text-base">
                  <Target className="w-4 h-4" />
                  Our Mission
                </div>
                <p className="text-xs text-[#3F4643] leading-relaxed">{COMPANY_INFO.mission}</p>
              </div>
              <div className="subpage-card p-5 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-[#0F5132] font-display font-bold text-base">
                  <Compass className="w-4 h-4" />
                  Our Vision
                </div>
                <p className="text-xs text-[#3F4643] leading-relaxed">{COMPANY_INFO.vision}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4" data-reveal="zoom-right">
            <div className="subpage-card rounded-2xl overflow-hidden">
              <img
                src="/images/sir-photo.png"
                alt="Mr. J. D. Desai — Founder & Managing Director"
                className="w-full h-72 object-cover object-top"
              />
              <div className="p-4">
                <div className="font-display font-bold text-[#0D241E] text-sm">Mr. J. D. Desai</div>
                <div className="text-xs font-mono-tech text-[#B59449] font-semibold">Founder &amp; Managing Director</div>
              </div>
            </div>
            <div className="subpage-card rounded-2xl overflow-hidden">
              <img
                src="/images/jd-ferrocast-building.jpg"
                alt="JD Ferrocast Pvt. Ltd. — Machhe Belagavi Facility"
                className="w-full h-72 object-cover"
              />
              <div className="p-4">
                <div className="font-display font-bold text-[#0D241E] text-sm">KIADB Machhe Plant</div>
                <div className="text-xs font-mono-tech text-[#3F4643]">Belagavi – 590014, Karnataka</div>
              </div>
            </div>
          </div>
        </div>

        {/* Milestones Timeline */}
        <div className="p-8 rounded-3xl bg-white border border-[#E2DFD7] shadow-sm" data-reveal="rise">
          <div className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold mb-6">
            Key Corporate Milestones (1989 – Present)
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE.map((m) => (
              <div key={m.year} className="p-5 rounded-2xl bg-[#F7F6F2] border border-[#E2DFD7]">
                <div className="font-mono-tech text-sm font-bold text-[#0F5132]">{m.year}</div>
                <h3 className="font-display text-lg font-bold text-[#0D241E] mt-1">{m.title}</h3>
                <p className="text-xs text-[#3F4643] mt-2 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   2. VALUES & ORGANIZATION PAGE (/overview/values-organization)
   ============================================================================ */
export const ValuesOrganizationPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => (
  <div className="editorial-subpage-theme">
    <TopicPreloader title="VALUES & ORGANIZATION" subtitle="Corporate Culture & Multi-Plant Synergy" />

    <SubPageHeader
      breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'OVERVIEW' }, { label: 'VALUES & ORGANIZATION' }]}
      eyebrow="CORE VALUES • SAFETY • SYNERGY"
      title="Unified Structure."
      accentWord="Accountable Culture."
      subtitle="Every component shipped by JD Group reflects three decades of metallurgical discipline, transparent OEM governance, and seamless coordination across our three Belagavi plants."
      onNavigate={onNavigate}
      onOpenRfq={onOpenRfq}
    />

    <section className="py-16 sm:py-24 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <div className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold mb-2">
            Pillars of JD Group
          </div>
          <h2 className="font-display text-3xl font-bold text-[#0D241E] mb-8">Core Corporate Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: 'Zero-Defect Accountability',
                desc: 'Full traceability from optical spectrometer heat certification to 3D CMM final inspection.',
              },
              {
                icon: Users,
                title: 'People-First Shop Floor',
                desc: 'Empowering Belagavi foundry specialists, CNC programmers, and engineers with continuous training.',
              },
              {
                icon: Layers,
                title: 'Single-Source Synergy',
                desc: 'Raw casting, shot blasting, multi-axis machining, and final assembly unified under one group.',
              },
              {
                icon: Award,
                title: 'Safety & Sustainability',
                desc: 'Automated No-Bake sand reclamation, dust extraction, and clean industrial PPE protocols.',
              },
            ].map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  data-reveal="wave"
                  style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
                  className="subpage-card p-6 rounded-2xl space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0F5132]/10 border border-[#0F5132]/20 flex items-center justify-center text-[#0F5132]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0D241E]">{val.title}</h3>
                  <p className="text-xs sm:text-sm text-[#3F4643] leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-white border border-[#E2DFD7] shadow-sm space-y-8" data-reveal="rise">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2DFD7] pb-6">
            <div>
              <div className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold">
                Group Organizational Architecture
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D241E] mt-1">
                Three Autonomous Plants. One Executive Command.
              </h2>
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#0F5132] text-white text-xs font-mono-tech">
              MD: Mr. J. D. Desai • CGM: Guddappa R Daler
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SUBSIDIARIES.map((unit) => (
              <div key={unit.id} className="p-6 rounded-2xl bg-[#F7F6F2] border border-[#E2DFD7] flex flex-col justify-between space-y-4">
                <div>
                  <span className="px-2.5 py-1 rounded bg-[#0F5132] text-white text-[10px] font-mono-tech font-bold">
                    EST. {unit.established}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0D241E] mt-3">{unit.name}</h3>
                  <p className="text-xs font-semibold text-[#B59449] mt-0.5">{unit.tagline}</p>
                  <p className="text-xs text-[#3F4643] mt-3 leading-relaxed">{unit.description}</p>
                </div>
                <div className="pt-3 border-t border-[#E2DFD7] flex items-center justify-between text-xs">
                  <span className="text-[#3F4643]">
                    Head: <strong className="text-[#0D241E]">{unit.plantHead}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        unit.id === 'ferrocast'
                          ? '/companies/jd-ferrocast'
                          : unit.id === 'lotus'
                          ? '/companies/lotus-engineering'
                          : '/companies/hitech-engineering'
                      )
                    }
                    className="inline-flex items-center gap-1 font-semibold text-[#0F5132] hover:underline cursor-pointer"
                  >
                    View Unit <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   3. TECHNICAL SPECIFICATIONS PAGE (/overview/technical-specifications)
   ============================================================================ */
export const TechnicalSpecificationsPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => (
  <div className="editorial-subpage-theme">
    <TopicPreloader title="TECHNICAL SPECIFICATIONS" subtitle="Foundry Capacities • Metallurgy • CNC Fleet" />

    <SubPageHeader
      breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'OVERVIEW' }, { label: 'TECHNICAL SPECIFICATIONS' }]}
      eyebrow="ENGINEERING DATA SHEET"
      title="Technical Specifications"
      accentWord="& Plant Capacities"
      subtitle="Comprehensive engineering parameters covering our 10,000 MT/yr automated foundry, ductile & grey iron material grades, moulding box envelopes, and 40+ CNC machining centers."
      onNavigate={onNavigate}
      onOpenRfq={onOpenRfq}
    />

    <section className="py-16 sm:py-24 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E2DFD7] shadow-sm overflow-hidden" data-reveal="left">
            <div className="px-6 py-5 bg-[#0D241E] text-white flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Foundry Melting &amp; Moulding Specifications</h2>
              <span className="text-[11px] font-mono-tech text-[#B59449]">JD FERROCAST</span>
            </div>
            <div className="divide-y divide-[#E2DFD7]">
              {FOUNDRY_SPECS.map((spec) => (
                <div key={spec.label} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono-tech uppercase text-[#3F4643] font-semibold">{spec.label}</div>
                    <div className="text-xs text-[#6B726E] mt-0.5">{spec.detail}</div>
                  </div>
                  <div className="font-display font-bold text-[#0D241E] text-base sm:text-right shrink-0">
                    {spec.value}
                  </div>
                </div>
              ))}
              {MOULDING_BOXES.map((box) => (
                <div key={box.code} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F7F6F2]/60">
                  <div>
                    <div className="text-xs font-mono-tech uppercase text-[#0F5132] font-semibold">
                      Moulding Box — {box.code}
                    </div>
                    <div className="text-xs text-[#3F4643] mt-0.5">{box.application}</div>
                  </div>
                  <div className="font-mono-tech font-bold text-[#0D241E] text-sm shrink-0">{box.dimensions}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6" data-reveal="zoom-right">
            <div className="subpage-card rounded-2xl overflow-hidden">
              <img src="/images/hero-foundry.jpg" alt="Automated Induction Melting" className="w-full h-56 object-cover" />
              <div className="p-5 space-y-2">
                <div className="text-xs font-mono-tech text-[#B59449] font-semibold">METALLURGICAL GRADES</div>
                <h3 className="font-display text-lg font-bold text-[#0D241E]">Ductile (SG) &amp; Grey Iron</h3>
                <ul className="space-y-1.5 text-xs text-[#3F4643] pt-1">
                  {[
                    'Ductile Iron (SG 400/15, SG 500/7, SG 600/3) for high-impact structural housings',
                    'Grey Iron (FG 200, FG 220, FG 260, GG25) for pulleys, frames & transmission cases',
                    'Every heat spectrometer-verified across 20+ elements prior to pouring',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="subpage-card rounded-2xl overflow-hidden">
              <img src="/images/hero-cnc-floor.jpg" alt="CNC Machining Floor" className="w-full h-48 object-cover" />
            </div>
          </div>
        </div>

        {/* CNC Machine Park Table */}
        <div className="bg-white rounded-3xl border border-[#E2DFD7] shadow-sm overflow-hidden" data-reveal="rise">
          <div className="px-6 py-5 bg-[#0D241E] text-white flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold">CNC &amp; Heavy Machining Fleet (40+ Machines)</h2>
            <span className="text-[11px] font-mono-tech text-[#B59449]">LOTUS ENGINEERING &amp; HITECH ENGINEERING</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="subpage-table-head border-b border-[#E2DFD7] text-[11px] font-mono-tech uppercase">
                  <th className="py-3.5 px-6">Code</th>
                  <th className="py-3.5 px-6">Machine Category</th>
                  <th className="py-3.5 px-6">Units</th>
                  <th className="py-3.5 px-6">Core Machining Capability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DFD7] text-sm">
                {MACHINE_PARK.map((m) => (
                  <tr key={m.code} className="hover:bg-[#F7F6F2]/70">
                    <td className="py-4 px-6 font-mono-tech font-bold text-[#0F5132]">{m.code}</td>
                    <td className="py-4 px-6">
                      <div className="font-display font-bold text-[#0D241E]">{m.name}</div>
                      <div className="text-xs text-[#3F4643]">{m.fullName}</div>
                    </td>
                    <td className="py-4 px-6 font-display font-bold text-lg text-[#0D241E]">{m.count}</td>
                    <td className="py-4 px-6 text-xs sm:text-sm text-[#3F4643]">{m.specs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
);
