import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

export default function ProjectModal({ project, onClose, onEngage }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="bg-[#0B0E16] border border-white/20 rounded-[8px] w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white/[0.02] border-b border-white/10 p-4 sm:p-5 flex items-center justify-between text-xs">
          <div className="text-[#FF7A00] font-bold uppercase tracking-wider">
            {project.statusLabel}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-[4px] border border-white/10 hover:border-white/30 text-slate-300 hover:text-white bg-white/5 transition-colors"
            aria-label="Close concept preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-5">
          <div>
            <h2 id="project-modal-title" className="text-xl sm:text-2xl font-bold text-white font-heading tracking-tight">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2 font-normal">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-[6px] bg-white/[0.02] border border-white/10 space-y-1.5">
              <div className="text-rose-400 uppercase text-[10px] tracking-wider font-bold">
                Problem Addressed
              </div>
              <p className="text-slate-300 leading-relaxed font-normal">
                {project.problem}
              </p>
            </div>

            <div className="p-4 rounded-[6px] bg-white/[0.02] border border-white/10 space-y-1.5">
              <div className="text-emerald-400 uppercase text-[10px] tracking-wider font-bold">
                Architecture &amp; Solution
              </div>
              <p className="text-slate-300 leading-relaxed font-normal">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-[6px] bg-[#0A0D15] border-l-2 border-[#FF5E2B] space-y-1 text-xs">
            <div className="text-[#FFA03A] uppercase text-[10px] tracking-wider font-bold">
              Intended Business Outcome
            </div>
            <p className="text-white leading-relaxed font-normal">
              {project.intendedOutcomes}
            </p>
          </div>

          <div className="text-xs text-slate-400 pt-1">
            <strong className="text-slate-200">Technologies:</strong> {project.tech.join(' · ')}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-slate-400">Tailored proposal prepared after consultation</span>

            <button
              type="button"
              onClick={() => {
                onClose();
                onEngage();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Discuss a Similar Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
