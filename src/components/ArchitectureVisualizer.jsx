import React, { useState } from 'react';
import { 
  Network, 
  Cpu, 
  Database, 
  Server, 
  Shield, 
  Workflow, 
  Zap, 
  Radio, 
  Activity, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

export default function ArchitectureVisualizer({ onOpenContact }) {
  const [activeBlueprint, setActiveBlueprint] = useState('agentic');
  const [selectedNode, setSelectedNode] = useState(null);

  const blueprints = {
    agentic: {
      id: 'agentic',
      title: 'Autonomous Multi-Agent Swarm',
      subtitle: 'Self-correcting LLM execution pipelines with human-in-the-loop gates',
      latency: '180ms - 450ms stream',
      uptime: '99.99%',
      nodes: [
        {
          id: 'orchestrator',
          name: 'Supervisor Agent (LangGraph)',
          role: 'Task decomposition & state graph execution',
          spec: 'Python 3.12 / FastAPI / StateGraph',
          security: 'Deterministic guardrails + JSON Schema validation',
          latency: '24ms',
          type: 'Core'
        },
        {
          id: 'retriever',
          name: 'Hybrid Vector Retrieval Node',
          role: 'Sub-15ms semantic RAG & BM25 sparse search',
          spec: 'Qdrant Distributed Cluster / OpenAI text-embedding-3-large',
          security: 'Row-level tenant encryption (AES-256)',
          latency: '12ms',
          type: 'Storage'
        },
        {
          id: 'worker-agents',
          name: 'Specialized Execution Workers',
          role: 'Parallel code generation, data analysis & API tools',
          spec: 'Llama 3.3 70B & Claude 3.5 Sonnet Tool Use',
          security: 'Isolated ephemeral sandbox container execution',
          latency: '320ms',
          type: 'Compute'
        },
        {
          id: 'evaluator',
          name: 'Automated Evaluation & Hallucination Gate',
          role: 'Self-critique loop & factual grounding verifier',
          spec: 'DSPy Assertions / Semantic Similarity Checkers',
          security: 'Pre-flight prompt injection & jailbreak defenses',
          latency: '45ms',
          type: 'Security'
        },
        {
          id: 'action-bus',
          name: 'Enterprise Action Dispatcher',
          role: 'Executes verified write actions into ERP/CRM/DBs',
          spec: 'gRPC / Kafka Event Publisher',
          security: 'Mutual TLS 1.3 / OAuth 2.0 Token Exchange',
          latency: '18ms',
          type: 'Action'
        }
      ]
    },
    cloud: {
      id: 'cloud',
      title: 'Multi-Region Kubernetes & DevSecOps',
      subtitle: 'Zero-downtime blue/green deployment topology with automated Karpenter autoscaling',
      latency: '< 15ms Global Edge',
      uptime: '99.999%',
      nodes: [
        {
          id: 'edge-gateway',
          name: 'Cloudflare Enterprise Edge & WAF',
          role: 'Global Anycast DNS, DDoS mitigation & TLS 1.3 termination',
          spec: 'Cloudflare Workers / Geo-routing / Rate Limiting',
          security: 'Automated OWASP Top 10 blocking rules',
          latency: '8ms',
          type: 'Edge'
        },
        {
          id: 'ingress-controller',
          name: 'Envoy Ingress & Service Mesh (Istio)',
          role: 'Intelligent path routing, JWT validation & circuit breaking',
          spec: 'Envoy Proxy v1.31 / Istio Service Mesh',
          security: 'mTLS between all internal microservices',
          latency: '4ms',
          type: 'Network'
        },
        {
          id: 'k8s-compute',
          name: 'EKS/GKE Auto-Scaling Worker Pods',
          role: 'Stateless API replicas with sub-second Karpenter JIT nodes',
          spec: 'Bottlerocket OS / Kubernetes v1.31 / ARM64 Graviton',
          security: 'Read-only root filesystems & non-root UID 1000',
          latency: '16ms',
          type: 'Compute'
        },
        {
          id: 'distributed-db',
          name: 'Aurora PostgreSQL Multi-Region Cluster',
          role: 'High-concurrency ACID transactions with global read replicas',
          spec: 'PostgreSQL 16 / PgBouncer connection pooling',
          security: 'AWS KMS envelope encryption & point-in-time recovery',
          latency: '3ms read',
          type: 'Database'
        },
        {
          id: 'telemetry-sre',
          name: 'Prometheus & Grafana Observability',
          role: 'Distributed OpenTelemetry tracing & sub-minute alerts',
          spec: 'VictoriaMetrics / Grafana Enterprise / PagerDuty',
          security: 'Role-based access control & SOC2 compliance logs',
          latency: 'Real-time',
          type: 'Observability'
        }
      ]
    },
    fintech: {
      id: 'fintech',
      title: 'High-Throughput FinTech Event Engine',
      subtitle: 'Sub-millisecond ledger and double-entry transaction ordering engine',
      latency: '18ms p99',
      uptime: '99.999%',
      nodes: [
        {
          id: 'event-broker',
          name: 'Apache Kafka Event Bus',
          role: 'Strictly ordered idempotent financial transaction topics',
          spec: 'Strimzi Kafka on K8s / 3-node quorum with Raft',
          security: 'SASL/SCRAM authentication & TLS topic encryption',
          latency: '6ms',
          type: 'Streaming'
        },
        {
          id: 'ledger-kernel',
          name: 'Double-Entry Immutable Ledger',
          role: 'Deterministic financial balancing & currency math (decimal128)',
          spec: 'Go 1.23 / Optimized zero-allocation kernel',
          security: 'Cryptographic SHA-256 state hashing & audit trail',
          latency: '11ms',
          type: 'Ledger'
        },
        {
          id: 'redis-cache',
          name: 'Dragonfly / Redis Cache Layer',
          role: 'Sub-millisecond balance checks and anti-double-spend locks',
          spec: 'DragonflyDB Cluster / 2M+ OPS memory cache',
          security: 'Ephemeral token leases & distributed mutexes',
          latency: '1.2ms',
          type: 'Cache'
        },
        {
          id: 'compliance-vault',
          name: 'PCI-DSS Tokenization Vault',
          role: 'Isolated cardholder data tokenization & encryption keys',
          spec: 'HashiCorp Vault Enterprise / HSM Hardware modules',
          security: 'FIPS 140-2 Level 3 HSM encryption root',
          latency: '14ms',
          type: 'Vault'
        }
      ]
    }
  };

  const current = blueprints[activeBlueprint] || blueprints.agentic;
  const activeNodeInfo = selectedNode || current.nodes[0];

  return (
    <section id="architecture" className="py-20 md:py-28 bg-[#080A10] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Badge Removed */}
        <div className="border-b border-white/10 pb-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-heading">
                System Architecture
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed font-normal">
              Examine the actual architectural blueprints we deploy for clients. Select an archetype below to inspect internal nodes, data flows, and security protocols.
            </p>
          </div>

          {/* Archetype Selector Tabs - 5px radius, zero shadow */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-6 pt-5 border-t border-white/5 text-xs">
            {[
              { id: 'agentic', label: 'Autonomous AI Swarm', icon: Cpu },
              { id: 'cloud', label: 'Multi-Region Kubernetes', icon: Server },
              { id: 'fintech', label: 'FinTech Event Streaming', icon: Activity },
            ].map(tab => {
              const TabIcon = tab.icon;
              const isActive = activeBlueprint === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveBlueprint(tab.id);
                    setSelectedNode(null);
                  }}
                  className={`p-3.5 rounded-[5px] border text-left flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-[#141A26] border-[#FF5E2B] text-white'
                      : 'bg-[#0B0E16] border-white/10 text-slate-300 hover:text-white hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`p-1.5 rounded-[3px] ${isActive ? 'bg-[#FF5E2B]/20 text-[#FF7A00]' : 'bg-white/5 text-slate-400'}`}>
                      <TabIcon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold text-xs">{tab.label}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-[3px] ${
                    isActive ? 'bg-[#FF5E2B] text-white' : 'bg-white/5 text-slate-400'
                  }`}>
                    {isActive ? 'Active' : 'Inspect'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Blueprint Overview Bar - 5px radius, zero shadow */}
        <div className="bg-[#0C0F17] rounded-[5px] border border-white/10 p-4 mb-6 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 uppercase tracking-wider font-semibold">Archetype:</span>
            <span className="text-white font-bold">{current.title}</span>
            <span className="text-slate-400 hidden sm:inline">— {current.subtitle}</span>
          </div>
          <div className="flex items-center gap-5 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400">Target Latency:</span>
              <span className="text-[#FF7A00] font-bold">{current.latency}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400">Target SLA:</span>
              <span className="text-emerald-400 font-bold">{current.uptime}</span>
            </div>
          </div>
        </div>

        {/* Main Blueprint Canvas & Node Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Blueprint Nodes Interactive Diagram - 6px radius, zero shadow */}
          <div className="lg:col-span-7 bg-[#0B0E16] rounded-[6px] border border-white/10 p-5 sm:p-6 relative">
            
            {/* Top Bar Indicators */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5 text-xs text-slate-400">
              <span className="flex items-center gap-2 text-white font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B]"></span>
                Click any node to inspect specifications
              </span>
              <span className="px-2 py-0.5 rounded-[3px] bg-white/5 text-[10px] text-slate-300">
                Topology Graph v3.2
              </span>
            </div>

            {/* Nodes Stack Flow */}
            <div className="space-y-2.5 relative">
              {current.nodes.map((node, index) => {
                const isSelected = activeNodeInfo.id === node.id;
                return (
                  <div key={node.id} className="relative">
                    {/* Flow Line connector */}
                    {index < current.nodes.length - 1 && (
                      <div className="absolute left-6 top-full h-2.5 w-[1px] bg-white/15 z-0"></div>
                    )}

                    <div
                      onClick={() => setSelectedNode(node)}
                      className={`p-3.5 rounded-[5px] border transition-colors cursor-pointer relative z-10 ${
                        isSelected 
                          ? 'bg-[#141A28] border-[#FF5E2B]' 
                          : 'bg-[#0E121B] border-white/10 hover:border-white/20 hover:bg-[#121622]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-[3px] flex items-center justify-center text-xs font-bold ${
                            isSelected ? 'bg-[#FF5E2B] text-white' : 'bg-white/5 text-slate-300 border border-white/10'
                          }`}>
                            {index + 1}
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                              <span>{node.name}</span>
                              {isSelected && (
                                <span className="text-[10px] text-[#FFA03A] font-semibold bg-[#FF5E2B]/15 px-1.5 py-0.2 rounded-[2px]">
                                  Selected
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-300 mt-0.5">{node.role}</div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-[#FF7A00] font-bold text-xs">{node.latency}</div>
                          <div className="text-[10px] text-slate-400 font-medium">{node.type}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-3.5 border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Deterministic Zero Memory Leak Engine</span>
              </span>
              <span className="text-white font-medium">Encrypted In-Transit & At-Rest</span>
            </div>
          </div>

          {/* Right: Selected Node Technical Specifications - 6px radius, zero shadow */}
          <div className="lg:col-span-5 bg-[#0C0F17] rounded-[6px] border border-white/15 p-5 sm:p-6">
            
            <div className="text-xs font-bold text-[#FF7A00] border-b border-white/10 pb-3 mb-5 flex items-center justify-between uppercase tracking-wider">
              <span>Node Specifications</span>
              <span className="text-slate-400 font-normal">ID: {activeNodeInfo.id}</span>
            </div>

            <h3 className="text-lg font-bold text-white tracking-tight mb-1.5 font-heading">
              {activeNodeInfo.name}
            </h3>

            <p className="text-xs text-slate-300 mb-5 leading-relaxed font-normal">
              {activeNodeInfo.role}
            </p>

            <div className="space-y-3 text-xs mb-6">
              <div className="bg-white/[0.02] rounded-[5px] border border-white/10 p-3">
                <div className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold mb-1">
                  Runtime Architecture & Spec
                </div>
                <div className="text-white font-bold text-xs">{activeNodeInfo.spec}</div>
              </div>

              <div className="bg-white/[0.02] rounded-[5px] border border-white/10 p-3">
                <div className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold mb-1">
                  Security & Guardrail Implementation
                </div>
                <div className="text-emerald-400 font-semibold text-xs">{activeNodeInfo.security}</div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-white/[0.02] rounded-[5px] border border-white/10 p-3">
                  <div className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold mb-0.5">
                    Response Overhead
                  </div>
                  <div className="text-xl font-bold text-[#FF7A00] font-heading">{activeNodeInfo.latency}</div>
                </div>
                <div className="bg-white/[0.02] rounded-[5px] border border-white/10 p-3">
                  <div className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold mb-0.5">
                    Resilience Tier
                  </div>
                  <div className="text-xs font-bold text-white mt-1">Class-A Zero Fallback</div>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenContact}
              className="w-full py-3 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] hover:opacity-90 text-white font-semibold text-xs uppercase tracking-wider transition-opacity flex items-center justify-center gap-1.5"
            >
              <span>Build This Custom Architecture</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
