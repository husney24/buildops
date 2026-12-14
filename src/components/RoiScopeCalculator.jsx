import React, { useState } from 'react';
import { ArrowRight, Check, Layers, ShieldCheck } from 'lucide-react';

export default function RoiScopeCalculator({ onOpenContactWithScope }) {
  const [selectedAreas, setSelectedAreas] = useState(['Web & Mobile Apps', 'AI & Workflow Automation']);
  const [businessStage, setBusinessStage] = useState('Established Business Scaling Operations');
  const [engagementStyle, setEngagementStyle] = useState('Ongoing All-In-One Partner');

  const needAreas = [
    'Web & Mobile Apps',
    'AI & Workflow Automation',
    'Digital Marketing & Funnels',
    'Search Engine Optimization (SEO)',
    'Branding & Design Systems',
    'Business & CRM Management',
    'Proactive Maintenance & Support',
    'Managed Hosting & Security',
    'Technology & Growth Consulting',
  ];

  const businessStages = [
    { id: 'New Venture / Rebrand', label: 'New Venture / Launch', detail: 'Starting clean from the ground up' },
    { id: 'Growing Team', label: 'Growing Service Team', detail: 'Needs steady leads & automation' },
    { id: 'Established Business Scaling Operations', label: 'Established Operations', detail: 'Consolidating tools, growth & care' },
  ];

  const engagementStyles = [
    { id: 'Ongoing All-In-One Partner', label: 'All-In-One Partner', detail: 'Build, growth & ongoing management' },
    { id: 'Specific Transformation + Care', label: 'Project + Care Plan', detail: 'Focused build with monthly care' },
    { id: 'Advisory & System Audit First', label: 'Consulting Audit First', detail: 'Roadmap prior to implementation' },
  ];

  const toggleArea = (area) => {
    setSelectedAreas(prev =>
      prev.includes(area)
        ? (prev.length > 1 ? prev.filter(a => a !== area) : prev)
        : [...prev, area]
    );
  };

  const handleLaunchWithScope = () => {
    if (!onOpenContactWithScope) return;
    onOpenContactWithScope({
      projectType: 'Complete Growth, Technology & Management Consultation',
      selectedCapabilities: selectedAreas,
      businessStage,
      engagementStyle,
    });
  };

  return (
    <section id="estimator" className="py-16 bg-[#080A10] border border-white/10 rounded-[6px] p-6 sm:p-8 relative">
      <div className="border-b border-white/10 pb-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight">
              Consultation &amp; Needs Planner
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed font-normal">
            Select everything your business wants us to handle so our first consultation starts focused on your priorities. Quotes are tailored after reviewing your needs.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2.5">
            <div className="text-xs text-slate-300 font-semibold tracking-wider flex items-center justify-between">
              <span>01. Select Business Needs &amp; Services (Multi-Select):</span>
              <span className="text-[#FF7A00] font-bold">{selectedAreas.length} Selected</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {needAreas.map(area => {
                const isSelected = selectedAreas.includes(area);
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => toggleArea(area)}
                    className={`p-3 rounded-[5px] border text-left transition-colors text-xs flex items-start justify-between gap-2 ${
                      isSelected
                        ? 'bg-[#141A28] border-[#FF5E2B] text-white font-semibold'
                        : 'bg-[#0B0E16] border-white/10 text-slate-300 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <span className="leading-snug">{area}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs text-slate-300 font-semibold tracking-wider">
              02. Current Business Stage:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {businessStages.map(st => {
                const isSelected = businessStage === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setBusinessStage(st.id)}
                    className={`p-3.5 rounded-[5px] border text-left transition-colors ${
                      isSelected
                        ? 'bg-[#141A28] border-[#FF5E2B] text-white'
                        : 'bg-[#0B0E16] border-white/10 text-slate-300 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <div className="font-bold text-xs mb-0.5 font-heading">{st.label}</div>
                    <div className="text-[11px] text-slate-400">{st.detail}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs text-slate-300 font-semibold tracking-wider">
              03. Preferred Partnership Style:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {engagementStyles.map(ct => {
                const isSelected = engagementStyle === ct.id;
                return (
                  <button
                    key={ct.id}
                    type="button"
                    onClick={() => setEngagementStyle(ct.id)}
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

        <div className="lg:col-span-5 bg-[#0C0F17] rounded-[6px] border border-white/15 p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
            <span className="text-[#FF7A00] font-bold uppercase tracking-wider">Your Consultation Brief</span>
            <span className="text-emerald-400 font-semibold">Custom Quote</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/[0.02] rounded-[5px] border border-white/10 p-3.5">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span>Focus Areas</span>
              </div>
              <div className="text-2xl font-black text-white font-heading">{selectedAreas.length}</div>
              <div className="text-[10px] text-emerald-400 font-medium mt-0.5">Unified Scope</div>
            </div>

            <div className="bg-white/[0.02] rounded-[5px] border border-white/10 p-3.5">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span>Pricing Model</span>
              </div>
              <div className="text-sm font-black text-white font-heading mt-1">Tailored Quote</div>
              <div className="text-[10px] text-slate-400 font-medium mt-0.5">After Consultation</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
              Selected Capabilities:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedAreas.map((area) => (
                <span key={area} className="px-2.5 py-1 rounded-[4px] bg-white/[0.04] border border-white/10 text-[11px] text-slate-200">
                  {area}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed border-t border-white/10 pt-3">
            We do not publish generic pricing tables because every business has different systems, goals, and ongoing support requirements. Complete your consultation request to receive a tailored proposal.
          </p>

          <button
            onClick={handleLaunchWithScope}
            className="w-full py-3.5 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold text-xs uppercase tracking-wider transition-opacity flex items-center justify-center gap-1.5"
          >
            <span>Continue To Business Enquiry</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
