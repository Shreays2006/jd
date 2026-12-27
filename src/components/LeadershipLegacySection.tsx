import React from 'react';
import { Award, Users, History, Quote, Sparkles } from 'lucide-react';
import { LEADERSHIP_TEAM, AWARDS, TIMELINE, COMPANY_INFO } from '../data/companyData';
import { CountUpNumber } from './CountUpNumber';

export const LeadershipLegacySection: React.FC = () => {
  const founder = LEADERSHIP_TEAM[0];
  const executives = LEADERSHIP_TEAM.slice(1);

  return (
    <section id="leadership" className="relative py-20 sm:py-28 bg-white border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Founder Spotlight & Heritage Story */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5" data-reveal="left">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#B91C1C] font-semibold">
              <History className="w-4 h-4" />
              Heritage &amp; Leadership • Est. 1989
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight">
              From Foundry Floor to{' '}
              <span className="text-[#B91C1C]">Global Engineering Leader</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Established in{' '}
              <span className="text-[#111827] font-bold">
                <CountUpNumber end={1989} formatLocale={false} />
              </span>{' '}
              by{' '}
              <span className="text-[#111827] font-bold">{COMPANY_INFO.founder}</span>, JD Group’s journey embodies
              resilience and engineering ambition. Starting from humble beginnings as a foundry supervisor, Mr. Desai
              founded Lotus Engineering and scaled it into a multi-plant industrial powerhouse spanning automated iron
              castings, 4-axis CNC machining, and indigenous gearless elevator traction systems.
            </p>

            {/* Founder Card */}
            <div className="p-6 rounded-2xl bg-[#F3F4F6] border border-[#D1D5DB] border-l-4 border-l-[#B91C1C] relative overflow-hidden shadow-sm">
              <Quote className="w-10 h-10 text-[#B91C1C]/15 absolute top-4 right-4" />
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 rounded-xl bg-[#111827] flex items-center justify-center font-display font-bold text-xl text-white shadow-md">
                  {founder.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#111827]">{founder.name}</h3>
                  <div className="text-xs font-mono-tech font-semibold text-[#B91C1C]">{founder.role}</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">{founder.bio}</p>
            </div>
          </div>

          {/* 1989–Present Vertical Timeline */}
          <div className="lg:col-span-6" data-reveal="right">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#F3F4F6] border border-[#D1D5DB] shadow-sm space-y-6">
              <div className="text-xs font-mono-tech uppercase tracking-wider text-[#B91C1C] font-semibold">
                Corporate Evolution Timeline
              </div>
              <div className="space-y-6 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-[#D1D5DB]">
                {TIMELINE.map((item) => (
                  <div key={item.year} className="relative pl-11">
                    <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-white border-2 border-[#B91C1C] flex items-center justify-center shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-[#B91C1C]" />
                    </div>
                    <div className="font-mono-tech text-xs font-bold text-[#B91C1C]">{item.year}</div>
                    <h4 className="font-display text-lg font-bold text-[#111827] mt-0.5">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-[#4B5563] mt-1 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Executive & Plant Leadership Team */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8" data-reveal="mask">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B91C1C] font-semibold mb-2">
                <Users className="w-4 h-4" />
                Operational Command
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111827]">
                Plant Heads &amp; Technical Directors
              </h3>
            </div>
            <div className="text-xs font-mono-tech text-[#4B5563] font-medium">
              <CountUpNumber end={7} formatLocale={false} /> EXECUTIVE LEADERS •{' '}
              <CountUpNumber end={3} formatLocale={false} /> PLANTS • BELAGAVI
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {executives.map((leader, idx) => (
              <div
                key={leader.name}
                data-reveal="portrait"
                style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
                className="luxury-card p-5 rounded-2xl flex flex-col justify-between bg-white"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#F3F4F6] border border-[#D1D5DB] flex items-center justify-center font-display font-bold text-sm text-[#B91C1C] mb-4">
                    {leader.initials}
                  </div>
                  <div className="leader-meta">
                    <h4 className="font-display text-base font-bold text-[#111827]">{leader.name}</h4>
                    <div className="text-xs font-semibold text-[#B91C1C] mt-0.5">{leader.role}</div>
                    <div className="text-[11px] font-mono-tech text-[#4B5563] mt-0.5">{leader.division}</div>
                  </div>
                </div>
                <p className="text-xs text-[#4B5563] mt-4 leading-relaxed">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Awards & Accolades Wall */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8" data-reveal="mask">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B91C1C] font-semibold mb-2">
                <Award className="w-4 h-4" />
                Recognitions &amp; Accolades
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111827]">
                State, Industry &amp; OEM Honours
              </h3>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F4F6] border border-[#B91C1C]/30 text-xs font-mono-tech font-semibold text-[#B91C1C]">
              <Sparkles className="w-3.5 h-3.5" />
              Quality Excellence Award 2022
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AWARDS.map((award, idx) => (
              <div
                key={`${award.title}-${idx}`}
                data-reveal="wave"
                style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                className="p-5 rounded-2xl bg-[#F3F4F6] border border-[#D1D5DB] hover:border-[#B91C1C] transition-all shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <Award className="w-5 h-5 text-[#B91C1C]" />
                  <span className="text-[10px] font-mono-tech font-semibold text-[#B91C1C] uppercase px-2 py-0.5 rounded bg-white border border-[#D1D5DB]">
                    {award.year}
                  </span>
                </div>
                <h4 className="font-display font-bold text-[#111827] text-sm leading-snug">{award.title}</h4>
                <div className="text-xs text-[#4B5563] mt-1.5">{award.authority}</div>
                <div className="text-[10px] font-mono-tech text-[#B91C1C] font-semibold mt-3 uppercase">
                  {award.category}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
