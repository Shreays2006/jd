import React, { useState } from 'react';
import {
  ShieldCheck,
  Award,
  Microscope,
  FlaskConical,
  Ruler,
  CheckCircle2,
  FileBadge2,
} from 'lucide-react';
import { TopicPreloader } from '../components/TopicPreloader';
import { SubPageHeader } from '../components/SubPageShell';
import { AWARDS, QUALITY_LAB_EQUIPMENT, COMPANY_INFO } from '../data/companyData';

interface PageProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenRfq: (presetDivision?: string) => void;
}

/* ============================================================================
   1. QUALITY POLICY PAGE (/quality/quality-policy)
   ============================================================================ */
export const QualityPolicyPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => (
  <div className="editorial-subpage-theme">
    <TopicPreloader title="QUALITY POLICY" subtitle="Zero-Defect Precision Manufacturing Commitment" />

    <SubPageHeader
      breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'TESTING & QUALITY' }, { label: 'QUALITY POLICY' }]}
      eyebrow="QUALITY SYSTEMS • CHANDRAKANT ANGADI, HEAD"
      title="Zero-Defect"
      accentWord="Quality Policy"
      subtitle="Our commitment to zero-defect precision manufacturing, full metallurgical traceability, and global OEM delivery reliability across every batch."
      onNavigate={onNavigate}
      onOpenRfq={onOpenRfq}
    />

    <section className="py-16 sm:py-24 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5" data-reveal="left">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Corporate Quality Commitment
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0D241E]">
              Consistency Engineered Into Every Melt &amp; Machined Surface
            </h2>
            <div className="p-6 rounded-2xl bg-white border border-[#E2DFD7] border-l-4 border-l-[#0F5132] shadow-sm text-sm text-[#3F4643] italic leading-relaxed">
              “{COMPANY_INFO.mission}”
            </div>
            <div className="space-y-3 pt-2">
              {[
                '100% spectrometer chemistry validation before every molten iron pour',
                'Continuous Digital Sand Lab monitoring for zero-porosity mould integrity',
                'In-process statistical inspection & 3D CMM dimensional layout verification',
                'Dedicated continuous improvement (Kaizen) & 8D corrective discipline for global OEMs',
              ].map((pt) => (
                <div key={pt} className="p-4 rounded-xl bg-white border border-[#E2DFD7] flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#0D241E] font-medium">{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6" data-reveal="zoom-right">
            <div className="subpage-card rounded-2xl overflow-hidden">
              <img
                src="/images/hero-quality-split.jpg"
                alt="Quality Inspection & Precision Castings"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-[#0D241E]">Quality Systems Command</div>
                  <div className="text-xs text-[#3F4643]">Led by Chandrakant Angadi • Global OEM Compliance</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#0F5132]/10 border border-[#0F5132]/30 text-[#0F5132] text-xs font-mono-tech font-semibold">
                  ZERO DEFECT
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   2. CERTIFICATIONS PAGE (/quality/certifications)
   ============================================================================ */
export const CertificationsPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => {
  const certificatePlaceholders = [
    {
      code: 'QMS-01',
      title: 'Quality Management System Certification',
      issuer: 'ISO 9001 Quality Framework',
      scope: 'Foundry Casting, CNC Machining & Elevator Traction Assembly',
      status: 'Certificate Document Slot Ready',
    },
    {
      code: 'OEM-ELEV',
      title: 'Global Vertical Mobility Vendor Approval',
      issuer: 'OTIS • Schindler • TKE Standards',
      scope: 'Gearless Motors, Geared Drives, OSG Kits & Pulleys',
      status: 'Approved Tier-1 Supplier',
    },
    {
      code: 'OEM-HEAVY',
      title: 'Heavy Earthmoving & Tractor OEM Qualification',
      issuer: 'Tata Hitachi • Kobelco • TAFE Standards',
      scope: 'Ductile & Grey Iron Machined Structural Assemblies',
      status: 'Approved OEM Partner',
    },
  ];

  return (
    <div className="editorial-subpage-theme">
      <TopicPreloader title="CERTIFICATIONS" subtitle="Quality Standards • OEM Approvals • Honours" />

      <SubPageHeader
        breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'TESTING & QUALITY' }, { label: 'CERTIFICATIONS' }]}
        eyebrow="COMPLIANCE & ACCOLADES"
        title="Certifications &"
        accentWord="OEM Recognitions"
        subtitle="Verified industrial quality frameworks, state & regional manufacturing accolades, and OEM compliance approvals across all three JD Group units."
        onNavigate={onNavigate}
        onOpenRfq={onOpenRfq}
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold mb-2">
              Quality &amp; Vendor Credentials
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0D241E] mb-8">
              Standards &amp; Compliance Dossiers
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {certificatePlaceholders.map((cert, idx) => (
                <div
                  key={cert.code}
                  data-reveal="wave"
                  style={{ '--reveal-delay': `${idx * 75}ms` } as React.CSSProperties}
                  className="subpage-card p-6 rounded-2xl flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded bg-[#0F5132] text-white text-[10px] font-mono-tech font-bold">
                        {cert.code}
                      </span>
                      <FileBadge2 className="w-6 h-6 text-[#B59449]" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0D241E]">{cert.title}</h3>
                    <div className="text-xs font-semibold text-[#0F5132]">{cert.issuer}</div>
                    <p className="text-xs text-[#3F4643] leading-relaxed">{cert.scope}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F7F6F2] border border-dashed border-[#D6D2C7] text-center text-[11px] font-mono-tech text-[#3F4643]">
                    {cert.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold mb-2">
              Honours &amp; Awards
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0D241E] mb-8">
              State, Industry &amp; OEM Excellence Awards
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {AWARDS.map((award, idx) => (
                <div
                  key={`${award.title}-${idx}`}
                  data-reveal="wave"
                  style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                  className="subpage-card p-5 rounded-2xl"
                >
                  <div className="flex items-center justify-between mb-3">
                    <Award className="w-5 h-5 text-[#0F5132]" />
                    <span className="text-[10px] font-mono-tech font-semibold text-[#B59449] uppercase px-2 py-0.5 rounded bg-[#F7F6F2] border border-[#D8D2C5]">
                      {award.year}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-[#0D241E] text-sm">{award.title}</h3>
                  <div className="text-xs text-[#3F4643] mt-1">{award.authority}</div>
                  <div className="text-[10px] font-mono-tech text-[#0F5132] font-semibold mt-3 uppercase">
                    {award.category}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   3. TESTING & INSPECTION PAGE (/quality/testing)
   ============================================================================ */
export const TestingPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => {
  const [category, setCategory] = useState<'ALL' | 'Metallurgy & Metrology' | 'Digital Sand Testing Lab'>('ALL');
  const visible =
    category === 'ALL' ? QUALITY_LAB_EQUIPMENT : QUALITY_LAB_EQUIPMENT.filter((i) => i.category === category);

  return (
    <div className="editorial-subpage-theme">
      <TopicPreloader title="TESTING & INSPECTION" subtitle="Spectrometer • 3D CMM • UTM • Digital Sand Lab" />

      <SubPageHeader
        breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'TESTING & QUALITY' }, { label: 'TESTING' }]}
        eyebrow="IN-HOUSE LABORATORIES"
        title="Testing &"
        accentWord="Metrology Infrastructure"
        subtitle="Comprehensive in-house metallurgical, mechanical, non-destructive, 3D CMM, and digital sand testing facilities guaranteeing zero-defect OEM conformance."
        onNavigate={onNavigate}
        onOpenRfq={onOpenRfq}
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4" data-reveal="left">
              <img
                src="/images/castings-quality.jpg"
                alt="CMM & Castings Inspection"
                className="w-full h-72 object-cover rounded-2xl border border-[#E2DFD7] shadow-sm"
              />
              <div className="p-5 rounded-2xl bg-white border border-[#E2DFD7] space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono-tech font-semibold text-[#B59449]">
                  <Microscope className="w-4 h-4" />
                  4-GATE INSPECTION PROTOCOL
                </div>
                {[
                  '01. Digital Sand Lab: AFS Grain Size, Permeability & Core Hardness',
                  '02. Furnace Gate: Spectrometer Alloy Verification prior to Pour',
                  '03. Metallurgical Gate: UTM Tensile, Impact & Image Nodularity',
                  '04. Final Machining Gate: 3D CMM & Hydraulic Pressure Testing',
                ].map((gate) => (
                  <div key={gate} className="flex items-center gap-2 text-xs text-[#0D241E] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0" />
                    <span>{gate}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                {(['ALL', 'Metallurgy & Metrology', 'Digital Sand Testing Lab'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setCategory(tab)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      category === tab
                        ? 'bg-[#0F5132] text-white border-[#0F5132] shadow-sm'
                        : 'bg-white text-[#0D241E] border-[#D6D2C7] hover:border-[#0F5132]'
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

              <div className="grid sm:grid-cols-2 gap-4">
                {visible.map((inst, idx) => (
                  <div
                    key={inst.id}
                    data-reveal="wave"
                    style={{ '--reveal-delay': `${idx * 60}ms` } as React.CSSProperties}
                    className="subpage-card p-5 rounded-2xl"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-mono-tech uppercase font-semibold text-[#B59449]">
                        {inst.category}
                      </span>
                      <span className="text-[10px] font-mono-tech text-[#3F4643]">{inst.metric}</span>
                    </div>
                    <h3 className="font-display font-bold text-[#0D241E] text-base">{inst.name}</h3>
                    <p className="text-xs text-[#3F4643] mt-2 leading-relaxed">{inst.purpose}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
