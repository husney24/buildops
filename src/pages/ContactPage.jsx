import React from 'react';
import ContactSection from '../components/ContactSection';

export default function ContactPage({ prefilledScope }) {
  return (
    <div className="pt-28 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-white/10 pb-6 mb-8">
          <div className="text-xs font-medium text-slate-400 mb-2">
            Consultations
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Schedule Your Business Consultation
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Share what your business needs to build, improve, automate, manage, or scale. Every proposal and quote is tailored after reviewing your needs in a focused discovery consultation.
          </p>
        </div>
      </div>

      <ContactSection prefilledScope={prefilledScope} hideHeader={true} />
    </div>
  );
}
