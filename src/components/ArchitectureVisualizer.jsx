import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ArchitectureVisualizer({ onOpenContact }) {
  const [activePillar, setActivePillar] = useState('build');
  const [selectedNode, setSelectedNode] = useState(null);

  const pillars = {
    build: {
      id: 'build',
      label: 'Build & Hosting',
      title: 'Build, Host & Infrastructure',
      subtitle: 'Custom software foundations built to be owned, fast, and reliable',
      nodes: [
        {
          id: 'webapps',
          name: 'Web Platforms & Customer Portals',
          role: 'Custom websites, booking portals, and internal web software built around your operations.',
          spec: 'React, Next.js, TypeScript & Clean Relational Databases',
          control: 'Zero template bloat · Full source code ownership',
        },
        {
          id: 'mobileapps',
          name: 'Mobile Apps for Teams & Customers',
          role: 'Smooth iOS & Android experiences for customer bookings, team checklists, and field updates.',
          spec: 'Cross-platform mobile builds connected directly to your central data',
          control: 'Role-based permissions & offline-tolerant sync',
        },
        {
          id: 'cloudhosting',
          name: 'Managed Cloud Hosting & Business Email',
          role: 'Clean deployments, DNS, SSL certificates, backups, and inbox-aligned form delivery.',
          spec: 'Cloudflare, Cloud VPS & SPF / DKIM / DMARC Email Alignment',
          control: 'Automated backups & uptime monitoring',
        }
      ]
    },
    growth: {
      id: 'growth',
      label: 'Growth, SEO & Brand',
      title: 'Growth, Marketing & Brand',
      subtitle: 'Turn brand clarity and search visibility into steady business enquiries',
      nodes: [
        {
          id: 'brand-identity',
          name: 'Branding & Visual Identity',
          role: 'Cohesive positioning, visual systems, typography, and modern UI standards across every channel.',
          spec: 'Brand Guidelines, Visual Tokens & Consistent Digital Design',
          control: 'Replaces fragmented or outdated visuals cleanly',
        },
        {
          id: 'seo-structure',
          name: 'Search Engine Optimization (SEO)',
          role: 'Clean service hierarchy, fast Core Web Vitals, and structured Schema.org data.',
          spec: 'Semantic HTML5, JSON-LD Schema & Technical Crawl Hygiene',
          control: 'Sustainable organic growth built directly into the site',
        },
        {
          id: 'marketing-funnels',
          name: 'Digital Marketing & Lead Funnels',
          role: 'Conversion landing pages, targeted campaigns, and tracked enquiry pipelines.',
          spec: 'GA4 Conversion Events, UTM Capture & CRM Attribution',
          control: 'Clear reporting tied to actual enquiries',
        }
      ]
    },
    operations: {
      id: 'operations',
      label: 'AI, Ops & Consulting',
      title: 'Automation, Management & Advisory',
      subtitle: 'Eliminate repetitive manual work and organize your business systems',
      nodes: [
        {
          id: 'ai-workflows',
          name: 'AI & Workflow Automation',
          role: 'Grounded website assistants, lead triage, and automated syncing between tools.',
          spec: 'Event Webhooks, Validated Schemas & Grounded AI Assistants',
          control: 'Human review checkpoints on critical communications',
        },
        {
          id: 'ops-management',
          name: 'Business & Operations Management',
          role: 'Organizing CRM pipelines, onboarding flows, invoicing tools, and recurring digital admin.',
          spec: 'Unified CRM Pipelines, SOP Documentation & Dashboards',
          control: 'Reduces disconnected software clutter',
        },
        {
          id: 'tech-consulting',
          name: 'Technology & Growth Consulting',
          role: 'Honest system audits, build-vs-buy advisory, and phased transformation roadmaps.',
          spec: 'Technical Debt, Conversion & Tool Spend Review',
          control: 'Actionable clarity before investing in big changes',
        }
      ]
    },
    care: {
      id: 'care',
      label: 'Care, Support & Security',
      title: 'Maintenance, Support & Security',
      subtitle: 'Keep every platform fast, updated, protected, and supported long-term',
      nodes: [
        {
          id: 'proactive-maint',
          name: 'Proactive Maintenance & Tuning',
          role: 'Routine dependency updates, broken-link fixes, speed checks, and content care.',
          spec: 'Staged Pre-Deploy Testing, Uptime & Form Health Verification',
          control: 'Prevents silent regressions after launch',
        },
        {
          id: 'ongoing-support',
          name: 'Dedicated Ongoing Support',
          role: 'Fast direct troubleshooting, bug fixes, and guidance for your internal team.',
          spec: 'Direct Escalation Channel & Third-Party Vendor Coordination',
          control: 'No generic slow ticket queues',
        },
        {
          id: 'security-hardening',
          name: 'Cybersecurity & Data Protection',
          role: 'Least-privilege access controls, security headers, validation, and tested backups.',
          spec: 'RBAC, Secret Isolation, SSL/WAF & Recovery Playbooks',
          control: 'Practical protection across apps, data & hosting',
        }
      ]
    }
  };

  const current = pillars[activePillar] || pillars.build;
  const activeNodeInfo = selectedNode || current.nodes[0];

  return (
    <section id="architecture" className="py-20 md:py-28 bg-[#080A10] border-t border-white/5 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="border-b border-white/10 pb-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-400">
                Connected Operations
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                How Every Part Connects
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              Select a lifecycle area below to see how our services operate together inside your business.
            </p>
          </div>

          {/* Clean Underline Switcher */}
          <div className="flex flex-wrap items-center gap-6 mt-8 pt-4 border-t border-white/5 text-xs sm:text-sm">
            {Object.values(pillars).map(tab => {
              const isActive = activePillar === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActivePillar(tab.id);
                    setSelectedNode(null);
                  }}
                  className={`pb-2 border-b-2 transition-colors font-medium ${
                    isActive
                      ? 'border-[#FF5E2B] text-white font-semibold'
                      : 'border-transparent text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Two-Column Explorer (Zero Boxed Numbers) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            {current.nodes.map((node, index) => {
              const isSelected = activeNodeInfo.id === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`w-full text-left p-5 rounded-[6px] border transition-colors flex items-start gap-4 ${
                    isSelected
                      ? 'bg-[#111624] border-[#FF5E2B]'
                      : 'bg-[#0B0E16] border-white/10 hover:border-white/25'
                  }`}
                >
                  <span className={`text-xs font-bold pt-1 shrink-0 ${isSelected ? 'text-[#FF7A00]' : 'text-slate-500'}`}>
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                      {node.name}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed font-normal">
                      {node.role}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 bg-[#0C0F17] rounded-[8px] border border-white/15 p-6 space-y-5">
            <div>
              <div className="text-xs font-medium text-[#FF7A00] mb-1">
                {current.title}
              </div>
              <h3 className="text-lg font-bold text-white font-heading">
                {activeNodeInfo.name}
              </h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed font-normal">
                {activeNodeInfo.role}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
              <div>
                <div className="text-slate-400 font-medium mb-0.5">Implementation Approach</div>
                <div className="text-white font-semibold">{activeNodeInfo.spec}</div>
              </div>
              <div>
                <div className="text-slate-400 font-medium mb-0.5">What It Safeguards</div>
                <div className="text-emerald-400 font-semibold">{activeNodeInfo.control}</div>
              </div>
            </div>

            <button
              onClick={onOpenContact}
              className="w-full py-3 rounded-[5px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white font-semibold text-xs tracking-wide transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Discuss This For Your Business</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
