import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/siteData';

export default function ProjectsPage({ onNavigateProject, onSelectProject, onOpenContact }) {
  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="border-b border-white/10 pb-8 mb-12">
          <div className="text-xs font-medium text-slate-400 mb-2">
            Solution Blueprints
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Integrated Business &amp; Technology Blueprints
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Explore how we unite web &amp; mobile engineering, AI automation, digital marketing, SEO, branding, hosting, security, and ongoing care—each blueprint customized around your business after a consultation.
          </p>
        </div>

        {/* Clean Alternating Showcases */}
        <div className="space-y-8 mb-16">
          {projectsData.map((proj, index) => {
            const reverseOrder = index % 2 === 1;

            return (
              <div
                key={proj.id}
                className="rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/25 transition-colors overflow-hidden group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div
                    className={`lg:col-span-5 relative min-h-[240px] lg:min-h-[320px] bg-[#080B12] overflow-hidden border-b lg:border-b-0 border-white/10 ${
                      reverseOrder ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                    }`}
                  >
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover opacity-75 group-hover:opacity-90 transition-opacity"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D15] via-[#0A0D15]/30 to-transparent"></div>
                  </div>

                  <div className={`lg:col-span-7 p-7 sm:p-9 lg:p-10 flex flex-col justify-between space-y-6 ${reverseOrder ? 'lg:order-1' : ''}`}>
                    <div className="space-y-4">
                      <div className="text-xs font-semibold text-[#FF7A00]">
                        Blueprint {proj.number} · {proj.domain}
                      </div>

                      <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight group-hover:text-[#FF7A00] transition-colors">
                        {proj.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                        {proj.summary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-white/10 text-xs">
                        <div className="space-y-1.5">
                          <div className="font-semibold text-slate-400">Bottleneck</div>
                          <p className="text-slate-300 leading-relaxed font-normal">{proj.challenge}</p>
                        </div>
                        <div className="space-y-1.5 sm:border-l border-white/10 sm:pl-5">
                          <div className="font-semibold text-emerald-400">Operational Impact</div>
                          <p className="text-slate-200 leading-relaxed font-normal">{proj.impact}</p>
                        </div>
                      </div>

                      <div className="text-xs text-slate-400 pt-2">
                        <strong className="text-slate-300">Scope Focus:</strong> {proj.tech.join(' · ')}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => onNavigateProject && onNavigateProject(proj.id)}
                        className="py-2.5 px-5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                      >
                        <span>Explore Blueprint</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => onSelectProject && onSelectProject(proj)}
                        className="py-2.5 px-4 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white text-xs font-medium border border-white/10 transition-colors flex items-center gap-1.5"
                      >
                        <span>Quick Preview</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Consultation Banner */}
        <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-black text-white font-heading">
              Want a Blueprint Tailored Around Your Operations?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
              Every roadmap and quote is custom-scoped after a consultation—combining the exact software, growth, automation, and support layers your business needs.
            </p>
          </div>
          <button
            onClick={onOpenContact}
            className="px-6 py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide shrink-0 transition-colors flex items-center gap-2"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
