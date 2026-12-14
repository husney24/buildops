import React, { useState, useEffect } from 'react';
import { ArrowRight, ShieldCheck, CheckCircle2, Zap, Activity } from 'lucide-react';

export default function Hero({ onOpenContact }) {
  const [latency, setLatency] = useState(14);

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Math.floor(12 + Math.random() * 5));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-[#07080B] overflow-hidden">
      {/* Premium Modern Ambient Horizon Beam & Radial Glow (No square grids) */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        {/* Soft Radial Ambient Spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(255,94,43,0.13),rgba(255,122,0,0.02)_60%,transparent_80%)]"></div>

        {/* Luminous Curved Horizon Light Arc */}
        <svg
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-44 overflow-visible opacity-70"
          viewBox="0 0 1200 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="horizonGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF5E2B" stopOpacity="0" />
              <stop offset="30%" stopColor="#FF5E2B" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#FF7A00" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#FF5E2B" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FF5E2B" stopOpacity="0" />
            </linearGradient>
            <filter id="horizonBlur" x="-10%" y="-50%" width="120%" height="200%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          {/* Soft ambient blurred glow beam */}
          <path
            d="M 0 0 Q 600 85 1200 0"
            stroke="url(#horizonGlow)"
            strokeWidth="3.5"
            filter="url(#horizonBlur)"
            opacity="0.5"
          />

          {/* Crisp sharp hairline horizon beam */}
          <path
            d="M 0 0 Q 600 85 1200 0"
            stroke="url(#horizonGlow)"
            strokeWidth="1"
            opacity="0.85"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Headline - Title Case with Clean Sans-Serif */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.12] font-heading">
              We engineer{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-100 to-[#FF5E2B]">
                autonomous AI workflows
              </span>{' '}
              & high-scale cloud platforms.
            </h1>

            {/* Description */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              BuildOps Tech is an elite digital engineering firm. We build production-ready AI automation, resilient cloud infrastructures, and high-performance web platforms engineered to scale your business with speed and reliability.
            </p>

            {/* CTA Buttons - 5px radius, zero shadow */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                onClick={onOpenContact}
                className="px-6 py-3 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] active:scale-[0.98] text-white font-semibold text-xs tracking-wide transition-all flex items-center justify-center gap-2 group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#services"
                className="px-6 py-3 rounded-[6px] bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-xs border border-white/10 hover:border-white/20 transition-colors flex items-center justify-center gap-2"
              >
                <span>Explore Capabilities</span>
              </a>
            </div>

            {/* Guarantees - 5px radius, zero shadow */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2.5 p-3 rounded-[5px] bg-white/[0.02] border border-white/10 text-xs text-slate-200">
                <ShieldCheck className="w-4 h-4 text-[#FF5E2B] shrink-0" />
                <div>
                  <div className="font-semibold text-white">100% IP Ownership</div>
                  <div className="text-[11px] text-slate-400">NDA Protected</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-[5px] bg-white/[0.02] border border-white/10 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="font-semibold text-white">99.99% Uptime</div>
                  <div className="text-[11px] text-slate-400">Zero-Downtime Rollouts</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-[5px] bg-white/[0.02] border border-white/10 text-xs text-slate-200">
                <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="font-semibold text-white">Rapid Sprints</div>
                  <div className="text-[11px] text-slate-400">3–6 Weeks Delivery</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sleek Dashboard Showcase - 6px radius, zero shadow */}
          <div className="lg:col-span-5">
            <div className="rounded-[6px] bg-[#0C0F17] border border-white/10 p-5 sm:p-6 space-y-5">
              
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-1.5 text-xs font-semibold text-white">Architecture Telemetry</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-emerald-500/10 text-emerald-400 text-[11px] font-medium border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Live Production</span>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-[5px] bg-white/[0.03] border border-white/5 space-y-1">
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">p99 Stream Latency</div>
                  <div className="text-2xl font-black text-white font-heading">
                    {latency} ms
                  </div>
                  <div className="text-[11px] text-emerald-400 font-medium">
                    ↑ 4.2x Faster than SLA
                  </div>
                </div>

                <div className="p-3.5 rounded-[5px] bg-white/[0.03] border border-white/5 space-y-1">
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Pod Uptime SLA</div>
                  <div className="text-2xl font-black text-white font-heading">
                    99.998%
                  </div>
                  <div className="text-[11px] text-amber-400 font-medium">
                    Zero-Downtime Blue/Green
                  </div>
                </div>
              </div>

              {/* Cluster Card */}
              <div className="p-4 rounded-[5px] bg-white/[0.02] border border-white/10 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-[#FF5E2B]" />
                    <span>Agent Swarm Status</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-[3px] bg-[#FF5E2B]/10 text-orange-300 text-[11px] font-semibold border border-[#FF5E2B]/20">
                    Active Cluster
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="h-1.5 w-full bg-white/5 rounded-[2px] overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#FF5E2B] to-[#FFA03A] w-[88%]"></div>
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400 pt-0.5">
                    <span>Vector Grounding: 100%</span>
                    <span className="text-white font-medium">88% Capacity</span>
                  </div>
                </div>

                {/* Mini Badges */}
                <div className="pt-1 flex flex-wrap gap-1.5 text-[11px]">
                  <span className="px-2 py-0.5 rounded-[3px] bg-white/[0.04] border border-white/10 text-slate-300">
                    LangGraph 0.2
                  </span>
                  <span className="px-2 py-0.5 rounded-[3px] bg-white/[0.04] border border-white/10 text-slate-300">
                    Qdrant Cluster
                  </span>
                  <span className="px-2 py-0.5 rounded-[3px] bg-white/[0.04] border border-white/10 text-slate-300">
                    Global Edge
                  </span>
                </div>
              </div>

              {/* Footer Note */}
              <div className="pt-1 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B]"></span>
                  <span>SOC-2 Type II Enterprise Standard</span>
                </span>
                <span className="text-[#FF7A00] font-medium hover:underline cursor-pointer" onClick={onOpenContact}>
                  Direct Review →
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
