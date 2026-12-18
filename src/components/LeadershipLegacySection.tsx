import React from 'react';
import { Award, Users, History, Quote, Sparkles } from 'lucide-react';
import { LEADERSHIP_TEAM, AWARDS, TIMELINE, COMPANY_INFO } from '../data/companyData';

export const LeadershipLegacySection: React.FC = () => {
  const founder = LEADERSHIP_TEAM[0];
  const executives = LEADERSHIP_TEAM.slice(1);

  return (
    <section id="leadership" className="relative py-20 sm:py-28 bg-[#0A0C10] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Founder Spotlight & Heritage Story */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-amber-400">
              <History className="w-4 h-4" />
              Heritage &amp; Leadership • Est. 1989
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              From Foundry Floor to{' '}
              <span className="text-amber-400">Global Engineering Leader</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Established in <span className="text-white font-semibold">1989</span> by{' '}
              <span className="text-white font-semibold">{COMPANY_INFO.founder}</span>, JD Group’s journey embodies
              resilience and engineering ambition. Starting from humble beginnings as a foundry supervisor, Mr. Desai
              founded Lotus Engineering and scaled it into a multi-plant industrial powerhouse spanning automated iron
              castings, 4-axis CNC machining, and indigenous gearless elevator traction systems.
            </p>

            {/* Founder Card */}
            <div className="p-6 rounded-2xl glass-panel border border-amber-500/35 relative overflow-hidden">
              <Quote className="w-10 h-10 text-amber-500/20 absolute top-4 right-4" />
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center font-display font-bold text-xl text-slate-950 shadow-lg">
                  {founder.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{founder.name}</h3>
                  <div className="text-xs font-mono-tech text-amber-400">{founder.role}</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{founder.bio}</p>
            </div>
          </div>

          {/* 1989–Present Vertical Timeline */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/10 space-y-6">
              <div className="text-xs font-mono-tech uppercase tracking-wider text-slate-400">
                Corporate Evolution Timeline
              </div>
              <div className="space-y-6 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-white/15">
                {TIMELINE.map((item) => (
                  <div key={item.year} className="relative pl-11">
                    <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-[#131720] border border-amber-500/60 flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                    </div>
                    <div className="font-mono-tech text-xs font-bold text-amber-400">{item.year}</div>
                    <h4 className="font-display text-lg font-bold text-white mt-0.5">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Executive & Plant Leadership Team */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-amber-400 mb-2">
                <Users className="w-4 h-4" />
                Operational Command
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Plant Heads &amp; Technical Directors
              </h3>
            </div>
            <div className="text-xs font-mono-tech text-slate-400">
              7 EXECUTIVE LEADERS • 3 PLANTS • BELAGAVI
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {executives.map((leader) => (
              <div
                key={leader.name}
                className="p-5 rounded-2xl glass-panel border border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center font-display font-bold text-sm text-amber-400 mb-4">
                    {leader.initials}
                  </div>
                  <h4 className="font-display text-base font-bold text-white">{leader.name}</h4>
                  <div className="text-xs font-semibold text-amber-400 mt-0.5">{leader.role}</div>
                  <div className="text-[11px] font-mono-tech text-slate-400 mt-0.5">{leader.division}</div>
                </div>
                <p className="text-xs text-slate-400 mt-4 leading-relaxed">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Awards & Accolades Wall */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-amber-400 mb-2">
                <Award className="w-4 h-4" />
                Recognitions &amp; Accolades
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                State, Industry &amp; OEM Honours
              </h3>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-mono-tech text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Quality Excellence Award 2022
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AWARDS.map((award, idx) => (
              <div
                key={`${award.title}-${idx}`}
                className="p-5 rounded-2xl bg-gradient-to-b from-amber-500/[0.08] to-white/[0.02] border border-amber-500/25 hover:border-amber-400/60 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-[10px] font-mono-tech text-amber-300 uppercase px-2 py-0.5 rounded bg-amber-500/15">
                    {award.year}
                  </span>
                </div>
                <h4 className="font-display font-bold text-white text-sm leading-snug">{award.title}</h4>
                <div className="text-xs text-slate-300 mt-1.5">{award.authority}</div>
                <div className="text-[10px] font-mono-tech text-slate-500 mt-3 uppercase">{award.category}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
