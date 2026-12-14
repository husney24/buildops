import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function Hero({ onOpenContact, onNavigate }) {
  const lifecyclePillars = [
    {
      num: '01',
      category: 'build',
      title: 'Build & Infrastructure',
      desc: 'Web & mobile apps, cloud hosting, and reliable systems.'
    },
    {
      num: '02',
      category: 'growth',
      title: 'Growth, Marketing & Brand',
      desc: 'Digital marketing, technical SEO, and cohesive visual identity.'
    },
    {
      num: '03',
      category: 'operations',
      title: 'Automation & Management',
      desc: 'AI workflows, CRM & operations management, and consulting.'
    },
    {
      num: '04',
      category: 'care',
      title: 'Maintenance, Support & Security',
      desc: 'Ongoing updates, direct support, backups, and security.'
    }
  ];

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-[#07080B] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(255,94,43,0.09),transparent_75%)]"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">

          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.12] font-heading">
              Your complete{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-100 to-[#FF5E2B]">
                growth, technology &amp; management
              </span>{' '}
              partner.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              BuildOps Tech helps businesses build, improve, automate, manage, maintain, and scale their operations—uniting software, AI automation, marketing, SEO, branding, hosting, security, and consulting under one accountable team.
            </p>

            {/* Primary CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                onClick={onOpenContact}
                className="px-6 py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] active:scale-[0.98] text-white font-semibold text-xs tracking-wide transition-all flex items-center justify-center gap-2 group"
              >
                <span>Request a Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onNavigate && onNavigate('services', 'all')}
                className="px-6 py-3.5 rounded-[6px] bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-xs border border-white/10 hover:border-white/20 transition-colors flex items-center justify-center gap-2"
              >
                <span>Explore Services</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>

            {/* Clean Typographic Commitments */}
            <div className="pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs">
              <div>
                <div className="font-semibold text-white">One Accountable Partner</div>
                <div className="text-slate-400 mt-0.5">Tech, marketing &amp; operations</div>
              </div>
              <div>
                <div className="font-semibold text-white">Consultation-First</div>
                <div className="text-slate-400 mt-0.5">Proposals tailored to your needs</div>
              </div>
              <div>
                <div className="font-semibold text-white">100% Ownership</div>
                <div className="text-slate-400 mt-0.5">Full control with zero lock-in</div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Editorial Directory Card (Zero Nested Boxes, Zero Icon Badges) */}
          <div className="lg:col-span-5">
            <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="font-semibold text-white">What We Manage Together</span>
                <span className="text-slate-400">4 Core Pillars</span>
              </div>

              <div className="divide-y divide-white/[0.07]">
                {lifecyclePillars.map((pillar) => (
                  <button
                    key={pillar.title}
                    onClick={() => onNavigate && onNavigate('services', pillar.category)}
                    className="w-full px-6 py-4 hover:bg-white/[0.03] flex items-start justify-between gap-4 text-left transition-colors group"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="text-xs font-semibold text-[#FF7A00] pt-0.5 shrink-0">
                        {pillar.num}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-[#FF7A00] transition-colors font-heading">
                          {pillar.title}
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                          {pillar.desc}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#FF5E2B] shrink-0 mt-1 transition-colors" />
                  </button>
                ))}
              </div>

              <div className="px-6 py-3.5 bg-white/[0.015] border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400">Looking for long-term support?</span>
                <button
                  onClick={() => onNavigate && onNavigate('engagement')}
                  className="text-white hover:text-[#FF7A00] font-semibold transition-colors"
                >
                  How We Partner →
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
