import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Mail, AlertCircle, Check, Copy } from 'lucide-react';

const priorityOptions = [
  'Complete Growth, Tech & Management Partner',
  'Web Platforms & Applications',
  'Mobile Application Development',
  'AI & Workflow Automation',
  'Digital Marketing & Lead Funnels',
  'Search Engine Optimization (SEO)',
  'Branding & Visual Identity',
  'Business & Operations Management',
  'Proactive Maintenance & Optimization',
  'Dedicated Ongoing Support',
  'Managed Cloud & Hosting',
  'Security & Data Protection',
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

export default function ContactSection({ prefilledScope, hideHeader = false }) {
  const [formData, setFormData] = useState(initialFormState);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefilledScope) {
      const lines = [];
      if (prefilledScope.projectType) lines.push(`Selected Focus: ${prefilledScope.projectType}`);
      if (Array.isArray(prefilledScope.selectedCapabilities) && prefilledScope.selectedCapabilities.length > 0) {
        lines.push(`Areas Requested: ${prefilledScope.selectedCapabilities.join(', ')}`);
      }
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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('founders@buildopstech.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const composedBrief = `Business Needs & Context:\n${formData.projectBrief.trim() || 'Not specified'}`;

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
      setHoneypot('');
    } catch (err) {
      setErrorMsg(err.message || 'Network error while sending request. Please try again or email founders@buildopstech.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasCustomInterest = formData.serviceInterest && !priorityOptions.includes(formData.serviceInterest);

  return (
    <section
      id="contact"
      className={`${hideHeader ? 'pt-2 pb-24' : 'py-20 md:py-28 border-t border-white/5'} bg-[#07080B] relative overflow-hidden`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {!hideHeader && (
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
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Consultation Standards & Direct Email */}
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
                    We listen carefully to how your business operates today—websites, marketing, manual admin, hosting, and support—before recommending next steps.
                  </p>
                </div>

                <div className="p-6 space-y-1.5">
                  <div className="text-xs font-semibold text-[#FF7A00]">02 · Tailored Proposals</div>
                  <div className="text-sm font-bold text-white font-heading">Custom Quotes After Discovery</div>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    Every proposal is structured around your goals and preferred level of ongoing management, with complete ownership of everything built.
                  </p>
                </div>

                <div className="p-6 space-y-1.5">
                  <div className="text-xs font-semibold text-[#FF7A00]">03 · Private &amp; Direct</div>
                  <div className="text-sm font-bold text-white font-heading">Handled Directly By Our Team</div>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    Your details stay strictly confidential and go straight to the people responsible for delivering and supporting your business.
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-white/[0.015] border-t border-white/10 flex items-center justify-between gap-3 text-xs">
                <div className="space-y-1 min-w-0">
                  <div className="text-slate-400">Direct Email</div>
                  <div className="flex items-center gap-2 text-white font-medium">
                    <Mail className="w-4 h-4 text-[#FF7A00] shrink-0" />
                    <a href="mailto:founders@buildopstech.com" className="hover:text-[#FF7A00] transition-colors truncate">
                      founders@buildopstech.com
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-[4px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 rounded-[8px] bg-[#0A0D15] border border-white/15 p-6 sm:p-8">
            {isSubmitted ? (
              <div className="py-12 text-center space-y-4">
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
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="text-lg font-bold text-white tracking-tight font-heading">
                    Tell Us About Your Business Needs
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-normal">
                    Share what you want to build, improve, automate, or hand over to a reliable partner.
                  </p>
                </div>

                {/* Contact Identity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-name" className="text-slate-300 font-semibold block">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    />
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-email" className="text-slate-300 font-semibold block">
                      Business Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    />
                  </div>
                </div>

                {/* Company & Primary Priority */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-company" className="text-slate-300 font-semibold block">
                      Business / Organization Name
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      placeholder="Company name"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    />
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-priority" className="text-slate-300 font-semibold block">
                      Primary Business Priority *
                    </label>
                    <select
                      id="contact-priority"
                      value={formData.serviceInterest}
                      onChange={e => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    >
                      {hasCustomInterest && (
                        <option value={formData.serviceInterest}>{formData.serviceInterest}</option>
                      )}
                      {priorityOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Context & Engagement Model */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-stage" className="text-slate-300 font-semibold block">
                      Business Stage
                    </label>
                    <select
                      id="contact-stage"
                      value={formData.projectStage}
                      onChange={e => setFormData({ ...formData, projectStage: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    >
                      <option value="New Venture / Launch">New Venture / Launch</option>
                      <option value="Growing Service Business">Growing Service Business</option>
                      <option value="Established Business Scaling Operations">Established Business Scaling Operations</option>
                      <option value="Multi-Team Modernization">Multi-Team Modernization</option>
                    </select>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-model" className="text-slate-300 font-semibold block">
                      Preferred Partnership Model
                    </label>
                    <select
                      id="contact-model"
                      value={formData.timeline}
                      onChange={e => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    >
                      <option value="Ongoing All-In-One Partner">Ongoing All-In-One Partner</option>
                      <option value="Project Build + Ongoing Care">Project Build + Ongoing Care</option>
                      <option value="Initial Consultation & Audit First">Initial Consultation &amp; Audit First</option>
                      <option value="Recommend Based on Needs">Recommend Based on Needs</option>
                    </select>
                  </div>
                </div>

                {/* Honeypot */}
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

                {/* Business Brief */}
                <div className="space-y-1.5 text-xs">
                  <label htmlFor="contact-brief" className="text-slate-300 font-semibold block">
                    Your Business Needs, Bottlenecks &amp; Goals *
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    required
                    placeholder="What are you looking to build, automate, market, manage, or improve? You can include your current website or tools."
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

                <div className="space-y-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? 'Sending request to founders@buildopstech.com...' : 'Request Consultation & Custom Quote'}</span>
                  </button>

                  <p className="text-[11px] text-slate-400 text-center">
                    Quotes are prepared individually after consultation based on your business needs.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
