import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Shield, Clock, Terminal, Mail, AlertCircle } from 'lucide-react';

const initialFormState = {
  name: '',
  email: '',
  company: '',
  serviceInterest: 'Autonomous AI Agents & Workflows',
  projectStage: 'Early Stage MVP / New Build',
  timeline: 'Within 30 Days',
  projectBrief: ''
};

export default function ContactSection({ prefilledScope }) {
  const [formData, setFormData] = useState(initialFormState);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if (prefilledScope) {
      setFormData(prev => ({
        ...prev,
        serviceInterest: prefilledScope.projectType || prev.serviceInterest,
        projectBrief: `[Target Domain: ${prefilledScope.projectType}]\n\nAdditional Requirements:\n`
      }));
    }
  }, [prefilledScope]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          website_url: honeypot
        })
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Mail endpoint (/api/contact.php) requires PHP execution on Hostinger Web Hosting. Upload dist/ and set your password in api/mail-config.php to send live emails.'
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

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#07080B] border-t border-white/5 relative overflow-hidden">
      {/* Subtle modern ambient spotlight */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(255,94,43,0.06),transparent_70%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                Get In Touch With Us
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              Every project inquiry is evaluated directly by our senior engineering leads under mutual NDA. Zero sales representatives or account managers.
            </p>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Column - 6px radius, zero shadow */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[6px] bg-[#0A0D15] border border-white/10 p-6 sm:p-7 space-y-5">
              <div className="text-xs font-bold text-[#FF7A00] border-b border-white/10 pb-3 uppercase tracking-wider">
                Direct Engineering SLA Guarantee
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-[4px] bg-[#FF5E2B]/10 border border-[#FF5E2B]/20 flex items-center justify-center text-[#FF5E2B] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">24-Hour Response SLA</div>
                    <div className="text-xs text-slate-300 mt-0.5 leading-relaxed font-normal">
                      We review requirements, codebases, and architecture goals within 24 business hours.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-[4px] bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Mutual NDA Standard</div>
                    <div className="text-xs text-slate-300 mt-0.5 leading-relaxed font-normal">
                      Your proprietary ideas, architecture, and intellectual property remain 100% confidential.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-[4px] bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Senior Architects Only</div>
                    <div className="text-xs text-slate-300 mt-0.5 leading-relaxed font-normal">
                      You speak directly with engineers who build production systems, not sales middlemen.
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Communications Info */}
              <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs">
                <div className="text-slate-400 uppercase text-[10px] tracking-wider font-semibold">
                  Direct Contact Channels
                </div>
                <div className="flex items-center gap-2.5 text-white font-medium">
                  <Mail className="w-4 h-4 text-[#FF7A00]" />
                  <span>founders@buildopstech.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column - 6px radius, zero shadow */}
          <div className="lg:col-span-7 rounded-[6px] bg-[#0A0D15] border border-white/15 p-6 sm:p-8">
            
            {isSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-[5px] bg-[#FF5E2B]/10 border border-[#FF5E2B]/30 text-[#FF5E2B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight font-heading">
                    Message Sent Successfully
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed font-normal">
                    Your project brief has been received by our Principal Systems Architects. Expect an architectural evaluation within 24 hours.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2.5 rounded-[5px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white text-xs font-semibold transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-white/10 pb-3.5 mb-5">
                  <h3 className="text-lg font-bold text-white tracking-tight font-heading">
                    Tell Us About Your Project
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5 font-normal">
                    Fill out the form below to initiate an engineering review.
                  </p>
                </div>

                {/* Name & Work Email - 5px radius inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Mercer"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    />
                  </div>
                </div>

                {/* Company & Primary Service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Organization / Company
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Nexus Health, Inc."
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Primary Engineering Need *
                    </label>
                    <select
                      value={formData.serviceInterest}
                      onChange={e => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    >
                      <option value="Autonomous AI Agents & Workflows">Autonomous AI Agents & Workflows</option>
                      <option value="Cloud-Native Infrastructure & DevOps">Cloud-Native Infrastructure & DevOps</option>
                      <option value="High-Performance Web Platforms">High-Performance Web Platforms</option>
                      <option value="Native & Mobile Engineering">Native & Mobile Engineering</option>
                      <option value="Modern SaaS & Multi-Tenant Engine">Modern SaaS & Multi-Tenant Engine</option>
                      <option value="Real-Time Data Streaming & Pipelines">Real-Time Data Streaming & Pipelines</option>
                      <option value="Custom Complete System Engineering">Custom Complete System Engineering</option>
                    </select>
                  </div>
                </div>

                {/* Project Stage & Target Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Project Stage
                    </label>
                    <select
                      value={formData.projectStage}
                      onChange={e => setFormData({ ...formData, projectStage: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    >
                      <option value="Early Stage MVP / New Build">Early Stage MVP / New Build</option>
                      <option value="Scaling Existing Architecture">Scaling Existing Architecture</option>
                      <option value="Enterprise Modernization">Enterprise Modernization</option>
                      <option value="Architecture & Codebase Audit">Architecture & Codebase Audit</option>
                    </select>
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold block">
                      Target Start Horizon
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={e => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors font-normal text-xs"
                    >
                      <option value="Immediately (Within 7 Days)">Immediately (Within 7 Days)</option>
                      <option value="Within 30 Days">Within 30 Days</option>
                      <option value="Upcoming Quarter">Upcoming Quarter</option>
                      <option value="Exploring Feasibility">Exploring Feasibility</option>
                    </select>
                  </div>
                </div>

                {/* Hidden honeypot field for spam protection */}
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

                {/* Project Brief */}
                <div className="space-y-1 text-xs">
                  <label className="text-slate-300 font-semibold block">
                    Project Goals & Requirements
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe what you want to build, current technical bottlenecks, or desired deliverables..."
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

                {/* Submit Action Button - 5px radius, zero shadow */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white text-xs font-bold uppercase tracking-wider transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Delivering to founders@buildopstech.com...' : 'Send Engineering Request'}</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
