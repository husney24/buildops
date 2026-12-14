import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Mail, AlertCircle, Check, Copy } from 'lucide-react';
import { serviceCategories, servicesData } from '../data/siteData';

const engagementModes = [
  'Single Individual Service',
  'Complete Project',
  'Multiple Services',
  'Complete Ongoing Digital Management',
];

const priorityOptions = [
  'Complete Ongoing Digital Management',
  ...servicesData.map((s) => s.title),
];

const budgetOptions = [
  'Prefer to discuss during consultation',
  'Focused single-service scope',
  'Multi-service project build',
  'Long-term ongoing management partnership',
];

const contactMethods = [
  'Business Email',
  'Scheduled Video Call',
  'Email & Video Call',
];

const initialFormState = {
  name: '',
  email: '',
  company: '',
  website: '',
  engagementMode: 'Complete Ongoing Digital Management',
  serviceInterest: 'Complete Ongoing Digital Management',
  projectStage: 'Growing Organization',
  budgetRange: 'Prefer to discuss during consultation',
  preferredContact: 'Business Email',
  projectBrief: '',
};

export default function ContactSection({ prefilledScope, hideHeader = false }) {
  const [formData, setFormData] = useState(initialFormState);
  const [selectedServices, setSelectedServices] = useState([]);
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefilledScope) {
      const caps = Array.isArray(prefilledScope.selectedCapabilities)
        ? prefilledScope.selectedCapabilities
        : [];
      setSelectedServices(caps);

      const lines = [];
      if (prefilledScope.projectType) lines.push(`Requested Focus: ${prefilledScope.projectType}`);
      if (caps.length > 0) lines.push(`Selected Disciplines: ${caps.join(', ')}`);
      if (prefilledScope.businessStage) lines.push(`Business Stage: ${prefilledScope.businessStage}`);
      lines.push('', 'Current challenges and goals:');

      setFormData((prev) => ({
        ...prev,
        engagementMode: prefilledScope.engagementMode || (caps.length > 1 ? 'Multiple Services' : prev.engagementMode),
        serviceInterest: prefilledScope.projectType || prev.serviceInterest,
        projectStage: prefilledScope.businessStage || prev.projectStage,
        projectBrief: lines.join('\n'),
      }));
      setIsSubmitted(false);
      setFieldErrors({});
    }
  }, [prefilledScope]);

  const toggleServiceChoice = (label) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('founders@buildopstech.com').catch(() => {});
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const validateClientForm = () => {
    const errs = {};
    const nameTrim = formData.name.trim();
    const emailTrim = formData.email.trim();
    const websiteTrim = formData.website.trim();
    const briefTrim = formData.projectBrief.trim();

    if (nameTrim.length < 2) {
      errs.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      errs.email = 'Please enter a valid business email address.';
    }
    if (websiteTrim) {
      const candidate = /^https?:\/\//i.test(websiteTrim) ? websiteTrim : `https://${websiteTrim}`;
      try {
        const parsed = new URL(candidate);
        if (!parsed.hostname.includes('.')) {
          errs.website = 'Please enter a valid domain or URL (or leave blank).';
        }
      } catch {
        errs.website = 'Please enter a valid website URL (or leave blank).';
      }
    }
    if (briefTrim.length < 10) {
      errs.projectBrief = 'Please share at least a brief overview (10+ characters) of what you need.';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);

    const validation = validateClientForm();
    setFieldErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          requiredServices:
            selectedServices.length > 0 ? selectedServices : [formData.serviceInterest],
          website_url: honeypot,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Mail endpoint (/api/contact.php) requires PHP hosting (Hostinger). You can also write directly to founders@buildopstech.com.'
        );
      }

      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(
          result.error || 'Failed to deliver inquiry. Please email founders@buildopstech.com directly.'
        );
      }

      setIsSubmitted(true);
      setFormData(initialFormState);
      setSelectedServices([]);
      setFieldErrors({});
      setHoneypot('');
    } catch (err) {
      setErrorMsg(
        err.message ||
          'Network error while sending request. Please try again or email founders@buildopstech.com.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasCustomInterest =
    formData.serviceInterest && !priorityOptions.includes(formData.serviceInterest);
  const showMultiSelector =
    formData.engagementMode === 'Multiple Services' ||
    formData.engagementMode === 'Complete Project' ||
    selectedServices.length > 0;

  return (
    <section
      id="contact"
      className={`${hideHeader ? 'pt-2 pb-24' : 'py-20 md:py-24 border-t border-white/5'} bg-[#07080B] relative overflow-hidden`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {!hideHeader && (
          <div className="border-b border-white/10 pb-6 mb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider">
                  Consultations
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                  Start a Project or Request Ongoing Management
                </h2>
              </div>
              <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
                Hire BuildOpsTech for a single service, a multi-discipline project, or continuous technology and digital management.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <div className="rounded-[8px] bg-[#0A0D15] border border-white/10 overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10 text-xs font-semibold text-white">
                How BuildOpsTech Engages
              </div>

              <div className="divide-y divide-white/[0.07]">
                <div className="p-6 space-y-1.5">
                  <div className="text-xs font-semibold text-[#FF7A00]">01 · Clear Needs Review</div>
                  <div className="text-sm font-bold text-white font-heading">Single Service or Complete Partner</div>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    We review what you need right now—website, mobile app, SEO, marketing, AI automation, hosting, or continuous care—before proposing scope.
                  </p>
                </div>

                <div className="p-6 space-y-1.5">
                  <div className="text-xs font-semibold text-[#FF7A00]">02 · Tailored Proposals</div>
                  <div className="text-sm font-bold text-white font-heading">Custom Scoped Quotes</div>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    Quotes are prepared specifically around your workflows and goals following consultation, with full client asset ownership.
                  </p>
                </div>

                <div className="p-6 space-y-1.5">
                  <div className="text-xs font-semibold text-[#FF7A00]">03 · Verified Delivery</div>
                  <div className="text-sm font-bold text-white font-heading">Direct Email Transmission</div>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    Form inquiries deliver directly to founders@buildopstech.com via TLS SMTP—never sold or shared with external brokers.
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-white/[0.015] border-t border-white/10 flex items-center justify-between gap-3 text-xs">
                <div className="space-y-1 min-w-0">
                  <div className="text-slate-400">Direct Business Email</div>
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
                  aria-label="Copy founders@buildopstech.com email address"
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
          <div className="lg:col-span-8 rounded-[8px] bg-[#0A0D15] border border-white/15 p-6 sm:p-8">
            {isSubmitted ? (
              <div className="py-12 text-center space-y-4" role="status" aria-live="polite">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight font-heading">
                    Inquiry Delivered Successfully
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed font-normal">
                    Thank you. Our server confirmed delivery of your consultation inquiry to founders@buildopstech.com. We will follow up via your preferred contact method.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2.5 rounded-[5px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white text-xs font-semibold transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="text-lg font-bold text-white tracking-tight font-heading">
                    Tell Us What You Need
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-normal">
                    Select whether you need a single service, multiple services, a full project, or ongoing digital management.
                  </p>
                </div>

                {/* Identity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-name" className="text-slate-200 font-semibold block">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'err-name' : undefined}
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: undefined });
                      }}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors text-xs"
                    />
                    {fieldErrors.name && (
                      <p id="err-name" className="text-[11px] text-rose-400" role="alert">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-email" className="text-slate-200 font-semibold block">
                      Business Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'err-email' : undefined}
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: undefined });
                      }}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors text-xs"
                    />
                    {fieldErrors.email && (
                      <p id="err-email" className="text-[11px] text-rose-400" role="alert">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Company & Website (optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-company" className="text-slate-200 font-semibold block">
                      Company Name <span className="text-slate-500 font-normal">(optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      placeholder="Your company or organization"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors text-xs"
                    />
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-website" className="text-slate-200 font-semibold block">
                      Current Website <span className="text-slate-500 font-normal">(optional)</span>
                    </label>
                    <input
                      id="contact-website"
                      type="url"
                      placeholder="https://example.com"
                      aria-invalid={Boolean(fieldErrors.website)}
                      aria-describedby={fieldErrors.website ? 'err-website' : undefined}
                      value={formData.website}
                      onChange={(e) => {
                        setFormData({ ...formData, website: e.target.value });
                        if (fieldErrors.website) setFieldErrors({ ...fieldErrors, website: undefined });
                      }}
                      className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors text-xs"
                    />
                    {fieldErrors.website && (
                      <p id="err-website" className="text-[11px] text-rose-400" role="alert">
                        {fieldErrors.website}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Type & Primary Required Service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-engagement" className="text-slate-200 font-semibold block">
                      Project Type *
                    </label>
                    <select
                      id="contact-engagement"
                      value={formData.engagementMode}
                      onChange={(e) => setFormData({ ...formData, engagementMode: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors text-xs"
                    >
                      {engagementModes.map((mode) => (
                        <option key={mode} value={mode}>
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-priority" className="text-slate-200 font-semibold block">
                      Primary Required Service *
                    </label>
                    <select
                      id="contact-priority"
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors text-xs"
                    >
                      {hasCustomInterest && (
                        <option value={formData.serviceInterest}>{formData.serviceInterest}</option>
                      )}
                      {priorityOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Expandable Multi-Service Selection when combining services */}
                {showMultiSelector && (
                  <div className="p-4 rounded-[6px] bg-white/[0.02] border border-white/10 space-y-2.5 text-xs">
                    <div className="font-semibold text-slate-200">
                      Additional Services to Include <span className="text-slate-400 font-normal">(optional)</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {serviceCategories.map((cat) => {
                        const checked = selectedServices.includes(cat.name);
                        return (
                          <label
                            key={cat.id}
                            className="flex items-start gap-2.5 cursor-pointer select-none group"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleServiceChoice(cat.name)}
                              className="sr-only"
                            />
                            <span
                              className={`w-4 h-4 rounded-[3px] border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                checked
                                  ? 'bg-[#FF5E2B] border-[#FF5E2B] text-white'
                                  : 'bg-transparent border-white/25 group-hover:border-white/50'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span className={checked ? 'text-white font-medium' : 'text-slate-300 group-hover:text-white'}>
                              {cat.code}. {cat.name}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Budget Range (Optional) & Preferred Contact Method */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-budget" className="text-slate-200 font-semibold block">
                      Scope / Budget Context <span className="text-slate-500 font-normal">(optional)</span>
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors text-xs"
                    >
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="contact-method" className="text-slate-200 font-semibold block">
                      Preferred Contact Method
                    </label>
                    <select
                      id="contact-method"
                      value={formData.preferredContact}
                      onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
                      className="w-full bg-[#0D1017] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white focus:outline-none focus:border-[#FF5E2B] transition-colors text-xs"
                    >
                      {contactMethods.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Honeypot */}
                <input
                  type="text"
                  name="website_url"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {/* Project Description */}
                <div className="space-y-1.5 text-xs">
                  <label htmlFor="contact-brief" className="text-slate-200 font-semibold block">
                    Project Description &amp; Goals *
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    required
                    placeholder="Describe what you want BuildOpsTech to build, improve, automate, market, or manage..."
                    aria-invalid={Boolean(fieldErrors.projectBrief)}
                    aria-describedby={fieldErrors.projectBrief ? 'err-brief' : undefined}
                    value={formData.projectBrief}
                    onChange={(e) => {
                      setFormData({ ...formData, projectBrief: e.target.value });
                      if (fieldErrors.projectBrief) setFieldErrors({ ...fieldErrors, projectBrief: undefined });
                    }}
                    className="w-full bg-white/[0.03] border border-white/15 rounded-[5px] px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B] transition-colors text-xs leading-relaxed"
                  />
                  {fieldErrors.projectBrief && (
                    <p id="err-brief" className="text-[11px] text-rose-400" role="alert">
                      {fieldErrors.projectBrief}
                    </p>
                  )}
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3 rounded-[5px] bg-red-500/10 border border-red-500/30 text-red-200 text-xs flex items-start gap-2.5"
                  >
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
                    <span>
                      {isSubmitting
                        ? 'Sending inquiry to founders@buildopstech.com...'
                        : 'Request Consultation'}
                    </span>
                  </button>

                  <p className="text-[11px] text-slate-400 text-center">
                    Every roadmap and quote is tailored after an initial discovery conversation.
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
