import React, { useState } from 'react';
import { ArrowRight, Check, Users, Clock } from 'lucide-react';

export default function RoiScopeCalculator({ onOpenContactWithScope }) {
  const [projectType, setProjectType] = useState('agentic');
  const [scaleTier, setScaleTier] = useState('growth');
  const [complianceLevel, setComplianceLevel] = useState('soc2');

  const projectTypes = [
    { id: 'agentic', label: 'Autonomous AI Agents & RAG Swarms', baseWeeks: 5, complexity: 'High' },
    { id: 'saas', label: 'Multi-Tenant SaaS / Core Web Platform', baseWeeks: 7, complexity: 'Medium-High' },
    { id: 'cloud', label: 'Cloud Infrastructure & Kubernetes DevSecOps', baseWeeks: 4, complexity: 'Critical' },
    { id: 'mobile', label: 'Native / Cross-Platform Mobile Suite', baseWeeks: 6, complexity: 'High' },
  ];

  const scaleTiers = [
    { id: 'early', label: 'Early-Stage / MVP', multiplier: 0.9, traffic: '< 25k Active Users' },
    { id: 'growth', label: 'High-Growth Scale', multiplier: 1.2, traffic: '50k - 500k Active Users' },
    { id: 'enterprise', label: 'Enterprise Concurrency', multiplier: 1.6, traffic: '1M+ Concurrent Users' },
  ];

  const complianceTiers = [
    { id: 'standard', label: 'Standard Enterprise Grade', detail: 'OWASP Top 10 + TLS 1.3' },
    { id: 'soc2', label: 'SOC-2 Type II & ISO 27001 Ready', detail: 'Audit Logs + RBAC + Vault' },
    { id: 'hipaa', label: 'FinTech / HIPAA Regulated', detail: 'Zero-Knowledge + Field Encryption' },
  ];

  // Dynamic calculations
  const selectedProj = projectTypes.find(p => p.id === projectType);
  const selectedScale = scaleTiers.find(s => s.id === scaleTier);
  const totalWeeks = Math.round(selectedProj.baseWeeks * selectedScale.multiplier);

  const getPod = () => {
    if (scaleTier === 'enterprise') {
      return [
        '1 Principal Systems Architect (Direct Lead oversight)',
        '2 Senior Distributed Backend Engineers (Go / Python)',
        '1 Senior Frontend Architect (Next.js / React)',
        '1 Dedicated Cloud SRE / DevSecOps Engineer',
      ];
    } else if (projectType === 'agentic') {
      return [
        '1 AI Systems Architect (LangGraph / Vector pipelines)',
        '2 Full-Stack Engineers (Python / Next.js / FastAPI)',
        '1 Cloud & Evaluation Engineer',
      ];
    } else {
      return [
        '1 Lead Systems Architect',
        '2 Senior Full-Stack Engineers',
        '1 Cloud Infrastructure Engineer',
      ];
    }
  };

  const handleLaunchWithScope = () => {
    if (!onOpenContactWithScope) return;
    const scopeData = {
      projectType: selectedProj.label,
      scaleTier: selectedScale.label,
      complianceLevel: complianceTiers.find(c => c.id === complianceLevel)?.label,
      estimatedWeeks: `${totalWeeks} Weeks`,
    };
    onOpenContactWithScope(scopeData);
  };

  return (
    <section id="estimator" className="py-20 md:py-28 bg-[#080A10] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight">
                Project Scope Estimator
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              Transparent scope assessment. Configure your architectural parameters to calculate the optimal engineering pod composition and sprint delivery roadmap.
            </p>
          </div>
        </div>

        {/* Interactive Configuration Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Matrix */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Project Type */}
            <div className="space-y-2.5">
              <div className="text-xs text-slate-300 font-semibold tracking-wider flex items-center justify-between">
                <span>01. Select Architectural Domain:</span>
                <span className="text-[#FF7A00] font-bold">Required</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {projectTypes.map(pt => {
                  const isSelected = projectType === pt.id;
                  return (
                    <button
                      key={pt.id}
                      onClick={() => setProjectType(pt.id)}
                      className={`p-3.5 rounded-[5px] border text-left transition-colors ${
                        isSelected
                          ? 'bg-[#141A28] border-[#FF5E2B] text-white'
                          : 'bg-[#0B0E16] border-white/10 text-slate-300 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <div className="font-bold text-xs mb-0.5 font-heading">{pt.label}</div>
                      <div className="text-[11px] text-slate-400">Complexity: {pt.complexity}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Scale & Concurrency */}
            <div className="space-y-2.5">
              <div className="text-xs text-slate-300 font-semibold tracking-wider">
                02. Target Concurrency & Traffic Tier:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {scaleTiers.map(st => {
                  const isSelected = scaleTier === st.id;
                  return (
                    <button
                      key={st.id}
                      onClick={() => setScaleTier(st.id)}
                      className={`p-3.5 rounded-[5px] border text-left transition-colors ${
                        isSelected
                          ? 'bg-[#141A28] border-[#FF5E2B] text-white'
                          : 'bg-[#0B0E16] border-white/10 text-slate-300 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <div className="font-bold text-xs mb-0.5 font-heading">{st.label}</div>
                      <div className="text-[11px] text-slate-400">{st.traffic}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Security & Compliance */}
            <div className="space-y-2.5">
              <div className="text-xs text-slate-300 font-semibold tracking-wider">
                03. Security & Compliance Posture:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {complianceTiers.map(ct => {
                  const isSelected = complianceLevel === ct.id;
                  return (
                    <button
                      key={ct.id}
                      onClick={() => setComplianceLevel(ct.id)}
                      className={`p-3.5 rounded-[5px] border text-left transition-colors ${
                        isSelected
                          ? 'bg-[#141A28] border-[#FF5E2B] text-white'
                          : 'bg-[#0B0E16] border-white/10 text-slate-300 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <div className="font-bold text-xs mb-0.5 font-heading">{ct.label}</div>
                      <div className="text-[11px] text-slate-400">{ct.detail}</div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Scope Output Summary Card - 6px radius, zero shadow */}
          <div className="lg:col-span-5 bg-[#0C0F17] rounded-[6px] border border-white/15 p-6">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5 text-xs">
              <span className="text-[#FF7A00] font-bold uppercase tracking-wider">Estimated Pod Configuration</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Ready</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-white/[0.02] rounded-[5px] border border-white/10 p-3.5">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>Timeline</span>
                </div>
                <div className="text-2xl font-black text-white font-heading">{totalWeeks} Weeks</div>
                <div className="text-[10px] text-emerald-400 font-medium mt-0.5">To Production Release</div>
              </div>

              <div className="bg-white/[0.02] rounded-[5px] border border-white/10 p-3.5">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>Pod Size</span>
                </div>
                <div className="text-2xl font-black text-white font-heading">4 - 5 Engineers</div>
                <div className="text-[10px] text-slate-400 font-medium mt-0.5">Dedicated Squad</div>
              </div>
            </div>

            {/* Recommended Pod Lineup */}
            <div className="space-y-2 mb-5">
              <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                Assigned Engineering Squad:
              </div>
              <div className="space-y-1.5">
                {getPod().map((member, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                    <span className="text-[#FF7A00] font-bold text-[10px] mt-0.5">0{idx + 1} •</span>
                    <span className="leading-snug">{member}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sprint Guarantees */}
            <div className="pt-3.5 border-t border-white/10 space-y-2 text-xs text-slate-300 mb-5">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Weekly live demo build deploy & direct Slack channel</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>100% Code Ownership, CI/CD scripts & IP transfer</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>30-Day Post-Launch SRE Monitoring & Hotfix Warranty</span>
              </div>
            </div>

            <button
              onClick={handleLaunchWithScope}
              className="w-full py-3.5 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold text-xs uppercase tracking-wider transition-opacity flex items-center justify-center gap-1.5"
            >
              <span>Lock This Scope & Initiate Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
