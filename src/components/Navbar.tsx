import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, Phone, ShieldCheck, ChevronDown } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface NavbarProps {
  onOpenRfq: (presetDivision?: string) => void;
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

interface NavChild {
  label: string;
  path: string;
  desc?: string;
}

interface NavItem {
  label: string;
  path?: string;
  matchPrefix?: string;
  children?: NavChild[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', path: '/' },
  {
    label: 'OVERVIEW',
    matchPrefix: '/overview',
    children: [
      { label: 'About Us', path: '/overview/about-us', desc: 'Heritage since 1989, mission & vision' },
      { label: 'Values & Organization', path: '/overview/values-organization', desc: 'Corporate culture & group structure' },
      { label: 'Technical Specifications', path: '/overview/technical-specifications', desc: '10,000 MT/yr foundry & 40+ CNC specs' },
    ],
  },
  {
    label: 'COMPANIES',
    matchPrefix: '/companies',
    children: [
      { label: 'JD Ferrocast', path: '/companies/jd-ferrocast', desc: 'Automated Ductile & Grey Iron Foundry' },
      { label: 'Lotus Engineering', path: '/companies/lotus-engineering', desc: 'Heavy-Duty Precision CNC Machining' },
      { label: 'Hitech Engineering', path: '/companies/hitech-engineering', desc: 'Elevator Traction & Gearless Systems' },
    ],
  },
  {
    label: 'MANUFACTURING',
    matchPrefix: '/manufacturing',
    children: [
      { label: 'Production', path: '/manufacturing/production', desc: 'No-Bake moulding & induction melting' },
      { label: 'Machine Shop', path: '/manufacturing/machine-shop', desc: '40+ VMC, VTL, HMC & SPM centers' },
      { label: 'Development Process', path: '/manufacturing/development-process', desc: 'CAD, simulation & rapid prototyping' },
    ],
  },
  {
    label: 'TESTING & QUALITY',
    matchPrefix: '/quality',
    children: [
      { label: 'Quality Policy', path: '/quality/quality-policy', desc: 'Zero-defect OEM quality commitment' },
      { label: 'Certifications', path: '/quality/certifications', desc: 'Standards, OEM approvals & awards' },
      { label: 'Testing', path: '/quality/testing', desc: 'Spectrometer, CMM, UTM & Sand Lab' },
    ],
  },
  { label: 'LEADERSHIP', path: '/leadership' },
  { label: 'CONTACT', path: '/contact' },
  { label: 'CAREERS', path: '/careers' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenRfq, currentPath, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOpenHover = (label: string) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleCloseHover = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const go = (path: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(path);
  };

  const isItemActive = (item: NavItem) => {
    if (item.path === '/') return currentPath === '/';
    if (item.path) return currentPath === item.path;
    if (item.matchPrefix) return currentPath.startsWith(item.matchPrefix);
    return false;
  };

  return (
    <header
      ref={navRef}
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
      <div className="w-full max-w-[1440px] mx-auto px-4 xl:px-6 h-16 sm:h-18 flex items-center justify-between flex-nowrap gap-3">
        {/* Brand Emblem */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <img
            src="/images/jd-logo.png"
            alt="JD Group India"
            className="h-8 sm:h-9 w-auto object-contain shrink-0"
          />
          <div className="hidden 2xl:block pl-2.5 border-l border-[#D1D5DB] max-w-[172px]">
            <div className="text-[9px] font-mono-tech uppercase tracking-[0.06em] text-[#4B5563] leading-tight whitespace-nowrap">
              Precision Engineering &amp;
            </div>
            <div className="text-[9px] font-mono-tech uppercase tracking-[0.06em] text-[#B91C1C] font-semibold leading-tight whitespace-nowrap">
              Foundry Conglomerate
            </div>
          </div>
        </a>

        {/* Desktop 8-Item Navigation */}
        <nav
          className="hidden min-[1120px]:flex items-center flex-nowrap gap-[clamp(8px,1.1vw,18px)]"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            const isOpen = openDropdown === item.label;

            if (item.children) {
              return (
                <div
                  key={item.label}
                  className="relative shrink-0"
                  onMouseEnter={() => handleOpenHover(item.label)}
                  onMouseLeave={handleCloseHover}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`inline-flex items-center gap-1 px-2 py-1.5 text-[clamp(11px,0.85vw,13px)] font-bold tracking-wide uppercase rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      active || isOpen
                        ? 'text-[#B91C1C] bg-[#F3F4F6]'
                        : 'text-[#111827] hover:text-[#B91C1C] hover:bg-[#F3F4F6]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#B91C1C]' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72 z-50">
                      <div className="rounded-2xl bg-white border border-[#D1D5DB] shadow-[0_18px_40px_-12px_rgba(17,24,39,0.18)] p-2 space-y-1">
                        {item.children.map((child) => {
                          const childActive = currentPath === child.path;
                          return (
                            <a
                              key={child.path}
                              href={child.path}
                              onClick={(e) => {
                                e.preventDefault();
                                go(child.path);
                              }}
                              className={`block px-3.5 py-2.5 rounded-xl transition-colors ${
                                childActive
                                  ? 'bg-[#F3F4F6] border-l-2 border-[#B91C1C]'
                                  : 'hover:bg-[#F3F4F6]'
                              }`}
                            >
                              <div
                                className={`text-xs font-bold ${
                                  childActive ? 'text-[#B91C1C]' : 'text-[#111827]'
                                }`}
                              >
                                {child.label}
                              </div>
                              {child.desc && (
                                <div className="text-[11px] text-[#4B5563] mt-0.5 leading-snug">{child.desc}</div>
                              )}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.path!);
                }}
                className={`px-2 py-1.5 text-[clamp(11px,0.85vw,13px)] font-bold tracking-wide uppercase rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#B91C1C] bg-[#F3F4F6]'
                    : 'text-[#111827] hover:text-[#B91C1C] hover:bg-[#F3F4F6]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => onOpenRfq()}
            className="btn-brass hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-semibold text-[13px] leading-none tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request a Quote
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="min-[1120px]:hidden p-2 rounded-lg border border-[#D1D5DB] bg-[#F3F4F6] text-[#111827] hover:text-[#B91C1C] shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Out Accordion Menu */}
      {mobileOpen && (
        <div className="min-[1120px]:hidden bg-white border-b border-[#E5E7EB] px-4 py-4 space-y-1.5 shadow-xl max-h-[82vh] overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            const expanded = mobileExpanded === item.label;

            if (item.children) {
              return (
                <div key={item.label} className="rounded-xl border border-[#E5E7EB] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded(expanded ? null : item.label)}
                    className={`w-full flex items-center justify-between px-4 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                      active || expanded ? 'bg-[#F3F4F6] text-[#B91C1C]' : 'bg-white text-[#111827]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expanded && (
                    <div className="bg-[#F9FAFB] border-t border-[#E5E7EB] px-2 py-2 space-y-1">
                      {item.children.map((child) => (
                        <a
                          key={child.path}
                          href={child.path}
                          onClick={(e) => {
                            e.preventDefault();
                            go(child.path);
                          }}
                          className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                            currentPath === child.path
                              ? 'bg-white text-[#B91C1C] border border-[#D1D5DB]'
                              : 'text-[#111827] hover:bg-white'
                          }`}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.path!);
                }}
                className={`block px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider ${
                  active ? 'bg-[#F3F4F6] text-[#B91C1C]' : 'text-[#111827] hover:bg-[#F3F4F6]'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenRfq();
            }}
            className="btn-brass w-full mt-3 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm cursor-pointer"
          >
            Request a Quote
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
