import React from 'react';
import { CheckCircle2, TrendingUp } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      author: 'Marcus Vance',
      role: 'Chief Technology Officer',
      company: 'NexusCore FinTech (Series B)',
      location: 'New York, USA',
      benchmark: '+480% Throughput · 18ms p99',
      quote: 'BuildOps Tech rebuilt our core payment transaction engine in 6 weeks flat without dropping a single active customer session. Our p99 latency plummeted from 840ms to under 18ms. The BuildOps Tech team runs circles around any traditional consultancy we have ever contracted.',
      verified: 'Audited Production Codebase'
    },
    {
      author: 'Elena Rostova',
      role: 'Founder & CEO',
      company: 'Synthetix AI Systems',
      location: 'San Francisco, USA',
      benchmark: '3.4M Monthly Executions · 99.4% Accuracy',
      quote: 'Most software agencies push generic ChatGPT wrappers. BuildOps Tech engineered a custom hierarchical multi-agent swarm with deterministic DSPy evaluation fences that passed our Fortune 500 bank security audits without a single blocker.',
      verified: 'SOC-2 Enterprise Pass'
    },
    {
      author: 'David Sterling',
      role: 'VP of Infrastructure & SRE',
      company: 'OmniCloud Logistics',
      location: 'Berlin, Germany',
      benchmark: '-54% Cloud Spend · 0s Downtime',
      quote: 'Their Kubernetes migration and blue/green rollout strategy is pure surgical precision. Zero seconds of downtime during our peak shipping season, and they slashed our AWS infrastructure burn by more than half.',
      verified: 'Zero-Downtime Cutover'
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-[#080A10] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                What Leaders Say
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              Real testimonials from engineering executives and high-growth founders who trust BuildOps Tech with their critical infrastructure.
            </p>
          </div>
        </div>

        {/* Testimonials Grid - 6px radius, zero shadow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, idx) => (
            <div
              key={t.author}
              className="rounded-[6px] bg-[#0A0D15] border border-white/10 p-6 sm:p-7 flex flex-col justify-between hover:border-white/20 transition-colors"
            >
              {/* Top Index & Benchmark */}
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-5 text-xs">
                  <span className="text-[#FFA03A] font-bold">Review 0{idx + 1}</span>
                  <span className="text-emerald-400 text-[11px] font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{t.verified}</span>
                  </span>
                </div>

                <div className="p-3 rounded-[5px] bg-white/[0.02] border border-white/10 text-xs text-[#FFA03A] font-bold mb-5 flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5 text-[#FF5E2B]" />
                  <span>{t.benchmark}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal mb-6 italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-white/10">
                <div className="text-sm font-bold text-white font-heading">
                  {t.author}
                </div>
                <div className="text-xs text-slate-400 mt-0.5 font-medium">
                  {t.role}
                </div>
                <div className="text-xs text-[#FF7A00] mt-1 flex justify-between font-medium">
                  <span>{t.company}</span>
                  <span className="text-slate-400">{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
