import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import ArchitectureVisualizer from '../components/ArchitectureVisualizer';
import ProjectsShowcase from '../components/ProjectsShowcase';
import ExecutionProtocol from '../components/ExecutionProtocol';
import GlobalPresence from '../components/GlobalPresence';
import ContactSection from '../components/ContactSection';

export default function HomePage({
  onOpenContact,
  onSelectProject,
  onNavigateService,
  onNavigateProject,
  onNavigate
}) {
  const partnerPillars = [
    {
      num: '01',
      title: 'One Accountable Team',
      detail: 'Software, marketing, SEO, automation, hosting, and support aligned under one roof.'
    },
    {
      num: '02',
      title: 'Built, Run & Maintained',
      detail: 'We stay accountable long after launch—managing updates, security, and ongoing growth.'
    },
    {
      num: '03',
      title: 'Consultation-First Scoping',
      detail: 'Every roadmap and quote is tailored around your exact operations—never guesswork.'
    },
    {
      num: '04',
      title: 'Full Business Ownership',
      detail: 'Your codebase, brand files, domains, and systems remain completely yours.'
    }
  ];

  return (
    <>
      <Hero
        onOpenContact={onOpenContact}
        onNavigate={onNavigate}
      />

      {/* Redesigned Primary Partnership CTA Showcase */}
      <section className="py-16 md:py-20 bg-[#080A10] border-t border-white/5 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[8px] bg-[#0B0E17] border border-white/15 overflow-hidden">
            {/* Subtle top accent hairline + warm corner glow */}
            <div className="h-[2px] w-full bg-gradient-to-r from-[#FF5E2B] via-[#FF7A00] to-transparent" />
            <div className="absolute -top-24 -left-24 w-80 h-80 bg-[radial-gradient(circle,rgba(255,94,43,0.14),transparent_70%)] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 relative z-10">
              {/* Left: Editorial Headline & Clear Actions */}
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="space-y-4">
                  <div className="text-xs font-semibold text-[#FF7A00] tracking-wide uppercase">
                    Why Consolidate With BuildOps Tech
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading tracking-tight leading-[1.15]">
                    One Unified Partner Instead of Five Disconnected Vendors.
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-xl font-normal">
                    Stop coordinating separate web freelancers, marketing agencies, automation contractors, and IT support. Partner with one dedicated team responsible for building, growing, automating, and maintaining your business.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <button
                    onClick={onOpenContact}
                    className="px-6 py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] active:scale-[0.98] text-white font-semibold text-xs tracking-wide transition-all flex items-center justify-center gap-2 group"
                  >
                    <span>Book a Discovery Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    onClick={() => onNavigate && onNavigate('engagement')}
                    className="px-6 py-3.5 rounded-[6px] bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-xs border border-white/10 hover:border-white/20 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>See How Partnerships Work</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>
              </div>

              {/* Right: Clean 2x2 Architectural Value Grid */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 bg-[#080B12]/70">
                {partnerPillars.map((pillar, idx) => (
                  <div
                    key={pillar.num}
                    className={`p-6 sm:p-7 flex flex-col justify-between space-y-3 ${
                      idx % 2 === 0 ? 'sm:border-r border-white/10' : ''
                    } ${idx < 2 ? 'border-b border-white/10' : 'border-b sm:border-b-0 border-white/10 last:border-b-0'}`}
                  >
                    <span className="text-xs font-bold text-[#FF7A00] font-heading">{pillar.num}</span>
                    <div>
                      <h3 className="text-sm font-bold text-white font-heading mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-normal">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServicesSection
        onOpenContact={onOpenContact}
        onNavigateService={onNavigateService}
        onNavigate={onNavigate}
      />

      <ArchitectureVisualizer
        onOpenContact={onOpenContact}
      />

      <ProjectsShowcase
        onSelectProject={onSelectProject}
        onNavigateProject={onNavigateProject}
        onNavigate={onNavigate}
      />

      <ExecutionProtocol />

      <GlobalPresence />

      <ContactSection />
    </>
  );
}
