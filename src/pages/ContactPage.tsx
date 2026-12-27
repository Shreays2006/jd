import React, { useState } from 'react';
import {
  Mail,
  MessageCircle,
  Phone,
  MapPin,
  Send,
  ArrowUpRight,
  Building2,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { TopicPreloader } from '../components/TopicPreloader';
import { SubPageHeader } from '../components/SubPageShell';
import { COMPANY_INFO, SUBSIDIARIES } from '../data/companyData';

interface PageProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenRfq: (presetDivision?: string) => void;
}

const GOOGLE_MAPS_SHARE_URL = 'https://share.google/XaFq5xDTuSiXnc6RQ';
const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=J.%20D.%20Ferro%20Cast%20Pvt.%20Ltd.%20KIADB%20Machhe%20Belagavi%20590014&t=&z=15&ie=UTF8&iwloc=&output=embed';
const WHATSAPP_URL =
  'https://wa.me/919611808001?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20JD%20Ferrocast%20%2F%20JD%20Group%27s%20Grey%20Iron%2C%20Ductile%20Iron%20(S.G.%20Iron)%2C%20CNC%20Machining%2C%20and%20Elevator%20Traction%20solutions.%20Please%20share%20details%20regarding%20your%20products%20and%20capabilities.';

export const ContactPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [division, setDivision] = useState('JD Ferrocast (Foundry)');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[JD Group Contact] ${company || name} — ${division}`);
    const body = encodeURIComponent(
      `Name: ${name}\nOrganization: ${company}\nEmail: ${email}\nPhone: ${phone}\nDivision: ${division}\n\nInquiry Details:\n${message}`
    );
    setSentNotice(true);
    window.open(`mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`, '_self');
  };

  return (
    <div className="editorial-subpage-theme">
      <TopicPreloader title="CONTACT US" subtitle="Belagavi Corporate Desk • Direct Channels" />

      <SubPageHeader
        breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'CONTACT' }]}
        eyebrow="CONNECT WITH JD GROUP INDIA"
        title="How Would You Like to"
        accentWord="Connect?"
        subtitle="Reach our Belagavi commercial, engineering, and OEM support teams directly via Email, WhatsApp, Telephone, or submit a formal RFQ brief below."
        onNavigate={onNavigate}
        onOpenRfq={onOpenRfq}
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* 3 Quick-Action Contact Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              data-reveal="pop"
              style={{ '--reveal-delay': '0ms' } as React.CSSProperties}
              className="subpage-card p-6 rounded-2xl flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#0F5132]/10 border border-[#0F5132]/20 flex items-center justify-center text-[#0F5132] group-hover:bg-[#0F5132] group-hover:text-white transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="text-[11px] font-mono-tech uppercase text-[#B59449] font-semibold">
                  EMAIL / GMAIL DESK
                </div>
                <h2 className="font-display text-xl font-bold text-[#0D241E] break-all">
                  {COMPANY_INFO.email}
                </h2>
                <p className="text-xs sm:text-sm text-[#3F4643]">
                  Send CAD drawings (STEP/IGES/PDF), RFQ schedules, or vendor audit inquiries directly to our desk.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F5132]">
                Compose Email Now <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal="pop"
              style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
              className="subpage-card p-6 rounded-2xl flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#25D366]/15 border border-[#25D366]/35 flex items-center justify-center text-[#16A34A] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="text-[11px] font-mono-tech uppercase text-[#B59449] font-semibold">
                  INSTANT WHATSAPP CHAT
                </div>
                <h2 className="font-display text-xl font-bold text-[#0D241E]">{COMPANY_INFO.phone}</h2>
                <p className="text-xs sm:text-sm text-[#3F4643]">
                  Chat directly on WhatsApp with a pre-filled inquiry about Grey Iron, SG Iron, CNC Machining, or
                  Elevator Traction systems.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
                Open WhatsApp Chat <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>

            <div
              data-reveal="pop"
              style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
              className="subpage-card p-6 rounded-2xl flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#0F5132]/10 border border-[#0F5132]/20 flex items-center justify-center text-[#0F5132]">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="text-[11px] font-mono-tech uppercase text-[#B59449] font-semibold">
                  PHONE &amp; PLANT LOCATION
                </div>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="block font-display text-xl font-bold text-[#0D241E] hover:text-[#0F5132]"
                >
                  {COMPANY_INFO.phone}
                </a>
                <p className="text-xs sm:text-sm text-[#3F4643] leading-relaxed">
                  Sy. No. 592, KIADB Industrial Area, Machhe, Belagavi – 590014, Karnataka, India
                </p>
              </div>
              <a
                href={GOOGLE_MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F5132] hover:underline"
              >
                <MapPin className="w-4 h-4" />
                Open on Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Formal Inquiry / RFQ Form + Embedded Google Map & Building Imagery */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-[#E2DFD7] shadow-sm" data-reveal="left">
              <div className="mb-6">
                <div className="text-xs font-mono-tech uppercase tracking-wider text-[#B59449] font-semibold">
                  Formal Inquiry / RFQ Form
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0D241E] mt-1">
                  Send an Engineering or Business Inquiry
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                      FULL NAME *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Kulkarni"
                      className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                      COMPANY / OEM NAME *
                    </label>
                    <input
                      required
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization Name"
                      className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                      PHONE NUMBER
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                    SELECT DIVISION
                  </label>
                  <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value)}
                    className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                  >
                    <option>JD Ferrocast (Foundry)</option>
                    <option>Lotus Engineering (CNC Machining)</option>
                    <option>Hitech Engineering (Elevator Traction)</option>
                    <option>Group Corporate / Multi-Plant</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                    REQUIREMENTS / MESSAGE *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share casting grade (SG/Grey Iron), part weight, machining tolerances, or annual volume..."
                    className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                  />
                </div>

                {sentNotice && (
                  <div className="p-3.5 rounded-xl bg-[#0F5132]/10 border border-[#0F5132]/30 flex items-center gap-2 text-xs text-[#0D241E]">
                    <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0" />
                    <span>
                      Inquiry prepared for <strong>{COMPANY_INFO.email}</strong>. You may also call{' '}
                      <strong>{COMPANY_INFO.phone}</strong> directly.
                    </span>
                  </div>
                )}

                <button type="submit" className="btn-emerald inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm cursor-pointer">
                  <Send className="w-4 h-4" />
                  Send Inquiry →
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 space-y-5" data-reveal="zoom-right">
              <div className="subpage-card rounded-2xl overflow-hidden">
                <img
                  src="/images/jd-ferrocast-building.jpg"
                  alt="JD Ferrocast Pvt. Ltd. — Belagavi Plant"
                  className="w-full h-52 object-cover"
                />
                <div className="p-4">
                  <div className="font-display font-bold text-[#0D241E] text-sm">
                    J. D. Ferro Cast Pvt. Ltd. — Head Office &amp; Foundry
                  </div>
                  <div className="text-xs text-[#3F4643] mt-0.5">
                    Sy. No. 592, KIADB Industrial Area, Machhe, Belagavi – 590014
                  </div>
                </div>
              </div>

              <div className="subpage-card rounded-2xl overflow-hidden p-3 space-y-2">
                <iframe
                  title="JD Ferrocast Private Limited — Belagavi Map"
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-56 rounded-xl border-0 block"
                />
                <a
                  href={GOOGLE_MAPS_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5132] px-1 hover:underline"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  View Directions on Google Maps →
                </a>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {SUBSIDIARIES.map((unit) => (
              <div key={unit.id} className="subpage-card p-5 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono-tech font-bold text-[#0F5132]">
                  <Building2 className="w-3.5 h-3.5" />
                  {unit.name}
                </div>
                <p className="text-xs text-[#3F4643] leading-relaxed">{unit.address}</p>
                <div className="text-xs font-medium text-[#0D241E]">Plant Head: {unit.plantHead}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
