import React from 'react';

export default function Logo({ size = 'default', showSubtext = false, onNavigate }) {
  const isLarge = size === 'large';

  const handleClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate('home');
    }
  };

  return (
    <a
      href="/"
      onClick={handleClick}
      aria-label="BuildOpsTech Home"
      className="inline-flex items-center gap-2.5 sm:gap-3 select-none group rounded-[6px]"
    >
      {/* Precision 2x2 Brand Mark */}
      <span
        className={`${
          isLarge
            ? 'w-11 h-11 sm:w-12 sm:h-12 rounded-[7px]'
            : 'w-9 h-9 rounded-[6px]'
        } bg-[#FF5E2B] p-0.5 flex items-center justify-center shrink-0 border border-white/20 transition-transform duration-200 group-hover:scale-[1.03]`}
      >
        <svg
          viewBox="0 0 20 20"
          className={`${isLarge ? 'w-6 h-6 sm:w-7 sm:h-7' : 'w-5 h-5'}`}
          fill="none"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="3" y="3" width="6" height="6" rx="1.4" fill="white" fillOpacity="0.95" />
          <rect x="11" y="3" width="6" height="6" rx="1.4" fill="white" fillOpacity="0.45" />
          <rect x="3" y="11" width="6" height="6" rx="1.4" fill="white" fillOpacity="0.45" />
          <rect x="11" y="11" width="6" height="6" rx="1.4" fill="white" fillOpacity="0.95" />
        </svg>
      </span>

      <span className="flex flex-col justify-center">
        <span
          className={`font-heading font-black tracking-tight text-white leading-none ${
            isLarge
              ? 'text-2xl sm:text-3xl lg:text-4xl tracking-[-0.03em]'
              : 'text-xl sm:text-[22px] tracking-[-0.02em]'
          }`}
        >
          BuildOps<span className="text-[#FF5E2B]">Tech</span>
        </span>
        {showSubtext && (
          <span
            className={`font-semibold text-slate-400 uppercase leading-none ${
              isLarge
                ? 'text-[10px] sm:text-xs tracking-[0.2em] mt-1.5'
                : 'text-[9px] tracking-[0.18em] mt-1'
            }`}
          >
            Technology &amp; Growth Partner
          </span>
        )}
      </span>
    </a>
  );
}
