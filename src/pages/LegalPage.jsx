import React from 'react';
import { ArrowLeft } from 'lucide-react';

const policies = {
  privacy: {
    eyebrow: 'Legal Documentation',
    title: 'Privacy Policy',
    updated: 'Last Updated: December 2026',
    intro:
      'BuildOpsTech respects your privacy and keeps data collection limited strictly to what is required to communicate with prospective clients and keep this website functional.',
    sections: [
      {
        heading: '1. Information You Provide via the Contact Form',
        body: 'When you submit a consultation inquiry on https://buildopstech.com/, the information you enter (such as your name, business email address, company name, website URL, selected service focus, project stage, budget context, preferred contact method, and project description) is validated on our server and transmitted directly via TLS SMTP email to founders@buildopstech.com so our team can respond to your inquiry.',
      },
      {
        heading: '2. Email Transmission & Server Processing',
        body: 'Inquiries submitted through /api/contact.php are forwarded directly by email rather than sold, rented, or shared with third-party data brokers. For abuse prevention and spam protection, the PHP endpoint also checks the connecting IP address temporarily in server temp storage solely to enforce short-window rate limits.',
      },
      {
        heading: '3. Local Browser Storage & Chat Assistant Disclosure',
        body: 'The interactive Ask... assistant widget runs locally inside your browser using predefined discovery guides. BuildOpsTech does not transmit or save Ask... widget messages to a backend conversation database. Your acknowledgement on the Cookie & Storage banner is stored locally in your browser via localStorage.',
      },
      {
        heading: '4. Your Rights & Contact',
        body: 'You may request access to, correction of, or deletion of inquiry emails we have received from you at any time by writing directly to founders@buildopstech.com.',
      },
    ],
  },
  cookies: {
    eyebrow: 'Legal Documentation',
    title: 'Cookie & Storage Policy',
    updated: 'Last Updated: December 2026',
    intro:
      'This Cookie & Storage Policy describes accurately how https://buildopstech.com/ uses browser storage today—with zero hidden advertising trackers.',
    sections: [
      {
        heading: '1. Strictly Necessary Local Storage',
        body: 'We store one essential browser localStorage key (buildopstech_cookie_consent_v1) strictly to remember whether you acknowledged our privacy notice so the banner does not reappear on every page navigation.',
      },
      {
        heading: '2. Analytics & Marketing Scripts',
        body: 'At present, BuildOpsTech does not execute third-party behavioral advertising cookies or cross-site tracking pixels on this website. If privacy-respecting analytics or optional integrations are added in the future, this policy and the consent controls will be updated prior to activation.',
      },
      {
        heading: '3. Managing Storage in Your Browser',
        body: 'You can clear or block localStorage and cookies anytime through your browser settings. Clearing browser storage may simply cause the storage notice to appear again on your next visit.',
      },
    ],
  },
  terms: {
    eyebrow: 'Legal Documentation',
    title: 'Terms of Use',
    updated: 'Last Updated: December 2026',
    intro:
      'By accessing https://buildopstech.com/, you agree to these straightforward terms governing informational content, intellectual property, and inquiry submissions.',
    sections: [
      {
        heading: '1. Informational Scope & Tailored Proposals',
        body: 'Content published on BuildOpsTech—including service descriptions, blog guides, and internal concept blueprints—is provided for general informational purposes. Commercial deliverables, timelines, and custom quotes apply only once confirmed in a written proposal signed by both parties after consultation.',
      },
      {
        heading: '2. Portfolio & Blueprint Representation',
        body: 'Any demonstration architectures labeled Concept Project / Internal Reference illustrate capabilities and system design patterns rather than third-party client endorsements or guaranteed outcomes.',
      },
      {
        heading: '3. Acceptable Use',
        body: 'Visitors must not submit automated spam, malicious payloads, or unlawful content through the contact endpoint or attempt to bypass rate limiting or server protections.',
      },
      {
        heading: '4. Contact',
        body: 'Questions regarding these terms may be addressed to founders@buildopstech.com.',
      },
    ],
  },
};

export default function LegalPage({ type = 'privacy', onNavigate }) {
  const doc = policies[type] || policies.privacy;

  const handleLink = (e, page) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigate) onNavigate(page);
  };

  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="border-b border-white/10 pb-6 mb-8">
            <a
              href="/"
              onClick={(e) => handleLink(e, 'home')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-[#FF7A00] transition-colors mb-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </a>
            <div className="text-xs font-semibold text-[#FF7A00] uppercase tracking-wider mb-1">
              {doc.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white font-heading tracking-tight">
              {doc.title}
            </h1>
            <p className="text-xs text-slate-400 mt-2">{doc.updated}</p>
          </div>

          <p className="text-sm text-slate-200 leading-relaxed mb-8 font-normal">
            {doc.intro}
          </p>

          <div className="space-y-8">
            {doc.sections.map((section) => (
              <section key={section.heading} className="space-y-2 border-b border-white/[0.06] pb-6">
                <h2 className="text-base sm:text-lg font-bold text-white font-heading">
                  {section.heading}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4 text-xs">
            <a href="/privacy" onClick={(e) => handleLink(e, 'privacy')} className="text-[#FF7A00] hover:underline">
              Privacy Policy
            </a>
            <a href="/cookies" onClick={(e) => handleLink(e, 'cookies')} className="text-[#FF7A00] hover:underline">
              Cookie Policy
            </a>
            <a href="/terms" onClick={(e) => handleLink(e, 'terms')} className="text-[#FF7A00] hover:underline">
              Terms of Use
            </a>
            <a href="/contact" onClick={(e) => handleLink(e, 'contact')} className="text-white hover:text-[#FF7A00]">
              Contact BuildOpsTech
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
