// Centralized Technical Repository & Case Studies for BUILDOPS TECH

export const servicesData = [
  {
    id: 'ai-agents',
    category: 'ai',
    number: '01',
    title: 'Autonomous AI Agents & Agentic Workflows',
    tagline: 'Multi-agent swarms and deterministic enterprise intelligence.',
    image: '/images/services/ai-agents.jpg',
    heroImage: '/images/services/ai-agents.jpg',
    accentColor: '#FF5E2B',
    shortDesc: 'We engineer autonomous multi-agent ecosystems (LangGraph, CrewAI, AutoGen) that replace brittle human workflows with deterministic, self-evaluating AI pipelines.',
    overview: 'Modern enterprise AI requires more than simple chat prompts. We build autonomous agent swarms with supervisory control trees, isolated sandboxed execution, and continuous DSPy evaluation loops. Each agent acts with deterministic precision, executing ERP queries, legal contract extraction, or multi-step financial auditing without human hallucination.',
    deliverables: [
      'Multi-agent orchestration & hierarchical supervisory nodes',
      'Production RAG with hybrid dense/sparse vector retrieval',
      'Private on-premise LLM fine-tuning & quantization',
      'Continuous automated evaluation & hallucination fences',
      'Deterministic JSON Schema tool-use validation layers',
      'OpenTelemetry LLM tracing & token usage budget guards'
    ],
    architecture: {
      framework: 'LangGraph & DSPy Assertions',
      vectorEngine: 'Qdrant Distributed Cluster / Milvus',
      inference: 'Llama 3.3 70B Quantized / Claude 3.5 Sonnet / OpenAI o1',
      latency: '180ms - 450ms stream',
      uptime: '99.99%'
    },
    techStack: ['Python 3.12', 'LangGraph', 'DSPy', 'Qdrant', 'FastAPI', 'Docker', 'OpenTelemetry'],
    sprintTimeline: '3 to 6 Weeks',
    pricingStarting: '$28,000'
  },
  {
    id: 'cloud-devops',
    category: 'cloud',
    number: '02',
    title: 'Cloud-Native Infrastructure & DevSecOps',
    tagline: 'Zero-downtime multi-region Kubernetes & automated compliance.',
    image: '/images/services/cloud-devops.jpg',
    heroImage: '/images/services/cloud-devops.jpg',
    accentColor: '#3B82F6',
    shortDesc: 'Production-ready cloud architecture designed for multi-region resilience, sub-second failover, and extreme cost optimization.',
    overview: 'We codify your entire infrastructure with Terraform and OpenTofu, turning chaotic cloud accounts into reproducible, self-healing environments. Our Kubernetes pod clusters utilize Karpenter for dynamic JIT node provisioning, cutting cloud infrastructure spend by up to 55% while guaranteeing zero downtime during version rollouts.',
    deliverables: [
      'EKS / GKE Kubernetes cluster architecture & GitOps (ArgoCD)',
      'Infrastructure as Code (Terraform / OpenTofu)',
      'Zero-downtime blue/green deployment pipelines',
      'Automated SRE telemetry, Prometheus alerts & Grafana dashboards',
      'SOC2 Type II & ISO 27001 compliance hardening',
      'Automated disaster recovery & cross-region warm standbys'
    ],
    architecture: {
      orchestrator: 'Kubernetes v1.31 / Bottlerocket OS',
      gitops: 'ArgoCD / Helm / Kustomize',
      iac: 'Terraform Enterprise / OpenTofu',
      monitoring: 'Prometheus / Grafana / Datadog',
      uptime: '99.999%'
    },
    techStack: ['AWS', 'GCP', 'Kubernetes', 'Terraform', 'ArgoCD', 'Prometheus', 'Cloudflare WAF'],
    sprintTimeline: '2 to 5 Weeks',
    pricingStarting: '$22,000'
  },
  {
    id: 'web-platforms',
    category: 'web',
    number: '03',
    title: 'High-Performance Web Platforms & Micro-Frontends',
    tagline: 'Next.js 15, Edge computing, and ultra-fast web applications.',
    image: '/images/services/web-platforms.jpg',
    heroImage: '/images/services/web-platforms.jpg',
    accentColor: '#FF7A00',
    shortDesc: 'Ultra-fast, enterprise-grade web applications built with modern React 19 and Next.js architectures. Engineered for high concurrency and sub-50ms Edge responses.',
    overview: 'We engineer digital flagships and complex enterprise web software with uncompromising speed. By leveraging Next.js 15 App Router, React Server Components (RSC), and Cloudflare Edge Workers, we eliminate bundle bloat, achieve perfect 100/100 Core Web Vitals, and handle millions of concurrent page views flawlessly.',
    deliverables: [
      'Server-Side Rendered (SSR) & Static Next.js 15 architectures',
      'Edge middleware routing & geo-distributed caching',
      'Modular micro-frontend architecture with Module Federation',
      'Type-safe end-to-end architectures with tRPC and Prisma',
      'Full WCAG AAA accessibility & keyboard-first navigation',
      'Instant global deployment & preview branch automation'
    ],
    architecture: {
      rendering: 'Next.js 15 Server Components & Streaming SSR',
      edgeRuntime: 'Cloudflare Workers / Vercel Edge Middleware',
      state: 'Zustand / TanStack Query / React 19 Actions',
      styling: 'Tailwind CSS / CSS Modules / Token Pipeline'
    },
    techStack: ['React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Node.js', 'tRPC'],
    sprintTimeline: '4 to 8 Weeks',
    pricingStarting: '$24,000'
  },
  {
    id: 'mobile-engineering',
    category: 'mobile',
    number: '04',
    title: 'Native & Cross-Platform Mobile Engineering',
    tagline: 'Offline-first, fluid mobile apps with native hardware integration.',
    image: '/images/services/mobile-engineering.jpg',
    heroImage: '/images/services/mobile-engineering.jpg',
    accentColor: '#F59E0B',
    shortDesc: 'Mobile applications that feel truly native, responsive, and indestructible. Built using React Native or Flutter with custom native C++/Swift bridges.',
    overview: 'We build consumer and enterprise mobile applications that maintain 60/120 FPS performance regardless of network stability. By implementing local SQLite and WatermelonDB engines with background delta synchronizations, our apps function seamlessly in airplanes, basements, or remote field environments.',
    deliverables: [
      'React Native & Flutter cross-platform architecture',
      'Native Swift (iOS) & Kotlin (Android) specialized modules',
      'Offline-first SQLite/WatermelonDB conflict-free replication',
      'Biometric authentication (FaceID, Fingerprint) & Secure Enclave',
      'Automated Fastlane deployment pipelines to App Store & Play Store',
      'Crashlytics telemetry & automated memory leak regression suites'
    ],
    architecture: {
      core: 'React Native New Architecture (TurboModules / Fabric)',
      offlineStorage: 'WatermelonDB / SQLite Cipher Encryption',
      telemetry: 'Native Swift/Kotlin C++ Bridges'
    },
    techStack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'SQLite', 'Fastlane', 'Firebase'],
    sprintTimeline: '6 to 10 Weeks',
    pricingStarting: '$30,000'
  },
  {
    id: 'saas-multi-tenant',
    category: 'saas',
    number: '05',
    title: 'Modern SaaS Architecture & Multi-Tenant Engines',
    tagline: 'Isolated tenants, usage metering, and enterprise RBAC/ABAC.',
    image: '/images/services/saas-multi-tenant.jpg',
    heroImage: '/images/services/saas-multi-tenant.jpg',
    accentColor: '#8B5CF6',
    shortDesc: 'From day zero to enterprise scale, we architect multi-tenant SaaS platforms with strict data isolation, dynamic tenant provisioning, and usage-based metering.',
    overview: 'Scaling a SaaS platform requires solving multi-tenancy before your first enterprise client demands it. We engineer robust multi-tenant architectures supporting schema-per-tenant or database-per-tenant strategies, enterprise SAML Single Sign-On (Okta/Azure AD), and usage-metered billing that prevents revenue leakage.',
    deliverables: [
      'Dynamic tenant isolation (Schema or Database-per-tenant)',
      'Usage-based billing engines via Stripe & Metronome',
      'Enterprise Single Sign-On (SAML/Okta) & SCIM provisioning',
      'Immutable audit logging & compliance data export systems',
      'Granular Role-Based (RBAC) & Attribute-Based (ABAC) permissions',
      'Automated onboarding & custom domain SSL reverse proxies'
    ],
    architecture: {
      tenancy: 'PostgreSQL Dynamic Schema / Row-Level Security',
      billing: 'Stripe Billing / Metronome Usage Metering',
      auth: 'Auth0 Enterprise / WorkOS SAML SSO'
    },
    techStack: ['PostgreSQL', 'Stripe API', 'Auth0', 'WorkOS', 'Redis', 'NestJS', 'Go'],
    sprintTimeline: '6 to 12 Weeks',
    pricingStarting: '$35,000'
  },
  {
    id: 'realtime-data',
    category: 'data',
    number: '06',
    title: 'Real-Time Streaming & High-Volume Data Systems',
    tagline: 'Kafka event streams, ClickHouse OLAP, and live analytics.',
    image: '/images/services/realtime-data.jpg',
    heroImage: '/images/services/realtime-data.jpg',
    accentColor: '#EC4899',
    shortDesc: 'Turn millions of unstructured events into instant intelligence. We build high-throughput event buses with Kafka/Redpanda and sub-second OLAP query engines using ClickHouse.',
    overview: 'When relational databases choke on millions of events per second, we design event-driven streaming pipelines. Utilizing C++ based Redpanda and ClickHouse columnar storage, we achieve sub-50ms analytical dashboard query speeds over hundreds of millions of historical records.',
    deliverables: [
      'Event-driven architecture with Kafka / Redpanda / Apache Flink',
      'ClickHouse analytical datastores handling 50k+ inserts/sec',
      'Real-time WebSocket & SSE bi-directional telemetry pipes',
      'Automated ETL pipelines & parquet data lake synchronization',
      'Distributed dead-letter queues & idempotent consumer loops',
      'Grafana live operational dashboards & anomaly detection'
    ],
    architecture: {
      broker: 'Redpanda C++ Core (Kafka API compatible)',
      olap: 'ClickHouse Columnar Database',
      streamProcessing: 'Apache Flink / Go Consumer Pods'
    },
    techStack: ['Kafka', 'Redpanda', 'ClickHouse', 'Apache Flink', 'Go', 'Python', 'Redis'],
    sprintTimeline: '4 to 8 Weeks',
    pricingStarting: '$32,000'
  },
  {
    id: 'product-design-systems',
    category: 'design',
    number: '07',
    title: 'Precision Product Design & Design Systems (UI/UX)',
    tagline: 'High-density enterprise UX and automated design tokens.',
    image: '/images/services/product-design.jpg',
    heroImage: '/images/services/product-design.jpg',
    accentColor: '#FF5E2B',
    shortDesc: 'Complex enterprise software demands exceptional visual clarity. We architect high-density user experiences, mathematical design token systems, and production code component libraries.',
    overview: 'Great enterprise software is engineered, not just decorated. We design ergonomic, high-density interfaces for traders, healthcare specialists, and engineers who spend 8+ hours a day inside software. Our design systems ship directly with automated Figma-to-Tailwind token pipelines.',
    deliverables: [
      'Full Figma component libraries with multi-state variants',
      'Automated Style Dictionary design token pipeline to CSS/Tailwind',
      'Complex data-table & dashboard information architecture',
      'Interactive rapid prototypes tested with domain experts',
      'WCAG AAA compliance documentation & color contrast matrix',
      'Storybook documentation & live component catalog'
    ],
    architecture: {
      designTool: 'Figma Auto-Layout & Variables',
      codeExport: 'Style Dictionary / Tailwind Config',
      testing: 'Chromatic Visual Regression'
    },
    techStack: ['Figma', 'Design Tokens', 'Storybook', 'Tailwind', 'Zeroheight'],
    sprintTimeline: '3 to 5 Weeks',
    pricingStarting: '$18,000'
  },
  {
    id: 'api-microservices',
    category: 'backend',
    number: '08',
    title: 'High-Concurrency APIs & Distributed Microservices',
    tagline: 'gRPC, GraphQL federation, and sub-10ms response handlers.',
    image: '/images/services/api-microservices.jpg',
    heroImage: '/images/services/api-microservices.jpg',
    accentColor: '#10B981',
    shortDesc: 'High-velocity backend services built with Go, Rust, or Node.js. Engineered with distributed caching, circuit-breaking resilience patterns, and distributed tracing.',
    overview: 'We construct low-latency microservices architectures capable of withstanding massive traffic spikes. We implement gRPC for high-speed inter-service RPC communication, Apollo Federation for unified client queries, and Dragonfly in-memory clusters for sub-millisecond key-value caching.',
    deliverables: [
      'High-throughput gRPC & GraphQL Federation gateways',
      'Distributed in-memory caching with Redis and Dragonfly',
      'OpenTelemetry distributed tracing & distributed transaction sagas',
      'Rate-limiting, anti-abuse, and DDoS mitigation proxies',
      'Idempotency keys & database connection pooling',
      'Automated OpenAPI & Protocol Buffer schema contracts'
    ],
    architecture: {
      gateway: 'Envoy / Apollo Federation / Go FastHTTP',
      cache: 'Dragonfly Multi-Threaded Cluster',
      tracing: 'OpenTelemetry / Jaeger'
    },
    techStack: ['Go', 'Node.js', 'gRPC', 'GraphQL', 'Redis', 'OpenTelemetry', 'PostgreSQL'],
    sprintTimeline: '3 to 6 Weeks',
    pricingStarting: '$26,000'
  }
];

export const projectsData = [
  {
    id: 'nexuscore-fintech',
    category: 'fintech',
    number: '01',
    title: 'NexusCore FinTech High-Concurrency Ledger',
    client: 'Global Payments & Cross-Border SaaS',
    domain: 'Distributed Financial Systems',
    image: '/images/projects/nexuscore-fintech.jpg',
    heroImage: '/images/projects/nexuscore-fintech.jpg',
    summary: 'Architected and shipped a multi-currency double-entry ledger handling hundreds of millions in monthly volume with immutable audit trails.',
    metrics: [
      { label: 'Monthly Volume', value: '$340M+' },
      { label: 'Global p99 Latency', value: '18ms' },
      { label: 'System Uptime', value: '99.999%' },
      { label: 'Cloud Burn Cut', value: '-42%' }
    ],
    tech: ['Go 1.23', 'Apache Kafka', 'PostgreSQL', 'ClickHouse', 'AWS EKS', 'Docker'],
    challenge: 'The client faced race conditions, double-charge edge cases, and painful manual reconciliation delays during market volatility surges. Their legacy Node monolith was timing out on transaction batch runs.',
    solution: 'Re-engineered the transaction engine in Go utilizing an event-sourcing paradigm with strict partition keys across Apache Kafka topics. Integrated a ClickHouse OLAP cluster for real-time risk checks.',
    impact: 'Eliminated reconciliation errors to 0.00%, cut p99 latency from 840ms to 18ms, and reduced cloud infrastructure footprint by 42% under multi-region high availability.',
    testimonial: {
      quote: 'BuildOps Tech rebuilt our core payment transaction engine in 6 weeks flat without dropping a single active customer session. Our p99 latency plummeted from 840ms to under 18ms.',
      author: 'Marcus Vance',
      role: 'Chief Technology Officer, NexusCore'
    }
  },
  {
    id: 'synthetix-agentic',
    category: 'ai',
    number: '02',
    title: 'Synthetix Autonomous Enterprise Agent Swarm',
    client: 'Series B Legal & Compliance Intelligence Platform',
    domain: 'Autonomous AI Orchestration',
    image: '/images/projects/synthetix-agentic.jpg',
    heroImage: '/images/projects/synthetix-agentic.jpg',
    summary: 'Engineered a deterministic multi-agent supervisor system that ingests thousands of complex corporate contracts and auto-extracts verified risk vectors.',
    metrics: [
      { label: 'Manual Work Reduced', value: '-82%' },
      { label: 'Autonomous Runs', value: '3.4M/mo' },
      { label: 'Accuracy Benchmark', value: '99.4%' },
      { label: 'Security Approval', value: 'SOC2 Pass' }
    ],
    tech: ['Python 3.12', 'LangGraph', 'Qdrant Vector DB', 'FastAPI', 'Next.js 15', 'DSPy'],
    challenge: 'Off-the-shelf single-prompt LLM calls suffered severe hallucination rates and failed strict legal compliance audits. The client could not scale without hiring hundreds of manual legal paralegals.',
    solution: 'Constructed a hierarchical multi-agent state machine in LangGraph featuring dedicated adversarial critic nodes, DSPy assertion validations, and dense/sparse hybrid vector search over private corporate databases.',
    impact: 'Enabled the client to scale from 20 to 450 enterprise accounts without increasing back-office staff, achieving a verified 99.4% extraction accuracy across complex 100+ page contracts.',
    testimonial: {
      quote: 'Most agencies push generic ChatGPT wrappers. BuildOps Tech engineered a custom hierarchical multi-agent swarm that passed our Fortune 500 bank security audits without a single blocker.',
      author: 'Elena Rostova',
      role: 'Founder & CEO, Synthetix'
    }
  },
  {
    id: 'omnicloud-devops',
    category: 'cloud',
    number: '03',
    title: 'OmniCloud Multi-Region Kubernetes & DevSecOps',
    client: 'Enterprise Logistics & Supply Chain Giant',
    domain: 'Cloud Architecture & SRE',
    image: '/images/projects/omnicloud-devops.jpg',
    heroImage: '/images/projects/omnicloud-devops.jpg',
    summary: 'Complete architectural migration from monolithic legacy servers to a zero-downtime, multi-region Kubernetes infrastructure on AWS & Cloudflare.',
    metrics: [
      { label: 'AWS Cost Reduction', value: '-54%' },
      { label: 'Cutover Downtime', value: '0.00s' },
      { label: 'CI/CD Cycle Time', value: '3.5 min' },
      { label: 'Global Node Zones', value: '3 Regions' }
    ],
    tech: ['Kubernetes', 'Terraform', 'ArgoCD', 'Prometheus', 'Cloudflare WAF', 'AWS Bottlerocket'],
    challenge: 'Fragile manual deployments took 4 hours and repeatedly caused server outages during peak holiday shopping surges. Server over-provisioning was costing $140,000+ per month in wasted compute.',
    solution: 'Codified the entire infrastructure into Terraform, deployed multi-cluster EKS with Karpenter auto-scaling, and established automated blue/green canary rollouts via ArgoCD.',
    impact: 'Slashed AWS infrastructure costs by 54% ($75,000/month saved) while cutting deployment time to 3.5 minutes with zero seconds of unplanned downtime over 14 consecutive months.',
    testimonial: {
      quote: 'Their Kubernetes migration and blue/green rollout strategy is pure surgical precision. Zero seconds of downtime during our peak shipping season, and they slashed our AWS burn by more than half.',
      author: 'David Sterling',
      role: 'VP of Infrastructure, OmniCloud'
    }
  },
  {
    id: 'hyperscale-health',
    category: 'saas',
    number: '04',
    title: 'HyperScale Telemetry & Clinical SaaS Engine',
    client: 'Decentralized Healthcare Monitoring Platform',
    domain: 'HIPAA Regulated SaaS',
    image: '/images/projects/hyperscale-health.jpg',
    heroImage: '/images/projects/hyperscale-health.jpg',
    summary: 'Real-time patient telemetry processing platform streaming vitals from hospital hardware with sub-50ms emergency alert triggering.',
    metrics: [
      { label: 'Active Telemetry Feeds', value: '4.8M' },
      { label: 'Alert Trigger Latency', value: '< 45ms' },
      { label: 'Security Tier', value: 'HIPAA / SOC2' },
      { label: 'Packet Drop Rate', value: '0.000%' }
    ],
    tech: ['React 19', 'TypeScript', 'Node.js', 'Redpanda', 'TimescaleDB', 'Docker'],
    challenge: 'Existing relational databases locked up under concurrent telemetry packets from 100+ hospitals, resulting in delayed clinical warning notifications.',
    solution: 'Designed an event ingestion pipeline with Redpanda distributed streaming, TimescaleDB time-series storage, and high-density React 19 dashboards with WebSockets.',
    impact: 'Achieved zero dropped packets over 18 months of continuous production, enabling instant critical alerts delivered in under 45 milliseconds to attending physicians.',
    testimonial: {
      quote: 'BuildOps Tech delivered an architecture that lives up to medical-grade reliability standards. Their team feels like an elite in-house SWAT pod.',
      author: 'Dr. Aris Thorne',
      role: 'Chief Medical Officer, HyperScale Health'
    }
  }
];

export const studioPodsData = [
  {
    podId: '01',
    name: 'Core Systems & Autonomous AI Squad',
    leadTitle: 'Principal AI & Distributed Systems Pod',
    specialty: 'Autonomous AI Agent Swarms, LLM Evals & Low-Latency Microservices',
    bio: 'Engineers mission-critical agentic workflows, deterministic DSPy pipelines, multi-tenant vector retrieval, and distributed backend services capable of handling 100k+ req/sec with sub-15ms p99 latency.',
    benchmarks: ['<15ms p99 Stream Latency', '99.999% Fault-Tolerant SLA', '100k+ Concurrent QPS'],
    tech: ['Python / PyTorch', 'LangGraph & DSPy', 'Go / Rust', 'Qdrant / Milvus', 'Temporal / Kafka'],
    leadRole: 'Principal Systems Architect Lead',
    sla: 'Sub-24h Architecture Review'
  },
  {
    podId: '02',
    name: 'Cloud Infrastructure & High-Scale SRE Squad',
    leadTitle: 'Principal Cloud & Platform SRE Pod',
    specialty: 'Multi-Region Kubernetes, Zero-Downtime Blue/Green & Cloud FinOps',
    bio: 'Designs immutable cloud topologies, automated GitOps deployment pipelines, and global multi-region edge failover networks. Eliminates single points of failure and cloud resource waste with mathematical rigor.',
    benchmarks: ['Zero Downtime Migrations', '<1.2s Multi-Region Failover', 'SOC-2 Type II Fences'],
    tech: ['AWS / GCP / Bare Metal', 'Kubernetes / Istio', 'Terraform / OpenTofu', 'ClickHouse / Redis', 'eBPF / Prometheus'],
    leadRole: 'Principal Infrastructure Lead',
    sla: 'Zero-Downtime Warranty'
  },
  {
    podId: '03',
    name: 'High-Performance Web & Product Engineering Squad',
    leadTitle: 'Principal Frontend & Product Systems Pod',
    specialty: 'Real-Time Telemetry Interfaces, Next.js/React Platforms & High-Density UX',
    bio: 'Builds blazing fast, type-safe web applications and real-time streaming dashboards. Engineered with strict Core Web Vitals targets, sub-second TTFB, and zero client-side memory leakage.',
    benchmarks: ['99+ Lighthouse Scores', '60 FPS Canvas & Telemetry', '<200ms Global TTFB'],
    tech: ['React 19 / Next.js 15', 'TypeScript Strict', 'Tailwind CSS', 'WebSockets / SSE', 'Node.js / Bun'],
    leadRole: 'Principal Product Architect Lead',
    sla: '100% IP Transfer Guarantee'
  }
];

// Alias for backwards compatibility
export const foundersData = studioPodsData;
