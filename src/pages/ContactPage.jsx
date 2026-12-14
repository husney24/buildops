import React from 'react';
import ContactSection from '../components/ContactSection';

export default function ContactPage({ prefilledScope }) {
  return (
    <div className="pt-28 pb-24 bg-[#07080B] text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight mb-3">
            Start Your Next Sprint
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Every discovery call and technical inquiry is evaluated directly by our Principal Systems Architects. We review codebases, architecture diagrams, and requirements under mutual NDA.
          </p>
        </div>

        {/* Embedded Contact Section */}
        <ContactSection prefilledScope={prefilledScope} />

      </div>
    </div>
  );
}
