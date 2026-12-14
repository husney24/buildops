import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import RoiScopeCalculator from '../components/RoiScopeCalculator';

export default function PricingPage({ onOpenContact, onOpenContactWithScope }) {
  const models = [
    {
      name: 'Digital Transformation & Core Build',
      tag: 'Project Engagement',
      bestFor: 'Ideal for companies building a new web or mobile platform, refreshing brand positioning, launching SEO, or automating key workflows.',
      includes: [
        'Discovery audit of current operations & bottlenecks',
        'Custom scoped milestones tailored to your priorities',
        'Full implementation across agreed tech & growth deliverables',
        '100% ownership of source code, brand assets & domain setups',
        'Smooth handover or seamless transition into ongoing care'
      ]
    },
    {
      name: 'Complete Growth & Management Partner',
      tag: 'All-In-One Retainer',
      popular: true,
      bestFor: 'Designed for ambitious businesses hiring BuildOps Tech as their unified technology, marketing, operations, maintenance, and support partner.',
      includes: [
        'Dedicated partner across software, AI automation & operations',
        'Ongoing digital marketing, SEO & conversion improvements',
        'Business workflow, CRM & tool management support',
        'Managed hosting, security hardening & proactive maintenance',
        'Direct ongoing troubleshooting & priority consulting'
      ]
    },
    {
      name: 'Consulting, Care & Technical Support',
      tag: 'Ongoing Stewardship',
      bestFor: 'For teams that already have digital assets live and need reliable hosting, security protection, updates, support, or strategic consulting.',
      includes: [
        'Scheduled dependency, backup & uptime monitoring',
        'Security posture audits, access controls & hardening',
        'Direct team troubleshooting & rapid bug resolution',
        'Regular performance tuning & technical SEO upkeep',
        'Strategic technology & growth advisory sessions'
      ]
    }
  ];

  const consultationSteps = [
    {
      step: '01',
      title: 'Share Your Business Needs',
      desc: 'Fill out our consultation enquiry form outlining what you want to build, improve, automate, or hand off to a reliable partner.'
    },
    {
      step: '02',
      title: 'Focused Discovery Call',
      desc: 'We review your current systems, workflows, and growth targets directly with you—with zero sales fluff or templated pitches.'
    },
    {
      step: '03',
      title: 'Tailored Proposal & Quote',
      desc: 'You receive a clear roadmap and custom quote matched precisely to your priorities, timeline, and desired level of ongoing support.'
    }
  ];

  const faqs = [
    {
      q: 'Why do you tailor quotes after a consultation instead of listing public prices?',
      a: 'Every business has different existing tools, team size, automation complexity, and ongoing support expectations. Scoping after a conversation prevents overpaying for features you do not need or under-scoping critical operations.'
    },
    {
      q: 'Can we hire BuildOps Tech to handle everything instead of just a website?',
      a: 'Yes. Many businesses partner with us across software builds, AI automation, digital marketing, SEO, branding, CRM operations management, hosting, maintenance, security, and ongoing support.'
    },
    {
      q: 'Do we keep ownership of our accounts, code, and brand materials?',
      a: 'Always. Every codebase, domain, hosting account, brand file, and marketing asset remains 100% owned by your business with zero vendor lock-in.'
    },
    {
      q: 'Can we start with an initial audit or consulting phase before committing to a full retainer?',
      a: 'Yes. You can begin with a focused technology and growth consulting engagement to clarify priorities and receive a phased roadmap before deciding on implementation.'
    }
  ];

  const handleSelectModel = (modelName) => {
    if (onOpenContactWithScope) {
      onOpenContactWithScope({
        projectType: modelName,
        engagementStyle: modelName,
      });
    } else if (onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="border-b border-white/10 pb-6 mb-12">
          <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-2">
            How Partnerships Work
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Partnerships &amp; Tailored Consultations
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            We do not publish generic price tags because your business is not generic. Every engagement, deliverable roadmap, and quote is tailored after an initial discovery consultation.
          </p>
        </div>

        {/* How Consultation Scoping Works */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {consultationSteps.map((s) => (
            <div key={s.step} className="p-6 rounded-[8px] bg-[#0A0D15] border border-white/10 space-y-2">
              <div className="text-xs font-bold text-[#FF7A00]">Step {s.step}</div>
              <h2 className="text-base font-bold text-white font-heading">{s.title}</h2>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Engagement Models Grid (Zero Public Pricing, Zero Floating Pill Badges) */}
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
                <h3 className="text-lg sm:text-xl font-black text-white font-heading mb-3 leading-snug">
                  {model.name}
                </h3>

                <div className="pb-3 mb-4 border-b border-white/10 text-xs text-emerald-400 font-semibold">
                  Custom Quote Tailored After Consultation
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
                onClick={() => handleSelectModel(model.name)}
                className={`w-full py-3 rounded-[5px] text-xs font-semibold tracking-wide transition-opacity flex items-center justify-center gap-1.5 ${
                  model.popular
                    ? 'bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white'
                    : 'bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/15'
                }`}
              >
                <span>Request Tailored Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Business Needs & Scope Planner */}
        <div className="mb-16">
          <RoiScopeCalculator onOpenContactWithScope={onOpenContactWithScope} />
        </div>

        {/* FAQ */}
        <div className="mb-12">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            Partnership Clarity
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            Common Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq, i) => (
              <div key={i} className="p-5 sm:p-6 rounded-[8px] bg-[#0A0D15] border border-white/10 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-white font-heading">{faq.q}</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
