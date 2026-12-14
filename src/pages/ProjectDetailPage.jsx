import React from 'react';
import { ArrowLeft, ArrowUpRight, ShieldCheck, Quote, Terminal } from 'lucide-react';
import { projectsData } from '../data/siteData';

export default function ProjectDetailPage({ projectId, onBack, onOpenContact }) {
  const project = projectsData.find(p => p.id === projectId) || projectsData[0];

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Breadcrumbs */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8 text-xs">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-300 hover:text-[#FF7A00] transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Case Studies</span>
          </button>
          <div className="text-slate-400 font-medium hidden sm:block">
            Production Case Analysis • {project.id}
          </div>
        </div>

        {/* Hero Visual Banner - 6px radius, zero shadow */}
        <div className="relative rounded-[6px] border border-white/10 bg-[#0B0E16] mb-10 overflow-hidden">
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900 border-b border-white/10">
            <img 
              src={project.heroImage || project.image} 
              alt={project.title} 
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E16] via-[#0B0E16]/60 to-transparent"></div>

            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 space-y-2">
              <div className="flex items-center gap-2.5 text-xs">
                <span className="text-orange-300 font-semibold">{project.domain}</span>
                <span className="text-white/30">•</span>
                <span className="text-emerald-400 font-semibold">Client: {project.client}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white font-heading tracking-tight max-w-4xl">
                {project.title}
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl font-normal">
                {project.summary}
              </p>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 bg-white/[0.02] text-xs p-4 sm:p-5 gap-4">
            {project.metrics.map((m, idx) => (
              <div key={idx}>
                <div className="text-slate-400 text-[10px] uppercase font-semibold">{m.label}</div>
                <div className="text-xl font-bold text-white mt-0.5 font-heading">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deep Dive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Main Case Content */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* The Challenge */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                The Bottleneck & Challenge
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Why Legacy Infrastructure Failed
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                {project.challenge}
              </p>
            </div>

            {/* The Solution */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                The BuildOps Architecture
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Engineered For Deterministic Reliability
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                {project.solution}
              </p>
            </div>

            {/* Verifiable Impact */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Verifiable Production Results
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Business & Operational Outcome
              </h2>
              <div className="p-4 rounded-[5px] bg-[#FF5E2B]/5 border border-[#FF5E2B]/25 text-xs text-white leading-relaxed font-medium">
                {project.impact}
              </div>
            </div>

            {/* Deployed Tech Stack */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Deployed Repositories & Infrastructure
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                {project.tech.map(t => (
                  <span key={t} className="px-3 py-1.5 rounded-[4px] bg-white/[0.04] border border-white/10 text-white font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Testimonial Quote - 6px radius */}
            {project.testimonial && (
              <div className="p-6 rounded-[6px] bg-[#0A0D15] border border-white/15 relative">
                <Quote className="w-6 h-6 text-[#FF5E2B]/40 mb-3" />
                <p className="text-xs sm:text-sm text-slate-200 italic mb-4 leading-relaxed">
                  "{project.testimonial.quote}"
                </p>
                <div className="text-xs">
                  <div className="text-white font-bold font-heading">{project.testimonial.author}</div>
                  <div className="text-slate-400 font-medium">{project.testimonial.role}</div>
                </div>
              </div>
            )}

          </div>

          {/* Right Sticky Card - 6px radius, zero shadow */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-[6px] bg-[#0A0D15] border border-white/15 p-6 space-y-5">
              <div className="text-xs font-bold text-[#FF7A00] border-b border-white/10 pb-3 uppercase tracking-wider">
                Similar Architecture Proposal
              </div>

              <div>
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Case Subject</div>
                <div className="text-lg font-bold text-white font-heading mt-0.5">{project.title}</div>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Production Code Sealed by NDA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#FF7A00]" />
                  <span>Detailed Architecture Walkthrough</span>
                </div>
              </div>

              <button
                onClick={onOpenContact}
                className="w-full py-3.5 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold text-xs uppercase tracking-wider transition-opacity flex items-center justify-center gap-1.5"
              >
                <span>Build A Similar Solution</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
