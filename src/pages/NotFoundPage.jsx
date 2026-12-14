import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFoundPage({ onNavigate }) {
  const handleLink = (e, page) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigate) onNavigate(page);
  };

  return (
    <div className="pt-32 pb-28 bg-[#07080B] text-slate-100 min-h-[75vh] flex items-center">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl rounded-[8px] bg-[#0A0D15] border border-white/15 p-8 sm:p-10 space-y-5">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
            404 · Page Not Found
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white font-heading tracking-tight">
            The Page You Requested Could Not Be Found.
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            The URL may have moved or been mistyped. Use the links below to explore BuildOpsTech services, ongoing management partnerships, or get in touch.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="/"
              onClick={(e) => handleLink(e, 'home')}
              className="px-5 py-3 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return Home</span>
            </a>
            <a
              href="/services"
              onClick={(e) => handleLink(e, 'services')}
              className="px-5 py-3 rounded-[6px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-white font-medium text-xs inline-flex items-center gap-2 transition-colors"
            >
              <span>Browse Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, 'contact')}
              className="px-5 py-3 rounded-[6px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-white font-medium text-xs inline-flex items-center gap-2 transition-colors"
            >
              <span>Contact Us</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
