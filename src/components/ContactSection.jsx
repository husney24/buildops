import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Mail, AlertCircle, Check } from 'lucide-react';

const businessNeedAreas = [
  'Web & Mobile Apps',
  'AI & Workflow Automation',
  'Digital Marketing & Funnels',
  'Search Engine Optimization (SEO)',
  'Branding & Visual Identity',
  'Business & Operations Management',
  'Maintenance & Ongoing Support',
  'Managed Cloud Hosting & Security',
  'Technology & Growth Consulting',
];

const initialFormState = {
  name: '',
  email: '',
  company: '',
  serviceInterest: 'Complete Growth, Tech & Management Partner',
  projectStage: 'Established Business Scaling Operations',
  timeline: 'Ongoing All-In-One Partner',
  projectBrief: ''
};

export default function ContactSection({ prefilledScope }) {
  const [formData, setFormData] = useState(initialFormState);
  const [selectedCapabilities, setSelectedCapabilities] = useState(['Web & Mobile Apps', 'AI & Workflow Automation']);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if (prefilledScope) {
      if (Array.isArray(prefilledScope.selectedCapabilities) && prefilledScope.selectedCapabilities.length > 0) {
        setSelectedCapabilities(prefilledScope.selectedCapabilities);
      }

      const lines = [];
      if (prefilledScope.projectType) lines.push(`Selected Focus: ${prefilledScope.projectType}`);
      if (prefilledScope.businessStage) lines.push(`Business Context: ${prefilledScope.businessStage}`);
      if (prefilledScope.engagementStyle) lines.push(`Partnership Preference: ${prefilledScope.engagementStyle}`);
      lines.push('', 'Current Business Bottlenecks & Goals:');

      setFormData(prev => ({
        ...prev,
        serviceInterest: prefilledScope.projectType || prev.serviceInterest,
        projectStage: prefilledScope.businessStage || prev.projectStage,
        timeline: prefilledScope.engagementStyle || prev.timeline,
        projectBrief: lines.join('\n')
      }));
      setIsSubmitted(false);
    }
  }, [prefilledScope]);

  const toggleCapability = (cap) => {
    setSelectedCapabilities(prev =>
      prev.includes(cap) ? prev.filter(item => item !== cap) : [...prev, cap]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const capabilitiesSummary = selectedCapabilities.length > 0
      ? `Capabilities Requested:\n- ${selectedCapabilities.join('\n- ')}\n\n`
      : '';

    const composedBrief = `${capabilitiesSummary}Business Needs & Context:\n${formData.projectBrief.trim() || 'Not specified'}`;

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          projectBrief: composedBrief,
          website_url: honeypot
        })
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Mail endpoint (/api/contact.php) requires PHP execution on hosting. Upload dist/ with your SMTP credentials in api/mail-config.php for live delivery.'
        );
      }

      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Failed to deliver inquiry. Please email founders@buildopstech.com directly.');
      }

      setIsSubmitted(true);
      setFormData(initialFormState);
      setSelectedCapabilities(['Web & Mobile Apps']);
      setHoneypot('');
    } catch (err) {
      setErrorMsg(err.message || 'Network error while sending request. Please try again or email founders@buildopstech.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#07080B] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="border-b border-white/10 pb-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-400">
                Consultations
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                Request a Business Consultation
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              Tell us what your business needs to build, automate, market, manage, or secure. Every roadmap and quote is tailored following an initial conversation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Calm, High-Trust Standards (Zero Colored Icon Boxes) */}
          <div className="lg:col-span-5">
            <div className="rounded-[8px] bg-[#0A0D15] border border-white/10 overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10 text-xs font-semibold text-white">
                What To Expect From Us
              </div>

              <div className="divide-y divide-white/[0.07]">
                <div className="p-6 space-y-1.5">
                  <div className="text-xs font-semibold text-[#FF7A00]">01 · Business Needs First</div>
                  <div className="text-sm font-bold text-white font-heading">Thorough Consultation &amp; Audit</div>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    We listen carefully to how your business currently operates—websites, marketing, manual processes, hosting, and support—before recommending anything.
                  </p>
                </div>

                <div className="p-6 space-y-1.5">
                  <div className="text-xs font-semibold text-[#FF7A00]">02 · Custom Scoped Proposals</div>
                  <div className="text-sm font-bold text-white font-heading">Tailored Quotes, Never Guesswork</div>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    Every quote is structured specifically around your scope and preferred level of ongoing management, with full ownership of everything delivered.
                  </p>
                </div>

                <div className="p-6 space-y-1.5">
                  <div className="text-xs font-semibold text-[#FF7A00]">03 · Private &amp; Direct</div>
                  <div className="text-sm font-bold text-white font-heading">Handled Directly By Leadership</div>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    Your details are never passed to third-party lists or call centers—your enquiry goes directly to the team delivering your work.
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-white/[0.015] border-t border-white/10 space-y-1 text-xs">
                <div className="text-slate-400">Direct Email</div>
                <div className="flex items-center gap-2 text-white font-medium">
                  <Mail className="w-4 h-4 text-[#FF7A00]" />
                  <a href="mailto:founders@buildopstech.com" className="hover:text-[#FF7A00] transition-colors">
                    founders@buildopstech.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 rounded-[8px] bg-[#0A0D15] border border-white/15 p-6 sm:p-8">
            {isSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight font-heading">
                    Consultation Request Received
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed font-normal">
                    Your business needs brief has been delivered to founders@buildopstech.com. We will review your priorities and follow up personally to schedule your consultation.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2.5 rounded-[5px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white text-xs font-semibold transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-white/10 pb-3.5 mb-5">
                  <h3 className="text-lg font-bold text-white tracking-tight font-heading">
                    Tell Us About Your Business Needs
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-normal">
                    Select the areas where you want help and share what is slowing your business down.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Business / Organization Name
                    </label>
                    <input
                      type="text"
                      placeholder="Company name"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Primary Business Priority *
                    </label>
                    <select
                      value={formData.serviceInterest}
                      onChange={e => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    >
                      <option value="Complete Growth, Tech & Management Partner">Complete Growth, Tech &amp; Management Partner</option>
                      <option value="Complete Growth, Technology & Management Consultation">Complete Growth, Technology &amp; Management Consultation</option>
                      <option value="Web Platforms & Applications">Web Platforms &amp; Applications</option>
                      <option value="Mobile Application Development">Mobile Application Development</option>
                      <option value="AI & Workflow Automation">AI &amp; Workflow Automation</option>
                      <option value="Digital Marketing & Lead Funnels">Digital Marketing &amp; Lead Funnels</option>
                      <option value="Search Engine Optimization (SEO)">Search Engine Optimization (SEO)</option>
                      <option value="Branding & Visual Identity">Branding &amp; Visual Identity</option>
                      <option value="Business & Operations Management">Business &amp; Operations Management</option>
                      <option value="Proactive Maintenance & Optimization">Proactive Maintenance &amp; Optimization</option>
                      <option value="Dedicated Ongoing Support">Dedicated Ongoing Support</option>
                      <option value="Managed Cloud & Hosting">Managed Cloud &amp; Hosting</option>
                      <option value="Security & Data Protection">Security &amp; Data Protection</option>
                      <option value="Technology & Growth Consulting">Technology &amp; Growth Consulting</option>
                    </select>
                  </div>
                </div>

                {/* Clean Area Checkboxes */}
                <div className="space-y-2 text-xs">
                  <label className="text-slate-300 font-semibold block">
                    Which areas should we cover in your consultation?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {businessNeedAreas.map((cap) => {
                      const active = selectedCapabilities.includes(cap);
                      return (
                        <button
                          key={cap}
                          type="button"
                          onClick={() => toggleCapability(cap)}
                          className={`px-3 py-2 rounded-[4px] border text-left text-[11px] flex items-center justify-between gap-1.5 transition-colors ${
                            active
                              ? 'bg-[#141A28] border-[#FF5E2B] text-white font-semibold'
                              : 'bg-white/[0.02] border-white/10 text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <span className="truncate">{cap}</span>
                          {active && <Check className="w-3 h-3 text-[#FF5E2B] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Business Context
                    </label>
                    <select
                      value={formData.projectStage}
                      onChange={e => setFormData({ ...formData, projectStage: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    >
                      <option value="New Venture / Launch">New Venture / Launch</option>
                      <option value="Growing Team">Growing Service Business</option>
                      <option value="Established Business Scaling Operations">Established Business Scaling Operations</option>
                      <option value="Multi-Team / Enterprise Modernization">Multi-Team Modernization</option>
                    </select>
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Preferred Engagement Model
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={e => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    >
                      <option value="Ongoing All-In-One Partner">Ongoing All-In-One Partner</option>
                      <option value="Specific Transformation + Care">Project Build + Ongoing Care</option>
                      <option value="Advisory & System Audit First">Initial Consultation &amp; Audit First</option>
                      <option value="Flexible / Recommend During Call">Recommend Based on Needs</option>
                    </select>
                  </div>
                </div>

                <input
                  type="text"
                  name="website_url"
                  value={honeypot}
                  onChange={e => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="space-y-1 text-xs">
                  <label className="text-slate-300 font-semibold block">
                    Describe Your Business Needs, Bottlenecks &amp; Goals *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="What are you trying to build, automate, market, manage, or fix? Feel free to share your website URL or current tools."
                    value={formData.projectBrief}
                    onChange={e => setFormData({ ...formData, projectBrief: e.target.value })}
                    className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors text-xs leading-relaxed font-normal"
                  ></textarea>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-[5px] bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Sending request to founders@buildopstech.com...' : 'Request Consultation & Custom Quote'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
