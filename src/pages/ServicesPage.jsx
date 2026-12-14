import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { servicesData } from '../data/siteData';

export default function ServicesPage({ onNavigateService, onOpenContact }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? servicesData
    : servicesData.filter(s => s.category === activeFilter);

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero Header - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Our Core Services
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            We architect and build mission-critical digital systems for venture-backed startups and modern enterprises. Every discipline is executed by dedicated senior engineering squads with zero outsourcing.
          </p>

          {/* Filter Bar - 5px radius, zero shadow */}
          <div className="flex flex-wrap items-center gap-2 mt-6 pt-5 border-t border-white/5 text-xs font-medium">
            <span className="text-slate-400 mr-2 font-medium">Category:</span>
            {[
              { id: 'all', label: 'All Disciplines' },
              { id: 'ai', label: 'Autonomous AI' },
              { id: 'cloud', label: 'Cloud & DevOps' },
              { id: 'web', label: 'Web Platforms' },
              { id: 'mobile', label: 'Mobile Engineering' },
              { id: 'saas', label: 'SaaS Engines' },
              { id: 'data', label: 'Data Streaming' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-[5px] transition-colors ${
                  activeFilter === f.id
                    ? 'bg-[#FF5E2B] text-white font-semibold'
                    : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Full Grid - 6px radius, zero shadow */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {filtered.map((service) => (
            <div
              key={service.id}
              className="rounded-[6px] bg-[#0A0D14] border border-white/10 hover:border-white/20 transition-colors flex flex-col justify-between group overflow-hidden"
            >
              {/* Image Header */}
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900 border-b border-white/10">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-black/40 to-transparent"></div>

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs z-10">
                  <span className="text-white bg-black/80 px-2.5 py-0.5 rounded-[3px] border border-white/10 text-[11px] font-bold">
                    Discipline // {service.number}
                  </span>
                  <span className="text-orange-300 bg-black/80 px-2.5 py-0.5 rounded-[3px] border border-[#FF5E2B]/20 text-[11px] font-medium">
                    Sprint: {service.sprintTimeline}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white font-heading tracking-tight mb-1.5 group-hover:text-[#FF7A00] transition-colors">
                    {service.title}
                  </h2>

                  <div className="text-xs text-slate-400 mb-3 font-medium">
                    {service.tagline}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4 font-normal">
                    {service.overview}
                  </p>

                  {/* Core Deliverables Checklist */}
                  <div className="space-y-2 mb-4 text-xs text-slate-300">
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1">
                      Key Deliverables
                    </div>
                    {service.deliverables.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1 text-xs text-slate-300 mb-2">
                    {service.techStack.map(t => (
                      <span key={t} className="px-2 py-0.5 rounded-[3px] bg-white/[0.04] border border-white/5 text-[11px] font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions & Starting Price - 5px radius */}
                <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-semibold block">Delivery Sprint</span>
                    <span className="text-sm font-bold text-white">{service.sprintTimeline}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onNavigateService(service.id)}
                      className="px-3.5 py-2 rounded-[5px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <span>Deep Dive</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#FF7A00]" />
                    </button>

                    <button
                      onClick={onOpenContact}
                      className="px-4 py-2 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold transition-opacity flex items-center gap-1.5"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner - 6px radius, zero shadow */}
        <div className="relative rounded-[6px] bg-[#0A0D14] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
          {/* Subtle modern ambient spotlight */}
          <div className="absolute top-0 right-0 w-[400px] h-[150px] bg-[radial-gradient(ellipse_at_top_right,rgba(255,94,43,0.08),transparent_70%)] pointer-events-none"></div>

          <div className="relative z-10 space-y-1">
            <div className="text-white font-bold text-lg font-heading">
              Need a Custom Cross-Discipline Engineering Pod?
            </div>
            <div className="text-slate-300 text-xs sm:text-sm font-normal">
              We frequently assemble hybrid squads spanning AI, Cloud, and Frontend for complex enterprise initiatives.
            </div>
          </div>
          <button
            onClick={onOpenContact}
            className="relative z-10 px-6 py-3 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold text-xs uppercase tracking-wider shrink-0 transition-opacity flex items-center gap-2"
          >
            <span>Schedule Discovery Call</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
