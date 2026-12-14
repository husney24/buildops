import React from 'react';
import { X, ArrowRight } from 'lucide-react';

export default function ProjectModal({ project, onClose, onEngage }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85">
      <div 
        className="bg-[#0B0E16] border border-white/20 rounded-[6px] w-full max-w-3xl max-h-[90vh] overflow-y-auto relative"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Top Header Bar */}
        <div className="bg-white/[0.02] border-b border-white/10 p-4 sm:p-5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2.5">
            <span className="text-[#FF7A00] font-bold">Case Study // 0{project.number}</span>
            <span className="text-white/20">|</span>
            <span className="text-slate-300 font-medium">{project.domain}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-[4px] border border-white/10 hover:border-white/30 text-slate-400 hover:text-white bg-white/5 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-7 space-y-5">
          <div>
            <div className="text-xs font-semibold text-emerald-400 mb-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Client: {project.client}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading tracking-tight">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2 font-normal">
              {project.summary}
            </p>
          </div>

          {/* Key Metrics Strip - 5px radius boxes */}
          <div className="grid grid-cols-3 gap-2.5 p-3 rounded-[5px] bg-white/[0.02] border border-white/10">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="text-center">
                <div className="text-lg sm:text-xl font-black text-white font-heading">
                  {m.value}
                </div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-medium mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Challenge & Architectural Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-[5px] bg-white/[0.02] border border-white/10 space-y-1.5">
              <div className="text-rose-400 uppercase text-[10px] tracking-wider font-bold">
                The Bottleneck / Challenge
              </div>
              <p className="text-slate-300 leading-relaxed font-normal">
                {project.challenge}
              </p>
            </div>

            <div className="p-4 rounded-[5px] bg-white/[0.02] border border-white/10 space-y-1.5">
              <div className="text-emerald-400 uppercase text-[10px] tracking-wider font-bold">
                BuildOps Solution Architecture
              </div>
              <p className="text-slate-300 leading-relaxed font-normal">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Production Impact */}
          <div className="p-4 rounded-[5px] bg-[#FF5E2B]/5 border border-[#FF5E2B]/25 space-y-1 text-xs">
            <div className="text-[#FFA03A] uppercase text-[10px] tracking-wider font-bold">
              Verified Business & System Outcome
            </div>
            <p className="text-white leading-relaxed font-medium">
              {project.impact}
            </p>
          </div>

          {/* Deployed Tech Stack */}
          <div className="space-y-2">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Deployed Infrastructure & Technologies
            </div>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {project.tech.map(t => (
                <span key={t} className="px-2.5 py-1 rounded-[3px] bg-white/[0.04] border border-white/10 text-slate-200 font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-3.5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-slate-400 text-xs">Codebase protected under mutual NDA</span>
            
            <button
              onClick={() => {
                onClose();
                onEngage();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-opacity"
            >
              <span>Build A Solution Like This</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
