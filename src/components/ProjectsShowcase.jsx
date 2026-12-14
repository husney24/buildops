import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { projectsData } from '../data/siteData';

export default function ProjectsShowcase({ onSelectProject, onNavigateProject }) {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="deployments" className="py-20 md:py-28 bg-[#07080B] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                Proven Deployments
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              Every system we engineer is backed by verifiable production benchmarks, zero-downtime reliability, and high enterprise throughput.
            </p>
          </div>

          {/* Filter Bar - 5px radius, zero shadow */}
          <div className="flex flex-wrap items-center gap-2 mt-6 pt-5 border-t border-white/5 text-xs font-medium">
            <span className="text-slate-400 mr-2 font-medium">Domain:</span>
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'fintech', label: 'FinTech' },
              { id: 'ai', label: 'Autonomous AI' },
              { id: 'cloud', label: 'Cloud Infrastructure' },
              { id: 'saas', label: 'Healthcare & SaaS' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-[5px] transition-colors ${
                  filter === f.id
                    ? 'bg-[#FF5E2B] text-white font-semibold'
                    : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Deployments Grid - 6px radius, zero shadow */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((proj) => (
            <div
              key={proj.id}
              className="rounded-[6px] bg-[#0A0D14] border border-white/10 hover:border-white/20 transition-colors flex flex-col justify-between group overflow-hidden"
            >
              {/* Project Image Header */}
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900 border-b border-white/10">
                <img 
                  src={proj.image} 
                  alt={proj.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-black/40 to-transparent"></div>

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs z-10">
                  <span className="text-white bg-black/80 px-2.5 py-0.5 rounded-[3px] border border-white/10 text-[11px] font-bold">
                    Case 0{proj.number}
                  </span>
                  <span className="text-orange-300 bg-black/80 px-2.5 py-0.5 rounded-[3px] border border-[#FF5E2B]/20 text-[11px] font-medium">
                    {proj.domain}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <div className="text-xs font-semibold text-emerald-400 mb-1.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>Client: {proj.client}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-2 group-hover:text-[#FF7A00] transition-colors font-heading">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4 font-normal">
                    {proj.summary}
                  </p>

                  {/* Metrics Bar with 5px radius boxes */}
                  <div className="grid grid-cols-3 gap-2 p-3 rounded-[5px] bg-white/[0.02] border border-white/10 mb-4">
                    {proj.metrics.slice(0, 3).map((m, i) => (
                      <div key={i} className="text-center">
                        <div className="text-base sm:text-lg font-black text-white font-heading">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-medium mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1 text-xs text-slate-300 mb-1">
                    {proj.tech.slice(0, 5).map(t => (
                      <span key={t} className="px-2 py-0.5 rounded-[3px] bg-white/[0.04] border border-white/5 text-[11px] font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions - 5px radius, zero shadow, mobile responsive */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => {
                      if (onNavigateProject) onNavigateProject(proj.id);
                    }}
                    className="py-2.5 px-3 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] text-white text-xs font-semibold border border-white/15 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Full Case Study</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#FF7A00]" />
                  </button>

                  <button
                    onClick={() => onSelectProject(proj)}
                    className="py-2.5 px-3 rounded-[5px] bg-[#FF5E2B] hover:opacity-90 text-white text-xs font-semibold transition-opacity flex items-center justify-center gap-1.5"
                  >
                    <span>Quick Specs</span>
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
