import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, ChevronDown, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { serviceCategories, servicesData } from '../data/siteData';

const topLinks = [
  { label: 'Blueprints', page: 'projects' },
  { label: 'How We Partner', page: 'engagement' },
  { label: 'About', page: 'about' },
];

function ServicesDropdown({ onNavigateService, onNavigateCategory, onClose }) {
  const [activeCatId, setActiveCatId] = useState(serviceCategories[0].id);

  const activeCategory = serviceCategories.find(c => c.id === activeCatId) || serviceCategories[0];
  const categoryServices = servicesData.filter(s => s.category === activeCatId);

  return (
    <div
      className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[640px] max-w-[calc(100vw-32px)]
                 bg-[#0C0E18] border border-white/[0.1] rounded-[8px] overflow-hidden z-50"
      style={{ boxShadow: '0 32px 64px rgba(0,0,0,0.65)' }}
    >
      <div className="grid grid-cols-12 min-h-[320px]">
        {/* Left: Clean Typographic Category Selector (No Colored Icon Boxes) */}
        <div className="col-span-5 py-3 border-r border-white/[0.08] flex flex-col justify-between">
          <div>
            <p className="px-4 pb-2 text-[11px] font-medium text-slate-500">
              Service Categories
            </p>
            {serviceCategories.map((cat) => {
              const isActive = activeCatId === cat.id;
              return (
                <button
                  key={cat.id}
                  onMouseEnter={() => setActiveCatId(cat.id)}
                  onClick={() => { onNavigateCategory(cat.id); onClose(); }}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors ${
                    isActive ? 'bg-white/[0.06] border-l-2 border-[#FF5E2B]' : 'hover:bg-white/[0.03] border-l-2 border-transparent'
                  }`}
                >
                  <span className="min-w-0">
                    <span className={`block text-[13px] font-semibold leading-tight ${isActive ? 'text-white' : 'text-slate-300'}`}>
                      {cat.shortName}
                    </span>
                    <span className="block text-[11px] text-slate-500 leading-tight mt-0.5 truncate">
                      {cat.name}
                    </span>
                  </span>
                  {isActive && <ArrowRight className="w-3.5 h-3.5 ml-2 shrink-0 text-[#FF5E2B]" />}
                </button>
              );
            })}
          </div>

          <div className="px-4 pt-3 border-t border-white/[0.07]">
            <button
              onClick={() => { onNavigateCategory('all'); onClose(); }}
              className="w-full py-2 px-3 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] text-xs font-semibold text-white flex items-center justify-between transition-colors"
            >
              <span>All 12 Services</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7A00]" />
            </button>
          </div>
        </div>

        {/* Right: Clean Individual Service Links */}
        <div className="col-span-7 flex flex-col justify-between p-5 bg-[#09090D]">
          <div>
            <div className="mb-3 pb-3 border-b border-white/[0.07]">
              <div className="text-xs font-semibold text-[#FF7A00]">
                {activeCategory.name}
              </div>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                {activeCategory.description}
              </p>
            </div>

            <div className="divide-y divide-white/[0.05]">
              {categoryServices.map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => { onNavigateService(srv.id); onClose(); }}
                  className="w-full py-3 px-2 rounded-[4px] hover:bg-white/[0.04] text-left transition-colors flex items-center justify-between gap-3 group"
                >
                  <div>
                    <div className="text-[13px] font-semibold text-white group-hover:text-[#FF7A00] transition-colors">
                      {srv.title}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                      {srv.tagline}
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#FF5E2B] shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px]">
            <span className="text-slate-500">Tailored quotes after consultation</span>
            <button
              onClick={() => { onNavigateCategory(activeCategory.id); onClose(); }}
              className="text-[#FF7A00] font-semibold hover:underline flex items-center gap-1"
            >
              <span>View Category</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Navbar({ currentPage, onNavigate, onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobServOpen, setMobServOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setDropOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const go = (page, target) => {
    setMenuOpen(false);
    setDropOpen(false);
    if (onNavigate) onNavigate(page, target);
  };

  const goService = (id) => {
    setMenuOpen(false);
    setDropOpen(false);
    if (onNavigate) onNavigate('service-detail', id);
  };

  const goCategory = (catId) => {
    setMenuOpen(false);
    setDropOpen(false);
    if (onNavigate) onNavigate('services', catId);
  };

  const isServActive = ['services', 'service-detail'].includes(currentPage);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`transition-all duration-300 ${
        scrolled
          ? 'bg-[#07080B]/95 backdrop-blur-2xl border-b border-white/[0.07] shadow-[0_1px_0_rgba(255,255,255,0.03)]'
          : 'bg-transparent'
      }`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[62px] flex items-center justify-between gap-6">
          <div className="shrink-0">
            <Logo size="default" showSubtext={false} onClick={() => go('home')} />
          </div>

          <nav className="hidden lg:flex items-center gap-1 sm:gap-2" ref={wrapRef}>
            <div className="relative">
              <button
                onMouseEnter={() => setDropOpen(true)}
                onClick={() => setDropOpen(!dropOpen)}
                className={`flex items-center gap-1.5 py-2 px-3 text-[14px] font-medium transition-colors duration-200 whitespace-nowrap group ${
                  isServActive || dropOpen ? 'text-white font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropOpen ? 'rotate-180 text-[#FF5E2B]' : 'text-slate-500 group-hover:text-white'
                  }`}
                />
              </button>

              {dropOpen && (
                <div onMouseLeave={() => setDropOpen(false)}>
                  <ServicesDropdown
                    onNavigateService={goService}
                    onNavigateCategory={goCategory}
                    onClose={() => setDropOpen(false)}
                  />
                </div>
              )}
            </div>

            {topLinks.map((l) => {
              const active = currentPage === l.page && !l.target;
              return (
                <button
                  key={l.label}
                  onClick={() => go(l.page, l.target)}
                  className={`py-2 px-3 text-[14px] font-medium transition-colors duration-200 whitespace-nowrap ${
                    active ? 'text-white font-semibold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => { if (onNavigate) onNavigate('contact'); else onOpenContact(); }}
              className="hidden sm:flex items-center gap-1.5 h-9 px-4 bg-[#FF5E2B] hover:bg-[#e84f20] active:scale-[0.97] text-white text-[13px] font-semibold rounded-[6px] transition-all whitespace-nowrap"
            >
              Book Consultation
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-[6px] border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white transition-colors"
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[62px] bg-[#0A0B10]/98 backdrop-blur-2xl border-b border-white/10 z-40 overflow-y-auto max-h-[calc(100vh-62px)]">
          <div className="max-w-[480px] mx-auto px-5 py-5 space-y-1">
            <button
              onClick={() => setMobServOpen(!mobServOpen)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-[6px] text-[14px] font-medium text-slate-300 hover:text-white hover:bg-white/[0.04] transition-colors"
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform ${mobServOpen ? 'rotate-180 text-[#FF5E2B]' : ''}`} />
            </button>

            {mobServOpen && (
              <div className="ml-3 pl-3 border-l-2 border-[#FF5E2B]/30 space-y-3 py-2">
                {serviceCategories.map((cat) => (
                  <div key={cat.id} className="space-y-1">
                    <button
                      onClick={() => goCategory(cat.id)}
                      className="text-xs font-semibold text-[#FF7A00] px-2 text-left block"
                    >
                      {cat.shortName}
                    </button>
                    {servicesData
                      .filter(s => s.category === cat.id)
                      .map((srv) => (
                        <button
                          key={srv.id}
                          onClick={() => goService(srv.id)}
                          className="w-full text-left px-2 py-1.5 rounded-[4px] text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.04] block transition-colors"
                        >
                          {srv.title}
                        </button>
                      ))}
                  </div>
                ))}
                <button
                  onClick={() => goCategory('all')}
                  className="px-2 py-1.5 text-[12px] font-semibold text-[#FF7A00] hover:text-white text-left block"
                >
                  View All Services →
                </button>
              </div>
            )}

            {topLinks.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.page, l.target)}
                className={`w-full text-left px-3 py-2.5 text-[14px] font-medium transition-colors ${
                  currentPage === l.page && !l.target
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}

            <div className="pt-4 mt-2 border-t border-white/[0.07]">
              <button
                onClick={() => { setMenuOpen(false); if (onNavigate) onNavigate('contact'); else onOpenContact(); }}
                className="w-full h-11 flex items-center justify-center gap-2 bg-[#FF5E2B] hover:bg-[#e84f20] text-white text-[13px] font-bold rounded-[6px] transition-colors"
              >
                Book Consultation <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
