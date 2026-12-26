import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface NavbarProps {
  onOpenRfq: (presetDivision?: string) => void;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Companies', href: '#divisions' },
  { label: 'Manufacturing', href: '#capabilities' },
  { label: 'Industries', href: '#industries' },
  { label: 'Testing & Quality', href: '#quality' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenRfq }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-white border-b border-[#E5E7EB] transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_8px_28px_rgba(17,24,39,0.08)]' : ''
      }`}
    >
      {/* Top Industrial Telemetry Strip */}
      <div className="hidden lg:flex items-center justify-between px-8 py-1.5 border-b border-[#E5E7EB] text-[11px] font-mono-tech text-[#4B5563] bg-[#F3F4F6]">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 text-[#B91C1C] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
            BELAGAVI, KARNATAKA • EST. 1989
          </span>
          <span>10,000 MT/YR AUTOMATED FOUNDRY</span>
          <span>40+ VMC / VTL / HMC / SPM MACHINES</span>
        </div>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#D1D5DB] text-[#111827] font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B91C1C]" />
            OEM TRUSTED: OTIS • SCHINDLER • TKE • TATA HITACHI • KOBELCO • TAFE
          </span>
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-1.5 text-[#111827] font-semibold hover:text-[#B91C1C] transition-colors"
          >
            <Phone className="w-3 h-3 text-[#B91C1C]" />
            {COMPANY_INFO.phone}
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
        {/* Brand Emblem */}
        <a href="#overview" className="flex items-center gap-3 group">
          <img
            src="/images/jd-logo.png"
            alt="JD Group India"
            className="h-9 sm:h-10 w-auto object-contain shrink-0"
          />
          <div className="hidden xl:block pl-3 border-l border-[#D1D5DB]">
            <div className="text-[10px] font-mono-tech uppercase tracking-[0.14em] text-[#4B5563] leading-tight">
              Precision Engineering &amp;
            </div>
            <div className="text-[10px] font-mono-tech uppercase tracking-[0.14em] text-[#B91C1C] font-semibold leading-tight">
              Foundry Conglomerate
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 text-xs font-semibold tracking-wide text-[#111827] hover:text-[#B91C1C] hover:bg-[#F3F4F6] rounded-lg transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenRfq()}
            className="btn-brass hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-xs tracking-wide cursor-pointer"
          >
            Request a Quote
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg border border-[#D1D5DB] bg-[#F3F4F6] text-[#111827] hover:text-[#B91C1C]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5E7EB] px-4 py-5 space-y-2 shadow-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-semibold text-[#111827] hover:bg-[#F3F4F6] hover:text-[#B91C1C]"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenRfq();
            }}
            className="btn-brass w-full mt-3 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold text-sm cursor-pointer"
          >
            Request a Quote
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
