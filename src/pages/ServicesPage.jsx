import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { serviceCategories, servicesData } from '../data/siteData';

export default function ServicesPage({ initialCategory = 'all', onNavigateService, onOpenContact, onOpenContactWithScope }) {
  const [activeFilter, setActiveFilter] = useState(initialCategory || 'all');

  useEffect(() => {
    setActiveFilter(initialCategory || 'all');
  }, [initialCategory]);

  const categoriesToShow = activeFilter === 'all'
    ? serviceCategories
    : serviceCategories.filter(c => c.id === activeFilter);

  const handleInquireService = (service) => {
    if (onOpenContactWithScope) {
      onOpenContactWithScope({
        projectType: service.title,
        selectedCapabilities: [service.title],
      });
    } else if (onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Hero */}
        <div className="border-b border-white/10 pb-8 mb-12">
          <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-2">
            Services Directory
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Clear Services Built Around Real Business Needs
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Whether you need one critical platform built or a long-term partner managing technology, marketing, operations, hosting, and security together—every capability is laid out plainly below.
          </p>

          {/* Clean Minimal Category Links (Underline Style, No Heavy Pill Tabs) */}
          <div className="flex flex-wrap items-center gap-6 mt-8 pt-4 border-t border-white/5 text-xs sm:text-sm">
            <button
              onClick={() => setActiveFilter('all')}
              className={`pb-2 border-b-2 transition-colors font-medium ${
                activeFilter === 'all'
                  ? 'border-[#FF5E2B] text-white font-semibold'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              All Categories
            </button>
            {serviceCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`pb-2 border-b-2 transition-colors font-medium ${
                  activeFilter === cat.id
                    ? 'border-[#FF5E2B] text-white font-semibold'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Services Organized Cleanly by Category */}
        <div className="space-y-20 mb-16">
          {categoriesToShow.map((cat) => {
            const catServices = servicesData.filter(s => s.category === cat.id);
            return (
              <section key={cat.id} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: cat.accent }}>
                      {cat.shortName}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mt-0.5">
                      {cat.name}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 max-w-md font-normal">
                    {cat.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {catServices.map((service) => (
                    <div
                      key={service.id}
                      className="rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/25 transition-colors flex flex-col justify-between group overflow-hidden"
                    >
                      {/* Clean Image Header (No corner badge overlays) */}
                      <div className="relative h-44 w-full overflow-hidden bg-slate-900 border-b border-white/10">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D15] via-black/30 to-transparent"></div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                        <div>
                          <div className="text-[11px] font-semibold text-slate-500 mb-1.5">
                            Service {service.number}
                          </div>
                          <h3 className="text-lg font-bold text-white font-heading tracking-tight mb-2 group-hover:text-[#FF7A00] transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-xs text-slate-300 leading-relaxed mb-4 font-normal">
                            {service.shortDesc}
                          </p>

                          <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs text-slate-300">
                            {service.deliverables.slice(0, 3).map((item, i) => (
                              <div key={i} className="flex items-start gap-2">
                                <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0 mt-0.5" />
                                <span className="leading-snug">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                          <button
                            onClick={() => onNavigateService(service.id)}
                            className="py-2.5 px-3.5 rounded-[5px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-semibold transition-colors flex items-center gap-1.5"
                          >
                            <span>Read Details</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#FF7A00]" />
                          </button>

                          <button
                            onClick={() => handleInquireService(service)}
                            className="py-2.5 px-3.5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold transition-colors flex items-center gap-1.5"
                          >
                            <span>Consult</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Clean Consultation Banner */}
        <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
              Custom Partnerships
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-heading">
              Want Multiple Services Combined Under One Monthly or Project Plan?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
              Most partners combine software, automation, marketing, hosting, and ongoing support together—scoped specifically around their goals after a consultation.
            </p>
          </div>
          <button
            onClick={onOpenContact}
            className="px-6 py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide shrink-0 transition-colors flex items-center gap-2"
          >
            <span>Book Discovery Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
