import React, { useState } from 'react';
import {
  ShieldCheck,
  Activity,
  Server,
  Building2,
  Clock,
  AlertTriangle,
  Lock,
  CheckCircle2,
  Cpu,
  RefreshCw
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const TrustDashboard: React.FC = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const agencyStatus = [
    { name: 'MHA 1930 Cyber Helpline', status: 'Optimal', latency: '1.2s', success: '99.98%' },
    { name: 'NCRP Cyber Crime Portal', status: 'Optimal', latency: '2.1s', success: '99.94%' },
    { name: 'NCRB CCTNS Police Portal', status: 'Optimal', latency: '1.8s', success: '99.91%' },
    { name: 'CERT-In Incident Gateway', status: 'Optimal', latency: '0.8s', success: '100.0%' },
    { name: 'RBI Central Fraud Registry', status: 'Optimal', latency: '0.5s', success: '99.99%' },
    { name: 'DoT Sanchar Saathi TAFCOP', status: 'Optimal', latency: '1.4s', success: '99.89%' }
  ];

  const liveAlerts = [
    { id: 'ALT-8812', title: 'High Density Digital Arrest Wave Detected', region: 'Delhi NCR', severity: 'Critical', time: '2 mins ago' },
    { id: 'ALT-8813', title: 'Fake RBI Currency Note OCR Anomaly Flagged', region: 'Mumbai Suburbs', severity: 'High', time: '5 mins ago' },
    { id: 'ALT-8814', title: 'Mule Account Freeze Webhook Dispatched', region: 'Bengaluru South', severity: 'Medium', time: '8 mins ago' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-500/30 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold uppercase">
            Real-Time System Health & Trust Operations
          </span>
          <h1 className="text-2xl font-black text-white tracking-wider mt-2">
            NATIONAL TRUST & API HEALTH DASHBOARD
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl mt-1">
            Continuous health telemetry across multi-agent AI nodes, government API webhooks, database clusters, and ISO 27001 security parameters.
          </p>
        </div>

        <button
          onClick={() => {
            setIsRefreshing(true);
            setTimeout(() => setIsRefreshing(false), 800);
          }}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-2"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
          <span>Refresh Telemetry</span>
        </button>
      </div>

      {/* Top Health Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-4 border-emerald-500/30 bg-slate-950/80 space-y-1">
          <div className="flex justify-between text-xs font-mono text-slate-400">
            <span>Overall System Health</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">100.0%</div>
          <p className="text-[10px] text-slate-400">Zero downtime in past 90 days</p>
        </GlassCard>

        <GlassCard className="p-4 border-cyan-500/30 bg-slate-950/80 space-y-1">
          <div className="flex justify-between text-xs font-mono text-slate-400">
            <span>AI Swarm Status</span>
            <Cpu className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-cyan-400">7 / 7 Active</div>
          <p className="text-[10px] text-slate-400">Gemini 2.5 Flash inference active</p>
        </GlassCard>

        <GlassCard className="p-4 border-purple-500/30 bg-slate-950/80 space-y-1">
          <div className="flex justify-between text-xs font-mono text-slate-400">
            <span>Avg Response Latency</span>
            <Clock className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-purple-400">1.8 Seconds</div>
          <p className="text-[10px] text-slate-400">Multimodal inference & webhook</p>
        </GlassCard>

        <GlassCard className="p-4 border-amber-500/30 bg-slate-950/80 space-y-1">
          <div className="flex justify-between text-xs font-mono text-slate-400">
            <span>Security & Compliance</span>
            <Lock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400">ISO 27001</div>
          <p className="text-[10px] text-slate-400">AES-256 + SHA-256 Vault</p>
        </GlassCard>
      </div>

      {/* Connected Agencies Status Table */}
      <GlassCard className="p-5 border-slate-800 space-y-4">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white flex items-center">
            <Building2 className="w-5 h-5 text-emerald-400 mr-2" />
            Connected National Agency Gateways
          </h3>
          <Badge variant="success">All Systems Operational</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase">
              <tr>
                <th className="p-3">Agency Integration</th>
                <th className="p-3">Gateway Status</th>
                <th className="p-3">Roundtrip Latency</th>
                <th className="p-3 text-right">API SLA Success</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {agencyStatus.map((ag, idx) => (
                <tr key={idx} className="hover:bg-slate-900/50">
                  <td className="p-3 font-bold text-white">{ag.name}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono font-bold text-[10px] border border-emerald-500/30">
                      ● {ag.status}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-cyan-300">{ag.latency}</td>
                  <td className="p-3 text-right font-mono font-bold text-emerald-400">{ag.success}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Live System Alerts */}
      <GlassCard className="p-5 border-slate-800 space-y-3">
        <h3 className="text-base font-bold text-white flex items-center">
          <AlertTriangle className="w-5 h-5 text-amber-400 mr-2" />
          Active System Threat Signals & Webhook Triggers
        </h3>

        <div className="space-y-2">
          {liveAlerts.map((alt) => (
            <div key={alt.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center text-xs">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-[10px] text-cyan-400 font-bold">{alt.id}</span>
                <span className="font-bold text-white">{alt.title}</span>
                <span className="text-slate-400">({alt.region})</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-[10px] text-slate-400 font-mono">{alt.time}</span>
                <Badge variant={alt.severity === 'Critical' ? 'critical' : 'warning'}>{alt.severity}</Badge>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};
