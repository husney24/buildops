import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import RoiScopeCalculator from '../components/RoiScopeCalculator';
import { partnerComparisonRows, homeFaqs } from '../data/siteData';

export default function PricingPage({ onOpenContact, onOpenContactWithScope }) {
  const models = [
    {
      name: 'Single Service Delivery',
      tag: 'Focused Scope',
      bestFor: 'Ideal when you need one well-defined engagement such as a business website redesign, mobile app, SEO foundation, or CRM automation.',
      includes: [
        'Discovery audit around your specific goal',
        'Clear milestone scope & timeline',
        'Production launch & verification',
        '100% client code, domain & asset ownership',
      ],
    },
    {
      name: 'Complete Ongoing Digital Management',
      tag: 'Dedicated Partnership',
      popular: true,
      bestFor: 'Built for businesses hiring BuildOpsTech continuously to run website management, app maintenance, SEO, digital marketing, security, and direct support.',
      includes: [
        'Continuous website & application management',
        'Proactive updates, security hardening & backups',
        'Ongoing SEO & digital marketing management',
        'Performance monitoring & continuous UX improvements',
        'Direct technical support & technology advisory',
      ],
    },
    {
      name: 'Multi-Service Digital Transformation',
      tag: 'Project + Care',
      bestFor: 'Designed for organizations combining web/mobile engineering, brand identity, AI automation, and cloud setup into one coordinated transformation.',
      includes: [
        'Cross-discipline technical & growth roadmap',
        'Unified design system, software & CRM workflows',
        'Technical SEO & conversion tracking built in',
        'Seamless transition into Ongoing Digital Management',
      ],
    },
  ];

  const handleSelectModel = (modelName) => {
    if (onOpenContactWithScope) {
      onOpenContactWithScope({
        projectType: modelName,
        engagementMode: modelName,
      });
    } else if (onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b border-white/10 pb-8 mb-12">
          <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-2">
            Category G · Ongoing Digital Management &amp; Partnerships
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Flexible Engagement Models &amp; Ongoing Digital Management
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Hire BuildOpsTech for a single individual service, a complete transformation project, or continuous Ongoing Digital Management—with custom quotes prepared after a focused consultation.
          </p>
        </div>

        {/* Three Engagement Models */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {models.map((model) => (
            <div
              key={model.name}
              className={`p-6 sm:p-7 rounded-[8px] flex flex-col justify-between transition-colors ${
                model.popular
                  ? 'bg-[#101420] border-2 border-[#FF5E2B]'
                  : 'bg-[#0A0D15] border border-white/10 hover:border-white/20'
              }`}
            >
              <div>
                <div className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${
                  model.popular ? 'text-[#FF7A00]' : 'text-slate-400'
                }`}>
                  {model.tag}
                </div>
                <h2 className="text-lg sm:text-xl font-black text-white font-heading mb-3 leading-snug">
                  {model.name}
                </h2>

                <div className="pb-3 mb-4 border-b border-white/10 text-xs text-emerald-400 font-semibold">
                  Tailored Scope &amp; Custom Quote After Consultation
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-5 font-normal">
                  {model.bestFor}
                </p>

                <div className="space-y-2 text-xs text-slate-300 pt-4 border-t border-white/10 mb-6">
                  {model.includes.map((inc, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0 mt-0.5" />
                      <span className="leading-snug">{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSelectModel(model.name)}
                className={`w-full py-3 rounded-[5px] text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-1.5 ${
                  model.popular
                    ? 'bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white'
                    : 'bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/15'
                }`}
              >
                <span>Request Tailored Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Individual Services vs Ongoing Management Comparison */}
        <section className="mb-16">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            Comparison
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            One-Time Projects vs. Continuous Management
          </h2>

          <div className="rounded-[8px] bg-[#0A0D15] border border-white/10 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 bg-[#0D111B]">
                  <th scope="col" className="py-4 px-5 font-semibold text-slate-400 w-1/5">Area</th>
                  <th scope="col" className="py-4 px-5 font-bold text-white font-heading w-2/5 border-l border-white/10">
                    Individual Service / Project
                  </th>
                  <th scope="col" className="py-4 px-5 font-bold text-[#FF7A00] font-heading w-2/5 border-l border-white/10">
                    Ongoing Digital Management
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {partnerComparisonRows.map((row) => (
                  <tr key={row.aspect}>
                    <th scope="row" className="py-4 px-5 font-semibold text-white align-top">{row.aspect}</th>
                    <td className="py-4 px-5 text-slate-300 leading-relaxed border-l border-white/10 align-top">{row.individual}</td>
                    <td className="py-4 px-5 text-slate-200 leading-relaxed border-l border-white/10 bg-[#FF5E2B]/[0.03] align-top">{row.ongoing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Interactive Scope Planner */}
        <div className="mb-16">
          <RoiScopeCalculator onOpenContactWithScope={onOpenContactWithScope} />
        </div>

        {/* Partnership FAQs */}
        <section>
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            Clarity
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            Common Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {homeFaqs.slice(0, 4).map((faq) => (
              <div key={faq.q} className="p-5 sm:p-6 rounded-[8px] bg-[#0A0D15] border border-white/10 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-white font-heading">{faq.q}</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
