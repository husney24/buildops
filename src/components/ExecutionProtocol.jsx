import React from 'react';
import { Terminal, Shield, Zap, RefreshCw, Cpu, GitMerge, FileCode, CheckCircle2, Check } from 'lucide-react';

export default function ExecutionProtocol() {
  const steps = [
    {
      phase: 'Phase 01',
      index: '01',
      title: 'Architectural Blueprinting & Threat Modeling',
      timeframe: 'Weeks 01 – 02',
      summary: 'Before writing production code, our Principal Architects map your complete domain schema, system topology, and security perimeter under NDA.',
      deliverables: [
        'High-Level & Low-Level Architectural Design (HLD/LLD)',
        'Data Flow Diagrams & Threat Modeling Matrix',
        'Database Schema & Partitioning Strategy',
        'Formal SLA & Non-Functional Requirements Contract'
      ]
    },
    {
      phase: 'Phase 02',
      index: '02',
      title: 'Core Engine Build & Rapid Prototyping',
      timeframe: 'Weeks 03 – 06',
      summary: 'Our dedicated senior squad deploys the core transaction engine, agentic pipelines, and database kernels with CI/CD running from day zero.',
      deliverables: [
        'Working staging environment with live data mocks',
        'Automated GitHub Actions / ArgoCD deployment pipe',
        'Deterministic unit & integration test suite (>90% coverage)',
        'Weekly live sprint demo with direct engineering access'
      ]
    },
    {
      phase: 'Phase 03',
      index: '03',
      title: 'Stress Testing & Chaos Engineering',
      timeframe: 'Weeks 07 – 08',
      summary: 'We aggressively benchmark your platform under 10x peak simulated concurrency, simulate network partition failures, and execute automated pen-tests.',
      deliverables: [
        'k6 distributed load test reports (100k+ virtual users)',
        'Chaos engineering fault-injection reports',
        'Static application security testing (SAST) & dependency audit',
        'SOC-2 / ISO compliance readiness validation checklist'
      ]
    },
    {
      phase: 'Phase 04',
      index: '04',
      title: 'Zero-Downtime Deployment & Handover',
      timeframe: 'Week 09+',
      summary: 'Traffic is seamlessly shifted via DNS blue/green routing without dropping a single active packet. 100% IP and operational telemetry are transferred to your team.',
      deliverables: [
        'Zero-downtime production cutover orchestration',
        'Full Prometheus/Grafana real-time monitoring suite',
        'Comprehensive runbooks & disaster recovery playbooks',
        '30-Day post-deployment SRE warranty & standby support'
      ]
    }
  ];

  return (
    <section id="protocol" className="py-20 md:py-28 bg-[#080A10] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                Our 4-Step Process
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              We operate with mathematical rigor. No guesswork, no junior developer handoffs, no scope creep. Every project follows an audited execution pipeline.
            </p>
          </div>
        </div>

        {/* Protocol Steps Grid - 6px radius, zero shadow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div
              key={step.index}
              className="rounded-[6px] bg-[#0A0D15] border border-white/10 hover:border-white/20 transition-colors p-5 sm:p-6 flex flex-col justify-between"
            >
              {/* Step Top Bar */}
              <div className="border-b border-white/10 pb-4 mb-4">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-[#FF7A00] tracking-wide">{step.phase}</span>
                  <span className="text-slate-400 font-medium px-2 py-0.5 rounded-[3px] bg-white/5 text-[10px]">{step.timeframe}</span>
                </div>
                <div className="text-3xl font-black text-white font-heading">
                  {step.index}
                </div>
              </div>

              {/* Title & Body */}
              <div className="space-y-2 mb-5 flex-1">
                <h3 className="text-sm sm:text-base font-bold text-white font-heading tracking-tight group-hover:text-[#FF7A00] transition-colors leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {step.summary}
                </p>
              </div>

              {/* Deliverables List */}
              <div className="pt-3.5 border-t border-white/5 space-y-2">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Key Artifacts
                </div>
                {step.deliverables.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0 mt-0.5" />
                    <span className="leading-tight">{item}</span>
                  </div>
                ))}
              </div>

              {/* Bottom Verification Indicator */}
              <div className="mt-5 pt-3 border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
                <span>Milestone Gate</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Audited</span>
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
