import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, ChevronDown, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { serviceCategories, servicesData } from '../data/siteData';

const topLinks = [
  { label: 'Ongoing Management', page: 'ongoing-management', href: '/ongoing-management' },
  { label: 'Portfolio', page: 'portfolio', href: '/portfolio' },
  { label: 'Blog', page: 'blog', href: '/blog' },
  { label: 'About', page: 'about', href: '/about' },
];

function ServicesDropdown({ onNavigate, onClose }) {
  const [activeCatId, setActiveCatId] = useState(serviceCategories[0].id);

  const activeCategory = serviceCategories.find((c) => c.id === activeCatId) || serviceCategories[0];
  const categoryServices = servicesData.filter((s) => s.category === activeCatId);

  const handleLink = (e, page, target) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page, target);
    onClose();
  };

  return (
    <div
      id="desktop-services-menu"
      role="region"
      aria-label="Service categories and offerings"
      className="absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-[720px] max-w-[calc(100vw-32px)] bg-[#0B0E17] border border-white/[0.12] rounded-[8px] overflow-hidden z-50 shadow-[0_32px_64px_rgba(0,0,0,0.8)]"
    >
      <div className="grid grid-cols-12 min-h-[360px]">
        {/* Left: All 7 Categories (A-G) */}
        <div className="col-span-5 py-2.5 border-r border-white/[0.08] flex flex-col justify-between bg-[#090B12]">
          <div>
            <p className="px-4 py-1.5 text-[11px] font-medium text-slate-500">
              Service Categories (A–G)
            </p>
            {serviceCategories.map((cat) => {
              const isActive = activeCatId === cat.id;
              return (
                <a
                  key={cat.id}
                  href={`/services/${cat.id}`}
                  onMouseEnter={() => setActiveCatId(cat.id)}
                  onFocus={() => setActiveCatId(cat.id)}
                  onClick={(e) => handleLink(e, 'services', cat.id)}
                  className={`w-full flex items-center justify-between px-4 py-2 text-left transition-colors ${
                    isActive
                      ? 'bg-white/[0.06] border-l-2 border-[#FF5E2B] text-white'
                      : 'hover:bg-white/[0.03] border-l-2 border-transparent text-slate-300'
                  }`}
                >
                  <span className="min-w-0 flex items-center gap-2">
                    <span className={`text-[11px] font-bold shrink-0 ${isActive ? 'text-[#FF7A00]' : 'text-slate-500'}`}>
                      {cat.code}.
                    </span>
                    <span className="text-[13px] font-semibold truncate">{cat.shortName}</span>
                  </span>
                  {isActive && <ArrowRight className="w-3.5 h-3.5 ml-2 shrink-0 text-[#FF5E2B]" />}
                </a>
              );
            })}
          </div>

          <div className="px-3.5 pt-2.5 mt-2 border-t border-white/[0.07]">
            <a
              href="/services"
              onClick={(e) => handleLink(e, 'services', 'all')}
              className="w-full py-2 px-3 rounded-[5px] bg-white/[0.04] hover:bg-white/[0.08] text-xs font-semibold text-white flex items-center justify-between transition-colors"
            >
              <span>View All Service Categories</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7A00]" />
            </a>
          </div>
        </div>

        {/* Right: Category Summary & Dedicated Pages */}
        <div className="col-span-7 flex flex-col justify-between p-5 bg-[#08090E]">
          <div>
            <div className="mb-3 pb-3 border-b border-white/[0.07]">
              <div className="text-xs font-semibold text-[#FF7A00]">
                {activeCategory.code}. {activeCategory.name}
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {activeCategory.description}
              </p>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {categoryServices.map((srv) => (
                <a
                  key={srv.id}
                  href={`/service/${srv.id}`}
                  onClick={(e) => handleLink(e, 'service-detail', srv.id)}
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
                </a>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-white/[0.06]">
              <div className="text-[11px] font-medium text-slate-500 mb-1.5">Included capabilities:</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {activeCategory.capabilities.join(' · ')}
              </p>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px]">
            <span className="text-slate-500">Single service or full management</span>
            <a
              href={`/services/${activeCategory.id}`}
              onClick={(e) => handleLink(e, 'services', activeCategory.id)}
              className="text-[#FF7A00] font-semibold hover:underline flex items-center gap-1"
            >
              <span>Explore {activeCategory.shortName}</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Navbar({ currentPage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobServOpen, setMobServOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setDropOpen(false);
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setDropOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLink = (e, page, target) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMenuOpen(false);
    setDropOpen(false);
    if (onNavigate) onNavigate(page, target);
  };

  const isServActive = ['services', 'service-detail'].includes(currentPage);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[6px] focus:bg-[#FF5E2B] focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <div
        className={`transition-colors duration-200 ${
          scrolled
            ? 'bg-[#07080B]/95 backdrop-blur-xl border-b border-white/[0.08]'
            : 'bg-[#07080B]/80 backdrop-blur-md border-b border-white/[0.04]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between gap-6">
          <div className="shrink-0">
            <Logo size="default" showSubtext={false} onNavigate={onNavigate} />
          </div>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1.5" ref={wrapRef}>
            <div className="relative">
              <button
                type="button"
                aria-expanded={dropOpen}
                aria-controls="desktop-services-menu"
                onMouseEnter={() => setDropOpen(true)}
                onClick={() => setDropOpen(!dropOpen)}
                className={`flex items-center gap-1.5 py-2 px-3 text-[14px] font-medium transition-colors whitespace-nowrap group rounded-[5px] ${
                  isServActive || dropOpen ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropOpen ? 'rotate-180 text-[#FF5E2B]' : 'text-slate-400 group-hover:text-white'
                  }`}
                />
              </button>

              {dropOpen && (
                <div onMouseLeave={() => setDropOpen(false)}>
                  <ServicesDropdown
                    onNavigate={onNavigate}
                    onClose={() => setDropOpen(false)}
                  />
                </div>
              )}
            </div>

            {topLinks.map((link) => {
              const active =
                currentPage === link.page ||
                (link.page === 'blog' && currentPage === 'blog-post') ||
                (link.page === 'portfolio' && currentPage === 'project-detail');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLink(e, link.page)}
                  className={`py-2 px-3 text-[14px] font-medium transition-colors whitespace-nowrap rounded-[5px] ${
                    active ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/contact"
              onClick={(e) => handleLink(e, 'contact')}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 bg-[#FF5E2B] hover:bg-[#e84f20] text-white text-[13px] font-semibold rounded-[6px] transition-colors whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-[6px] border border-white/15 bg-white/[0.03] text-slate-200 hover:text-white transition-colors"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-x-0 top-[64px] bg-[#090B12] border-b border-white/10 z-40 overflow-y-auto max-h-[calc(100vh-64px)]"
        >
          <div className="max-w-[540px] mx-auto px-5 py-5 space-y-1">
            <button
              type="button"
              aria-expanded={mobServOpen}
              onClick={() => setMobServOpen(!mobServOpen)}
              className="w-full flex items-center justify-between px-3 py-3 rounded-[6px] text-[14px] font-medium text-slate-200 hover:text-white hover:bg-white/[0.04] transition-colors"
            >
              <span>Services (Categories A–G)</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobServOpen ? 'rotate-180 text-[#FF5E2B]' : ''}`} />
            </button>

            {mobServOpen && (
              <div className="ml-3 pl-3 border-l-2 border-[#FF5E2B]/40 space-y-3 py-2">
                {serviceCategories.map((cat) => (
                  <div key={cat.id} className="space-y-1">
                    <a
                      href={`/services/${cat.id}`}
                      onClick={(e) => handleLink(e, 'services', cat.id)}
                      className="text-xs font-semibold text-[#FF7A00] px-2 block"
                    >
                      {cat.code}. {cat.name}
                    </a>
                    {servicesData
                      .filter((s) => s.category === cat.id)
                      .map((srv) => (
                        <a
                          key={srv.id}
                          href={`/service/${srv.id}`}
                          onClick={(e) => handleLink(e, 'service-detail', srv.id)}
                          className="w-full text-left px-2 py-1.5 rounded-[4px] text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.04] block transition-colors"
                        >
                          {srv.title}
                        </a>
                      ))}
                  </div>
                ))}
                <a
                  href="/services"
                  onClick={(e) => handleLink(e, 'services', 'all')}
                  className="px-2 py-1.5 text-[12px] font-semibold text-[#FF7A00] hover:text-white block"
                >
                  Browse Full Services Directory →
                </a>
              </div>
            )}

            {topLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLink(e, link.page)}
                className={`block px-3 py-2.5 text-[14px] font-medium transition-colors rounded-[6px] ${
                  currentPage === link.page
                    ? 'text-white font-semibold bg-white/[0.04]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 mt-2 border-t border-white/[0.08]">
              <a
                href="/contact"
                onClick={(e) => handleLink(e, 'contact')}
                className="w-full h-11 flex items-center justify-center gap-2 bg-[#FF5E2B] hover:bg-[#e84f20] text-white text-[13px] font-bold rounded-[6px] transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
