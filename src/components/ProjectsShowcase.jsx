import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { projectsData } from '../data/siteData';

export default function ProjectsShowcase({ onSelectProject, onNavigateProject, onNavigate }) {
  const [featured, ...secondary] = projectsData;

  const handleNav = (e, page, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (page === 'project-detail' && onNavigateProject) onNavigateProject(id);
    else if (onNavigate) onNavigate(page, id);
  };

  return (
    <section id="portfolio" className="py-20 md:py-24 bg-[#07080B] border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-white/10 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider">
              Selected Projects &amp; Concept Blueprints
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
              How Our Solutions Come Together
            </h2>
          </div>

          <div className="space-y-3 max-w-md">
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Internal reference concepts demonstrating how web platforms, AI automation, SEO, and managed operations connect inside real businesses.
            </p>
            <a
              href="/portfolio"
              onClick={(e) => handleNav(e, 'portfolio')}
              className="text-xs font-semibold text-[#FF7A00] hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>View Portfolio &amp; Blueprints</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Featured Blueprint */}
        <article className="rounded-[8px] bg-[#0B0E17] border border-white/15 hover:border-white/25 transition-colors overflow-hidden mb-8 group">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative bg-[#080B12] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden aspect-video lg:aspect-auto">
              <img
                src={featured.image}
                alt={`${featured.title} concept architecture preview`}
                width={1200}
                height={670}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#FF7A00]">
                    {featured.number} · {featured.domain}
                  </span>
                  <span className="text-slate-400 font-medium">
                    {featured.statusLabel}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white font-heading tracking-tight leading-snug">
                  {featured.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl">
                  {featured.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-white/10 text-xs">
                  <div className="space-y-1">
                    <div className="font-semibold text-slate-300">Problem Solved</div>
                    <p className="text-slate-400 leading-relaxed font-normal">{featured.problem}</p>
                  </div>
                  <div className="space-y-1 sm:border-l border-white/10 sm:pl-5">
                    <div className="font-semibold text-emerald-400">Intended Outcome</div>
                    <p className="text-slate-300 leading-relaxed font-normal">{featured.intendedOutcomes}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <a
                    href={`/project/${featured.id}`}
                    onClick={(e) => handleNav(e, 'project-detail', featured.id)}
                    className="py-2.5 px-5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Explore Concept</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProject && onSelectProject(featured)}
                    className="py-2.5 px-4 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white text-xs font-medium border border-white/10 transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Quick Preview</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>

                <span className="text-xs text-slate-400 hidden sm:inline">
                  Demonstrative architectural reference
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Blueprints */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondary.map((proj) => (
            <article
              key={proj.id}
              className="rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/25 transition-colors flex flex-col justify-between group overflow-hidden"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-white/10">
                <img
                  src={proj.image}
                  alt={`${proj.title} concept blueprint`}
                  width={1200}
                  height={670}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-95 transition-opacity"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#FF7A00]">{proj.number} · {proj.domain}</span>
                  </div>
                  <div className="text-[11px] text-slate-400">{proj.statusLabel}</div>

                  <h3 className="text-lg font-bold text-white tracking-tight font-heading leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {proj.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <a
                    href={`/project/${proj.id}`}
                    onClick={(e) => handleNav(e, 'project-detail', proj.id)}
                    className="font-semibold text-white hover:text-[#FF7A00] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Explore Concept</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FF7A00]" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProject && onSelectProject(proj)}
                    className="text-slate-300 hover:text-white font-medium transition-colors inline-flex items-center gap-1"
                  >
                    <span>Preview</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
