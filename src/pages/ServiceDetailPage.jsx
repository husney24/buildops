import React from 'react';
import { ArrowLeft, ArrowUpRight, ArrowRight, Check, MessageSquare, Layers, ShieldCheck } from 'lucide-react';
import { servicesData, legacyServiceSlugMap } from '../data/siteData';

export default function ServiceDetailPage({
  serviceId,
  onBack,
  onOpenContact,
  onOpenContactWithScope,
  onNavigateService,
}) {
  const resolvedId = legacyServiceSlugMap[serviceId] || serviceId;
  const service = servicesData.find((s) => s.id === resolvedId) || servicesData[0];

  const relatedServices = servicesData.filter(
    (s) => s.id !== service.id && (s.category === service.category || s.category === 'ongoing-management')
  ).slice(0, 3);

  const handleBackLink = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onBack) onBack();
  };

  const handleRelatedLink = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigateService) onNavigateService(id);
  };

  const handleInitiate = () => {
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
        {/* Crawl-Friendly Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center justify-between border-b border-white/10 pb-4 mb-8 text-xs">
          <a
            href="/services"
            onClick={handleBackLink}
            className="flex items-center gap-2 text-slate-300 hover:text-[#FF7A00] transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </a>
          <div className="text-slate-400 font-medium hidden sm:block">
            {service.categoryLabel}
          </div>
        </nav>

        {/* Clean Visual Banner */}
        <div className="relative rounded-[8px] border border-white/10 bg-[#0B0E16] mb-12 overflow-hidden">
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
            <img
              src={service.image}
              alt={`${service.title} — ${service.categoryLabel}`}
              width={1200}
              height={670}
              decoding="async"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E16] via-[#0B0E16]/65 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 space-y-2">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                {service.categoryLabel}
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white font-heading tracking-tight max-w-4xl">
                {service.title}
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl font-normal leading-relaxed">
                {service.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          <div className="lg:col-span-8 space-y-10">
            {/* Description & Ideal Client */}
            <section className="space-y-4">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Overview
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                What BuildOpsTech Delivers
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed font-normal">
                {service.overview}
              </p>
              {service.idealFor && (
                <div className="p-4 rounded-[6px] bg-[#0A0D15] border-l-2 border-[#FF5E2B] text-xs sm:text-sm text-slate-300">
                  <strong className="text-white block mb-0.5">Ideal Client Fit:</strong>
                  {service.idealFor}
                </div>
              )}
            </section>

            {/* Sub-Capabilities Covered */}
            {service.subServices && service.subServices.length > 0 && (
              <section className="space-y-4 pt-8 border-t border-white/10">
                <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                  Capabilities Covered
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                  Specific Areas Included
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.subServices.map((sub) => (
                    <div key={sub} className="p-3.5 rounded-[6px] bg-[#0A0D15] border border-white/10 flex items-center gap-2.5 text-xs font-medium text-slate-200">
                      <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Business Benefits */}
            {service.benefits && service.benefits.length > 0 && (
              <section className="space-y-4 pt-8 border-t border-white/10">
                <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                  Commercial Value
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                  Key Benefits For Your Business
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="p-4 rounded-[6px] bg-[#0A0D15] border border-white/10 text-xs text-slate-300 leading-relaxed">
                      <span className="text-[#FF7A00] font-bold block mb-1">0{idx + 1}</span>
                      {benefit}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Deliverables */}
            <section className="space-y-4 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Concrete Outputs
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Core Deliverables
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.deliverables.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-[6px] bg-[#0A0D15] border border-white/10 flex items-start gap-3 text-xs text-slate-200">
                    <Check className="w-4 h-4 text-[#FF5E2B] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Implementation Standards */}
            <section className="space-y-4 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Technical Foundations
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                How We Deliver It Cleanly
              </h2>
              <div className="rounded-[6px] bg-[#0A0D15] border border-white/10 divide-y divide-white/5 text-xs">
                {Object.entries(service.architecture).map(([key, value]) => (
                  <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3.5 gap-1">
                    <span className="text-slate-400 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-white font-semibold">{value}</span>
                  </div>
                ))}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3.5 gap-1">
                  <span className="text-slate-400 font-medium">Primary Tools &amp; Focus</span>
                  <span className="text-slate-200 font-medium">{service.techStack.join(' · ')}</span>
                </div>
              </div>
            </section>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <section className="space-y-4 pt-8 border-t border-white/10">
                <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                  Related Services
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedServices.map((rel) => (
                    <a
                      key={rel.id}
                      href={`/service/${rel.id}`}
                      onClick={(e) => handleRelatedLink(e, rel.id)}
                      className="p-4 rounded-[6px] bg-[#0A0D15] border border-white/10 hover:border-[#FF5E2B]/50 text-left transition-colors group block"
                    >
                      <div className="flex items-center justify-between mb-1.5 gap-2">
                        <span className="text-sm font-bold text-white group-hover:text-[#FF7A00] transition-colors font-heading">
                          {rel.title}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#FF5E2B] shrink-0" />
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{rel.tagline}</p>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-[8px] bg-[#0A0D15] border border-white/15 p-6 space-y-5">
              <div className="text-xs font-bold text-[#FF7A00] border-b border-white/10 pb-3 uppercase tracking-wider">
                Discuss This Service
              </div>

              <div>
                <div className="text-[11px] text-slate-400 font-medium">Selected Service</div>
                <div className="text-lg font-bold text-white font-heading mt-0.5">{service.title}</div>
              </div>

              <div className="p-4 rounded-[6px] bg-white/[0.02] border border-white/10 space-y-1">
                <span className="text-white font-bold text-sm block">Tailored Quote After Consultation</span>
                <span className="text-xs text-slate-400 block leading-relaxed">
                  Engage BuildOpsTech for this standalone service, combine it across categories, or fold it into Ongoing Digital Management.
                </span>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#FF7A00] shrink-0" />
                  <span>Direct Needs Consultation</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Combine With Other Services Anytime</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Ownership &amp; Optional Ongoing Care</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleInitiate}
                className="w-full py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Request Consultation for This Service</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
