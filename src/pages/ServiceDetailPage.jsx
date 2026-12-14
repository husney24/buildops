import React from 'react';
import { ArrowLeft, ArrowUpRight, Check, ShieldCheck, Terminal, Clock } from 'lucide-react';
import { servicesData } from '../data/siteData';

export default function ServiceDetailPage({ serviceId, onBack, onOpenContact }) {
  const service = servicesData.find(s => s.id === serviceId) || servicesData[0];

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Breadcrumb & Back Navigation */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8 text-xs">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-300 hover:text-[#FF7A00] transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Capabilities</span>
          </button>
          <div className="text-slate-400 font-medium hidden sm:block">
            Architecture Specification • {service.id}
          </div>
        </div>

        {/* Hero Visual Section - 6px radius, zero shadow, badge removed */}
        <div className="relative rounded-[6px] border border-white/10 bg-[#0B0E16] mb-10 overflow-hidden">
          {/* Hero Image */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900 border-b border-white/10">
            <img
              src={service.heroImage || service.image}
              alt={service.title}
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E16] via-[#0B0E16]/60 to-transparent"></div>

            {/* Overlaid Hero Content */}
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 space-y-2">
              <h1 className="text-2xl sm:text-4xl font-black text-white font-heading tracking-tight max-w-4xl">
                {service.title}
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl font-normal">
                {service.tagline}
              </p>
            </div>
          </div>

          {/* Key Quick Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 bg-white/[0.02] text-xs p-4 sm:p-5 gap-4">
            <div>
              <div className="text-slate-400 text-[10px] uppercase font-semibold">Typical Sprint</div>
              <div className="text-white font-bold text-xs mt-0.5">{service.sprintTimeline}</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase font-semibold">Delivery Model</div>
              <div className="text-[#FF7A00] font-bold text-xs mt-0.5">Dedicated Sprint Pod</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase font-semibold">Code Ownership</div>
              <div className="text-emerald-400 font-bold text-xs mt-0.5">100% IP Transfer</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px] uppercase font-semibold">Direct Access</div>
              <div className="text-white font-bold text-xs mt-0.5">Principal-Led Squad</div>
            </div>
          </div>
        </div>

        {/* Detailed Grid: Technical Analysis & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">

          {/* Left Column: Deep Overview & Technical Breakdown */}
          <div className="lg:col-span-8 space-y-10">
            {/* Overview */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Engineering Overview
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Architectural Philosophy & Execution
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                {service.overview}
              </p>
            </div>

            {/* Complete Deliverables Matrix */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Specification Artifacts
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                What We Deliver In Production
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {service.deliverables.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-[5px] bg-[#0A0D15] border border-white/10 flex items-start gap-2.5 text-xs text-slate-200">
                    <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Specifications */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                System Topology Specifications
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Benchmark Standards
              </h2>
              <div className="rounded-[6px] bg-[#0A0D15] border border-white/10 p-5 text-xs space-y-2.5">
                {Object.entries(service.architecture).map(([key, value]) => (
                  <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-white/5 gap-1">
                    <span className="text-slate-400 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                    <span className="text-white font-bold">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deployed Tech Stack */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Production Toolchain
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Primary Technology Stack
              </h2>
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                {service.techStack.map(tech => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-[4px] bg-white/[0.04] border border-white/10 text-white font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B]"></span>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Engagement Card - 6px radius, zero shadow */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-[6px] bg-[#0A0D15] border border-white/15 p-6 space-y-5">
              <div className="text-xs font-bold text-[#FF7A00] border-b border-white/10 pb-3 uppercase tracking-wider">
                Engagement Proposal
              </div>

              <div>
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Selected Capability</div>
                <div className="text-lg font-bold text-white font-heading mt-0.5">{service.title}</div>
              </div>

              <div className="p-3.5 rounded-[5px] bg-white/[0.02] border border-white/10 space-y-0.5">
                <span className="text-slate-400 text-[10px] uppercase font-semibold block">Estimated Sprint</span>
                <span className="text-white font-black text-lg font-heading">{service.sprintTimeline}</span>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Mutual NDA Sealed by Default</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FF7A00]" />
                  <span>24-Hour Review Turnaround</span>
                </div>
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-amber-400" />
                  <span>Direct Principal Architect Review</span>
                </div>
              </div>

              <button
                onClick={onOpenContact}
                className="w-full py-3.5 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold text-xs uppercase tracking-wider transition-opacity flex items-center justify-center gap-1.5"
              >
                <span>Initiate Sprint For This Discipline</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
