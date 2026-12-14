import React from 'react';
import { ArrowRight, ArrowUp, Mail } from 'lucide-react';
import Logo from './Logo';
import { serviceCategories } from '../data/siteData';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (e, page, target) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page, target);
    }
  };

  return (
    <footer className="bg-[#05060A] border-t border-white/10 text-slate-300 relative overflow-hidden">
      {/* Pre-Footer Consultation Banner */}
      <div className="border-b border-white/10 bg-[#07080D]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider">
                Start a Conversation
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight leading-tight">
                Ready for one accountable technology and digital growth partner?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                Engage BuildOpsTech for a single specialist service, a complete software and marketing build, or Ongoing Digital Management tailored around your business goals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/contact"
                onClick={(e) => handleLink(e, 'contact')}
                className="px-6 py-3 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors inline-flex items-center gap-2 group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="mailto:founders@buildopstech.com"
                className="px-5 py-3 rounded-[6px] bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-xs border border-white/10 hover:border-white/20 transition-colors inline-flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span>founders@buildopstech.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-5">
            <Logo size="large" showSubtext={true} onNavigate={onNavigate} />

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm font-normal">
              BuildOpsTech is an international technology and digital growth partner helping businesses design, build, automate, market, secure, and continuously manage their digital operations.
            </p>
          </div>

          {/* Categories A-G */}
          <div className="lg:col-span-3 space-y-4 text-xs">
            <div className="text-white font-semibold pb-2 border-b border-white/10">
              Services (Categories A–G)
            </div>
            <ul className="space-y-2 text-slate-400 font-normal">
              {serviceCategories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`/services/${cat.id}`}
                    onClick={(e) => handleLink(e, 'services', cat.id)}
                    className="hover:text-white transition-colors"
                  >
                    {cat.code}. {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Content */}
          <div className="lg:col-span-2 space-y-4 text-xs">
            <div className="text-white font-semibold pb-2 border-b border-white/10">
              Company
            </div>
            <ul className="space-y-2.5 text-slate-400 font-normal">
              <li>
                <a href="/ongoing-management" onClick={(e) => handleLink(e, 'ongoing-management')} className="hover:text-white transition-colors">
                  Ongoing Management
                </a>
              </li>
              <li>
                <a href="/portfolio" onClick={(e) => handleLink(e, 'portfolio')} className="hover:text-white transition-colors">
                  Portfolio &amp; Blueprints
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => handleLink(e, 'blog')} className="hover:text-white transition-colors">
                  Blog &amp; Insights
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, 'about')} className="hover:text-white transition-colors">
                  About BuildOpsTech
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, 'contact')} className="hover:text-white transition-colors">
                  Request a Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="lg:col-span-3 space-y-4 text-xs">
            <div className="text-white font-semibold pb-2 border-b border-white/10">
              Legal &amp; Direct Contact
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
              <li>
                <a href="/privacy" onClick={(e) => handleLink(e, 'privacy')} className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/cookies" onClick={(e) => handleLink(e, 'cookies')} className="hover:text-white transition-colors">
                  Cookie &amp; Storage Policy
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => handleLink(e, 'terms')} className="hover:text-white transition-colors">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} BuildOpsTech. All rights reserved.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white transition-colors border border-white/10 text-xs"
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
