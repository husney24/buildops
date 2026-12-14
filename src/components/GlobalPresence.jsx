import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { studioPodsData } from '../data/siteData';

export default function GlobalPresence() {
  const partnerTracks = [
    {
      id: '01',
      title: 'Project-to-Partner Transformation',
      role: 'Build, Improve & Modernize',
      details: 'Web & Mobile Apps · Brand Systems · AI Automation · SEO & Lead Funnels',
    },
    {
      id: '02',
      title: 'Managed Operations, Care & Growth',
      role: 'Run, Maintain & Scale Long-Term',
      details: 'Business & CRM Management · Hosting & Security · Maintenance · Direct Support',
    }
  ];

  return (
    <section id="leadership" className="py-20 md:py-28 bg-[#07080B] border-t border-white/5 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="border-b border-white/10 pb-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider">
                Accountable Ownership
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                One Unified Partner
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              BuildOps Tech supports businesses across technology, marketing, automation, and day-to-day digital operations without juggling fragmented contractors.
            </p>
          </div>
        </div>

        {/* Clean 3-Column Practice Pillars (Zero Pill Badges) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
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

        {/* Simple Two-Track Summary */}
        <div className="rounded-[8px] bg-[#0A0D15] border border-white/10 p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {partnerTracks.map((node, idx) => (
            <div key={node.id} className={`space-y-2 ${idx === 1 ? 'pt-6 md:pt-0 md:pl-6' : ''}`}>
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Track {node.id}
              </div>
              <div className="text-base sm:text-lg font-bold text-white font-heading">
                {node.title}
              </div>
              <div className="text-xs font-semibold text-emerald-400">
                {node.role}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed pt-1">
                {node.details}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
