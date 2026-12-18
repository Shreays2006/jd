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
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#08090B]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#08090B]/90 via-[#08090B]/50 to-transparent'
      }`}
    >
      {/* Top Industrial Telemetry Strip */}
      <div className="hidden lg:flex items-center justify-between px-8 py-1.5 border-b border-white/[0.06] text-[11px] font-mono-tech text-slate-400 bg-black/30">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 text-amber-400">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            BELAGAVI, KARNATAKA • EST. 1989
          </span>
          <span>10,000 MT/YR AUTOMATED FOUNDRY</span>
          <span>40+ VMC / VTL / HMC / SPM MACHINES</span>
        </div>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5 text-emerald-400/90">
            <ShieldCheck className="w-3.5 h-3.5" />
            OEM TRUSTED: OTIS • SCHINDLER • TKE • TATA HITACHI • KOBELCO • TAFE
          </span>
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
          >
            <Phone className="w-3 h-3" />
            {COMPANY_INFO.phone}
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
        {/* Brand Emblem */}
        <a href="#overview" className="flex items-center gap-3 group">
          <div className="bg-white/95 rounded-lg px-2.5 py-1 shadow-md shadow-black/40 ring-1 ring-white/20 group-hover:ring-amber-400/70 transition-all shrink-0">
            <img
              src="/images/jd-logo.png"
              alt="JD Group India"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </div>
          <div className="hidden xl:block">
            <div className="text-[10px] font-mono-tech uppercase tracking-[0.14em] text-slate-300 leading-tight">
              Precision Engineering &amp;
            </div>
            <div className="text-[10px] font-mono-tech uppercase tracking-[0.14em] text-amber-400 leading-tight">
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
              className="px-3.5 py-2 text-xs font-medium tracking-wide text-slate-300 hover:text-white hover:bg-white/[0.05] rounded-lg transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenRfq()}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-semibold text-xs tracking-wide shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
          >
            Request a Quote
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 hover:text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B0D12]/98 backdrop-blur-2xl border-b border-white/10 px-4 py-5 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/[0.06] hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenRfq();
            }}
            className="w-full mt-3 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-semibold text-sm"
          >
            Request Engineering Quote
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
