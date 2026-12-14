import React from 'react';
import { ArrowLeft, ArrowUpRight, ArrowRight, Check, MessageSquare, Layers, ShieldCheck } from 'lucide-react';
import { servicesData } from '../data/siteData';

const legacyIdMap = {
  'conversion-websites': 'web-apps',
  'booking-lead-systems': 'business-management',
  'ai-workflow-automation': 'ai-automation',
  'custom-web-saas': 'web-apps',
  'seo-growth-analytics': 'seo',
  'cloud-integrations': 'hosting',
  'ai-agents': 'ai-automation',
  'cloud-devops': 'hosting',
  'web-platforms': 'web-apps',
  'mobile-engineering': 'mobile-apps',
  'saas-multi-tenant': 'web-apps',
  'realtime-data': 'digital-marketing',
  'product-design-systems': 'branding',
  'api-microservices': 'security',
};

export default function ServiceDetailPage({ serviceId, onBack, onOpenContact, onOpenContactWithScope, onNavigateService }) {
  const resolvedId = legacyIdMap[serviceId] || serviceId;
  const service = servicesData.find(s => s.id === resolvedId) || servicesData[0];

  const relatedServices = servicesData.filter(s => s.category === service.category && s.id !== service.id);

  const handleInitiate = () => {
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

        {/* Simple Breadcrumb */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8 text-xs">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-300 hover:text-[#FF7A00] transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </button>
          <div className="text-slate-400 font-medium hidden sm:block">
            {service.categoryLabel}
          </div>
        </div>

        {/* Clean Hero Visual Banner (No metadata badge clutter) */}
        <div className="relative rounded-[8px] border border-white/10 bg-[#0B0E16] mb-12 overflow-hidden">
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
            <img
              src={service.heroImage || service.image}
              alt={service.title}
              className="w-full h-full object-cover opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E16] via-[#0B0E16]/60 to-transparent"></div>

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

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          <div className="lg:col-span-8 space-y-10">

            {/* Overview + Plain Clarity Box */}
            <div className="space-y-4">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Plain-English Overview
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                What We Do &amp; Why It Matters
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed font-normal">
                {service.overview}
              </p>
              {service.idealFor && (
                <div className="p-4 rounded-[6px] bg-[#0A0D15] border-l-2 border-[#FF5E2B] text-xs sm:text-sm text-slate-300">
                  <strong className="text-white block mb-0.5">Ideal Fit:</strong>
                  {service.idealFor}
                </div>
              )}
            </div>

            {/* Numbered Deliverables (Clean & Easy to Scan) */}
            <div className="space-y-4 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Included Scope
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                What We Build, Manage &amp; Deliver
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {service.deliverables.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-[6px] bg-[#0A0D15] border border-white/10 flex items-start gap-3 text-xs text-slate-200">
                    <Check className="w-4 h-4 text-[#FF5E2B] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Key-Value Delivery Standards */}
            <div className="space-y-4 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                How It Works
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Implementation Foundations
              </h2>
              <div className="rounded-[6px] bg-[#0A0D15] border border-white/10 divide-y divide-white/5 text-xs">
                {Object.entries(service.architecture).map(([key, value]) => (
                  <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3.5 gap-1">
                    <span className="text-slate-400 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-white font-semibold">{value}</span>
                  </div>
                ))}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3.5 gap-1">
                  <span className="text-slate-400 font-medium">Core Tools &amp; Focus</span>
                  <span className="text-slate-200 font-medium">{service.techStack.join(' · ')}</span>
                </div>
              </div>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div className="space-y-4 pt-8 border-t border-white/10">
                <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                  More In {service.categoryLabel}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedServices.map((rel) => (
                    <button
                      key={rel.id}
                      onClick={() => onNavigateService && onNavigateService(rel.id)}
                      className="p-4 rounded-[6px] bg-[#0A0D15] border border-white/10 hover:border-[#FF5E2B]/50 text-left transition-colors group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-bold text-white group-hover:text-[#FF7A00] transition-colors font-heading">
                          {rel.title}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#FF5E2B]" />
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{rel.tagline}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Consultation Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-[8px] bg-[#0A0D15] border border-white/15 p-6 space-y-5">
              <div className="text-xs font-bold text-[#FF7A00] border-b border-white/10 pb-3 uppercase tracking-wider">
                Discuss This Service
              </div>

              <div>
                <div className="text-[11px] text-slate-400 font-medium">Selected Service</div>
                <div className="text-lg font-bold text-white font-heading mt-0.5">{service.title}</div>
              </div>

              <div className="p-4 rounded-[6px] bg-white/[0.02] border border-white/10 space-y-1">
                <span className="text-white font-bold text-sm block">Custom Quote After Consultation</span>
                <span className="text-xs text-slate-400 block leading-relaxed">
                  Scoped around your business goals, existing systems, and whether you want standalone delivery or ongoing management.
                </span>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#FF7A00] shrink-0" />
                  <span>Direct Needs Consultation</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Combine Across Multiple Categories</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Ownership &amp; Ongoing Support</span>
                </div>
              </div>

              <button
                onClick={handleInitiate}
                className="w-full py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Request Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
