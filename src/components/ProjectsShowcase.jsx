import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { projectsData } from '../data/siteData';

export default function ProjectsShowcase({ onSelectProject, onNavigateProject, onNavigate }) {
  const [featured, ...secondary] = projectsData;

  return (
    <section id="deployments" className="py-20 md:py-28 bg-[#07080B] border-t border-white/5 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Calm Editorial Header */}
        <div className="border-b border-white/10 pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-slate-400">
              Solution Blueprints
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
              How Our Systems Come Together
            </h2>
          </div>

          <div className="space-y-3 max-w-sm">
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Clear examples of how software, automation, growth marketing, and ongoing support unite inside real business operations.
            </p>
            {onNavigate && (
              <button
                onClick={() => onNavigate('projects')}
                className="text-xs font-semibold text-[#FF7A00] hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <span>View All Blueprints</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Featured Blueprint 01 */}
        <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 hover:border-white/25 transition-colors overflow-hidden mb-8 group">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px] bg-[#080B12] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover opacity-75 group-hover:opacity-90 transition-opacity"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-[#0B0E17]/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#0B0E17]/20 lg:to-[#0B0E17]/90"></div>
            </div>

            <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="text-xs font-semibold text-[#FF7A00]">
                  Blueprint {featured.number} · {featured.domain}
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white font-heading tracking-tight leading-snug group-hover:text-[#FF7A00] transition-colors">
                  {featured.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl">
                  {featured.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-white/10 text-xs">
                  <div className="space-y-1.5">
                    <div className="font-semibold text-slate-400">Bottleneck Addressed</div>
                    <p className="text-slate-300 leading-relaxed font-normal">{featured.challenge}</p>
                  </div>
                  <div className="space-y-1.5 border-l-0 sm:border-l border-white/10 sm:pl-5">
                    <div className="font-semibold text-emerald-400">Operational Outcome</div>
                    <p className="text-slate-200 leading-relaxed font-normal">{featured.impact}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onNavigateProject && onNavigateProject(featured.id)}
                    className="py-2.5 px-5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <span>Explore Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onSelectProject && onSelectProject(featured)}
                    className="py-2.5 px-4 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white text-xs font-medium border border-white/10 transition-colors flex items-center gap-1.5"
                  >
                    <span>Quick Preview</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>

                <span className="text-xs text-slate-500 hidden sm:inline">
                  Scoped to your operations
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 3-Column Secondary Blueprints */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondary.map((proj) => (
            <div
              key={proj.id}
              className="rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/25 transition-colors flex flex-col justify-between group overflow-hidden"
            >
              <div className="relative h-40 w-full overflow-hidden bg-slate-900 border-b border-white/10">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D15] via-[#0A0D15]/35 to-transparent"></div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#FF7A00]">
                    Blueprint {proj.number} · {proj.domain}
                  </div>

                  <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-[#FF7A00] transition-colors font-heading leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {proj.summary}
                  </p>

                  <div className="pt-3 border-t border-white/[0.07] text-xs text-slate-400 leading-relaxed font-normal">
                    <span className="text-emerald-400 font-medium">Outcome: </span>
                    {proj.impact}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <button
                    onClick={() => onNavigateProject && onNavigateProject(proj.id)}
                    className="font-semibold text-white hover:text-[#FF7A00] transition-colors flex items-center gap-1.5"
                  >
                    <span>Explore Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FF7A00]" />
                  </button>

                  <button
                    onClick={() => onSelectProject && onSelectProject(proj)}
                    className="text-slate-400 hover:text-white font-medium transition-colors flex items-center gap-1"
                  >
                    <span>Preview</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
