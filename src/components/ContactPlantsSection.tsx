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
    <section id="contact" className="relative pt-20 sm:pt-28 pb-12 bg-[#F3F4F6] border-t border-[#E5E7EB]">
      <div className="absolute inset-0 bg-blueprint-grid opacity-70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#B91C1C] font-semibold mb-3">
              <MapPin className="w-4 h-4" />
              Belagavi Industrial Footprint &amp; Connect
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight">
              Three Strategic Plants.{' '}
              <span className="text-[#B91C1C]">One Single Point of Accountability.</span>
            </h2>
          </div>

          <button
            onClick={() => onOpenRfq()}
            className="btn-brass inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs self-start cursor-pointer"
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
              className="luxury-card p-6 rounded-2xl bg-white flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#B91C1C]/10 border border-[#B91C1C]/25 text-[10px] font-mono-tech font-semibold text-[#B91C1C]">
                    <Building2 className="w-3 h-3" />
                    PLANT UNIT
                  </span>
                  <span className="text-[11px] font-mono-tech text-[#4B5563] font-medium">
                    EST. {unit.established}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#111827]">{unit.name}</h3>
                <div className="text-xs font-semibold text-[#B91C1C] mt-0.5">{unit.tagline}</div>
                <p className="text-xs sm:text-sm text-[#4B5563] mt-4 leading-relaxed flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                  <span>{unit.address}</span>
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs">
                <span className="text-[#4B5563]">
                  Head: <span className="text-[#111827] font-bold">{unit.plantHead}</span>
                </span>
                <button
                  onClick={() => handleCopy(unit.id, unit.address)}
                  className="inline-flex items-center gap-1 text-[11px] font-mono-tech font-semibold text-[#B91C1C] hover:text-[#991B1B] cursor-pointer"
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
            <div className="p-6 rounded-2xl bg-white border border-[#D1D5DB] shadow-sm space-y-5">
              <h3 className="font-display text-2xl font-bold text-[#111827]">Direct Corporate Desk</h3>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Connect directly with our Belagavi engineering, commercial sales, or HR recruitment cell for RFQ drawings
                (STEP/IGES/PDF), OEM vendor audits, or engineering careers.
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-[#F3F4F6] border border-[#D1D5DB] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#B91C1C] text-white">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech text-[#4B5563] font-semibold">DIRECT PHONE</div>
                      <a
                        href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                        className="text-sm font-bold text-[#111827] hover:text-[#B91C1C]"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('phone', COMPANY_INFO.phone)}
                    className="p-2 rounded-lg hover:bg-white text-[#4B5563] hover:text-[#B91C1C] cursor-pointer"
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? <Check className="w-4 h-4 text-[#B91C1C]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[#F3F4F6] border border-[#D1D5DB] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#B91C1C] text-white">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech text-[#4B5563] font-semibold">OFFICIAL EMAIL</div>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-sm font-bold text-[#111827] hover:text-[#B91C1C]"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('email', COMPANY_INFO.email)}
                    className="p-2 rounded-lg hover:bg-white text-[#4B5563] hover:text-[#B91C1C] cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? <Check className="w-4 h-4 text-[#B91C1C]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[#F3F4F6] border border-[#D1D5DB] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#B91C1C] text-white">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech text-[#4B5563] font-semibold">CORPORATE PORTAL</div>
                      <div className="text-sm font-bold text-[#111827]">{COMPANY_INFO.website}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Careers Callout */}
            <div className="p-6 rounded-2xl bg-white border border-[#D1D5DB] border-l-4 border-l-[#B91C1C] shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-[#B91C1C] font-display font-bold text-base">
                <Briefcase className="w-4 h-4" />
                Careers at JD Group India
              </div>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Looking for CNC/VMC programmers, metallurgical engineers, CMM quality inspectors, or elevator assembly
                specialists in Belagavi? Switch the form to <span className="text-[#B91C1C] font-bold">Careers</span>{' '}
                to connect directly with our HR &amp; plant heads.
              </p>
            </div>
          </div>

          {/* Right Tabbed Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-[#D1D5DB] shadow-md">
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
                      ? 'bg-[#B91C1C] text-white border-[#B91C1C] shadow-sm'
                      : 'bg-[#F3F4F6] text-[#111827] border-[#D1D5DB] hover:border-[#B91C1C]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono-tech text-[#4B5563] font-semibold mb-1.5">
                    FULL NAME *
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Rajesh Kulkarni"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F9FAFB] border border-[#D1D5DB] text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#B91C1C] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono-tech text-[#4B5563] font-semibold mb-1.5">
                    {inquiryMode === 'careers' ? 'CURRENT ROLE / SPECIALIZATION' : 'COMPANY / OEM NAME *'}
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    placeholder={inquiryMode === 'careers' ? 'e.g. VMC Setter / Metallurgist' : 'e.g. Tata Hitachi / Global OEM'}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F9FAFB] border border-[#D1D5DB] text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#B91C1C] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono-tech text-[#4B5563] font-semibold mb-1.5">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    required
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F9FAFB] border border-[#D1D5DB] text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#B91C1C] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono-tech text-[#4B5563] font-semibold mb-1.5">
                    PHONE NUMBER
                  </label>
                  <input
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    placeholder="+91 98..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F9FAFB] border border-[#D1D5DB] text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#B91C1C] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono-tech text-[#4B5563] font-semibold mb-1.5">
                  TARGET UNIT / DIVISION
                </label>
                <select
                  value={formState.division}
                  onChange={(e) => setFormState({ ...formState, division: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F9FAFB] border border-[#D1D5DB] text-sm text-[#111827] focus:outline-none focus:border-[#B91C1C] focus:bg-white"
                >
                  <option>JD Ferrocast (Foundry — Ductile &amp; Grey Iron)</option>
                  <option>Lotus Engineering (CNC Machining &amp; Earthmoving/Tractor)</option>
                  <option>Hitech Engineering (Elevator Traction Motors &amp; Pulleys)</option>
                  <option>Group Corporate / Multi-Plant</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono-tech text-[#4B5563] font-semibold mb-1.5">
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
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F9FAFB] border border-[#D1D5DB] text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#B91C1C] focus:bg-white"
                />
              </div>

              {submittedMsg && (
                <div className="p-3.5 rounded-xl bg-[#B91C1C]/10 border border-[#B91C1C]/30 text-xs text-[#111827] font-medium">
                  {submittedMsg}
                </div>
              )}

              <button
                type="submit"
                className="btn-brass w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Dispatch to {COMPANY_INFO.email}
              </button>
            </form>
          </div>
        </div>

        {/* Corporate Footer */}
        <footer className="pt-8 border-t border-[#D1D5DB] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#4B5563]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <img src="/images/jd-logo.png" alt="JD Group India" className="h-7 w-auto object-contain" />
            <span>•</span>
            <span className="font-semibold text-[#111827]">Lotus Engineering</span>
            <span>•</span>
            <span className="font-semibold text-[#111827]">Hitech Engineering</span>
            <span>•</span>
            <span className="font-semibold text-[#111827]">JD Ferrocast</span>
          </div>
          <div className="font-mono-tech text-[11px] text-[#4B5563] text-center md:text-right">
            © 2026 JD Group India. All rights reserved. • #592, KIADB Machhe Industrial Area, Belagavi - 590014, Karnataka
          </div>
        </footer>
      </div>
    </section>
  );
};
