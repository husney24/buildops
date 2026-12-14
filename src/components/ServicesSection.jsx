import React, { useState } from 'react';
import { 
  Bot, 
  Cloud, 
  Layers, 
  Smartphone, 
  Database, 
  Code2, 
  Workflow, 
  Server, 
  ArrowUpRight, 
  Check, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';
import { servicesData } from '../data/siteData';

export default function ServicesSection({ onOpenContact, onNavigateService }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedService, setSelectedService] = useState(0);

  const iconMap = {
    'ai-agents': Bot,
    'cloud-devops': Cloud,
    'web-platforms': Code2,
    'mobile-engineering': Smartphone,
    'saas-multi-tenant': Layers,
    'realtime-data': Database,
    'product-design-systems': Workflow,
    'api-microservices': Server
  };

  const filteredServices = activeCategory === 'all' 
    ? servicesData 
    : servicesData.filter(s => s.category === activeCategory);

  const activeServiceData = servicesData[selectedService] || servicesData[0];
  const ActiveIcon = iconMap[activeServiceData.id] || Code2;

  return (
    <section id="services" className="py-20 md:py-28 bg-[#07080B] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                Our Capabilities
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              We design, build, and deploy production software systems, autonomous AI workflows, and high-performance cloud applications for ambitious businesses.
            </p>
          </div>

          {/* Category Filter - 5px radius, zero shadow */}
          <div className="flex flex-wrap items-center gap-2 mt-6 pt-5 border-t border-white/5 text-xs font-medium">
            <span className="text-slate-400 mr-2 font-medium">Filter by:</span>
            {[
              { id: 'all', label: 'All Capabilities' },
              { id: 'ai', label: 'AI Agents' },
              { id: 'cloud', label: 'Cloud & DevOps' },
              { id: 'web', label: 'Web Platforms' },
              { id: 'mobile', label: 'Mobile Apps' },
              { id: 'saas', label: 'SaaS Architecture' },
              { id: 'data', label: 'Data Streaming' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-[5px] transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[#FF5E2B] text-white font-semibold'
                    : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Services Cards List - 6px radius, zero shadow */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredServices.map((service) => {
              const IconComponent = iconMap[service.id] || Code2;
              const isSelected = activeServiceData.id === service.id;
              
              return (
                <div
                  key={service.id}
                  onClick={() => {
                    const originalIdx = servicesData.findIndex(s => s.id === service.id);
                    setSelectedService(originalIdx);
                  }}
                  className={`rounded-[6px] border transition-colors cursor-pointer overflow-hidden flex flex-col justify-between group ${
                    isSelected 
                      ? 'border-[#FF5E2B] bg-[#0E121C]' 
                      : 'border-white/10 bg-[#0A0D14] hover:border-white/20 hover:bg-[#0E121B]'
                  }`}
                >
                  {/* Real Image Preview */}
                  <div className="relative h-40 w-full overflow-hidden bg-slate-900 border-b border-white/10">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-black/30 to-transparent"></div>
                    
                    {/* Top Corner Icon & Service Number */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-white bg-black/80 px-2 py-0.5 rounded-[3px] border border-white/10">
                        {service.number}
                      </span>
                      <div className="p-1.5 rounded-[4px] bg-black/80 border border-white/15 text-white group-hover:text-[#FF7A00] transition-colors">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white tracking-tight mb-1 group-hover:text-[#FF7A00] transition-colors line-clamp-1 font-heading">
                        {service.title}
                      </h3>

                      <p className="text-xs text-slate-300 leading-relaxed mb-3 line-clamp-2">
                        {service.tagline}
                      </p>
                    </div>

                    <div>
                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1 pt-2.5 border-t border-white/5 text-[11px] text-slate-300 mb-3">
                        {service.techStack.slice(0, 3).map(tech => (
                          <span key={tech} className="px-1.5 py-0.5 rounded-[3px] bg-white/[0.04] border border-white/5 font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Detail Link */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onNavigateService) onNavigateService(service.id);
                        }}
                        className="text-xs font-semibold text-[#FF5E2B] hover:text-[#FFA03A] flex items-center gap-1 transition-colors"
                      >
                        <span>Explore Architecture Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Architectural Deep Dive Inspector - 6px radius, zero shadow */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[6px] bg-[#0C0F17] border border-white/15 overflow-hidden">
              
              {/* Header Image */}
              <div className="relative h-44 w-full overflow-hidden bg-slate-900 border-b border-white/10">
                <img 
                  src={activeServiceData.image} 
                  alt={activeServiceData.title}
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0F17] via-[#0C0F17]/50 to-transparent"></div>
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-black/80 border border-white/15 text-xs text-orange-300 font-semibold">
                  <ActiveIcon className="w-3.5 h-3.5 text-[#FF5E2B]" />
                  <span>Selected Discipline</span>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-5 sm:p-6 space-y-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-1.5 font-heading">
                    {activeServiceData.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {activeServiceData.overview}
                  </p>
                </div>

                {/* Key Deliverables */}
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-white uppercase tracking-wider text-slate-300">
                    Production Deliverables
                  </div>
                  <div className="space-y-2">
                    {activeServiceData.deliverables.slice(0, 4).map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-[#FF5E2B] shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery Timeline */}
                <div className="p-3 rounded-[5px] bg-white/[0.02] border border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-200">
                    <Clock className="w-3.5 h-3.5 text-[#FF7A00]" />
                    <span>Estimated Sprint: <strong className="text-white">{activeServiceData.sprintTimeline}</strong></span>
                  </div>
                  <div className="text-emerald-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>100% SLA</span>
                  </div>
                </div>

                {/* Action CTA - 5px radius, zero shadow */}
                <button
                  onClick={onOpenContact}
                  className="w-full py-3 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold text-xs transition-opacity flex items-center justify-center gap-1.5"
                >
                  <span>Schedule Technical Review</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
