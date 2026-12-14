import React from 'react';
import { Check } from 'lucide-react';

export default function ExecutionProtocol() {
  const steps = [
    {
      index: '01',
      phase: 'Consultation',
      title: 'Discovery & System Audit',
      summary: 'We listen to your goals, review your website, marketing, workflows, hosting, and support bottlenecks, and clarify priorities.',
      deliverables: [
        'Full tech, brand & lead flow audit',
        'Bottleneck & risk identification',
        'Prioritized action recommendations',
        'Tailored quote after consultation'
      ]
    },
    {
      index: '02',
      phase: 'Strategy',
      title: 'Architecture & Roadmap',
      summary: 'We map software architecture, brand positioning, SEO structure, and workflow automations into a clear milestone plan.',
      deliverables: [
        'Clear technical & growth roadmap',
        'UX, brand & funnel architecture',
        'CRM, hosting & integration mapping',
        'Agreed milestones before build starts'
      ]
    },
    {
      index: '03',
      phase: 'Execution',
      title: 'Build, Automate & Launch',
      summary: 'We engineer web/mobile platforms, connect AI & CRM workflows, launch SEO/marketing foundations, and harden security.',
      deliverables: [
        'Web/mobile apps & managed hosting',
        'AI workflow & CRM integrations',
        'Technical SEO & analytics setup',
        'Thorough pre-launch verification'
      ]
    },
    {
      index: '04',
      phase: 'Ongoing Care',
      title: 'Manage, Maintain & Scale',
      summary: 'We stay accountable post-launch—running marketing & operations, maintaining updates, supporting staff, and guiding expansion.',
      deliverables: [
        'Proactive updates, uptime & backups',
        'Direct ongoing team support',
        'Continuous SEO & conversion tuning',
        'Long-term technology consulting'
      ]
    }
  ];

  return (
    <section id="protocol" className="py-20 md:py-28 bg-[#080A10] border-t border-white/5 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="border-b border-white/10 pb-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider">
                How We Work
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                Consultation to Long-Term Scale
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              We tailor every scope and quote after understanding your business—never forcing one-size-fits-all packages onto unique operational needs.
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
