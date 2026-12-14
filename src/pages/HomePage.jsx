import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import ExecutionProtocol from '../components/ExecutionProtocol';
import ProjectsShowcase from '../components/ProjectsShowcase';
import ContactSection from '../components/ContactSection';
import {
  partnerComparisonRows,
  industriesData,
  techStackGroups,
  homeFaqs,
} from '../data/siteData';

export default function HomePage({
  onOpenContact,
  onSelectProject,
  onNavigateService,
  onNavigateProject,
  onNavigate,
}) {
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const whyReasons = [
    {
      num: '01',
      title: 'One Accountable Partner',
      detail: 'Websites, software, AI automation, SEO, digital marketing, hosting, and support aligned inside one cohesive team.',
    },
    {
      num: '02',
      title: 'Built for Long-Term Ownership',
      detail: 'Clean engineering, full codebase ownership, and zero template clutter or vendor lock-in.',
    },
    {
      num: '03',
      title: 'Plain-English Transparency',
      detail: 'Clear deliverables, honest labeling, and pragmatic recommendations tied to commercial priorities.',
    },
    {
      num: '04',
      title: 'Continuous Partnership Mindset',
      detail: 'Stay supported after launch with Ongoing Digital Management, updates, security, and proactive improvements.',
    },
  ];

  const handleLink = (e, page, target) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page, target);
    }
  };

  return (
    <>
      <Hero onOpenContact={onOpenContact} onNavigate={onNavigate} />

      <ServicesSection
        onOpenContact={onOpenContact}
        onNavigateService={onNavigateService}
        onNavigate={onNavigate}
      />

      {/* Why BuildOpsTech */}
      <section className="py-20 md:py-24 bg-[#080A10] border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[8px] bg-[#0B0E17] border border-white/15 overflow-hidden">
            <div className="h-[2px] w-full bg-gradient-to-r from-[#FF5E2B] via-[#FF7A00] to-transparent" />
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="space-y-4">
                  <div className="text-xs font-semibold text-[#FF7A00] tracking-wider uppercase">
                    Why BuildOpsTech
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading tracking-tight leading-[1.15]">
                    A Technology Partner Built to Stay Accountable After Launch.
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    Many agencies build a site, send an invoice, and disappear. BuildOpsTech partners with international businesses across single projects or ongoing operations—combining software engineering, marketing visibility, automation, and continuous technical care under one roof.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="/contact"
                    onClick={(e) => handleLink(e, 'contact')}
                    className="px-6 py-3.5 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors inline-flex items-center gap-2"
                  >
                    <span>Request a Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/about"
                    onClick={(e) => handleLink(e, 'about')}
                    className="px-6 py-3.5 rounded-[6px] bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-xs border border-white/15 transition-colors inline-flex items-center gap-2"
                  >
                    <span>About Our Approach</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 bg-[#080B12]/70">
                {whyReasons.map((item, idx) => (
                  <div
                    key={item.num}
                    className={`p-6 sm:p-7 flex flex-col justify-between space-y-3 ${
                      idx % 2 === 0 ? 'sm:border-r border-white/10' : ''
                    } ${idx < 2 ? 'border-b border-white/10' : 'border-b sm:border-b-0 border-white/10 last:border-b-0'}`}
                  >
                    <span className="text-xs font-bold text-[#FF7A00] font-heading">{item.num}</span>
                    <div>
                      <h3 className="text-sm font-bold text-white font-heading mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-normal">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Individual Services vs Complete Management */}
      <section className="py-20 md:py-24 bg-[#07080B] border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-b border-white/10 pb-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider">
                Flexible Hiring Models
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-heading">
                Individual Services vs. Ongoing Digital Management
              </h2>
            </div>
            <a
              href="/ongoing-management"
              onClick={(e) => handleLink(e, 'ongoing-management')}
              className="text-xs font-semibold text-[#FF7A00] hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>Compare Full Partnership Options</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-[8px] bg-[#0A0D15] border border-white/10 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 bg-[#0D111B]">
                  <th scope="col" className="py-4 px-5 font-semibold text-slate-400 w-1/5">
                    Dimension
                  </th>
                  <th scope="col" className="py-4 px-5 font-bold text-white font-heading w-2/5 border-l border-white/10">
                    Individual Service or Project
                  </th>
                  <th scope="col" className="py-4 px-5 font-bold text-[#FF7A00] font-heading w-2/5 border-l border-white/10">
                    Complete Ongoing Digital Management
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {partnerComparisonRows.map((row) => (
                  <tr key={row.aspect}>
                    <th scope="row" className="py-4 px-5 font-semibold text-white align-top">
                      {row.aspect}
                    </th>
                    <td className="py-4 px-5 text-slate-300 leading-relaxed border-l border-white/10 align-top">
                      {row.individual}
                    </td>
                    <td className="py-4 px-5 text-slate-200 leading-relaxed border-l border-white/10 bg-[#FF5E2B]/[0.03] align-top">
                      {row.ongoing}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ExecutionProtocol />

      <ProjectsShowcase
        onSelectProject={onSelectProject}
        onNavigateProject={onNavigateProject}
        onNavigate={onNavigate}
      />

      {/* Industries & Technology Stack */}
      <section className="py-20 md:py-24 bg-[#080A10] border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Industries We Support */}
          <div>
            <div className="border-b border-white/10 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider">
                  Who We Help
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading tracking-tight">
                  Industries &amp; Teams We Support
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                Serving growing companies internationally with clear workflows across websites, mobile platforms, automation, and managed marketing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {industriesData.map((ind) => (
                <div key={ind.title} className="p-6 rounded-[8px] bg-[#0A0D15] border border-white/10 space-y-2">
                  <h3 className="text-base font-bold text-white font-heading">{ind.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">{ind.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div>
            <div className="border-b border-white/10 pb-6 mb-8">
              <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-2">
                Technology Stack
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading tracking-tight">
                Proven Engineering &amp; Growth Foundations
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {techStackGroups.map((stack) => (
                <div key={stack.group} className="p-6 rounded-[8px] bg-[#0A0D15] border border-white/10 space-y-3">
                  <h3 className="text-sm font-bold text-white font-heading border-b border-white/10 pb-2.5">
                    {stack.group}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {stack.items.map((tech) => (
                      <li key={tech} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0" />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ongoing Management Partnership Spotlight */}
      <section className="py-20 md:py-24 bg-[#07080B] border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[8px] bg-[#0C101A] border border-[#FF5E2B]/35 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider">
                Dedicated Technology Partnership
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading tracking-tight">
                Ongoing Digital Management Across Your Entire Online Stack
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl font-normal">
                Stop coordinating separate contractors for website changes, bug fixes, SEO rankings, marketing campaigns, hosting uptime, and security updates. BuildOpsTech manages and improves your digital operations continuously so your team stays focused on customers.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="/ongoing-management"
                  onClick={(e) => handleLink(e, 'ongoing-management')}
                  className="px-6 py-3 rounded-[6px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
                >
                  <span>Explore Ongoing Management</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/service/ongoing-digital-management"
                  onClick={(e) => handleLink(e, 'service-detail', 'ongoing-digital-management')}
                  className="px-5 py-3 rounded-[6px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-medium text-xs inline-flex items-center gap-2 transition-colors"
                >
                  <span>View Included Deliverables</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                'Website Management',
                'Application Maintenance',
                'Direct Technical Support',
                'SEO Management',
                'Digital Marketing Care',
                'Security & Updates',
                'Performance Monitoring',
                'Continuous Improvements',
              ].map((item) => (
                <div key={item} className="p-3.5 rounded-[6px] bg-[#080B12] border border-white/10 flex items-center gap-2.5 text-slate-200 font-medium">
                  <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="py-20 md:py-24 bg-[#080A10] border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-b border-white/10 pb-6 mb-10">
            <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-2">
              Frequently Asked Questions
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-heading">
              Clarity Before You Reach Out
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {homeFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full py-2 text-left flex items-center justify-between gap-4 group"
                  >
                    <span className="text-sm sm:text-base font-bold text-white group-hover:text-[#FF7A00] transition-colors font-heading">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#FF5E2B]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pt-2 pb-2 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl font-normal">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
