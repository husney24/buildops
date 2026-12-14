import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { serviceCategories, servicesData } from '../data/siteData';

export default function ServicesPage({
  initialCategory = 'all',
  onNavigate,
  onNavigateService,
  onOpenContact,
  onOpenContactWithScope,
}) {
  const [activeFilter, setActiveFilter] = useState(initialCategory || 'all');

  useEffect(() => {
    setActiveFilter(initialCategory || 'all');
  }, [initialCategory]);

  const categoriesToShow =
    activeFilter === 'all'
      ? serviceCategories
      : serviceCategories.filter((c) => c.id === activeFilter);

  const handleCategoryClick = (e, catId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setActiveFilter(catId);
    if (onNavigate) onNavigate('services', catId);
  };

  const handleServiceLink = (e, srvId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigateService) onNavigateService(srvId);
  };

  const handleInquireService = (service) => {
    if (onOpenContactWithScope) {
      onOpenContactWithScope({
        projectType: service.title,
        selectedCapabilities: [service.title],
        engagementMode:
          service.category === 'ongoing-management'
            ? 'Complete Ongoing Digital Management'
            : 'Single Service or Focused Project',
      });
    } else if (onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b border-white/10 pb-8 mb-12">
          <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-2">
            Services Architecture (A–G)
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Clear Services Built Around Real Business Needs
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Hire BuildOpsTech for a single service, a multi-service project, or Ongoing Digital Management covering your software, marketing, infrastructure, and support together.
          </p>

          {/* Accessible Category Navigation */}
          <div className="flex flex-wrap items-center gap-5 mt-8 pt-4 border-t border-white/5 text-xs sm:text-sm">
            <a
              href="/services"
              onClick={(e) => handleCategoryClick(e, 'all')}
              className={`pb-2 border-b-2 transition-colors font-medium ${
                activeFilter === 'all'
                  ? 'border-[#FF5E2B] text-white font-semibold'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              All Categories (A–G)
            </a>
            {serviceCategories.map((cat) => (
              <a
                key={cat.id}
                href={`/services/${cat.id}`}
                onClick={(e) => handleCategoryClick(e, cat.id)}
                className={`pb-2 border-b-2 transition-colors font-medium ${
                  activeFilter === cat.id
                    ? 'border-[#FF5E2B] text-white font-semibold'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                {cat.code}. {cat.shortName}
              </a>
            ))}
          </div>
        </div>

        {/* Organized Service Categories */}
        <div className="space-y-16 mb-16">
          {categoriesToShow.map((cat) => {
            const catServices = servicesData.filter((s) => s.category === cat.id);
            return (
              <section key={cat.id} aria-labelledby={`cat-heading-${cat.id}`} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
                      Category {cat.code} {cat.prominent ? '· Dedicated Partnership' : ''}
                    </span>
                    <h2 id={`cat-heading-${cat.id}`} className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mt-0.5">
                      {cat.name}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 max-w-md font-normal">
                    {cat.description}
                  </p>
                </div>

                {/* All Sub-Capabilities Listed Plainly */}
                <div className="p-4 rounded-[6px] bg-[#0A0D15] border border-white/10 text-xs text-slate-300">
                  <span className="text-slate-400 font-semibold mr-2">Scope covered:</span>
                  {cat.capabilities.join(' · ')}
                </div>

                <div className={`grid grid-cols-1 ${catServices.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'} gap-6`}>
                  {catServices.map((service) => (
                    <article
                      key={service.id}
                      className="rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/25 transition-colors flex flex-col justify-between group overflow-hidden"
                    >
                      <div className="relative aspect-[16/7] w-full overflow-hidden bg-slate-900 border-b border-white/10">
                        <img
                          src={service.image}
                          alt={`${service.title} visual overview`}
                          width={1200}
                          height={670}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D15] via-black/30 to-transparent" />
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                        <div>
                          <div className="text-[11px] font-semibold text-slate-400 mb-1.5">
                            Service {service.number} · {service.categoryLabel}
                          </div>
                          <h3 className="text-lg sm:text-xl font-bold text-white font-heading tracking-tight mb-2">
                            <a
                              href={`/service/${service.id}`}
                              onClick={(e) => handleServiceLink(e, service.id)}
                              className="hover:text-[#FF7A00] transition-colors"
                            >
                              {service.title}
                            </a>
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 font-normal">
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

                        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <a
                            href={`/service/${service.id}`}
                            onClick={(e) => handleServiceLink(e, service.id)}
                            className="py-2.5 px-4 rounded-[5px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-semibold transition-colors inline-flex items-center gap-1.5"
                          >
                            <span>View Service Details</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#FF7A00]" />
                          </a>

                          <button
                            type="button"
                            onClick={() => handleInquireService(service)}
                            className="py-2.5 px-4 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold transition-colors inline-flex items-center gap-1.5"
                          >
                            <span>Request Consultation</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
              Flexible Partnerships
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-heading">
              Want BuildOpsTech to Handle Multiple Services or Manage Everything Ongoing?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
              We tailor every engagement around your business needs following an initial consultation—whether you start with one critical build or hand over continuous digital operations.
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
            <span>Request a Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
