import React from 'react';

export default function CookieBanner({ visible, onChoice, onNavigate }) {
  const handlePolicyLink = (e, page) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and storage preferences"
      className="fixed bottom-0 inset-x-0 z-40 bg-white/[0.09] backdrop-blur-xl border-t border-white/20 shadow-[0_-12px_36px_rgba(0,0,0,0.45)] text-xs"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-slate-200 leading-snug font-normal">
          <span className="text-white font-semibold mr-1.5">Privacy &amp; Essential Storage:</span>
          BuildOpsTech uses essential browser storage strictly for site preferences—no third-party ad trackers run here.{' '}
          <a
            href="/cookies"
            onClick={(e) => handlePolicyLink(e, 'cookies')}
            className="text-[#FF8C38] hover:underline whitespace-nowrap font-medium"
          >
            Cookie Policy
          </a>{' '}
          &middot;{' '}
          <a
            href="/privacy"
            onClick={(e) => handlePolicyLink(e, 'privacy')}
            className="text-[#FF8C38] hover:underline whitespace-nowrap font-medium"
          >
            Privacy Policy
          </a>
        </p>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onChoice('acknowledged')}
            className="px-4 py-1.5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold transition-colors whitespace-nowrap"
          >
            Acknowledge
          </button>
          <button
            type="button"
            onClick={() => onChoice('essential-only')}
            className="px-4 py-1.5 rounded-[5px] bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 text-white font-medium transition-colors whitespace-nowrap"
          >
            Essential Only
          </button>
        </div>
      </div>
    </aside>
  );
}
