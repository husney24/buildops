// Centralized Services, Categories, Solution Blueprints & Partner Model for BUILDOPS TECH

export const serviceCategories = [
  {
    id: 'build',
    name: 'Build & Infrastructure',
    shortName: 'Build & Tech',
    description: 'Custom web and mobile software engineered alongside reliable cloud hosting.',
    accent: '#FF5E2B',
  },
  {
    id: 'growth',
    name: 'Growth, Marketing & Brand',
    shortName: 'Growth & Brand',
    description: 'Digital marketing, technical SEO, and cohesive brand identity built to attract customers.',
    accent: '#FF7A00',
  },
  {
    id: 'operations',
    name: 'Automation, Management & Advisory',
    shortName: 'Automate & Manage',
    description: 'AI workflows, operational systems, and strategic consulting to help teams scale.',
    accent: '#10B981',
  },
  {
    id: 'care',
    name: 'Maintenance, Support & Security',
    shortName: 'Maintain & Protect',
    description: 'Proactive upkeep, dedicated support, and security hardening for continuous peace of mind.',
    accent: '#3B82F6',
  },
];

export const servicesData = [
  // ── Category 1: Build & Infrastructure ──────────────────────────────────────
  {
    id: 'web-apps',
    category: 'build',
    categoryLabel: 'Build & Infrastructure',
    number: '01',
    title: 'Web Platforms & Applications',
    tagline: 'Custom business websites, portals, and scalable web applications.',
    image: '/images/services/web-platforms.jpg',
    heroImage: '/images/services/web-platforms.jpg',
    accentColor: '#FF5E2B',
    shortDesc: 'Purpose-built websites, booking platforms, customer portals, and internal web software designed around how your business operates.',
    overview: 'From high-converting customer storefronts to multi-role business portals and SaaS tools, we design and build clean, maintainable web applications tailored to your workflows. Every platform is fast on mobile, easy to navigate, and owned completely by your business.',
    deliverables: [
      'Custom responsive websites, client portals, and interactive web applications',
      'Online booking, quote request, and onboarding flows built to your business rules',
      'Clean relational databases and API integrations with billing and CRM systems',
      'Accessible, fast-loading frontend engineering without heavy template bloat',
      'Conversion analytics tracking integrated across key user actions',
      'Full source code ownership with clear architecture documentation'
    ],
    architecture: {
      frontend: 'React, Next.js, TypeScript & Tailwind CSS',
      backend: 'Node.js, Python APIs & Relational Databases',
      integrations: 'CRM, Payment Gateways & Email Systems',
      ownership: '100% Client Source Code & Domain Control'
    },
    techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    idealFor: 'Businesses needing a dependable flagship website, customer portal, or bespoke web software.'
  },
  {
    id: 'mobile-apps',
    category: 'build',
    categoryLabel: 'Build & Infrastructure',
    number: '02',
    title: 'Mobile Application Development',
    tagline: 'Responsive cross-platform and native mobile experiences for teams and customers.',
    image: '/images/services/mobile-engineering.jpg',
    heroImage: '/images/services/mobile-engineering.jpg',
    accentColor: '#F59E0B',
    shortDesc: 'Customer-facing booking apps and field-team mobile tools engineered for smooth daily operation across phones and tablets.',
    overview: 'Whether your customers need an intuitive mobile experience to book and manage services or your staff need reliable field checklists, job schedules, and photo uploads on the move, we build cross-platform and native mobile apps integrated directly with your central systems.',
    deliverables: [
      'Cross-platform iOS and Android applications built from clean shared codebases',
      'Customer booking, notifications, and live status tracking interfaces',
      'Field operations apps for job checklists, time tracking, and dispatch sync',
      'Offline-tolerant data sync for unreliable mobile network conditions',
      'Secure authentication, role-based access, and push notifications',
      'App store submission preparation and release pipeline setup'
    ],
    architecture: {
      framework: 'React Native / Flutter / Native Bridges',
      storage: 'Encrypted Local Cache + Cloud API Sync',
      distribution: 'Automated Store Release Pipelines',
      security: 'Token Authentication & Biometric Support'
    },
    techStack: ['React Native', 'Flutter', 'TypeScript', 'REST APIs', 'Push Notifications'],
    idealFor: 'Service operators, field teams, and consumer brands launching customer or staff mobile tools.'
  },
  {
    id: 'hosting',
    category: 'build',
    categoryLabel: 'Build & Infrastructure',
    number: '03',
    title: 'Managed Cloud & Hosting',
    tagline: 'Dependable server setups, DNS, SSL, and authenticated business email routing.',
    image: '/images/services/cloud-devops.jpg',
    heroImage: '/images/services/cloud-devops.jpg',
    accentColor: '#3B82F6',
    shortDesc: 'We handle hosting setup, domain DNS, SSL encryption, performance caching, and reliable form/email delivery so your stack stays fast and online.',
    overview: 'A slow or misconfigured host silently costs businesses leads and credibility. We configure, migrate, and manage modern cloud and web hosting environments—handling domain records, TLS certificates, SPF/DKIM/DMARC email authentication, and staging pipelines cleanly.',
    deliverables: [
      'Cloud, VPS, or managed web hosting setup and zero-friction migrations',
      'Domain DNS management, SSL certificates, and clean redirect rules',
      'SPF, DKIM, DMARC, and authenticated SMTP alignment for inbox delivery',
      'CDN edge caching and asset compression for rapid page loads',
      'Automated daily off-site backups with verified restore procedures',
      'Staging vs. production environment separation for safe updates'
    ],
    architecture: {
      hosting: 'Cloudflare, Managed Cloud, VPS & Web Hosting',
      deliverability: 'Authenticated SMTP + SPF / DKIM / DMARC',
      reliability: 'Automated Backups & Uptime Alerts',
      deployment: 'Controlled Release & Rollback Workflows'
    },
    techStack: ['Cloudflare', 'Linux', 'Docker', 'DNS / SSL', 'SMTP Auth', 'CI/CD'],
    idealFor: 'Businesses tired of broken DNS, emails landing in spam, or unreliable hosting providers.'
  },

  // ── Category 2: Growth, Marketing & Brand ───────────────────────────────────
  {
    id: 'digital-marketing',
    category: 'growth',
    categoryLabel: 'Growth, Marketing & Brand',
    number: '04',
    title: 'Digital Marketing & Lead Funnels',
    tagline: 'Targeted campaigns, high-converting landing pages, and measurable acquisition.',
    image: '/images/services/realtime-data.jpg',
    heroImage: '/images/services/realtime-data.jpg',
    accentColor: '#FF7A00',
    shortDesc: 'Connect messaging, paid campaigns, landing pages, and CRM follow-up into one cohesive acquisition system focused on real business enquiries.',
    overview: 'Marketing fails when ad spend points at generic pages with weak tracking. We align campaign strategy, dedicated conversion landing pages, clear offers, email nurture sequences, and end-to-end attribution so you know what actually generates qualified pipeline.',
    deliverables: [
      'Campaign and funnel strategy tailored to your core revenue services',
      'Dedicated conversion landing pages engineered to match ad intent',
      'Lead magnet, instant quote, and consultation booking funnels',
      'Email marketing automation and structured follow-up sequences',
      'Conversion event tracking across search, social, and web forms',
      'Clear monthly performance summaries tied to real enquiries'
    ],
    architecture: {
      acquisition: 'Search, Social & Direct Funnel Landing Pages',
      measurement: 'Conversion Events & UTM Source Attribution',
      nurture: 'Automated Follow-Up & CRM Tagging',
      iteration: 'A/B Messaging & Conversion Refinement'
    },
    techStack: ['Landing Funnels', 'Paid Search', 'Conversion Tracking', 'Email Flows', 'CRO'],
    idealFor: 'Businesses looking for consistent, trackable customer acquisition rather than vanity clicks.'
  },
  {
    id: 'seo',
    category: 'growth',
    categoryLabel: 'Growth, Marketing & Brand',
    number: '05',
    title: 'Search Engine Optimization (SEO)',
    tagline: 'Technical SEO foundations, structured service pages, and organic visibility.',
    image: '/images/services/api-microservices.jpg',
    heroImage: '/images/services/api-microservices.jpg',
    accentColor: '#10B981',
    shortDesc: 'Build lasting organic visibility through fast site architecture, clean semantic structure, structured schema markup, and clear service content.',
    overview: 'Good SEO is technical clarity combined with helpful structure. We audit crawl bottlenecks, fix indexing issues, design dedicated service and solution pages, add Schema.org structured data, and establish sustainable organic growth habits that compound over time.',
    deliverables: [
      'Complete technical SEO audit (speed, mobile usability, crawl & index health)',
      'Keyword and search-intent mapping across every core service offering',
      'Clean URL architecture, internal linking, and semantic heading structure',
      'Schema.org JSON-LD structured data for rich search understanding',
      'On-page copy optimization focused on clarity and search relevance',
      'Search Console monitoring and ongoing ranking improvement roadmap'
    ],
    architecture: {
      technical: 'Semantic HTML5, Canonical Tags & Sitemaps',
      structuredData: 'JSON-LD Schema Markup Integration',
      performance: 'Core Web Vitals & Mobile Speed Optimization',
      visibility: 'Search Console Health & Content Strategy'
    },
    techStack: ['Technical SEO', 'Schema.org', 'Content Structure', 'Web Vitals', 'Search Console'],
    idealFor: 'Companies wanting steady, compounding organic search enquiries without relying solely on ads.'
  },
  {
    id: 'branding',
    category: 'growth',
    categoryLabel: 'Growth, Marketing & Brand',
    number: '06',
    title: 'Branding & Visual Identity',
    tagline: 'Cohesive positioning, visual systems, and trustworthy digital presentation.',
    image: '/images/services/product-design.jpg',
    heroImage: '/images/services/product-design.jpg',
    accentColor: '#8B5CF6',
    shortDesc: 'Elevate how customers perceive your business with sharp positioning, consistent visual identity, typography, and modern UI design systems.',
    overview: 'First impressions shape trust before a prospect ever reads your copy. We craft clear brand positioning, visual identity systems, color palettes, typography standards, and reusable UI design components so every website, proposal, and campaign looks cohesive and authoritative.',
    deliverables: [
      'Brand positioning, value proposition framing, and tone-of-voice direction',
      'Logo refinement, typography pairing, and high-contrast color systems',
      'Reusable UI component libraries and digital design guidelines',
      'Sales deck, social asset, and email header consistency templates',
      'Brand clarity audit to eliminate outdated or fragmented visuals',
      'Figma design tokens ready for direct frontend engineering'
    ],
    architecture: {
      identity: 'Logo Marks, Color Tokens & Typographic Scales',
      designSystem: 'Component Libraries & Layout Grids',
      consistency: 'Web, Deck & Campaign Brand Standards',
      handoff: 'Organized Vector & Design Assets'
    },
    techStack: ['Brand Strategy', 'Visual Identity', 'UI/UX Systems', 'Figma', 'Design Tokens'],
    idealFor: 'Growing businesses outgrowing early DIY branding and needing a unified, premium presence.'
  },

  // ── Category 3: Automation, Management & Advisory ───────────────────────────
  {
    id: 'ai-automation',
    category: 'operations',
    categoryLabel: 'Automation, Management & Advisory',
    number: '07',
    title: 'AI & Workflow Automation',
    tagline: 'Practical AI assistants and system integrations that cut repetitive manual admin.',
    image: '/images/services/ai-agents.jpg',
    heroImage: '/images/services/ai-agents.jpg',
    accentColor: '#10B981',
    shortDesc: 'Connect your inbox, forms, CRM, documents, and team tools using dependable AI workflows and automated pipelines with human oversight.',
    overview: 'Rather than chasing fragile AI hype, we automate the practical bottlenecks slowing down your business every day: enquiry qualification, structured data extraction, follow-up drafting, internal knowledge assistants, and multi-step tool syncing with safe human approval gates.',
    deliverables: [
      'Custom customer & team AI assistants grounded strictly in approved business knowledge',
      'Automated enquiry triage, categorization, and CRM pipeline creation',
      'Cross-app workflow automations connecting forms, email, docs, and billing',
      'Document summarizing and structured data extraction with validation checks',
      'Automated appointment confirmations, reminders, and status notifications',
      'Clear logging, fallback handling, and human-in-the-loop review controls'
    ],
    architecture: {
      workflows: 'Event-Driven Webhooks & API Orchestration',
      intelligence: 'Grounded AI Assistants with Schema Validation',
      integrations: 'CRM, Email, Calendars, Accounting & Team Chat',
      controls: 'Human Review Gates & Error Fallback Paths'
    },
    techStack: ['AI Workflows', 'Python', 'Node.js', 'REST Webhooks', 'CRM Sync', 'Automation'],
    idealFor: 'Operations teams losing hours each week to copy-paste admin, slow follow-ups, and disconnected tools.'
  },
  {
    id: 'business-management',
    category: 'operations',
    categoryLabel: 'Automation, Management & Advisory',
    number: '08',
    title: 'Business & Operations Management',
    tagline: 'End-to-end digital operations, CRM systems, and ongoing operational coordination.',
    image: '/images/services/saas-multi-tenant.jpg',
    heroImage: '/images/services/saas-multi-tenant.jpg',
    accentColor: '#FF5E2B',
    shortDesc: 'We help organize and manage the digital backbone of your business—CRMs, booking workflows, SOP systems, vendor tools, and recurring digital tasks.',
    overview: 'Growing businesses often juggle a dozen disconnected subscriptions without anyone owning the full operational picture. We act as your ongoing digital operations partner—structuring CRMs, booking workflows, client onboarding pipelines, reporting dashboards, and recurring tool administration.',
    deliverables: [
      'CRM setup, pipeline customization, and ongoing hygiene management',
      'Client onboarding, scheduling, invoicing, and renewal workflow systems',
      'Centralized operational dashboards tracking leads, tasks, and capacity',
      'Vendor and SaaS stack consolidation to remove redundant subscriptions',
      'Standard operating procedure (SOP) documentation for team onboarding',
      'Ongoing day-to-day management of digital campaigns, web updates, and tools'
    ],
    architecture: {
      crmOps: 'Pipeline Design, Lead Routing & Lifecycle Tracking',
      process: 'Standardized Onboarding & Service Delivery Flows',
      visibility: 'Unified Management Reporting & Dashboards',
      partnership: 'Continuous Operational Ownership'
    },
    techStack: ['CRM Management', 'Operations Systems', 'Billing Flows', 'Dashboards', 'SOPs'],
    idealFor: 'Founders and managers who want a trusted partner running and optimizing their digital operations.'
  },
  {
    id: 'consulting',
    category: 'operations',
    categoryLabel: 'Automation, Management & Advisory',
    number: '09',
    title: 'Technology & Growth Consulting',
    tagline: 'Clear strategic roadmaps, system audits, and digital transformation guidance.',
    image: '/images/services/product-design.jpg',
    heroImage: '/images/services/product-design.jpg',
    accentColor: '#FF7A00',
    shortDesc: 'Make confident technology, vendor, and growth decisions before spending budget—backed by thorough system audits and actionable roadmaps.',
    overview: 'Before committing to a major software rebuild, agency campaign, or AI rollout, leaders need objective clarity. We review your existing architecture, website conversion performance, software spend, and team bottlenecks to deliver a prioritized roadmap tailored to business impact.',
    deliverables: [
      'Full digital maturity, website conversion, and technology stack audit',
      'Build-vs-buy advisory to choose the right tools without over-engineering',
      'Phased digital transformation and automation implementation roadmap',
      'Architecture and vendor proposal reviews to avoid costly missteps',
      'Executive advisory sessions on scaling teams, systems, and customer acquisition',
      'Clear milestone scoping prior to development or rollout'
    ],
    architecture: {
      auditing: 'UX, Conversion, Technical Debt & Spend Review',
      strategy: 'Prioritized 90-Day & Multi-Phase Roadmaps',
      advisory: 'Build-vs-Buy & Architecture Decisions',
      alignment: 'Technology Decisions Tied to Commercial Goals'
    },
    techStack: ['Digital Strategy', 'System Audits', 'Transformation Roadmaps', 'Advisory'],
    idealFor: 'Business owners and leadership teams planning a digital overhaul, software investment, or growth phase.'
  },

  // ── Category 4: Maintenance, Support & Security ─────────────────────────────
  {
    id: 'maintenance',
    category: 'care',
    categoryLabel: 'Maintenance, Support & Security',
    number: '10',
    title: 'Proactive Maintenance & Optimization',
    tagline: 'Continuous updates, health monitoring, performance tuning, and content care.',
    image: '/images/services/cloud-devops.jpg',
    heroImage: '/images/services/cloud-devops.jpg',
    accentColor: '#10B981',
    shortDesc: 'Keep your websites, applications, and automations fast, up to date, and reliable month after month without pulling your internal team away.',
    overview: 'Digital systems degrade quickly when left unattended—dependencies age, forms break silently, and pages slow down. Our proactive maintenance service handles dependency updates, uptime checks, speed optimization, broken-link fixes, and routine site/content updates cleanly.',
    deliverables: [
      'Scheduled framework, dependency, and integration compatibility updates',
      'Continuous uptime, SSL, and form-delivery health verification',
      'Ongoing page speed, image optimization, and asset hygiene',
      'Routine landing page, service, and content updates on request',
      'Automated off-site backup verification and staged pre-deploy testing',
      'Monthly health and maintenance summary'
    ],
    architecture: {
      monitoring: 'Automated Uptime & Endpoint Verification',
      updates: 'Staged Dependency & Code Maintenance',
      backups: 'Scheduled Off-Site Recovery Snapshots',
      care: 'Ongoing Feature & Content Revisions'
    },
    techStack: ['Uptime Checks', 'Backups', 'Dependency Care', 'Speed Tuning', 'QA'],
    idealFor: 'Businesses that want zero technical neglect after launch and reliable ongoing upkeep.'
  },
  {
    id: 'support',
    category: 'care',
    categoryLabel: 'Maintenance, Support & Security',
    number: '11',
    title: 'Dedicated Ongoing Support',
    tagline: 'Responsive technical and operational troubleshooting when your team needs answers.',
    image: '/images/services/realtime-data.jpg',
    heroImage: '/images/services/realtime-data.jpg',
    accentColor: '#3B82F6',
    shortDesc: 'Direct access to senior problem-solvers for bug fixes, email/CRM glitches, team onboarding help, and day-to-day digital questions.',
    overview: 'When an email workflow stops syncing, a landing page breaks before a campaign, or your team needs fast technical help, waiting days in a generic ticket queue hurts revenue. We provide responsive direct support so issues are diagnosed and resolved promptly.',
    deliverables: [
      'Direct support channel with builders who understand your full stack',
      'Fast root-cause troubleshooting across web apps, forms, DNS, and APIs',
      'Bug resolution and emergency recovery assistance',
      'Staff guidance and training on CRM, admin dashboards, and automations',
      'Coordination with third-party hosting or SaaS vendors on your behalf',
      'Clear issue tracking and documented resolutions'
    ],
    architecture: {
      access: 'Direct Escalation Path Without Layered Queues',
      diagnostics: 'Logs, Network & Integration Troubleshooting',
      enablement: 'Team Walkthroughs & Operational Guidance',
      continuity: 'Full Documentation of Fixes'
    },
    techStack: ['Direct Support', 'Root-Cause Triage', 'Vendor Coordination', 'Training'],
    idealFor: 'Teams needing dependable, fast technical and digital operations backup every week.'
  },
  {
    id: 'security',
    category: 'care',
    categoryLabel: 'Maintenance, Support & Security',
    number: '12',
    title: 'Security & Data Protection',
    tagline: 'Access controls, vulnerability hardening, and dependable resilience practices.',
    image: '/images/services/api-microservices.jpg',
    heroImage: '/images/services/api-microservices.jpg',
    accentColor: '#EF4444',
    shortDesc: 'Protect customer data, admin portals, and infrastructure with clean authentication, input validation, least-privilege access, and recovery plans.',
    overview: 'Every customer form, admin dashboard, and cloud environment needs practical, defense-in-depth protection. We audit exposed endpoints, harden server and DNS configurations, enforce role-based access controls, protect credentials, and prepare clear incident recovery playbooks.',
    deliverables: [
      'Web application, API, and hosting configuration security review',
      'Role-based access control (RBAC) and least-privilege credential hygiene',
      'HTTP security headers, CSP, input validation, and spam/bot protection',
      'SSL/TLS, firewall rules, and private config protection',
      'Encrypted backup routines and tested disaster recovery checklists',
      'Clear security improvement plan tailored to your operational risk'
    ],
    architecture: {
      perimeter: 'WAF, HTTPS Enforcement & Security Headers',
      access: 'Role-Based Permissions & Secret Isolation',
      validation: 'Server-Side Sanitization & Anti-Abuse Rules',
      resilience: 'Tested Recovery & Backup Workflows'
    },
    techStack: ['Access Control', 'Security Headers', 'WAF', 'Input Validation', 'Backup Recovery'],
    idealFor: 'Organizations handling sensitive customer enquiries, portals, or business-critical operations.'
  }
];

export const projectsData = [
  {
    id: 'digital-transformation-hub',
    category: 'build',
    number: '01',
    title: 'Unified Growth Platform, Booking Engine & CRM Sync',
    client: 'Reference Blueprint · Multi-Service Businesses',
    domain: 'Build, Growth & Operations',
    image: '/images/projects/synthetix-agentic.jpg',
    heroImage: '/images/projects/synthetix-agentic.jpg',
    summary: 'An integrated platform combining a high-converting website, interactive scope/booking intake, SEO landing structure, and automated CRM lead delivery.',
    metrics: [
      { label: 'Scope', value: 'End-to-End' },
      { label: 'Lead Capture', value: 'Structured' },
      { label: 'Mail Auth', value: 'SPF + DKIM' },
      { label: 'Ownership', value: '100% Yours' }
    ],
    tech: ['React', 'Tailwind CSS', 'Authenticated SMTP', 'CRM Sync', 'Technical SEO', 'Analytics'],
    challenge: 'Growing service companies often piece together slow site builders, disconnected forms that land in spam, and manual inbox follow-ups—causing warm enquiries to go cold.',
    solution: 'Built a fast modular web platform paired with multi-step needs qualification, spam-protected TLS SMTP delivery, CRM webhook syncing, and clean conversion tracking.',
    impact: 'Replaces scattered templates and guesswork with one owned commercial system ready for paid campaigns, organic search, and ongoing iteration.'
  },
  {
    id: 'ai-operations-automation',
    category: 'operations',
    number: '02',
    title: 'AI Enquiry Triage & Business Workflow Suite',
    client: 'Reference Blueprint · Operations-Heavy Teams',
    domain: 'AI & Business Management',
    image: '/images/projects/nexuscore-fintech.jpg',
    heroImage: '/images/projects/nexuscore-fintech.jpg',
    summary: 'Practical automation connecting customer intake, grounded AI knowledge assistance, task routing, and team notifications with clear human review.',
    metrics: [
      { label: 'Triage Mode', value: 'Automated' },
      { label: 'Human Gate', value: 'Built-In' },
      { label: 'Sync Layer', value: 'APIs + Hooks' },
      { label: 'Manual Entry', value: 'Reduced' }
    ],
    tech: ['Python / FastAPI', 'Node.js', 'Grounded AI', 'Webhook Relays', 'CRM Pipelines', 'JSON Schemas'],
    challenge: 'Teams spend hours daily sorting vague emails, re-typing enquiry notes into spreadsheets or CRMs, and answering repetitive service questions manually.',
    solution: 'Engineered an integrated assistant and workflow relay that categorizes incoming business needs, summarizes requirements cleanly, routes tickets to the right owner, and syncs CRM stages.',
    impact: 'Frees founders and operations managers from repetitive administrative overhead while keeping critical customer decisions under human review.'
  },
  {
    id: 'brand-seo-acquisition-engine',
    category: 'growth',
    number: '03',
    title: 'Cohesive Brand Re-Positioning, SEO & Ad Funnel Stack',
    client: 'Reference Blueprint · Scaling Growth Brands',
    domain: 'Branding, SEO & Marketing',
    image: '/images/projects/omnicloud-devops.jpg',
    heroImage: '/images/projects/omnicloud-devops.jpg',
    summary: 'A unified brand identity overhaul paired with fast dedicated service pages, structured schema markup, and measurable acquisition landing funnels.',
    metrics: [
      { label: 'Positioning', value: 'Unified' },
      { label: 'Search Layer', value: 'JSON-LD SEO' },
      { label: 'Attribution', value: 'Full Funnel' },
      { label: 'Funnels', value: 'Goal-Aligned' }
    ],
    tech: ['Brand Systems', 'Technical SEO', 'Schema.org', 'Conversion UX', 'GA4 Events', 'Landing Pages'],
    challenge: 'Fragmented messaging, inconsistent design assets, and sluggish landing pages undermine trust and inflate customer acquisition costs across search and paid channels.',
    solution: 'Aligned brand visuals, simplified service navigation into clear categories and detail pages, implemented structured SEO metadata, and connected conversion events end to end.',
    impact: 'Gives prospects an immediate, trustworthy impression across every touchpoint while giving leadership clear visibility into what drives enquiries.'
  },
  {
    id: 'managed-hosting-security-care',
    category: 'care',
    number: '04',
    title: 'Managed Cloud Hosting, Security Hardening & Ongoing Care',
    client: 'Reference Blueprint · Continuous Operations',
    domain: 'Hosting, Security & Support',
    image: '/images/projects/hyperscale-health.jpg',
    heroImage: '/images/projects/hyperscale-health.jpg',
    summary: 'Complete operational stewardship covering managed cloud deployments, access controls, backup routines, proactive updates, and responsive team support.',
    metrics: [
      { label: 'Care Model', value: 'Proactive' },
      { label: 'Security', value: 'Layered' },
      { label: 'Backups', value: 'Automated' },
      { label: 'Support', value: 'Direct Team' }
    ],
    tech: ['Cloud Hosting', 'SSL / WAF', 'Access Control', 'Backups', 'Uptime Checks', 'Direct Support'],
    challenge: 'After launch, businesses are often abandoned by short-term contractors—leaving updates neglected, security configurations exposed, and no reliable partner when things break.',
    solution: 'Established continuous maintenance workflows, staged dependency checks, automated encrypted backups, hardened headers and credentials, and direct support access.',
    impact: 'Keeps business-critical sites, applications, and customer data protected, responsive, and continuously improved under a single accountable partner.'
  }
];

export const studioPodsData = [
  {
    podId: '01',
    name: 'Build, Cloud & Security Practice',
    leadTitle: 'Software, Hosting & Infrastructure Stewardship',
    specialty: 'Web & Mobile Apps, Managed Cloud Hosting, Security Hardening & Maintenance',
    bio: 'We design, build, host, and protect the technical systems your business depends on—ensuring clean code ownership, stable deployments, and reliable security practices.',
    benchmarks: ['Web & Mobile Applications', 'Managed Hosting & Backups', 'Proactive Maintenance & Security'],
    tech: ['React / Next.js', 'Mobile Apps', 'Cloud Hosting', 'Security Hardening', 'Support'],
    leadRole: 'Technology & Reliability',
    sla: 'Tailored After Consultation'
  },
  {
    podId: '02',
    name: 'Growth, Marketing & Brand Practice',
    leadTitle: 'Visibility, Positioning & Customer Acquisition',
    specialty: 'Digital Marketing, Technical SEO, Branding & Conversion Funnels',
    bio: 'We unite cohesive brand presentation, search architecture, paid acquisition funnels, and clear messaging so the right businesses find, trust, and contact you.',
    benchmarks: ['Digital Marketing & Funnels', 'Technical & Content SEO', 'Cohesive Brand Systems'],
    tech: ['Digital Marketing', 'Technical SEO', 'Branding', 'Conversion UX', 'Analytics'],
    leadRole: 'Digital Growth',
    sla: 'Goal-Driven Roadmaps'
  },
  {
    podId: '03',
    name: 'Automation, Management & Advisory',
    leadTitle: 'Operational Scale & Long-Term Partnership',
    specialty: 'AI Automation, Business Operations Management, Support & Consulting',
    bio: 'We automate repetitive work, organize CRMs and business workflows, advise leadership on smart technology investments, and stay on board to manage ongoing growth.',
    benchmarks: ['AI & Workflow Automation', 'Business & CRM Management', 'Consulting & Dedicated Support'],
    tech: ['AI Automation', 'CRM & Ops Management', 'Consulting', 'Workflow Sync', 'Ongoing Care'],
    leadRole: 'Transformation & Ops',
    sla: 'Dedicated Partner Model'
  }
];

export const foundersData = studioPodsData;
