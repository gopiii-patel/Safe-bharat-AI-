import React, { useState } from 'react';
import {
  Layers,
  Database,
  Cpu,
  Lock,
  Shield,
  Key,
  Network,
  ArrowRight,
  Server,
  Smartphone,
  CheckCircle2,
  Code
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const SystemArchitecture: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'diagram' | 'db' | 'api' | 'ai' | 'security' | 'auth'>('diagram');

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-mono font-bold uppercase">
              Production Architecture Specification
            </span>
            <h1 className="text-2xl font-black text-white tracking-wider mt-2">
              SYSTEM ARCHITECTURE & TECHNICAL BLUEPRINT
            </h1>
            <p className="text-xs text-slate-300 max-w-2xl mt-1">
              Multi-tiered cloud infrastructure, Gemini 2.5 Multi-Agent AI engine, SHA-256 evidence vault, and government I4C / 1930 API integration.
            </p>
          </div>
          <Badge variant="success">ISO 27001 & CERT-In Compliant</Badge>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-800 pb-3 overflow-x-auto text-xs font-semibold">
        {[
          { id: 'diagram', label: '1. Interactive Diagram', icon: Layers },
          { id: 'db', label: '2. Database Flow', icon: Database },
          { id: 'api', label: '3. API Architecture', icon: Server },
          { id: 'ai', label: '4. Multi-Agent AI Pipeline', icon: Cpu },
          { id: 'security', label: '5. Security Pipeline', icon: Lock },
          { id: 'auth', label: '6. Auth & RBAC Flow', icon: Key }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Interactive SVG Architecture Diagram */}
      {activeTab === 'diagram' && (
        <GlassCard className="p-6 border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center">
              <Layers className="w-5 h-5 text-cyan-400 mr-2" />
              Full-Stack System Layer Diagram
            </h3>
            <span className="text-xs text-slate-400 font-mono">React 19 + Node.js + Gemini 2.5 + Cloud Run</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
            {/* Layer 1 */}
            <div className="p-4 rounded-xl bg-slate-900 border border-cyan-500/30 space-y-2">
              <div className="text-cyan-400 font-extrabold uppercase text-[10px]">Client Presentation Layer</div>
              <h4 className="font-bold text-white text-sm">React 19 + Tailwind CSS</h4>
              <p className="text-slate-400 text-[11px] font-sans">
                Progressive Web App, Live Audio Spectrogram Canvas, Leaflet Heatmap, Framer Motion animations.
              </p>
            </div>

            {/* Layer 2 */}
            <div className="p-4 rounded-xl bg-slate-900 border border-purple-500/30 space-y-2">
              <div className="text-purple-400 font-extrabold uppercase text-[10px]">API & Gateway Layer</div>
              <h4 className="font-bold text-white text-sm">Node.js Express Server</h4>
              <p className="text-slate-400 text-[11px] font-sans">
                REST & WebSocket routes on Port 3000, JWT auth, rate limiting, SSL termination, multi-tier CORS.
              </p>
            </div>

            {/* Layer 3 */}
            <div className="p-4 rounded-xl bg-slate-900 border border-indigo-500/30 space-y-2">
              <div className="text-indigo-400 font-extrabold uppercase text-[10px]">AI Swarm Engine</div>
              <h4 className="font-bold text-white text-sm">Gemini 2.5 Flash + @google/genai SDK</h4>
              <p className="text-slate-400 text-[11px] font-sans">
                7 Specialized AI Agents, Structured JSON schemas, Multimodal vision OCR, Voice spectrographic analysis.
              </p>
            </div>

            {/* Layer 4 */}
            <div className="p-4 rounded-xl bg-slate-900 border border-emerald-500/30 space-y-2">
              <div className="text-emerald-400 font-extrabold uppercase text-[10px]">Vault & Integration</div>
              <h4 className="font-bold text-white text-sm">Evidence Vault + Govt APIs</h4>
              <p className="text-slate-400 text-[11px] font-sans">
                SHA-256 cryptographic chain, MHA 1930 Cyber Helpline, RBI Mule Account Freeze Webhooks.
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Tab 2: Database Flow */}
      {activeTab === 'db' && (
        <GlassCard className="p-6 border-slate-800 space-y-4 animate-fadeIn">
          <h3 className="text-base font-bold text-white flex items-center">
            <Database className="w-5 h-5 text-emerald-400 mr-2" />
            Database Architecture & Data Persistence Flow
          </h3>
          <p className="text-xs text-slate-300">
            SAFE BHARAT AI utilizes a hybrid memory-persistent store with SHA-256 cryptographic hashes for court-admissible evidence retention.
          </p>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-3">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold">
              <span>1. In-Memory Primary State</span>
              <ArrowRight className="w-4 h-4 text-slate-600" />
              <span>2. Cryptographic SHA-256 Vault</span>
              <ArrowRight className="w-4 h-4 text-slate-600" />
              <span>3. National I4C Government Sync</span>
            </div>
            <pre className="text-slate-300 text-[11px] bg-slate-900 p-3 rounded overflow-x-auto">
{`Schema: Complaint {
  id: "CMP-2026-8891",
  citizenPhone: "+91 98765 43210",
  type: "Digital Arrest",
  evidenceHash: "sha256-e3b0c44298fc1c149afbf4c...",
  status: "FIR Drafted",
  timeline: Array<AuditNode>
}`}
            </pre>
          </div>
        </GlassCard>
      )}

      {/* Tab 3: API Flow */}
      {activeTab === 'api' && (
        <GlassCard className="p-6 border-slate-800 space-y-4 animate-fadeIn">
          <h3 className="text-base font-bold text-white flex items-center">
            <Server className="w-5 h-5 text-purple-400 mr-2" />
            REST & WebSocket API Gateway Specification
          </h3>

          <div className="space-y-2 text-xs font-mono">
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-emerald-400 font-bold mr-2">POST</span>
                <span className="text-white font-bold">/api/ai/analyze-scam</span>
              </div>
              <span className="text-slate-400">Digital Arrest & Voice Scam Detection</span>
            </div>

            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-emerald-400 font-bold mr-2">POST</span>
                <span className="text-white font-bold">/api/ai/detect-counterfeit</span>
              </div>
              <span className="text-slate-400">RBI Banknote Vision OCR & Watermark Verification</span>
            </div>

            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-emerald-400 font-bold mr-2">POST</span>
                <span className="text-white font-bold">/api/ai/generate-fir</span>
              </div>
              <span className="text-slate-400">Court-Ready Court FIR Generator under BNS</span>
            </div>

            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-emerald-400 font-bold mr-2">POST</span>
                <span className="text-white font-bold">/api/bank-alerts/freeze</span>
              </div>
              <span className="text-slate-400">Emergency 1930 Bank Account Lock Webhook</span>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Tab 4: AI Pipeline */}
      {activeTab === 'ai' && (
        <GlassCard className="p-6 border-slate-800 space-y-4 animate-fadeIn">
          <h3 className="text-base font-bold text-white flex items-center">
            <Cpu className="w-5 h-5 text-indigo-400 mr-2" />
            Gemini 2.5 Swarm Multi-Agent Pipeline
          </h3>
          <p className="text-xs text-slate-300">
            Multimodal input handling (Audio streams, Screenshot OCR, Text messages) passed into Gemini 2.5 with JSON schema constraints.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900 border border-indigo-500/30">
              <span className="text-indigo-400 font-mono font-bold block mb-1">Stage 1: Multimodal Extraction</span>
              Extracts audio spectrographs, text scripts, and fake badge image features.
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-indigo-500/30">
              <span className="text-indigo-400 font-mono font-bold block mb-1">Stage 2: Context Handoff</span>
              Agents exchange structured JSON packets across shared memory store.
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-indigo-500/30">
              <span className="text-indigo-400 font-mono font-bold block mb-1">Stage 3: XAI Decision Engine</span>
              Generates confidence %, evidence hashes, and human review recommendations.
            </div>
          </div>
        </GlassCard>
      )}

      {/* Tab 5: Security Pipeline */}
      {activeTab === 'security' && (
        <GlassCard className="p-6 border-slate-800 space-y-4 animate-fadeIn">
          <h3 className="text-base font-bold text-white flex items-center">
            <Lock className="w-5 h-5 text-rose-400 mr-2" />
            Cryptographic Security & Evidence Vault Pipeline
          </h3>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2 font-mono">
            <div className="flex justify-between text-slate-300">
              <span>Encryption Algorithm:</span>
              <strong className="text-emerald-400">AES-256-GCM</strong>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Evidence Hashing Standard:</span>
              <strong className="text-cyan-400">SHA-256 Immutable Audit Chain</strong>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>API Gateway Protection:</span>
              <strong className="text-amber-400">Rate Limited & OWASP Top 10 Hardened</strong>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Tab 6: Auth & RBAC */}
      {activeTab === 'auth' && (
        <GlassCard className="p-6 border-slate-800 space-y-4 animate-fadeIn">
          <h3 className="text-base font-bold text-white flex items-center">
            <Key className="w-5 h-5 text-amber-400 mr-2" />
            Role-Based Access Control (RBAC) & Single Sign-On
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-cyan-400 font-bold block">Citizen Role</span>
              File reports, test fake notes, access Shield Assistant.
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-amber-400 font-bold block">Police Role</span>
              Generate FIRs, access crime heatmaps & network graph.
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-emerald-400 font-bold block">Bank Role</span>
              Execute instant 1930 account freezes & mule tracking.
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-purple-400 font-bold block">Admin Role</span>
              National Command Center & Multi-Agent Overseer.
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
};
