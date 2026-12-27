import React from 'react';
import { ChevronRight, ArrowUpRight } from 'lucide-react';

interface SubPageHeaderProps {
  breadcrumbs: Array<{ label: string; path?: string }>;
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  onNavigate: (path: string) => void;
  onOpenRfq: (presetDivision?: string) => void;
  rfqDivision?: string;
}

export const SubPageHeader: React.FC<SubPageHeaderProps> = ({
  breadcrumbs,
  eyebrow,
  title,
  accentWord,
  subtitle,
  onNavigate,
  onOpenRfq,
  rfqDivision,
}) => {
  return (
    <section className="relative pt-28 lg:pt-36 pb-14 sm:pb-20 bg-[#F7F6F2] border-b border-[#E2DFD7] overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-65"
        style={{
          backgroundSize: '48px 48px',
          backgroundImage:
            'linear-gradient(to right, rgba(13, 36, 30, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(13, 36, 30, 0.035) 1px, transparent 1px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-mono-tech text-[#3F4643] mb-6">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#B59449]" />}
              {crumb.path ? (
                <a
                  href={crumb.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(crumb.path!);
                  }}
                  className="hover:text-[#0F5132] transition-colors font-medium"
                >
                  {crumb.label}
                </a>
              ) : (
                <span className="text-[#0F5132] font-semibold">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="subpage-eyebrow inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono-tech font-semibold tracking-[0.18em] uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B59449]" />
              {eyebrow}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-[#0D241E] tracking-tight leading-[1.08]">
              {title}{' '}
              {accentWord && <span className="text-[#0F5132]">{accentWord}</span>}
            </h1>

            <p className="text-base sm:text-lg text-[#3F4643] mt-4 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenRfq(rfqDivision)}
            className="btn-emerald inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm self-start cursor-pointer shrink-0"
          >
            Request Engineering Quote
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
