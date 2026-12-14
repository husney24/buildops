import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { serviceCategories, servicesData } from '../data/siteData';

export default function ServicesSection({ onOpenContact, onNavigateService, onNavigate }) {
  const handleCategoryLink = (e, catId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigate) onNavigate('services', catId);
  };

  const handleServiceLink = (e, srvId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigateService) onNavigateService(srvId);
  };

  return (
    <section id="services" className="py-20 md:py-24 bg-[#07080B] border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-white/10 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider">
              Services Overview
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
              Seven Clear Service Disciplines
            </h2>
          </div>

          <div className="space-y-3 max-w-md">
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Hire BuildOpsTech for a single service, a multi-discipline project, or continuous Ongoing Digital Management.
            </p>
            <a
              href="/services"
              onClick={(e) => handleCategoryLink(e, 'all')}
              className="text-xs font-semibold text-[#FF7A00] hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>Explore Full Services Directory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Categories A-F 2-Column Structured Directory + G Full-Width Highlight */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {serviceCategories.map((cat) => {
            const items = servicesData.filter((s) => s.category === cat.id);
            const isProminent = Boolean(cat.prominent);

            return (
              <div
                key={cat.id}
                className={`rounded-[8px] border transition-colors overflow-hidden flex flex-col justify-between ${
                  isProminent
                    ? 'lg:col-span-2 bg-[#0D111C] border-[#FF5E2B]/40'
                    : 'bg-[#0A0D15] border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="p-6 sm:p-7 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                        Category {cat.code} {isProminent ? '· Featured Partnership' : ''}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                        {cat.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-2xl">
                        {cat.description}
                      </p>
                    </div>

                    <a
                      href={`/services/${cat.id}`}
                      onClick={(e) => handleCategoryLink(e, cat.id)}
                      className="text-xs font-semibold text-white hover:text-[#FF7A00] transition-colors inline-flex items-center gap-1.5 shrink-0"
                    >
                      <span>View {cat.shortName}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7A00]" />
                    </a>
                  </div>

                  {/* Clean Services Links + Sub-Capabilities */}
                  <div className={`divide-y divide-white/[0.06] ${isProminent ? 'grid grid-cols-1 lg:grid-cols-2 lg:divide-y-0 lg:divide-x' : ''}`}>
                    {items.map((service) => (
                      <a
                        key={service.id}
                        href={`/service/${service.id}`}
                        onClick={(e) => handleServiceLink(e, service.id)}
                        className="w-full px-6 sm:px-7 py-4 text-left hover:bg-white/[0.03] transition-colors flex items-start justify-between gap-4 group block"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="text-sm font-bold text-white group-hover:text-[#FF7A00] transition-colors font-heading">
                            {service.title}
                          </div>
                          <div className="text-xs text-slate-400 leading-relaxed">
                            {service.subServices.join(' · ')}
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#FF5E2B] transition-colors shrink-0 mt-1" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Direct CTA Strip */}
        <div className="rounded-[8px] bg-[#0A0D15] border border-white/10 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-white font-heading">
              Need help deciding between a single service or ongoing management?
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Tell us what you are trying to solve and we will recommend a clear, practical path during an initial consultation.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              if (onOpenContact) onOpenContact();
            }}
            className="px-5 py-2.5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs whitespace-nowrap transition-colors inline-flex items-center justify-center gap-1.5 shrink-0"
          >
            <span>Request a Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
