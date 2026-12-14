import React from 'react';
import { CheckCircle2, Cpu, Cloud, Layout, ShieldCheck } from 'lucide-react';
import { studioPodsData } from '../data/siteData';

export default function GlobalPresence() {
  const deliveryNodes = [
    {
      id: '01',
      title: 'AI & Automation Systems',
      role: 'Commercial Command & Enterprise Strategy',
      details: 'PST/EST Client Overlap · Enterprise Architecture · Frontier AI Exploration',
      status: 'Active'
    },
    {
      id: '02',
      title: 'Cloud & Infrastructure Pod',
      role: 'Core Engineering & R&D Systems Hub',
      details: '24/7 Global Telemetry · High-Concurrency Kernel R&D · Continuous Delivery',
      status: 'Active'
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
    <section id="leadership" className="py-20 md:py-28 bg-[#07080B] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                Autonomous Engineering Pods
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              When you partner with BuildOps Tech, you work directly with dedicated principal systems architects who write production code, design databases, and take full architectural ownership.
            </p>
          </div>
        </div>

        {/* Engineering Pods Grid - 6px radius, zero shadow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {studioPodsData.map((pod) => (
            <div
              key={pod.podId}
              className="rounded-[6px] bg-[#0A0D15] border border-white/10 hover:border-white/20 transition-colors p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-5 text-xs">
                  <span className="px-2.5 py-0.5 rounded-[3px] bg-[#FF5E2B]/10 text-[#FFA03A] font-bold border border-[#FF5E2B]/20 flex items-center gap-1.5">
                    {getPodIcon(pod.podId)}
                    <span>Pod // {pod.podId}</span>
                  </span>
                  <span className="text-slate-400 font-medium">{pod.sla}</span>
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

                {/* Tech Tags */}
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
                  <span>Architecture Ownership</span>
                  <span className="text-[#FF7A00] font-semibold">{pod.leadRole}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Operations Nodes - 6px radius, zero shadow */}
        <div className="rounded-[6px] bg-[#0A0D15] border border-white/10 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {deliveryNodes.map((node) => (
            <div key={node.id} className="space-y-2.5">
              <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2.5">
                <span className="text-[#FF7A00] font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B]"></span>
                  Delivery Node {node.id}
                </span>
                <span className="px-2 py-0.5 rounded-[3px] bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold border border-emerald-500/20">{node.status}</span>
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
    </section>
  );
}
