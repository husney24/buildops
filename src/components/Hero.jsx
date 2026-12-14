import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function Hero({ onOpenContact, onNavigate }) {
  const quickPillars = [
    {
      code: 'A–B',
      href: '/services/web-software',
      page: 'services',
      target: 'web-software',
      title: 'Web, Mobile & Custom Software',
      desc: 'Business websites, SaaS, e-commerce, iOS/Android & React Native apps.',
    },
    {
      code: 'C–D',
      href: '/services/digital-marketing',
      page: 'services',
      target: 'digital-marketing',
      title: 'UI/UX, Brand, SEO & Marketing',
      desc: 'Design systems, brand identity, technical SEO, ads & conversion analytics.',
    },
    {
      code: 'E–F',
      href: '/services/ai-automation',
      page: 'services',
      target: 'ai-automation',
      title: 'AI Automation & Cloud Infrastructure',
      desc: 'Workflow & CRM automation, AI tools, hosting, security & backups.',
    },
    {
      code: 'G',
      href: '/ongoing-management',
      page: 'ongoing-management',
      target: null,
      title: 'Ongoing Digital Management',
      desc: 'Continuous website care, app updates, SEO, marketing & direct support.',
    },
  ];

  const handleLink = (e, page, target) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page, target);
    }
  };

  return (
    <section className="relative pt-24 pb-16 md:pt-28 md:pb-24 bg-[#07080B] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-bold text-[#FF7A00] tracking-wider uppercase">
              DIGITAL TECHNOLOGY &amp; GROWTH PARTNER
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-[54px] font-black text-white tracking-tight leading-[1.1] font-heading">
              Everything Your Business Needs to Build, Grow &amp; Scale Digitally.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              From websites and software development to AI automation, digital marketing and ongoing technology management — we help businesses turn ideas into reliable digital solutions.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="/contact"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  if (onOpenContact) onOpenContact();
                  else if (onNavigate) onNavigate('contact');
                }}
                className="px-6 py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors flex items-center justify-center gap-2 group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="/services"
                onClick={(e) => handleLink(e, 'services', 'all')}
                className="px-6 py-3.5 rounded-[6px] bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-xs border border-white/15 hover:border-white/25 transition-colors flex items-center justify-center gap-2"
              >
                <span>Explore Our Services</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {/* Flexible Engagement Commitment */}
            <div className="pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <div className="font-semibold text-white">One Individual Service</div>
                <div className="text-slate-400 mt-0.5">Targeted delivery</div>
              </div>
              <div>
                <div className="font-semibold text-white">Complete Project</div>
                <div className="text-slate-400 mt-0.5">Idea to production</div>
              </div>
              <div>
                <div className="font-semibold text-white">Multiple Services</div>
                <div className="text-slate-400 mt-0.5">Coordinated scope</div>
              </div>
              <div>
                <div className="font-semibold text-[#FF7A00]">Ongoing Management</div>
                <div className="text-slate-400 mt-0.5">Long-term partner</div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Pillar Navigator */}
          <div className="lg:col-span-5">
            <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between text-xs">
                <span className="font-semibold text-white">BuildOpsTech Capabilities</span>
                <span className="text-slate-400">Categories A–G</span>
              </div>

              <div className="divide-y divide-white/[0.07]">
                {quickPillars.map((pillar) => (
                  <a
                    key={pillar.title}
                    href={pillar.href}
                    onClick={(e) => handleLink(e, pillar.page, pillar.target)}
                    className="w-full px-6 py-4 hover:bg-white/[0.03] flex items-start justify-between gap-4 text-left transition-colors group"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="text-xs font-bold text-[#FF7A00] pt-0.5 shrink-0 w-7">
                        {pillar.code}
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
                  </a>
                ))}
              </div>

              <div className="px-6 py-3.5 bg-white/[0.02] border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400">Need continuous support &amp; growth?</span>
                <a
                  href="/ongoing-management"
                  onClick={(e) => handleLink(e, 'ongoing-management')}
                  className="text-white hover:text-[#FF7A00] font-semibold transition-colors"
                >
                  Ongoing Management →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
