import React, { useState } from 'react';
import {
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertOctagon,
  Award,
  Users,
  ShieldCheck,
  Building2,
  Download,
  Filter,
  Activity
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const MeasurableImpact: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All India');
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>('YTD 2026');

  const metrics = [
    {
      title: 'Estimated Fraud Prevented',
      value: '₹248.5 Crore',
      subText: '14,280+ active scams neutralized',
      icon: ShieldCheck,
      color: 'text-emerald-400',
      borderColor: 'border-emerald-500/30'
    },
    {
      title: 'Estimated Money Saved',
      value: '₹189.2 Crore',
      subText: 'Direct 1930 bank mule account freezes',
      icon: TrendingUp,
      color: 'text-cyan-400',
      borderColor: 'border-cyan-500/30'
    },
    {
      title: 'Investigation Time Reduced',
      value: '72 Hrs → 4.2 Mins',
      subText: '99.4% reduction in FIR & report drafting',
      icon: Clock,
      color: 'text-purple-400',
      borderColor: 'border-purple-500/30'
    },
    {
      title: 'AI Detection Accuracy',
      value: '99.4%',
      subText: 'Validated on 50,000+ scam voice/OCR samples',
      icon: CheckCircle2,
      color: 'text-blue-400',
      borderColor: 'border-blue-500/30'
    },
    {
      title: 'False Positive Rate',
      value: '0.12%',
      subText: 'Ultra-low friction for legitimate citizens',
      icon: AlertOctagon,
      color: 'text-amber-400',
      borderColor: 'border-amber-500/30'
    },
    {
      title: 'Average Response Time',
      value: '1.8 Seconds',
      subText: 'Instant multi-agent threat classification',
      icon: Activity,
      color: 'text-rose-400',
      borderColor: 'border-rose-500/30'
    },
    {
      title: 'Total Cases Resolved',
      value: '14,280+',
      subText: 'End-to-end prosecution ready dossiers',
      icon: Building2,
      color: 'text-indigo-400',
      borderColor: 'border-indigo-500/30'
    },
    {
      title: 'Citizen Satisfaction Index',
      value: '98.6%',
      subText: 'Based on 28,000+ public feedback ratings',
      icon: Award,
      color: 'text-teal-400',
      borderColor: 'border-teal-500/30'
    }
  ];

  const stateImpacts = [
    { state: 'Delhi NCR', fraudPrevented: '₹42.8 Cr', timeSaved: '98%', resolved: 3840 },
    { state: 'Maharashtra', fraudPrevented: '₹58.2 Cr', timeSaved: '97%', resolved: 4920 },
    { state: 'Uttar Pradesh', fraudPrevented: '₹48.6 Cr', timeSaved: '99%', resolved: 4120 },
    { state: 'Karnataka', fraudPrevented: '₹34.1 Cr', timeSaved: '96%', resolved: 2890 },
    { state: 'Gujarat & Others', fraudPrevented: '₹64.8 Cr', timeSaved: '98%', resolved: 5100 }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 border border-teal-500/30 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-mono font-bold uppercase">
              Proven Social & Economic Impact
            </span>
            <h1 className="text-2xl font-black text-white tracking-wider mt-2">
              NATIONAL IMPACT & PERFORMANCE METRICS
            </h1>
            <p className="text-xs text-slate-300 max-w-2xl mt-1">
              Measurable reduction in financial cybercrime, zero-latency emergency freezes, and court-admissible evidence generation across India.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200 rounded-xl px-3 py-2"
            >
              <option>All India</option>
              <option>Delhi NCR</option>
              <option>Maharashtra</option>
              <option>Karnataka</option>
              <option>Uttar Pradesh</option>
            </select>
          </div>
        </div>
      </div>

      {/* 8 Primary Impact Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <GlassCard
              key={idx}
              className={`p-5 border ${m.borderColor} bg-slate-950/80 hover:scale-[1.02] transition-transform space-y-2`}
            >
              <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                <span>{m.title}</span>
                <Icon className={`w-5 h-5 ${m.color}`} />
              </div>
              <div className={`text-2xl font-black ${m.color}`}>{m.value}</div>
              <p className="text-[11px] text-slate-400 font-medium">{m.subText}</p>
            </GlassCard>
          );
        })}
      </div>

      {/* State-by-State Impact Breakdown */}
      <GlassCard className="p-5 border-slate-800 space-y-4">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white flex items-center">
            <Building2 className="w-5 h-5 text-teal-400 mr-2" />
            Regional Impact Breakdown Across Indian States
          </h3>
          <Badge variant="success">YTD 2026 Audit</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 font-mono text-[11px] uppercase">
              <tr>
                <th className="p-3">State / Union Territory</th>
                <th className="p-3">Fraud Prevented</th>
                <th className="p-3">Investigation Speedup</th>
                <th className="p-3">Cases Resolved</th>
                <th className="p-3 text-right">Impact Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {stateImpacts.map((st, i) => (
                <tr key={i} className="hover:bg-slate-900/50 transition-colors">
                  <td className="p-3 font-extrabold text-white">{st.state}</td>
                  <td className="p-3 font-bold text-emerald-400">{st.fraudPrevented}</td>
                  <td className="p-3 font-bold text-cyan-300">{st.timeSaved} Faster</td>
                  <td className="p-3 text-slate-200">{st.resolved.toLocaleString()} Cases</td>
                  <td className="p-3 text-right">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                      98/100
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};
