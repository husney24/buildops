import React from 'react';
import { ArrowLeft, ArrowUpRight, ShieldCheck, Terminal } from 'lucide-react';
import { projectsData } from '../data/siteData';

export default function ProjectDetailPage({ projectId, onBack, onOpenContact, onOpenContactWithScope }) {
  const project = projectsData.find(p => p.id === projectId) || projectsData[0];

  const handleRequestSimilar = () => {
    if (onOpenContactWithScope) {
      onOpenContactWithScope({ projectType: project.title });
    } else if (onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8 text-xs">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-300 hover:text-[#FF7A00] transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Solution Blueprints</span>
          </button>
          <div className="text-slate-400 font-medium hidden sm:block">
            {project.domain}
          </div>
        </div>

        {/* Clean Hero Visual Banner (No metric badge strip clutter) */}
        <div className="relative rounded-[8px] border border-white/10 bg-[#0B0E16] mb-12 overflow-hidden">
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
            <img
              src={project.heroImage || project.image}
              alt={project.title}
              className="w-full h-full object-cover opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E16] via-[#0B0E16]/60 to-transparent"></div>

            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 space-y-2">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Blueprint {project.number} · {project.domain}
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white font-heading tracking-tight max-w-4xl">
                {project.title}
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl font-normal leading-relaxed">
                {project.summary}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <div className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                The Challenge
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                What Holds Businesses Back
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed font-normal">
                {project.challenge}
              </p>
            </div>

            <div className="space-y-3 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                The BuildOps Approach
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Unified Architecture &amp; Management
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed font-normal">
                {project.solution}
              </p>
            </div>

            <div className="space-y-3 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Long-Term Impact
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                What Changes Day-To-Day
              </h2>
              <div className="p-5 rounded-[6px] bg-[#0A0D15] border-l-2 border-[#FF5E2B] text-sm text-white leading-relaxed font-normal">
                {project.impact}
              </div>
            </div>

            <div className="space-y-3 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Key Building Blocks
              </div>
              <div className="rounded-[6px] bg-[#0A0D15] border border-white/10 divide-y divide-white/5 text-xs">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="flex items-center justify-between px-5 py-3">
                    <span className="text-slate-400">{m.label}</span>
                    <span className="text-white font-semibold">{m.value}</span>
                  </div>
                ))}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3 gap-1">
                  <span className="text-slate-400">Included Disciplines</span>
                  <span className="text-slate-200 font-medium">{project.tech.join(' · ')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-[8px] bg-[#0A0D15] border border-white/15 p-6 space-y-5">
              <div className="text-xs font-bold text-[#FF7A00] border-b border-white/10 pb-3 uppercase tracking-wider">
                Custom Consultation
              </div>

              <div>
                <div className="text-[11px] text-slate-400 font-medium">Reference Blueprint</div>
                <div className="text-lg font-bold text-white font-heading mt-0.5">{project.title}</div>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Ownership &amp; Zero Lock-In</span>
                </div>
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#FF7A00] shrink-0" />
                  <span>Custom Quote Tailored After Consultation</span>
                </div>
              </div>

              <button
                onClick={handleRequestSimilar}
                className="w-full py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Request Tailored Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
