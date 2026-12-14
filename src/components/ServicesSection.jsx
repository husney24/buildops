import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { serviceCategories, servicesData } from '../data/siteData';

export default function ServicesSection({ onOpenContact, onNavigateService, onNavigate }) {
  const categorySummaries = {
    build: 'Everything needed to design, launch, and host reliable digital products and platforms.',
    growth: 'Clear positioning, search visibility, and campaigns that bring consistent customer enquiries.',
    operations: 'Smart automation, organized CRM operations, and clear guidance to run and scale smoothly.',
    care: 'Proactive upkeep, security hardening, and direct team support long after systems go live.'
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#07080B] border-t border-white/5 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Calm Editorial Header */}
        <div className="border-b border-white/10 pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-slate-400">
              Services &amp; Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
              Everything Your Business Needs in Four Clear Pillars
            </h2>
          </div>

          <div className="space-y-3 max-w-sm">
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Simple, structured, and easy to explore. Select any service below to view its dedicated details page.
            </p>
            <button
              onClick={() => onNavigate && onNavigate('services', 'all')}
              className="text-xs font-semibold text-[#FF7A00] hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>Browse Full Services Directory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Clean 2x2 Category Chapters Grid (Zero Icon Boxes, Zero Badges) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {serviceCategories.map((cat, idx) => {
            const items = servicesData.filter(s => s.category === cat.id);
            const num = `0${idx + 1}`;

            return (
              <div
                key={cat.id}
                className="rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/20 transition-colors overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="p-6 sm:p-7 border-b border-white/10 space-y-2">
                    <div className="text-xs font-semibold text-[#FF7A00]">
                      {num} · {cat.shortName}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                      {cat.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                      {categorySummaries[cat.id]}
                    </p>
                  </div>

                  {/* Clean Services List */}
                  <div className="divide-y divide-white/[0.06]">
                    {items.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => onNavigateService && onNavigateService(service.id)}
                        className="w-full px-6 sm:px-7 py-4 text-left hover:bg-white/[0.03] transition-colors flex items-center justify-between gap-4 group"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-white group-hover:text-[#FF7A00] transition-colors font-heading">
                            {service.title}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5 leading-relaxed line-clamp-1">
                            {service.tagline}
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#FF5E2B] transition-colors shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-3.5 bg-white/[0.015] border-t border-white/10 flex items-center justify-between text-xs">
                  <button
                    onClick={() => onNavigate && onNavigate('services', cat.id)}
                    className="text-slate-300 hover:text-white font-medium transition-colors flex items-center gap-1.5"
                  >
                    <span>View {cat.shortName}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FF7A00]" />
                  </button>
                  <span className="text-slate-500">Scoped via consultation</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Consultation Strip */}
        <div className="rounded-[8px] bg-[#0A0D15] border border-white/10 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-white font-heading">
              Not sure where to begin?
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Share your business goals and we will recommend a clear starting plan during an initial consultation.
            </p>
          </div>
          <button
            onClick={onOpenContact}
            className="px-5 py-2.5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs whitespace-nowrap transition-colors flex items-center justify-center gap-1.5 shrink-0"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
