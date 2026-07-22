import React, { useState } from 'react';
import {
  Cpu,
  Activity,
  ShieldCheck,
  Zap,
  Server,
  Database,
  CheckCircle2,
  RefreshCw,
  Sliders,
  Sparkles
} from 'lucide-react';
import { mockAgents } from '../../data/mockData';
import { GlassCard } from '../common/GlassCard';

export const AdminDashboard: React.FC = () => {
  const [agents, setAgents] = useState(mockAgents);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-900/50 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Cpu className="w-6 h-6 text-purple-400" />
            <h1 className="text-2xl font-black tracking-wide text-white">
              NATIONAL AI COMMAND CENTER — AGENT ORCHESTRATION
            </h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Ministry of Home Affairs & CERT-In Central Intelligence Swarm Monitor
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-purple-500/20 text-purple-300 border border-purple-500/40 px-3 py-1.5 rounded-xl text-xs font-bold font-mono">
          <Activity className="w-4 h-4 text-purple-400 animate-pulse" />
          <span>SWARM STATUS: 9/9 AGENTS HEALTHY</span>
        </div>
      </div>

      {/* System Resource Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Gemini 3.6 Flash Requests/Min', val: '1,240 RPM', color: 'text-cyan-400' },
          { label: 'Avg Inference Latency', val: '420 ms', color: 'text-emerald-400' },
          { label: 'Swarm Swarm Accuracy', val: '98.6%', color: 'text-purple-400' },
          { label: 'Cluster CPU Load', val: '18%', color: 'text-amber-400' }
        ].map((m, idx) => (
          <GlassCard key={idx} className="p-4 text-center">
            <span className={`text-2xl font-black ${m.color}`}>{m.val}</span>
            <p className="text-xs text-slate-400 font-bold uppercase mt-1">{m.label}</p>
          </GlassCard>
        ))}
      </div>

      {/* Autonomous AI Agents Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
          Active Multi-Agent Swarm Deployment ({agents.length} Agents)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((ag) => (
            <GlassCard key={ag.id} className="p-5 border-purple-500/20 space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{ag.avatar}</span>
                  <div>
                    <h4 className="font-extrabold text-white text-sm">{ag.name}</h4>
                    <p className="text-[10px] text-cyan-400 font-mono font-bold">{ag.role}</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400">
                  ONLINE
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{ag.description}</p>

              <div className="pt-2 border-t border-slate-800 grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div>
                  <span className="text-slate-500 block">MODEL ALIAS:</span>
                  <span className="text-slate-200 font-bold">{ag.modelUsed}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">ACCURACY:</span>
                  <span className="text-emerald-400 font-bold">{ag.accuracy}%</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};
