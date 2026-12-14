import React from 'react';
import { ArrowUpRight, ArrowRight, ArrowUp, Mail } from 'lucide-react';
import Logo from './Logo';
import { serviceCategories } from '../data/siteData';

export default function Footer({ onNavigate, onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navTo = (page, target) => {
    if (onNavigate) {
      onNavigate(page, target);
      if (target && page === 'home') {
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
      {/* Pre-Footer Consultation Banner */}
      <div className="border-b border-white/10 bg-[#07080D] relative z-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-medium text-[#FF7A00]">
                Start With a Conversation
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight leading-tight">
                Ready to build, automate, manage, and scale your business operations?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-normal leading-relaxed">
                Tell us what your business needs right now. Every proposal and quote is tailored around your exact goals following a focused discovery consultation.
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
                <span>Request Consultation</span>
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
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-5 space-y-5">
            <Logo size="large" showSubtext={false} onClick={() => navTo('home')} />

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm font-normal">
              BuildOps Tech is an end-to-end business growth, technology, digital transformation, and ongoing management partner—helping businesses build, automate, market, secure, and maintain their operations.
            </p>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-4 text-xs">
            <button
              onClick={() => navTo('services', 'all')}
              className="text-white font-semibold pb-2 border-b border-white/10 hover:text-[#FF7A00] transition-colors w-full flex items-center justify-between text-left"
            >
              <span>Service Categories</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
            </button>
            <ul className="space-y-2.5 text-slate-400 font-normal">
              {serviceCategories.map((cat) => (
                <li key={cat.id}>
                  <button onClick={() => navTo('services', cat.id)} className="hover:text-white transition-colors text-left">
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button onClick={() => navTo('services', 'all')} className="text-slate-200 font-semibold hover:text-[#FF7A00] transition-colors text-left">
                  All 12 Services →
                </button>
              </li>
            </ul>
          </div>

          {/* Partnership Links */}
          <div className="lg:col-span-2 space-y-4 text-xs">
            <div className="text-white font-semibold pb-2 border-b border-white/10">
              Company
            </div>
            <ul className="space-y-2.5 text-slate-400 font-normal">
              <li>
                <button onClick={() => navTo('projects')} className="hover:text-white transition-colors text-left">
                  Solution Blueprints
                </button>
              </li>
              <li>
                <button onClick={() => navTo('home', '#architecture')} className="hover:text-white transition-colors text-left">
                  Operations Lifecycle
                </button>
              </li>
              <li>
                <button onClick={() => navTo('engagement')} className="hover:text-white transition-colors text-left">
                  How We Partner
                </button>
              </li>
              <li>
                <button onClick={() => navTo('about')} className="hover:text-white transition-colors text-left">
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-2 space-y-4 text-xs">
            <div className="text-white font-semibold pb-2 border-b border-white/10">
              Direct Contact
            </div>
            <ul className="space-y-2.5 text-slate-400 font-normal">
              <li>
                <a
                  href="mailto:founders@buildopstech.com"
                  className="text-slate-200 font-medium hover:text-[#FF7A00] transition-colors break-all"
                >
                  founders@buildopstech.com
                </a>
              </li>
              <li>Tailored Scoped Quotes</li>
              <li>Full Client Ownership</li>
              <li>Ongoing Care &amp; Support</li>
              <li className="pt-1">
                <button
                  onClick={() => navTo('contact')}
                  className="text-xs text-[#FF7A00] font-semibold hover:underline flex items-center gap-1"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} BuildOps Tech. All rights reserved. Complete Ownership &amp; Transparent Delivery.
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
      </div>
    </footer>
  );
}
