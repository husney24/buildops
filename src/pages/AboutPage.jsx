import React from 'react';
import { CheckCircle2, ArrowRight, Cpu, Cloud, Layout, ShieldCheck } from 'lucide-react';
import { studioPodsData } from '../data/siteData';

export default function AboutPage({ onOpenContact }) {
  const deliveryNodes = [
    {
      id: '01',
      title: 'AI & Automation Systems',
      role: 'Commercial Command & Enterprise Strategy',
      details: 'PST/EST Client Overlap · Enterprise Architecture · Frontier AI Exploration'
    },
    {
      id: '02',
      title: 'Cloud & Infrastructure Pod',
      role: 'Core Engineering & R&D Systems Hub',
      details: '24/7 Global Telemetry · High-Concurrency Kernel R&D · Continuous Delivery'
    }
  ];

  const principles = [
    {
      number: '01',
      title: 'Principals Write Code',
      detail: 'We never pitch with senior partners and hand off to junior developers or third-party contractors. Dedicated Principal Systems Architects write, review, and deploy every line of production code.'
    },
    {
      number: '02',
      title: 'Deterministic Over Hype',
      detail: 'We reject fragile AI wrappers and resume-driven development. We only ship battle-tested architectures with mathematical verification and formal SLAs.'
    },
    {
      number: '03',
      title: 'Complete IP Transparency',
      detail: 'From day one, you own 100% of the intellectual property, Terraform scripts, documentation, and source code. No vendor lock-in, ever.'
    },
    {
      number: '04',
      title: 'Zero Downtime Religion',
      detail: 'Every migration, database re-indexing, and service cutover is engineered with blue/green topologies and automated rollback fences to guarantee continuous uptime.'
    }
  ];

  const getPodIcon = (podId) => {
    switch (podId) {
      case '01':
        return <Cpu className="w-4 h-4 text-[#FF5E2B]" />;
      case '02':
        return <Cloud className="w-4 h-4 text-emerald-400" />;
      case '03':
        return <Layout className="w-4 h-4 text-amber-400" />;
      default:
        return <ShieldCheck className="w-4 h-4 text-[#FF5E2B]" />;
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Engineering Without Compromise
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            BuildOps Tech is an elite digital systems firm. We operate as autonomous, specialized engineering pods for high-growth ventures and ambitious enterprise platforms worldwide.
          </p>
        </div>

        {/* Autonomous Engineering Pods - 6px radius, zero shadow */}
        <div className="mb-16">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            Engineering Structure & Squads
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            Autonomous Engineering Pods
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studioPodsData.map((pod) => (
              <div
                key={pod.podId}
                className="rounded-[6px] bg-[#0A0D15] border border-white/10 hover:border-white/20 transition-colors p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5 text-xs">
                    <span className="px-2.5 py-0.5 rounded-[3px] bg-[#FF5E2B]/10 text-[#FFA03A] font-bold border border-[#FF5E2B]/20 flex items-center gap-1.5">
                      {getPodIcon(pod.podId)}
                      <span>Pod // {pod.podId}</span>
                    </span>
                    <span className="text-slate-400 font-medium">
                      {pod.sla}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-black text-white font-heading tracking-tight mb-1">
                    {pod.name}
                  </h3>

                  <div className="text-xs font-semibold text-emerald-400 mb-4">
                    {pod.leadTitle}
                  </div>

                  <div className="p-3 rounded-[5px] bg-white/[0.02] border border-white/10 text-xs text-slate-200 mb-4">
                    <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block mb-1">Core Focus</span>
                    <span className="font-medium text-white">{pod.specialty}</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-5 font-normal">
                    {pod.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {pod.tech.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-[3px] bg-white/[0.04] border border-white/10 text-[11px] text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Benchmarks & SLA */}
                <div>
                  <div className="space-y-2 pt-4 border-t border-white/10 text-xs text-slate-300 mb-5">
                    {pod.benchmarks.map((bench, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7A00] shrink-0" />
                        <span>{bench}</span>
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-slate-400 pt-3 border-t border-white/5 flex justify-between items-center">
                    <span>Direct Pod Access</span>
                    <span className="text-[#FF7A00] font-semibold">{pod.leadRole}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles - 6px radius, zero shadow */}
        <div className="mb-16">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            The BuildOps Standard
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            Our Engineering Principles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {principles.map(p => (
              <div key={p.number} className="p-6 rounded-[6px] bg-[#0A0D15] border border-white/10 hover:border-white/20 transition-colors">
                <div className="text-xs font-bold text-[#FF7A00] mb-2">
                  Principle {p.number}
                </div>
                <h3 className="text-base font-bold text-white font-heading mb-1.5">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Global Hubs - 6px radius */}
        <div className="mb-16">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            Operational Nodes
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            Global Engineering Presence
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-[6px] bg-[#0A0D15] border border-white/10 p-6 sm:p-7">
            {deliveryNodes.map((node) => (
              <div key={node.id} className="space-y-2.5">
                <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2.5">
                  <span className="text-[#FF7A00] font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B]"></span>
                    Delivery Node {node.id}
                  </span>
                  <span className="px-2 py-0.5 rounded-[3px] bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold border border-emerald-500/20">Active</span>
                </div>
                <div className="text-base sm:text-lg font-bold text-white font-heading">
                  {node.title}
                </div>
                <div className="text-xs font-semibold text-emerald-400">
                  {node.role}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {node.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA - 6px radius, zero shadow */}
        <div className="relative rounded-[6px] bg-[#0A0D15] border border-white/15 p-7 sm:p-10 text-center space-y-4 overflow-hidden">
          {/* Subtle modern ambient spotlight */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(255,94,43,0.1),transparent_70%)] pointer-events-none"></div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-white font-heading">
              Ready to Build With Us?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-normal">
              Direct access to dedicated principal architects. No intermediaries. Let's review your codebase and architecture blueprint under mutual NDA.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenContact}
                className="px-6 py-3 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold text-xs uppercase tracking-wider transition-opacity inline-flex items-center gap-2"
              >
                <span>Book A Strategy Session</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
