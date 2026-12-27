import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenRfq: (presetDivision?: string) => void;
}

const GOOGLE_MAPS_SHARE_URL = 'https://share.google/XaFq5xDTuSiXnc6RQ';
const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=J.%20D.%20Ferro%20Cast%20Pvt.%20Ltd.%20KIADB%20Machhe%20Belagavi%20590014&t=&z=15&ie=UTF8&iwloc=&output=embed';

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenRfq }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#121417] to-[#0B0D10] text-slate-300 border-t border-white/10 overflow-hidden">
      {/* Subtle Industrial Factory / Foundry Silhouette Along Bottom Edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 210"
        preserveAspectRatio="none"
        className="pointer-events-none select-none absolute bottom-0 inset-x-0 w-full h-36 sm:h-48 text-white opacity-[0.09]"
        fill="currentColor"
      >
        <path d="M0 210V152h58v-28l48-22v22l48-22v22l48-22v50h36V64h26v88h34V96h84v56h28V42h22v110h16V56h22v96h36v-36l64-28v28l64-28v64h44V82h72v70h30V38h20v114h38v-42l56-24v24l56-24v66h46V92h90v60h34V48h24v104h42v-34l54-22v22l54-22v56h52V78h80v74h48V110h54v100H0Z" />
        <rect x="385" y="24" width="12" height="18" opacity="0.65" />
        <rect x="423" y="38" width="12" height="18" opacity="0.65" />
        <rect x="752" y="20" width="10" height="18" opacity="0.65" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* 4-Column Industrial Footer Grid */}
        <div data-reveal="rise" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Column 1 — About JD Ferrocast / JD Group */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-md px-2 py-1 inline-flex items-center shadow-sm">
                <img src="/images/jd-logo.png" alt="JD Group India" className="h-7 w-auto object-contain" />
              </div>
              <h3 className="font-display text-lg font-bold text-white tracking-tight">About JD Ferrocast</h3>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Founded in 1989, JD Group manufactures automated Ductile (S.G.) &amp; Grey Iron castings, heavy-duty CNC
              machined components, and elevator traction systems. Backed by 10,000 MT/yr foundry capacity and 40+
              precision CNC machines in Belagavi, India.
            </p>

            {/* Decorative Hollow / Outlined Text Stamp */}
            <div
              className="pt-2 font-display font-bold text-4xl sm:text-5xl tracking-tight select-none leading-none"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1.25px rgba(255, 255, 255, 0.28)',
              }}
            >
              Since 1989
            </div>
          </div>

          {/* Column 2 — Useful Links (2-Column Sub-Grid) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-lg font-bold text-white tracking-tight">Useful Links</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {/* Left Sub-Column */}
              <div className="space-y-2.5 flex flex-col">
                <a
                  href="/"
                  onClick={(e) => handleLink(e, '/')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Home
                </a>
                <a
                  href="/manufacturing/production"
                  onClick={(e) => handleLink(e, '/manufacturing/production')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Infrastructure
                </a>
                <a
                  href="/quality/testing"
                  onClick={(e) => handleLink(e, '/quality/testing')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Quality
                </a>
                <a
                  href="/careers"
                  onClick={(e) => handleLink(e, '/careers')}
                  className="text-slate-300 hover:text-white transition-colors font-medium"
                >
                  Careers
                </a>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Contact
                </a>
              </div>

              {/* Right Sub-Column */}
              <div className="space-y-2.5 flex flex-col">
                <a
                  href="/overview/about-us"
                  onClick={(e) => handleLink(e, '/overview/about-us')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  About Us
                </a>
                <a
                  href="/#products"
                  onClick={(e) => handleLink(e, '/', '#products')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Products
                </a>
                <a
                  href="/companies/jd-ferrocast"
                  onClick={(e) => handleLink(e, '/companies/jd-ferrocast')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Companies
                </a>
                <a
                  href="/leadership"
                  onClick={(e) => handleLink(e, '/leadership')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Leadership
                </a>
                <button
                  type="button"
                  onClick={() => onOpenRfq()}
                  className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Request a Quote
                </button>
              </div>
            </div>
          </div>

          {/* Column 3 — Office Address, Google Map & Email */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-lg font-bold text-white tracking-tight">Office Address</h3>
            <address className="not-italic text-sm text-slate-300 leading-relaxed">
              Sy. No. 592, KIADB Industrial Area,
              <br />
              Machhe, Belagavi – 590014,
              <br />
              Karnataka, India
            </address>

            <a
              href={GOOGLE_MAPS_SHARE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FCA5A5] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#EF4444]" />
              <span>View on Google Maps →</span>
            </a>

            {/* Embedded Mini Map Preview */}
            <div className="space-y-1.5">
              <div className="relative overflow-hidden rounded-[8px] border border-white/[0.12] bg-[#0B0D10]">
                <iframe
                  title="JD Ferro Cast Private Limited - Machhe, Belagavi"
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[120px] block border-0"
                />
              </div>
              <a
                href={GOOGLE_MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-slate-400 hover:text-white transition-colors"
              >
                <span>Open JD Ferro Cast Pvt. Ltd. Pin</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="pt-1 space-y-1">
              <h4 className="font-display text-base font-bold text-white">Email Address</h4>
              <p className="text-xs text-slate-400">Interested in working with us? Email us at:</p>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-block text-sm font-medium text-white hover:text-[#FCA5A5] transition-colors break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          {/* Column 4 — Phone Number & Follow Us */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-2">
              <h3 className="font-display text-lg font-bold text-white tracking-tight">Phone Number</h3>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-block text-base font-mono-tech font-semibold text-white hover:text-[#FCA5A5] transition-colors"
              >
                {COMPANY_INFO.phone}
              </a>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg font-bold text-white tracking-tight">Follow Us</h3>
              <div className="flex items-center gap-3">
                {/* 1. Google Maps Pin */}
                <a
                  href={GOOGLE_MAPS_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Find us on Google Maps"
                  aria-label="Find us on Google Maps"
                  className="w-9 h-9 rounded-full bg-white text-[#111827] hover:bg-[#B91C1C] hover:text-white flex items-center justify-center shadow-md transition-all hover:scale-105"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                  </svg>
                </a>

                {/* 2. LinkedIn */}
                <a
                  href="https://www.linkedin.com/search/results/all/?keywords=JD%20Group%20Belagavi"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="JD Group on LinkedIn"
                  aria-label="JD Group on LinkedIn"
                  className="w-9 h-9 rounded-full bg-white text-[#111827] hover:bg-[#B91C1C] hover:text-white flex items-center justify-center shadow-md transition-all hover:scale-105"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.17 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                  </svg>
                </a>

                {/* 3. YouTube */}
                <a
                  href="https://www.youtube.com/results?search_query=JD+Group+Belagavi"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="JD Group on YouTube"
                  aria-label="JD Group on YouTube"
                  className="w-9 h-9 rounded-full bg-white text-[#111827] hover:bg-[#B91C1C] hover:text-white flex items-center justify-center shadow-md transition-all hover:scale-105"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                    <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.19 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15.1V8.9L15.4 12 10 15.1Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div data-reveal="divider" className="border-t border-white/10" />
        <div data-reveal="rise" className="pt-6 text-center text-xs font-mono-tech text-slate-400">
          © 2026 JD Ferrocast Pvt. Ltd. | JD Group India. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
