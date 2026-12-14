import React from 'react';
import { ArrowLeft, ArrowUpRight, ArrowRight, Check, ShieldCheck, Terminal } from 'lucide-react';
import { projectsData, servicesData, legacyProjectSlugMap } from '../data/siteData';

export default function ProjectDetailPage({
  projectId,
  onBack,
  onOpenContact,
  onOpenContactWithScope,
  onNavigateService,
}) {
  const resolvedId = legacyProjectSlugMap[projectId] || projectId;
  const project = projectsData.find((p) => p.id === resolvedId) || projectsData[0];

  const linkedServices = (project.relatedServices || [])
    .map((id) => servicesData.find((s) => s.id === id))
    .filter(Boolean);

  const handleBackLink = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onBack) onBack();
  };

  const handleServiceLink = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigateService) onNavigateService(id);
  };

  const handleRequestSimilar = () => {
    if (onOpenContactWithScope) {
      onOpenContactWithScope({
        projectType: project.title,
        selectedCapabilities: linkedServices.map((s) => s.title),
      });
    } else if (onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center justify-between border-b border-white/10 pb-4 mb-8 text-xs">
          <a
            href="/portfolio"
            onClick={handleBackLink}
            className="flex items-center gap-2 text-slate-300 hover:text-[#FF7A00] transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio &amp; Blueprints</span>
          </a>
          <div className="text-slate-400 font-medium hidden sm:block">
            {project.statusLabel}
          </div>
        </nav>

        {/* Visual Banner */}
        <div className="relative rounded-[8px] border border-white/10 bg-[#0B0E16] mb-12 overflow-hidden">
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
            <img
              src={project.heroImage || project.image}
              alt={`${project.title} concept architecture`}
              width={1200}
              height={670}
              decoding="async"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E16] via-[#0B0E16]/65 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 space-y-2">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                {project.statusLabel} · {project.domain}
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
            <section className="space-y-3">
              <div className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                Problem Addressed
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Operational Challenge
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed font-normal">
                {project.problem}
              </p>
            </section>

            <section className="space-y-3 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                Architecture &amp; Solution
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                How It Is Engineered
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed font-normal">
                {project.solution}
              </p>
            </section>

            <section className="space-y-4 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Key Features
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight">
                Architectural Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {project.features.map((feat) => (
                  <div key={feat} className="p-4 rounded-[6px] bg-[#0A0D15] border border-white/10 flex items-start gap-2.5 text-xs text-slate-200">
                    <Check className="w-4 h-4 text-[#FF5E2B] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Intended Business Impact
              </div>
              <div className="p-5 rounded-[6px] bg-[#0A0D15] border-l-2 border-[#FF5E2B] text-sm text-white leading-relaxed font-normal">
                {project.intendedOutcomes}
              </div>
            </section>

            <section className="space-y-3 pt-8 border-t border-white/10">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Technology Used
              </div>
              <div className="p-4 rounded-[6px] bg-[#0A0D15] border border-white/10 text-xs text-slate-200 font-medium">
                {project.tech.join(' · ')}
              </div>
            </section>

            {linkedServices.length > 0 && (
              <section className="space-y-4 pt-8 border-t border-white/10">
                <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                  Related BuildOpsTech Services
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {linkedServices.map((srv) => (
                    <a
                      key={srv.id}
                      href={`/service/${srv.id}`}
                      onClick={(e) => handleServiceLink(e, srv.id)}
                      className="p-4 rounded-[6px] bg-[#0A0D15] border border-white/10 hover:border-[#FF5E2B]/50 transition-colors group block"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-sm font-bold text-white group-hover:text-[#FF7A00] transition-colors font-heading">
                          {srv.title}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#FF5E2B] shrink-0" />
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{srv.tagline}</p>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-[8px] bg-[#0A0D15] border border-white/15 p-6 space-y-5">
              <div className="text-xs font-bold text-[#FF7A00] border-b border-white/10 pb-3 uppercase tracking-wider">
                {project.statusLabel}
              </div>

              <div>
                <div className="text-[11px] text-slate-400 font-medium">Blueprint Focus</div>
                <div className="text-lg font-bold text-white font-heading mt-0.5">{project.title}</div>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Ownership &amp; Zero Lock-In</span>
                </div>
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#FF7A00] shrink-0" />
                  <span>Scoped Around Your Business Needs</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRequestSimilar}
                className="w-full py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Start a Similar Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
