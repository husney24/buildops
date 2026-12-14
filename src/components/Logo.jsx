import React from 'react';

export default function Logo({ size = 'default', showSubtext = false, onClick }) {
  const isLarge = size === 'large';
  
  return (
    <div 
      onClick={onClick}
      className="inline-flex items-center gap-3 select-none group cursor-pointer"
    >
      {/* Precision 2x2 Architecture Emblem */}
      <div 
        className={`${
          isLarge 
            ? 'w-12 h-12 sm:w-14 sm:h-14 rounded-[7px]' 
            : 'w-9 h-9 sm:w-10 sm:h-10 rounded-[6px]'
        } bg-[#FF5E2B] p-0.5 flex items-center justify-center shrink-0 border border-white/20 transition-transform duration-200 group-hover:scale-[1.03]`}
      >
        <svg 
          viewBox="0 0 20 20" 
          className={`${isLarge ? 'w-7 h-7 sm:w-8 sm:h-8' : 'w-5 h-5'} transition-transform duration-200`} 
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="3" y="3" width="6" height="6" rx="1.4" fill="white" fillOpacity="0.95" />
          <rect x="11" y="3" width="6" height="6" rx="1.4" fill="white" fillOpacity="0.45" />
          <rect x="3" y="11" width="6" height="6" rx="1.4" fill="white" fillOpacity="0.45" />
          <rect x="11" y="11" width="6" height="6" rx="1.4" fill="white" fillOpacity="0.95" />
        </svg>
      </div>

      {/* Bold Large Typography Branding */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-2 leading-none">
          <span 
            className={`font-heading font-black tracking-tight text-white ${
              isLarge 
                ? 'text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em]' 
                : 'text-xl sm:text-2xl tracking-[-0.02em]'
            }`}
          >
            BuildOps<span className="text-[#FF5E2B]">.</span>
          </span>
          <span 
            className={`font-black uppercase tracking-wider text-white bg-[#FF5E2B] rounded-[3px] sm:rounded-[4px] leading-none ${
              isLarge 
                ? 'text-xs sm:text-sm px-2.5 py-1' 
                : 'text-[10px] sm:text-[11px] px-1.5 py-0.5'
            }`}
          >
            TECH
          </span>
        </div>
        {showSubtext && (
          <span 
            className={`font-semibold text-slate-400 uppercase leading-none ${
              isLarge 
                ? 'text-[11px] sm:text-xs tracking-[0.26em] mt-1.5' 
                : 'text-[9px] tracking-[0.22em] mt-1'
            }`}
          >
            GROWTH &amp; TECH PARTNER
          </span>
        )}
      </div>
    </div>
  );
}
