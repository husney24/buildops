import React from 'react';
import { Check } from 'lucide-react';

export default function ExecutionProtocol() {
  const steps = [
    {
      index: '01',
      phase: 'Discovery',
      title: 'Consultation & System Audit',
      summary: 'We evaluate your goals, website performance, marketing workflows, security posture, and manual bottlenecks before recommending scope.',
      deliverables: [
        'Plain-English operational & tech audit',
        'Prioritized quick wins & risk review',
        'Single-service or partner scope alignment',
        'Tailored proposal & custom quote',
      ],
    },
    {
      index: '02',
      phase: 'Blueprint',
      title: 'Architecture & Delivery Plan',
      summary: 'We map design systems, technical SEO hierarchy, software modules, and workflow automations into clear milestones.',
      deliverables: [
        'Information architecture & UI design plan',
        'API, CRM, hosting & security specifications',
        'Clear milestone schedule & ownership model',
        'Agreed review checkpoints prior to launch',
      ],
    },
    {
      index: '03',
      phase: 'Execution',
      title: 'Build, Integrate & Harden',
      summary: 'We engineer web/mobile platforms, connect AI & CRM automations, configure DNS/hosting, and verify accessibility and speed.',
      deliverables: [
        'Responsive web/mobile & API engineering',
        'Technical SEO, metadata & schema setup',
        'Security headers, validation & backups',
        'Cross-device QA prior to production release',
      ],
    },
    {
      index: '04',
      phase: 'Stewardship',
      title: 'Manage, Maintain & Improve',
      summary: 'After launch, we stay engaged to handle website care, app maintenance, SEO, marketing campaigns, and responsive team support.',
      deliverables: [
        'Scheduled updates & uptime monitoring',
        'Continuous SEO & conversion tuning',
        'Direct technical support when questions arise',
        'Ongoing advisory as business needs evolve',
      ],
    },
  ];

  return (
    <section id="approach" className="py-20 md:py-24 bg-[#080A10] border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-white/10 pb-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider">
                Our Approach
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                How BuildOpsTech Works With You
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              Structured execution from first consultation to long-term management—with zero cookie-cutter templates or hidden handoffs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div
              key={step.index}
              className="rounded-[8px] bg-[#0A0D15] border border-white/10 hover:border-white/20 transition-colors p-6 flex flex-col justify-between"
            >
              <div className="border-b border-white/10 pb-4 mb-4">
                <div className="text-xs font-bold text-[#FF7A00] mb-1">
                  {step.index} · {step.phase}
                </div>
                <h3 className="text-base font-bold text-white font-heading leading-snug">
                  {step.title}
                </h3>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-normal mb-5 flex-1">
                {step.summary}
              </p>

              <div className="pt-4 border-t border-white/5 space-y-2">
                {step.deliverables.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0 mt-0.5" />
                    <span className="leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
