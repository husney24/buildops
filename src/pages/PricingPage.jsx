import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import RoiScopeCalculator from '../components/RoiScopeCalculator';

export default function PricingPage({ onOpenContact, onOpenContactWithScope }) {
  const tiers = [
    {
      name: 'Architectural Discovery Sprint',
      price: '$12,500',
      timeline: '2 Weeks',
      bestFor: 'Founders needing formal HLD/LLD blueprints, threat modeling, and technical feasibility validation.',
      includes: [
        'Complete High-Level & Low-Level Architecture (HLD/LLD)',
        'Database Schema, Partitioning & Indexing strategy',
        'Data Flow Diagrams & Threat Modeling Matrix',
        'Direct 1-on-1 strategy sessions with Principal Systems Architects',
        'Clickable production-grade system prototype',
        '100% IP & Documentation handover'
      ]
    },
    {
      name: 'Full Core Build Sprint',
      price: '$28,000 - $45,000',
      timeline: '4 to 8 Weeks',
      popular: true,
      bestFor: 'End-to-end production build of Autonomous AI Swarms, Cloud Infrastructure, or SaaS Platform.',
      includes: [
        'Dedicated senior engineering pod (3-4 senior engineers)',
        'Deterministic AI pipelines or Kubernetes infrastructure',
        'Automated CI/CD with GitOps (GitHub Actions / ArgoCD)',
        'Comprehensive unit & integration tests (>90% coverage)',
        'Weekly live production sprint demos',
        '30-Day post-deployment SRE warranty & standby support'
      ]
    },
    {
      name: 'Dedicated Senior Engineering SWAT',
      price: '$18,000 / Month',
      timeline: 'Monthly Retainer',
      bestFor: 'Venture-backed startups requiring continuous senior engineering capacity and architectural leadership.',
      includes: [
        'Dedicated Principal Architect + Senior Systems Engineer',
        'Continuous feature delivery & infrastructure scaling',
        'Direct Slack/Discord access with sub-hour response SLA',
        'Production incident escalation & zero-downtime rollouts',
        'Quarterly SOC-2 / ISO compliance & threat modeling reviews',
        'Zero long-term lock-in (Cancel anytime with 30-day notice)'
      ]
    }
  ];

  const faqs = [
    {
      q: 'How fast can we start a sprint?',
      a: 'We onboard new clients within 5-7 business days following discovery review and mutual NDA execution.'
    },
    {
      q: 'Do you outsource any engineering work?',
      a: 'Zero. Every single line of code and architectural decision is executed 100% in-house by our senior engineering team led by our Principal Systems Architects.'
    },
    {
      q: 'Who owns the intellectual property?',
      a: 'You own 100% of all code, documentation, Terraform scripts, and design assets from the moment they are committed. We sign mutual NDAs before any technical discussion.'
    },
    {
      q: 'What happens after launch?',
      a: 'Every sprint includes an automated 30-day post-launch warranty with dedicated SRE monitoring and free hotfixes for any regressions.'
    }
  ];

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Predictable Engineering Pricing
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            No bloated agency retainers. No junior hour padding. Fixed-scope, sprint-based pricing with direct Principal Architect execution.
          </p>
        </div>

        {/* Pricing Tiers Grid - 6px radius, zero shadow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`p-6 sm:p-7 rounded-[6px] flex flex-col justify-between relative transition-colors ${
                tier.popular
                  ? 'bg-[#101420] border-2 border-[#FF5E2B]'
                  : 'bg-[#0A0D15] border border-white/10 hover:border-white/20'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 right-5 -translate-y-1/2 bg-[#FF5E2B] text-white font-bold text-[10px] px-2.5 py-0.5 rounded-[3px] uppercase tracking-wider">
                  Recommended Tier
                </div>
              )}

              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Sprint Tier
                </div>
                <h3 className="text-lg sm:text-xl font-black text-white font-heading mb-3 leading-snug">
                  {tier.name}
                </h3>

                <div className="p-3.5 rounded-[5px] bg-white/[0.02] border border-white/10 mb-4">
                  <div className="text-2xl font-black text-white font-heading">{tier.price}</div>
                  <div className="text-xs text-slate-400 mt-0.5 font-medium">Timeline: {tier.timeline}</div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-5 font-normal">
                  {tier.bestFor}
                </p>

                <div className="space-y-2 text-xs text-slate-300 pt-4 border-t border-white/10 mb-6">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1.5">
                    Included In This Tier:
                  </div>
                  {tier.includes.map((inc, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0 mt-0.5" />
                      <span className="leading-snug">{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onOpenContact}
                className={`w-full py-3 rounded-[5px] text-xs font-semibold uppercase tracking-wider transition-opacity flex items-center justify-center gap-1.5 ${
                  tier.popular
                    ? 'bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white'
                    : 'bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/15'
                }`}
              >
                <span>Select This Sprint</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Embedded Dynamic Calculator */}
        <div className="mb-16">
          <RoiScopeCalculator onOpenContactWithScope={onOpenContactWithScope} />
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-wider mb-2">
            Common Inquiries
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight mb-6">
            Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq, i) => (
              <div key={i} className="p-5 sm:p-6 rounded-[6px] bg-[#0A0D15] border border-white/10 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                  {faq.q}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
