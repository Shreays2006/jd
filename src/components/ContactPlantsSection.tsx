import React, { useState } from 'react';
import { MapPin, Phone, Mail, Globe, Copy, Check, Briefcase, Send, Building2, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, SUBSIDIARIES } from '../data/companyData';

interface ContactPlantsSectionProps {
  onOpenRfq: (presetDivision?: string) => void;
}

export const ContactPlantsSection: React.FC<ContactPlantsSectionProps> = ({ onOpenRfq }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [inquiryMode, setInquiryMode] = useState<'rfq' | 'careers' | 'vendor'>('rfq');
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    division: 'JD Ferrocast (Foundry)',
    message: '',
  });

  const handleCopy = (label: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[JD Group Website - ${inquiryMode.toUpperCase()}] ${formState.company || formState.name}`
    );
    const body = encodeURIComponent(
      `Inquiry Type: ${inquiryMode.toUpperCase()}\nName: ${formState.name}\nOrganization: ${formState.company}\nPhone: ${formState.phone}\nEmail: ${formState.email}\nTarget Division: ${formState.division}\n\nDetails:\n${formState.message}`
    );
    setSubmittedMsg(
      `Inquiry prepared for ${COMPANY_INFO.email}. Your mail client can dispatch immediately, or call ${COMPANY_INFO.phone} for priority engineering support.`
    );
    window.open(`mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`, '_self');
  };

  return (
    <section id="contact" className="relative pt-20 sm:pt-28 pb-12 bg-[#08090B] border-t border-white/[0.06]">
      <div className="absolute inset-0 bg-blueprint-grid opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-amber-400 mb-3">
              <MapPin className="w-4 h-4" />
              Belagavi Industrial Footprint &amp; Connect
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Three Strategic Plants.{' '}
              <span className="text-amber-400">One Single Point of Accountability.</span>
            </h2>
          </div>

          <button
            onClick={() => onOpenRfq()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs self-start cursor-pointer"
          >
            Launch Detailed RFQ Builder
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Plant Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {SUBSIDIARIES.map((unit) => (
            <div
              key={unit.id}
              className="p-6 rounded-2xl glass-panel border border-white/10 hover:border-amber-500/45 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-[10px] font-mono-tech text-amber-300">
                    <Building2 className="w-3 h-3" />
                    PLANT UNIT
                  </span>
                  <span className="text-[11px] font-mono-tech text-slate-400">EST. {unit.established}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">{unit.name}</h3>
                <div className="text-xs text-amber-400 mt-0.5">{unit.tagline}</div>
                <p className="text-xs sm:text-sm text-slate-300 mt-4 leading-relaxed flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{unit.address}</span>
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  Head: <span className="text-white font-medium">{unit.plantHead}</span>
                </span>
                <button
                  onClick={() => handleCopy(unit.id, unit.address)}
                  className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-amber-400 hover:text-amber-300 cursor-pointer"
                >
                  {copiedField === unit.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> COPIED
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> COPY ADDRESS
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Hub + Interactive Multi-Mode Form */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-20">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl glass-panel border border-white/10 space-y-5">
              <h3 className="font-display text-2xl font-bold text-white">Direct Corporate Desk</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Connect directly with our Belagavi engineering, commercial sales, or HR recruitment cell for RFQ drawings
                (STEP/IGES/PDF), OEM vendor audits, or engineering careers.
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-amber-500/15 text-amber-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech text-slate-400">DIRECT PHONE</div>
                      <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="text-sm font-bold text-white hover:text-amber-400">
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('phone', COMPANY_INFO.phone)}
                    className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-amber-500/15 text-amber-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech text-slate-400">OFFICIAL EMAIL</div>
                      <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm font-bold text-white hover:text-amber-400">
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('email', COMPANY_INFO.email)}
                    className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-amber-500/15 text-amber-400">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech text-slate-400">CORPORATE PORTAL</div>
                      <div className="text-sm font-bold text-white">{COMPANY_INFO.website}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Careers Callout */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-display font-bold text-base">
                <Briefcase className="w-4 h-4" />
                Careers at JD Group India
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Looking for CNC/VMC programmers, metallurgical engineers, CMM quality inspectors, or elevator assembly
                specialists in Belagavi? Switch the form to <span className="text-amber-300 font-semibold">Careers</span>{' '}
                to connect directly with our HR &amp; plant heads.
              </p>
            </div>
          </div>

          {/* Right Tabbed Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-panel border border-white/10">
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { id: 'rfq', label: 'Business / OEM Inquiry' },
                { id: 'careers', label: 'Careers & Talent' },
                { id: 'vendor', label: 'Supplier / Partner Desk' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setInquiryMode(tab.id as 'rfq' | 'careers' | 'vendor');
                    setSubmittedMsg(null);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    inquiryMode === tab.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-white/[0.03] text-slate-300 border-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono-tech text-slate-400 mb-1.5">FULL NAME *</label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Rajesh Kulkarni"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono-tech text-slate-400 mb-1.5">
                    {inquiryMode === 'careers' ? 'CURRENT ROLE / SPECIALIZATION' : 'COMPANY / OEM NAME *'}
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    placeholder={inquiryMode === 'careers' ? 'e.g. VMC Setter / Metallurgist' : 'e.g. Tata Hitachi / Global OEM'}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono-tech text-slate-400 mb-1.5">EMAIL ADDRESS *</label>
                  <input
                    required
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono-tech text-slate-400 mb-1.5">PHONE NUMBER</label>
                  <input
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    placeholder="+91 98..."
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono-tech text-slate-400 mb-1.5">TARGET UNIT / DIVISION</label>
                <select
                  value={formState.division}
                  onChange={(e) => setFormState({ ...formState, division: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0D1016] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                >
                  <option>JD Ferrocast (Foundry — Ductile &amp; Grey Iron)</option>
                  <option>Lotus Engineering (CNC Machining &amp; Earthmoving/Tractor)</option>
                  <option>Hitech Engineering (Elevator Traction Motors &amp; Pulleys)</option>
                  <option>Group Corporate / Multi-Plant</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono-tech text-slate-400 mb-1.5">
                  {inquiryMode === 'careers'
                    ? 'EXPERIENCE & SKILLS SUMMARY *'
                    : 'COMPONENT SPECS, WEIGHT & ANNUAL VOLUME *'}
                </label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder={
                    inquiryMode === 'careers'
                      ? 'Share your experience in foundry, CNC/VMC/VTL operations, metrology, or motor assembly...'
                      : 'Specify casting material (SG/Grey Iron), unit weight (40 kg – 1000 kg), machining tolerances, or elevator machine specs...'
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {submittedMsg && (
                <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-200">
                  {submittedMsg}
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold text-sm transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Dispatch to {COMPANY_INFO.email}
              </button>
            </form>
          </div>
        </div>

        {/* Corporate Footer */}
        <footer className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <div className="bg-white/95 rounded-md px-2 py-0.5 ring-1 ring-white/20">
              <img src="/images/jd-logo.png" alt="JD Group India" className="h-6 w-auto object-contain" />
            </div>
            <span>•</span>
            <span>Lotus Engineering</span>
            <span>•</span>
            <span>Hitech Engineering</span>
            <span>•</span>
            <span>JD Ferrocast</span>
          </div>
          <div className="font-mono-tech text-[11px] text-slate-400 text-center md:text-right">
            © 2026 JD Group India. All rights reserved. • #592, KIADB Machhe Industrial Area, Belagavi - 590014, Karnataka
          </div>
        </footer>
      </div>
    </section>
  );
};
