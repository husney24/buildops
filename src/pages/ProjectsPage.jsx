import React from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { projectsData } from '../data/siteData';

export default function ProjectsPage({ onNavigateProject, onSelectProject, onOpenContact }) {
  const handleProjectLink = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigateProject) onNavigateProject(id);
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b border-white/10 pb-8 mb-12">
          <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-2">
            Portfolio &amp; Reference Architecture
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Selected Concepts &amp; Integrated Blueprints
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Transparent architectural demonstrations illustrating how BuildOpsTech connects websites, AI automation, SEO, brand systems, and managed infrastructure. Each entry below is clearly labeled as a Concept Project / Internal Reference rather than an unverified client case study.
          </p>
        </div>

        {/* Concept Showcases */}
        <div className="space-y-8 mb-16">
          {projectsData.map((proj, index) => {
            const reverseOrder = index % 2 === 1;

            return (
              <article
                key={proj.id}
                className="rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/25 transition-colors overflow-hidden group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div
                    className={`lg:col-span-5 relative aspect-video lg:aspect-auto min-h-[240px] bg-[#080B12] overflow-hidden border-b lg:border-b-0 border-white/10 ${
                      reverseOrder ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                    }`}
                  >
                    <img
                      src={proj.image}
                      alt={`${proj.title} — ${proj.statusLabel}`}
                      width={1200}
                      height={670}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                    />
                  </div>

                  <div className={`lg:col-span-7 p-7 sm:p-9 lg:p-10 flex flex-col justify-between space-y-6 ${reverseOrder ? 'lg:order-1' : ''}`}>
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#FF7A00]">
                          {proj.number} · {proj.domain}
                        </span>
                        <span className="text-slate-400 font-medium">
                          {proj.statusLabel}
                        </span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                        <a
                          href={`/project/${proj.id}`}
                          onClick={(e) => handleProjectLink(e, proj.id)}
                          className="hover:text-[#FF7A00] transition-colors"
                        >
                          {proj.title}
                        </a>
                      </h2>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                        {proj.summary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-white/10 text-xs">
                        <div className="space-y-1.5">
                          <div className="font-semibold text-slate-300">Problem Solved</div>
                          <p className="text-slate-400 leading-relaxed font-normal">{proj.problem}</p>
                        </div>
                        <div className="space-y-1.5 sm:border-l border-white/10 sm:pl-5">
                          <div className="font-semibold text-emerald-400">Solution &amp; Intended Outcome</div>
                          <p className="text-slate-300 leading-relaxed font-normal">{proj.intendedOutcomes}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-slate-300">
                        {proj.features.slice(0, 4).map((feat) => (
                          <div key={feat} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="text-xs text-slate-400 pt-1">
                        <strong className="text-slate-300">Technologies:</strong> {proj.tech.join(' · ')}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                      <a
                        href={`/project/${proj.id}`}
                        onClick={(e) => handleProjectLink(e, proj.id)}
                        className="py-2.5 px-5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>View Full Blueprint</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectProject && onSelectProject(proj)}
                        className="py-2.5 px-4 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white text-xs font-medium border border-white/10 transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>Quick Preview</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Consultation Banner */}
        <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-black text-white font-heading">
              Want a Solution Built Around Your Business Operations?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
              Every project is scoped transparently around your requirements following an initial consultation.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              if (onOpenContact) onOpenContact();
            }}
            className="px-6 py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide shrink-0 transition-colors inline-flex items-center gap-2"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
