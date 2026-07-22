import React from 'react';
import {
  MapPin,
  Building,
  Flag,
  CheckCircle2,
  Clock,
  ArrowRight,
  Shield,
  TrendingUp,
  Award
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const FutureRoadmap: React.FC = () => {
  const phases = [
    {
      phase: 'Phase 1: Pilot District Rollout',
      timeline: 'Months 1 - 3',
      status: 'Ready for Deployment',
      focus: 'Delhi NCR (South District) & Jamtara Cyber Hub',
      milestones: [
        'Deploy PWA & Citizen Shield to 50,000 users in Delhi South.',
        'Integrate 1930 Helpline Webhooks with SBI, HDFC, and ICICI Bank branches.',
        'Train 120 Police Cyber Cell Inspectors on zero-click BNS FIR generation.'
      ],
      targetMetrics: '₹15 Crore Fraud Prevented | < 2 Min Freeze Latency'
    },
    {
      phase: 'Phase 2: State-Wide Scale',
      timeline: 'Months 4 - 8',
      status: 'Planned',
      focus: 'Delhi NCR, Maharashtra, Uttar Pradesh & Karnataka',
      milestones: [
        'Expand to 4 major high-threat cybercrime states.',
        'Connect 42 scheduled commercial banks to RBI Central Fraud Registry webhooks.',
        'Deploy DoT TAFCOP automatic IMEI & SIM swap verification locks.'
      ],
      targetMetrics: '₹120 Crore Fraud Prevented | 10,000+ FIRs Registered'
    },
    {
      phase: 'Phase 3: Full National Rollout',
      timeline: 'Months 9 - 12',
      status: 'Planned',
      focus: '28 States & 8 Union Territories across India',
      milestones: [
        'Full integration across all 750+ District Cyber Police Control Rooms.',
        'National Command Center real-time threat map active for MHA & CERT-In.',
        'Multi-lingual AI speech engine support expanded to all 22 scheduled languages.'
      ],
      targetMetrics: '₹500+ Crore Fraud Prevented | 100% Cyber Crime Portal Sync'
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-mono font-bold uppercase">
            3-Tier Execution & Scalability Strategy
          </span>
          <h1 className="text-2xl font-black text-white tracking-wider mt-2">
            NATIONAL DEPLOYMENT ROADMAP (2026 - 2027)
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl mt-1">
            Structured 12-month phased transition from pilot district validation to full 28-state national cyber security coverage.
          </p>
        </div>
        <Badge variant="success">Phase 1 Ready for Immediate Pilot</Badge>
      </div>

      {/* Timeline Phases Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {phases.map((ph, idx) => (
          <GlassCard key={idx} className="p-5 border-slate-800 bg-slate-950 space-y-4 relative flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">{ph.timeline}</span>
                <Badge variant={idx === 0 ? 'success' : 'default'}>{ph.status}</Badge>
              </div>

              <h3 className="text-base font-black text-white">{ph.phase}</h3>
              <p className="text-xs text-amber-300 font-mono">Scope: {ph.focus}</p>

              <div className="space-y-1.5 pt-2">
                {ph.milestones.map((m, mIdx) => (
                  <div key={mIdx} className="flex items-start text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300">
              <span className="text-[10px] text-slate-400 block uppercase">Target Outcome Metric</span>
              <strong>{ph.targetMetrics}</strong>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};
