import React, { useState, useEffect, useRef } from 'react';
import {
  Menu, X, ArrowUpRight, ChevronDown,
  Cpu, Cloud, Globe, Smartphone, Database, BarChart3, Paintbrush, Boxes, ArrowRight
} from 'lucide-react';
import Logo from './Logo';

/* ─── Service catalogue ─────────────────────────────────────────────────── */
const servicesMenu = [
  { id: 'ai-agents',              label: 'Autonomous AI Agents',        short: 'Multi-agent swarms & deterministic pipelines', icon: Cpu,        accent: '#FF5E2B', metric: '< 15ms p99',      stack: 'LangGraph · DSPy · Qdrant' },
  { id: 'cloud-devops',           label: 'Cloud & DevSecOps',           short: 'Multi-region Kubernetes & zero-downtime infra', icon: Cloud,       accent: '#3B82F6', metric: '99.999% SLA',    stack: 'AWS · GCP · Terraform' },
  { id: 'web-platforms',          label: 'High-Performance Web',        short: 'Next.js 15, Edge computing & micro-frontends',  icon: Globe,       accent: '#FF7A00', metric: '100 Lighthouse', stack: 'React 19 · Next.js · Edge' },
  { id: 'mobile-engineering',     label: 'Mobile Engineering',          short: 'Offline-first native & cross-platform apps',    icon: Smartphone,  accent: '#F59E0B', metric: '60/120 FPS',     stack: 'React Native · Flutter · Swift' },
  { id: 'saas-multi-tenant',      label: 'SaaS Platforms',              short: 'Multi-tenant engines, RBAC & usage metering',   icon: Boxes,       accent: '#8B5CF6', metric: 'Schema Isolation',stack: 'PostgreSQL · Stripe · Auth0' },
  { id: 'realtime-data',          label: 'Real-Time Data Systems',      short: 'Kafka streams, ClickHouse OLAP & live analytics',icon: BarChart3,  accent: '#EC4899', metric: '50k+ inserts/s', stack: 'Kafka · ClickHouse · Flink' },
  { id: 'api-microservices',      label: 'APIs & Microservices',        short: 'gRPC, GraphQL federation & sub-10ms handlers',  icon: Database,    accent: '#10B981', metric: 'Sub-10ms RPC',   stack: 'Go · gRPC · GraphQL' },
  { id: 'product-design-systems', label: 'Design Systems',              short: 'Enterprise UX & automated token pipelines',     icon: Paintbrush,  accent: '#FF5E2B', metric: 'WCAG AAA',       stack: 'Figma · Storybook · Tailwind' },
];

const topLinks = [
  { label: 'Case Studies', page: 'projects' },
  { label: 'Architecture', page: 'home', target: '#architecture' },
  { label: 'Pricing',      page: 'pricing' },
];

/* ─── Mega-dropdown ─────────────────────────────────────────────────────── */
function MegaMenu({ onNavigate, onClose }) {
  const [active, setActive] = useState(servicesMenu[0]);

  return (
    <div
      className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[680px] max-w-[calc(100vw-32px)]
                 bg-[#0C0E18] border border-white/[0.09] rounded-[10px] overflow-hidden z-50"
      style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.04)' }}
    >
      <div className="flex h-[380px]">

        {/* Left list */}
        <div className="w-[300px] shrink-0 overflow-y-auto py-3 border-r border-white/[0.07]">
          <p className="px-4 pb-2 text-[10px] font-semibold text-slate-600 uppercase tracking-widest">
            All Capabilities
          </p>
          {servicesMenu.map((s) => {
            const Icon = s.icon;
            const on = active.id === s.id;
            return (
              <button
                key={s.id}
                onMouseEnter={() => setActive(s)}
                onClick={() => { onNavigate(s.id); onClose(); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${on ? 'bg-white/[0.055]' : 'hover:bg-white/[0.03]'}`}
              >
                <span
                  className="w-7 h-7 rounded-[5px] flex items-center justify-center shrink-0"
                  style={{ background: on ? s.accent + '22' : 'rgba(255,255,255,0.05)' }}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: on ? s.accent : '#6b7280' }} />
                </span>
                <span className="min-w-0">
                  <span className={`block text-[13px] font-medium leading-tight ${on ? 'text-white' : 'text-slate-300'}`}>
                    {s.label}
                  </span>
                  <span className="block text-[11px] text-slate-500 leading-tight mt-0.5 truncate">
                    {s.short}
                  </span>
                </span>
                {on && <ArrowRight className="w-3.5 h-3.5 ml-auto shrink-0" style={{ color: s.accent }} />}
              </button>
            );
          })}
        </div>

        {/* Right preview */}
        <div className="flex-1 flex flex-col p-6 bg-[#09090D]">
          {/* Icon + headline */}
          <div
            className="w-11 h-11 rounded-[7px] flex items-center justify-center mb-4"
            style={{ background: active.accent + '1A', border: `1px solid ${active.accent}30` }}
          >
            {React.createElement(active.icon, { className: 'w-5 h-5', style: { color: active.accent } })}
          </div>

          <h3 className="text-[15px] font-bold text-white leading-tight mb-1">{active.label}</h3>
          <p className="text-[12px] text-slate-400 leading-relaxed mb-5">{active.short}</p>

          {/* Metric pill */}
          <div
            className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-[5px] text-[12px] font-semibold mb-4"
            style={{ background: active.accent + '18', color: active.accent, border: `1px solid ${active.accent}28` }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: active.accent }} />
            {active.metric}
          </div>

          {/* Stack line */}
          <p className="text-[11px] text-slate-600 mb-auto">{active.stack}</p>

          {/* CTA */}
          <button
            onClick={() => { onNavigate(active.id); onClose(); }}
            className="mt-5 w-full py-2.5 rounded-[6px] text-[12px] font-bold text-white flex items-center justify-center gap-1.5 transition-opacity hover:opacity-85"
            style={{ background: active.accent }}
          >
            Explore Service
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* All services link */}
          <button
            onClick={() => { onNavigate && onClose(); }}
            className="mt-2 text-[11px] text-slate-600 hover:text-slate-400 transition-colors flex items-center justify-center gap-1"
          >
            Browse all 8 services <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Navbar ────────────────────────────────────────────────────────────── */
export default function Navbar({ currentPage, onNavigate, onOpenContact }) {
  const [scrolled, setScrolled]         = useState(false);
  const [menuOpen, setMenuOpen]         = useState(false);
  const [dropOpen, setDropOpen]         = useState(false);
  const [mobServOpen, setMobServOpen]   = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* close mega-menu on outside click */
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

  const isServActive = ['services', 'service-detail'].includes(currentPage);

  /* ── render ── */
  return (
    <header className="fixed inset-x-0 top-0 z-50">

      {/* Main bar */}
      <div className={`transition-all duration-300 ${
        scrolled
          ? 'bg-[#07080B]/95 backdrop-blur-2xl border-b border-white/[0.07] shadow-[0_1px_0_rgba(255,255,255,0.03)]'
          : 'bg-transparent'
      }`}>
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[62px] flex items-center justify-between gap-6">

          {/* ── Logo ── */}
          <div className="shrink-0">
            <Logo size="default" showSubtext={false} onClick={() => go('home')} />
          </div>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-1 sm:gap-2" ref={wrapRef}>

            {/* Services trigger */}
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
                  <MegaMenu onNavigate={goService} onClose={() => setDropOpen(false)} />
                </div>
              )}
            </div>

            {/* Other links */}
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

          {/* ── Right side ── */}
          <div className="flex items-center gap-3">
            {/* CTA – desktop */}
            <button
              onClick={() => { if (onNavigate) onNavigate('contact'); else onOpenContact(); }}
              className="hidden sm:flex items-center gap-1.5 h-9 px-4 bg-[#FF5E2B] hover:bg-[#e84f20] active:scale-[0.97] text-white text-[13px] font-semibold rounded-[6px] transition-all whitespace-nowrap"
            >
              Start a Project
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-[6px] border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white transition-colors"
            >
              {menuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[62px] bg-[#0A0B10]/98 backdrop-blur-2xl border-b border-white/10 z-40 overflow-y-auto max-h-[calc(100vh-62px)]">
          <div className="max-w-[480px] mx-auto px-5 py-5 space-y-1">
            {/* services accordion */}
            <button
              onClick={() => setMobServOpen(!mobServOpen)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-[6px] text-[14px] font-medium text-slate-300 hover:text-white hover:bg-white/[0.04] transition-colors"
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform ${mobServOpen ? 'rotate-180 text-[#FF5E2B]' : ''}`} />
            </button>

            {mobServOpen && (
              <div className="ml-4 pl-4 border-l-2 border-[#FF5E2B]/30 space-y-0.5 py-1">
                {servicesMenu.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.id}
                      onClick={() => goService(s.id)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[5px] text-[13px] text-slate-400 hover:text-white hover:bg-white/[0.04] transition-colors text-left"
                    >
                      <Icon className="w-4 h-4 shrink-0" style={{ color: s.accent }} />
                      {s.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* other links */}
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

            {/* CTA */}
            <div className="pt-4 mt-2 border-t border-white/[0.07]">
              <button
                onClick={() => { setMenuOpen(false); if (onNavigate) onNavigate('contact'); else onOpenContact(); }}
                className="w-full h-11 flex items-center justify-center gap-2 bg-[#FF5E2B] hover:bg-[#e84f20] text-white text-[13px] font-bold rounded-[6px] transition-colors"
              >
                Start a Project <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
