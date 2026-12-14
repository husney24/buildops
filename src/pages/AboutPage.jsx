import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { practicePillarsData } from '../data/siteData';

export default function AboutPage({ onOpenContact, onNavigate }) {
  const philosophyPillars = [
    {
      number: '01',
      title: 'Business Outcomes Before Buzzwords',
      detail: 'We avoid bloated agency jargon and focus plainly on what moves your business forward: reliable software, steady lead acquisition, streamlined admin workflows, and dependable maintenance.',
    },
    {
      number: '02',
      title: 'Flexible Engagement Without Friction',
      detail: 'Work with BuildOpsTech for a single critical service, a complete platform build, multiple coordinated capabilities, or continuous Ongoing Digital Management.',
    },
    {
      number: '03',
      title: 'Full Ownership & Honest Transparency',
      detail: 'You keep complete ownership of every codebase, domain, hosting account, and creative asset—backed by truthful reporting rather than inflated claims or vanity metrics.',
    },
    {
      number: '04',
      title: 'Long-Term Stewardship After Launch',
      detail: 'Technology requires ongoing care. We remain accountable long after initial launch—managing updates, backups, security, SEO, and continuous UX improvements.',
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
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-white/10 pb-8 mb-12">
          <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-2">
            About BuildOpsTech
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Your International Digital Technology &amp; Growth Partner
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            BuildOpsTech partners with businesses internationally to design digital products, automate manual workflows, build search visibility, and provide dependable ongoing technology management under one roof.
          </p>
        </div>

        {/* Mission & Collaboration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          <section className="rounded-[8px] bg-[#0A0D15] border border-white/10 p-7 space-y-3">
            <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">Our Mission</div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-heading">
              Replace Fragmented Freelancers With One Accountable Partner
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Too many businesses end up managing five disconnected contractors—one for websites, another for mobile apps, a freelancer for branding, an agency for SEO, and someone else when servers break. Our mission is to unite engineering, design, marketing, automation, and ongoing care inside one clear partnership.
            </p>
          </section>

          <section className="rounded-[8px] bg-[#0A0D15] border border-white/10 p-7 space-y-3">
            <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">How We Collaborate</div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-heading">
              Structured Remote Delivery Across Time Zones
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              We collaborate with organizations internationally using structured discovery consultations, clear milestone documentation, direct team communication, and shared review checkpoints—never making unverified claims about physical offices or inflated team hierarchies.
            </p>
          </section>
        </div>

        {/* Core Capabilities Overview */}
        <section className="mb-16">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            Core Capabilities
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            Three Connected Practice Pillars
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {practicePillarsData.map((pillar) => (
              <div
                key={pillar.podId}
                className="rounded-[8px] bg-[#0A0D15] border border-white/10 p-6 sm:p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                    {pillar.podId} · {pillar.leadRole}
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white font-heading tracking-tight">
                    {pillar.name}
                  </h3>
                  <div className="text-xs font-semibold text-emerald-400">
                    {pillar.leadTitle}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal pt-2 border-t border-white/5">
                    {pillar.bio}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/10 text-xs text-slate-300">
                  {pillar.benchmarks.map((bench, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0" />
                      <span>{bench}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Development Philosophy */}
        <section className="mb-16">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            Development Philosophy
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            Standards Guiding Every Engagement
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {philosophyPillars.map((p) => (
              <div key={p.number} className="p-6 rounded-[8px] bg-[#0A0D15] border border-white/10">
                <div className="text-xs font-bold text-[#FF7A00] mb-2">Principle {p.number}</div>
                <h3 className="text-base font-bold text-white font-heading mb-1.5">{p.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">{p.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 p-7 sm:p-10 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading">
            Looking for a Dependable Long-Term Technology Partner?
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-normal">
            Share what you want to build, modernize, automate, or hand over to continuous management.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/contact"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                if (onOpenContact) onOpenContact();
              }}
              className="px-6 py-3 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors inline-flex items-center gap-2"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/services"
              onClick={(e) => handleLink(e, 'services', 'all')}
              className="px-6 py-3 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-white font-semibold text-xs tracking-wide transition-colors"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
