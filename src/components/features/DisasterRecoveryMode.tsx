import React, { useState } from 'react';
import {
  ShieldAlert,
  Server,
  Database,
  RefreshCw,
  CheckCircle2,
  Lock,
  Radio,
  FileCheck,
  HardDrive
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const DisasterRecoveryMode: React.FC = () => {
  const [failoverStatus, setFailoverStatus] = useState<'primary' | 'secondary'>('primary');
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulateFailover = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setFailoverStatus((prev) => (prev === 'primary' ? 'secondary' : 'primary'));
      setIsSimulating(false);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 border border-rose-500/30 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-mono font-bold uppercase">
            High Availability & Business Continuity
          </span>
          <h1 className="text-2xl font-black text-white tracking-wider mt-2">
            DISASTER RECOVERY & FAILOVER MANAGEMENT
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl mt-1">
            Active-Active multi-region database replication across Cloud Run clusters, zero-latency failover, encrypted local PWA offline storage, and immutable audit logs.
          </p>
        </div>

        <button
          onClick={handleSimulateFailover}
          disabled={isSimulating}
          className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center space-x-2 shadow-lg transition-all ${
            isSimulating
              ? 'bg-slate-800 text-slate-400'
              : 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-500/20'
          }`}
        >
          <RefreshCw className={`w-4 h-4 ${isSimulating ? 'animate-spin' : ''}`} />
          <span>{isSimulating ? 'Switching Clusters...' : 'Simulate Failover Test'}</span>
        </button>
      </div>

      {/* Cluster Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
        <GlassCard className={`p-5 border ${failoverStatus === 'primary' ? 'border-emerald-500 bg-slate-950' : 'border-slate-800 bg-slate-950/60 opacity-60'}`}>
          <div className="flex justify-between items-center mb-2">
            <span className="text-emerald-400 font-bold uppercase text-[10px]">Primary Cluster (Asia-South1 Delhi)</span>
            <Badge variant={failoverStatus === 'primary' ? 'success' : 'default'}>
              {failoverStatus === 'primary' ? 'ACTIVE PRIMARY' : 'STANDBY'}
            </Badge>
          </div>
          <h3 className="text-base font-extrabold text-white">Cloud Run Container Region A</h3>
          <p className="text-slate-400 font-sans text-xs mt-1">Multi-AZ PostgreSQL Replication + In-Memory Cache</p>
        </GlassCard>

        <GlassCard className={`p-5 border ${failoverStatus === 'secondary' ? 'border-emerald-500 bg-slate-950' : 'border-slate-800 bg-slate-950/60 opacity-60'}`}>
          <div className="flex justify-between items-center mb-2">
            <span className="text-cyan-400 font-bold uppercase text-[10px]">Secondary Cluster (Asia-South2 Mumbai)</span>
            <Badge variant={failoverStatus === 'secondary' ? 'success' : 'default'}>
              {failoverStatus === 'secondary' ? 'ACTIVE PRIMARY' : 'HOT STANDBY'}
            </Badge>
          </div>
          <h3 className="text-base font-extrabold text-white">Cloud Run Container Region B</h3>
          <p className="text-slate-400 font-sans text-xs mt-1">Geographically Dispersed Failover Node with Zero Data Loss</p>
        </GlassCard>
      </div>

      {/* DR Features Specification */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <GlassCard className="p-4 border-slate-800 bg-slate-950 space-y-2">
          <span className="p-2 rounded bg-slate-900 text-rose-400 w-fit block border border-slate-800">
            <Database className="w-5 h-5" />
          </span>
          <h4 className="font-bold text-white">Database Replication</h4>
          <p className="text-slate-300 text-[11px]">
            Synchronous streaming replication with Recovery Point Objective (RPO) &lt; 1 second and Recovery Time Objective (RTO) &lt; 5 seconds.
          </p>
        </GlassCard>

        <GlassCard className="p-4 border-slate-800 bg-slate-950 space-y-2">
          <span className="p-2 rounded bg-slate-900 text-amber-400 w-fit block border border-slate-800">
            <HardDrive className="w-5 h-5" />
          </span>
          <h4 className="font-bold text-white">Offline PWA Storage</h4>
          <p className="text-slate-300 text-[11px]">
            IndexedDB encrypted local storage buffers citizen reports and audio recordings when internet connectivity is severed.
          </p>
        </GlassCard>

        <GlassCard className="p-4 border-slate-800 bg-slate-950 space-y-2">
          <span className="p-2 rounded bg-slate-900 text-emerald-400 w-fit block border border-slate-800">
            <Lock className="w-5 h-5" />
          </span>
          <h4 className="font-bold text-white">Immutable Audit Logs</h4>
          <p className="text-slate-300 text-[11px]">
            Every system event, API request, and state change is cryptographically hashed with SHA-256 for judicial scrutiny.
          </p>
        </GlassCard>
      </div>
    </div>
  );
};
