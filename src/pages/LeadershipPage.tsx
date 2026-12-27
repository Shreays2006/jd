import React from 'react';
import { Award, Quote, Users, Building2, CheckCircle2 } from 'lucide-react';
import { TopicPreloader } from '../components/TopicPreloader';
import { SubPageHeader } from '../components/SubPageShell';
import { LEADERSHIP_TEAM, COMPANY_INFO } from '../data/companyData';

interface PageProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenRfq: (presetDivision?: string) => void;
}

export const LeadershipPage: React.FC<PageProps> = ({ onNavigate, onOpenRfq }) => {
  const founder = LEADERSHIP_TEAM[0];
  const executives = LEADERSHIP_TEAM.slice(1);

  return (
    <div className="editorial-subpage-theme">
      <TopicPreloader title="LEADERSHIP" subtitle="Executive Command & Legacy Since 1989" />

      <SubPageHeader
        breadcrumbs={[{ label: 'HOME', path: '/' }, { label: 'LEADERSHIP' }]}
        eyebrow="EXECUTIVE LEADERSHIP • EST. 1989"
        title="Visionary"
        accentWord="Leadership Team"
        subtitle="Guided by Founder & Managing Director Mr. J. D. Desai alongside seasoned plant heads and technical directors driving operational excellence across Belagavi."
        onNavigate={onNavigate}
        onOpenRfq={onOpenRfq}
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Featured Founder Spotlight */}
          <div className="rounded-3xl bg-white border border-[#E2DFD7] shadow-sm overflow-hidden grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 relative h-80 sm:h-[440px] lg:h-full min-h-[380px]" data-reveal="left">
              <img
                src="/images/sir-photo.png"
                alt="Mr. J. D. Desai — Founder & Managing Director"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D241E]/90 via-[#0D241E]/40 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#E6D4A3]">
                  Founder &amp; Managing Director
                </div>
                <div className="font-display text-2xl font-bold">{founder.name}</div>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 space-y-6" data-reveal="right">
              <div className="subpage-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-tech font-semibold">
                <Award className="w-3.5 h-3.5 text-[#B59449]" />
                LEGACY SINCE 1989 • BELAGAVI, INDIA
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0D241E] tracking-tight">
                {founder.name}
              </h2>

              <p className="text-sm sm:text-base text-[#3F4643] leading-relaxed">{founder.bio}</p>

              <div className="p-5 rounded-2xl bg-[#F7F6F2] border-l-4 border-[#0F5132] relative">
                <Quote className="w-7 h-7 text-[#0F5132]/15 absolute top-3 right-3" />
                <div className="text-xs font-mono-tech font-semibold text-[#B59449] mb-1">FOUNDER VISION</div>
                <p className="text-xs sm:text-sm text-[#0D241E] italic leading-relaxed">“{COMPANY_INFO.vision}”</p>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 pt-2">
                {[
                  '1989: Founded Lotus Engineering',
                  '2002: Launched Hitech & JD Ferrocast',
                  'Best Entrepreneur Award Winner',
                ].map((milestone) => (
                  <div key={milestone} className="p-3 rounded-xl bg-[#F7F6F2] border border-[#E2DFD7] flex items-center gap-2 text-xs font-medium text-[#0D241E]">
                    <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0" />
                    <span>{milestone}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dedicated Executive Grid (6 Leaders including Mr. Guddappa R Daler) */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8" data-reveal="mask">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold mb-2">
                  <Users className="w-4 h-4" />
                  Operational &amp; Technical Command
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D241E]">
                  Executive Directors &amp; Plant Heads
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#3F4643]">
                <Building2 className="w-4 h-4 text-[#0F5132]" />
                6 LEADERS • 3 MANUFACTURING UNITS
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {executives.map((leader, idx) => (
                <article
                  key={leader.name}
                  data-reveal="portrait"
                  style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
                  className="subpage-card p-6 rounded-2xl flex flex-col justify-between space-y-5"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#F7F6F2] border border-[#D8D2C5] flex items-center justify-center font-display font-bold text-base text-[#0F5132] mb-4">
                      {leader.initials}
                    </div>
                    <div className="leader-meta">
                      <h3 className="font-display text-lg font-bold text-[#0D241E]">
                        {leader.name === 'Guddappa R Daler' ? 'Mr. Guddappa R Daler' : leader.name}
                      </h3>
                      <div className="text-xs font-semibold text-[#0F5132] mt-0.5">{leader.role}</div>
                      <div className="text-[11px] font-mono-tech text-[#B59449] font-semibold mt-0.5">
                        {leader.division}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#3F4643] leading-relaxed">{leader.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
