import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { studioPodsData } from '../data/siteData';

export default function AboutPage({ onOpenContact, onNavigate }) {
  const deliveryNodes = [
    {
      id: '01',
      title: 'Digital Transformation & Growth Builds',
      role: 'Web & Mobile Software · Brand · SEO · AI Automation',
      details: 'Designing and implementing connected digital systems tailored around your exact commercial goals.'
    },
    {
      id: '02',
      title: 'Ongoing Management, Care & Advisory',
      role: 'Operations · Marketing · Hosting · Security · Support',
      details: 'Acting as your dependable long-term partner so platforms stay updated, secure, fast, and aligned with scale.'
    }
  ];

  const principles = [
    {
      number: '01',
      title: 'One Accountable Partner',
      detail: 'Instead of coordinating separate web developers, marketers, hosting providers, and IT troubleshooters, your business relies on a single unified team.'
    },
    {
      number: '02',
      title: 'Tailored To Business Needs',
      detail: 'We never force rigid public pricing or cookie-cutter templates onto unique operations. Every scope and quote is shaped after an honest consultation.'
    },
    {
      number: '03',
      title: 'Built To Be Owned & Maintained',
      detail: 'You keep complete ownership of your code, brand files, domains, and systems—while leaning on us for ongoing maintenance, security, and support.'
    },
    {
      number: '04',
      title: 'Practical Transformation Over Hype',
      detail: 'Whether implementing AI workflow automation, SEO foundations, or CRM management, we prioritize dependable execution that saves time and drives growth.'
    }
  ];

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="border-b border-white/10 pb-6 mb-12">
          <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-2">
            About BuildOps Tech
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Your Complete Growth, Technology &amp; Operations Partner
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            BuildOps Tech exists so growing organizations have one trustworthy partner to build, improve, automate, manage, maintain, and scale their entire digital operation.
          </p>
        </div>

        {/* Three Practice Pillars (Clean Editorial Layout, Zero Badge Pills) */}
        <div className="mb-16">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            End-To-End Coverage
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            Three Integrated Practice Pillars
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studioPodsData.map((pod) => (
              <div
                key={pod.podId}
                className="rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/20 transition-colors p-6 sm:p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                    {pod.podId} · {pod.leadRole}
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white font-heading tracking-tight">
                    {pod.name}
                  </h3>
                  <div className="text-xs font-semibold text-emerald-400">
                    {pod.leadTitle}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal pt-2 border-t border-white/5">
                    {pod.bio}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/10 text-xs text-slate-300">
                  {pod.benchmarks.map((bench, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0" />
                      <span>{bench}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Operating Principles */}
        <div className="mb-16">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            How We Partner
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            Core Operating Principles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {principles.map(p => (
              <div key={p.number} className="p-6 rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/20 transition-colors">
                <div className="text-xs font-bold text-[#FF7A00] mb-2">Principle {p.number}</div>
                <h3 className="text-base font-bold text-white font-heading mb-1.5">{p.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dual Track Summary */}
        <div className="mb-16">
          <div className="rounded-[8px] bg-[#0A0D15] border border-white/10 p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {deliveryNodes.map((node, idx) => (
              <div key={node.id} className={`space-y-2 ${idx === 1 ? 'pt-6 md:pt-0 md:pl-6' : ''}`}>
                <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">Track {node.id}</div>
                <div className="text-base sm:text-lg font-bold text-white font-heading">{node.title}</div>
                <div className="text-xs font-semibold text-emerald-400">{node.role}</div>
                <p className="text-xs text-slate-400 leading-relaxed pt-1">{node.details}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 p-7 sm:p-10 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading">
            Let Us Discuss What Your Business Needs Next
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-normal">
            Share your goals, operational challenges, or growth plans—every engagement starts with a tailored consultation.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenContact}
              className="px-6 py-3 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors inline-flex items-center gap-2"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigate && onNavigate('services', 'all')}
              className="px-6 py-3 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-white font-semibold text-xs tracking-wide transition-colors"
            >
              Explore All Services
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
