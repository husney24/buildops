import React from 'react';
import { ArrowUpRight, ArrowRight, ArrowUp, Mail } from 'lucide-react';
import Logo from './Logo';

export default function Footer({ onNavigate, onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navTo = (page, target) => {
    if (onNavigate) {
      onNavigate(page, target);
      if (target) {
        setTimeout(() => {
          const el = document.querySelector(target);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-[#05060A] border-t border-white/10 text-slate-300 relative select-none overflow-hidden">
      
      {/* Subtle modern ambient spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(255,94,43,0.08),transparent_70%)] pointer-events-none"></div>

      {/* Pre-Footer Action Banner */}
      <div className="border-b border-white/10 bg-[#07080D]/80 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-bold text-[#FF7A00] uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B]"></span>
                Direct Principal Architecture Sprints
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight leading-tight">
                Ready to engineer your next autonomous system?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-normal leading-relaxed">
                Review codebases, system topologies, and production requirements directly with senior systems architects under mutual NDA.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('contact');
                  else if (onOpenContact) onOpenContact();
                }}
                className="px-6 py-3 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] active:scale-[0.98] text-white font-semibold text-xs tracking-wide transition-all flex items-center gap-2 group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="mailto:founders@buildopstech.com"
                className="px-5 py-3 rounded-[6px] bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-xs border border-white/10 hover:border-white/20 transition-colors flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span>founders@buildopstech.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <Logo size="large" showSubtext={true} onClick={() => navTo('home')} />
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm font-normal">
              BuildOps Tech is an elite digital engineering firm specializing in autonomous AI workflows, multi-region cloud infrastructures, and high-concurrency SaaS platforms.
            </p>

            <div className="pt-2">
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('contact');
                  else if (onOpenContact) onOpenContact();
                }}
                className="px-5 py-2.5 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold text-xs tracking-wider transition-opacity inline-flex items-center gap-1.5"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Capabilities Links */}
          <div className="lg:col-span-3 space-y-4 text-xs">
            <div 
              onClick={() => navTo('services')}
              className="text-[#FF7A00] uppercase tracking-wider font-bold pb-2 border-b border-white/10 cursor-pointer hover:underline text-xs flex items-center justify-between"
            >
              <span>Capabilities</span>
              <ArrowUpRight className="w-3 h-3 text-slate-500" />
            </div>
            <ul className="space-y-2.5 text-slate-300 font-medium">
              <li>
                <button onClick={() => navTo('service-detail', 'ai-agents')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>Autonomous AI Agents</span>
                </button>
              </li>
              <li>
                <button onClick={() => navTo('service-detail', 'cloud-devops')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>Cloud & Kubernetes DevSecOps</span>
                </button>
              </li>
              <li>
                <button onClick={() => navTo('service-detail', 'web-platforms')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>High-Performance Web Platforms</span>
                </button>
              </li>
              <li>
                <button onClick={() => navTo('service-detail', 'mobile-engineering')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>Native & Mobile Engineering</span>
                </button>
              </li>
              <li>
                <button onClick={() => navTo('service-detail', 'saas-multi-tenant')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>Modern Multi-Tenant SaaS</span>
                </button>
              </li>
              <li>
                <button onClick={() => navTo('service-detail', 'realtime-data')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>Real-Time Data Streaming</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Architecture & Case Studies */}
          <div className="lg:col-span-2 space-y-4 text-xs">
            <div 
              onClick={() => navTo('projects')}
              className="text-[#FF7A00] uppercase tracking-wider font-bold pb-2 border-b border-white/10 cursor-pointer hover:underline text-xs flex items-center justify-between"
            >
              <span>Platform</span>
              <ArrowUpRight className="w-3 h-3 text-slate-500" />
            </div>
            <ul className="space-y-2.5 text-slate-300 font-medium">
              <li>
                <button onClick={() => navTo('home', '#architecture')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>System Topology</span>
                </button>
              </li>
              <li>
                <button onClick={() => navTo('projects')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>Case Studies</span>
                </button>
              </li>
              <li>
                <button onClick={() => navTo('home', '#protocol')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>Methodology</span>
                </button>
              </li>
              <li>
                <button onClick={() => navTo('pricing')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>Pricing & Sprints</span>
                </button>
              </li>
              <li>
                <button onClick={() => navTo('about')} className="hover:text-white transition-colors text-left flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-[#FF5E2B] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span>About Us</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Comms */}
          <div className="lg:col-span-2 space-y-4 text-xs">
            <div 
              onClick={() => navTo('contact')}
              className="text-[#FF7A00] uppercase tracking-wider font-bold pb-2 border-b border-white/10 cursor-pointer hover:underline text-xs flex items-center justify-between"
            >
              <span>Direct Comms</span>
              <ArrowUpRight className="w-3 h-3 text-slate-500" />
            </div>
            <ul className="space-y-2.5 text-slate-300 font-medium">
              <li>
                <a 
                  href="mailto:founders@buildopstech.com" 
                  className="text-white font-bold hover:text-[#FF7A00] transition-colors break-all"
                >
                  founders@buildopstech.com
                </a>
              </li>
              <li className="text-slate-400">Sub-24h Response SLA</li>
              <li className="text-slate-400">Mutual NDA Sealed</li>
              <li className="text-slate-400">Principal Architect Review</li>
              <li className="pt-2">
                <button
                  onClick={() => navTo('contact')}
                  className="text-xs text-[#FF5E2B] font-semibold hover:underline flex items-center gap-1"
                >
                  <span>Book Strategy Call</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Live Systems Telemetry Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>All Systems Operational</span>
            </span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <span>p99 Stream Latency: &lt; 14ms</span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <span>Uptime SLA: 99.998%</span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <span>TLS 1.3 Secure</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors border border-white/10 text-xs"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#FF5E2B]" />
          </button>
        </div>

        {/* Legal Strip */}
        <div className="mt-6 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400 font-normal">
          <div>
            &copy; {new Date().getFullYear()} BuildOps Tech. All rights reserved. 100% Client IP Ownership Guaranteed.
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <span>Deterministic Architectures</span>
            <span>·</span>
            <span>Zero Vendor Lock-in</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
