import React, { useState } from 'react';
import { Check, ArrowRight, Layers, ShieldCheck } from 'lucide-react';

export default function RoiScopeCalculator({ onOpenContactWithScope }) {
  const [selectedAreas, setSelectedAreas] = useState([
    'Web & Software Development',
    'Ongoing Digital Management',
  ]);
  const [businessStage, setBusinessStage] = useState('Growing Organization');
  const [engagementStyle, setEngagementStyle] = useState('Complete Ongoing Digital Management');

  const needAreas = [
    'Web & Software Development',
    'Mobile Application Development',
    'UI/UX, Branding & Creative',
    'Digital Marketing & SEO',
    'AI & Business Automation',
    'Cloud Hosting & Security',
    'Ongoing Digital Management',
    'Technology Consulting',
  ];

  const businessStages = [
    { id: 'Early / Launching', label: 'New Venture', detail: 'Launching flagship brand & site' },
    { id: 'Growing Organization', label: 'Growing Business', detail: 'Modernizing & adding leads' },
    { id: 'Scaling Operations', label: 'Scaling Operations', detail: 'Unifying multi-channel tech' },
  ];

  const engagementStyles = [
    { id: 'Single Service or Focused Project', label: 'Focused Project', detail: 'Clear one-time scope' },
    { id: 'Project Build + Ongoing Management', label: 'Build + Care', detail: 'Delivery plus maintenance' },
    { id: 'Complete Ongoing Digital Management', label: 'Ongoing Partner', detail: 'Continuous all-in-one care' },
  ];

  const toggleArea = (area) => {
    setSelectedAreas((prev) =>
      prev.includes(area)
        ? (prev.length > 1 ? prev.filter((a) => a !== area) : prev)
        : [...prev, area]
    );
  };

  const handleLaunchWithScope = () => {
    if (!onOpenContactWithScope) return;
    onOpenContactWithScope({
      projectType:
        selectedAreas.length === 1
          ? selectedAreas[0]
          : 'Complete Digital Transformation & Management',
      selectedCapabilities: selectedAreas,
      businessStage,
      engagementMode: engagementStyle,
    });
  };

  return (
    <section id="scope-planner" className="bg-[#080A10] border border-white/10 rounded-[8px] p-6 sm:p-8 relative">
      <div className="border-b border-white/10 pb-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight">
              Consultation &amp; Partnership Planner
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed font-normal">
            Choose the capabilities you want BuildOpsTech to handle so we can tailor your consultation agenda accurately.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2.5">
            <div className="text-xs text-slate-300 font-semibold flex items-center justify-between">
              <span>1. Select Required Disciplines (Multi-Select):</span>
              <span className="text-[#FF7A00] font-bold">{selectedAreas.length} Selected</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {needAreas.map((area) => {
                const isSelected = selectedAreas.includes(area);
                return (
                  <button
                    key={area}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleArea(area)}
                    className={`p-3 rounded-[5px] border text-left transition-colors text-xs flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-[#141A28] border-[#FF5E2B] text-white font-semibold'
                        : 'bg-[#0B0E16] border-white/10 text-slate-300 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <span className="leading-snug">{area}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs text-slate-300 font-semibold">
              2. Business Stage:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {businessStages.map((st) => {
                const isSelected = businessStage === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    aria-pressed={isSelected}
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
            <div className="text-xs text-slate-300 font-semibold">
              3. Engagement Preference:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {engagementStyles.map((ct) => {
                const isSelected = engagementStyle === ct.id;
                return (
                  <button
                    key={ct.id}
                    type="button"
                    aria-pressed={isSelected}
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
            <span className="text-[#FF7A00] font-bold uppercase tracking-wider">Consultation Summary</span>
            <span className="text-emerald-400 font-semibold">Custom Quote</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/[0.02] rounded-[5px] border border-white/10 p-3.5">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span>Selected Areas</span>
              </div>
              <div className="text-2xl font-black text-white font-heading">{selectedAreas.length}</div>
              <div className="text-[10px] text-emerald-400 font-medium mt-0.5">Unified Scope</div>
            </div>

            <div className="bg-white/[0.02] rounded-[5px] border border-white/10 p-3.5">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span>Scoping Model</span>
              </div>
              <div className="text-sm font-black text-white font-heading mt-1">Tailored Quote</div>
              <div className="text-[10px] text-slate-400 font-medium mt-0.5">After Consultation</div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-slate-300">
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
              Included Focus:
            </div>
            <p className="leading-relaxed">{selectedAreas.join(' · ')}</p>
          </div>

          <button
            type="button"
            onClick={handleLaunchWithScope}
            className="w-full py-3.5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Pre-Fill Consultation Form</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
