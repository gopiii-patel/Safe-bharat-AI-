import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  Flame,
  Activity,
  DollarSign,
  TrendingUp,
  Radio,
  MapPin,
  CheckCircle2,
  Lock,
  Search,
  Zap,
  Building,
  PhoneCall,
  UserCheck,
  Globe,
  RefreshCw,
  FileText
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const NationalCommandCenter: React.FC = () => {
  const [threatScore, setThreatScore] = useState(88);
  const [liveFraudCount, setLiveFraudCount] = useState(14280);
  const [moneySavedRupees, setMoneySavedRupees] = useState(148240000);
  const [activeFilter, setActiveFilter] = useState<'all' | 'digital_arrest' | 'counterfeit' | 'upi'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Live auto-incrementing ticker simulation for command center energy
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveFraudCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
      setMoneySavedRupees((prev) => prev + Math.floor(Math.random() * 25000) + 10000);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scamCampaigns = [
    {
      id: 'CMP-01',
      title: 'TRAI Mobile Disconnection Spoof',
      vector: 'VoIP Call / WhatsApp Video',
      risk: 'Critical',
      victimCount: 3420,
      targetState: 'Delhi NCR & Maharashtra',
      actionTaken: '1,240 SIMs Terminated by Telecom AI Agent'
    },
    {
      id: 'CMP-02',
      title: 'CBI Digital Arrest - Narcotics Package',
      vector: 'Skype/WhatsApp Video + Fake Warrant PDF',
      risk: 'Critical',
      victimCount: 2890,
      targetState: 'Karnataka & UP',
      actionTaken: '89 Mule Accounts Frozen (₹4.2 Cr Secured)'
    },
    {
      id: 'CMP-03',
      title: 'Fake RBI Digital Rupee App (APK)',
      vector: 'SMS Phishing Link',
      risk: 'High',
      victimCount: 1850,
      targetState: 'Gujarat & West Bengal',
      actionTaken: '42 Phishing Domains Blocked via CERT-In'
    },
    {
      id: 'CMP-04',
      title: 'Counterfeit ₹500 Batch "7AB 992812"',
      vector: 'Physical Currency Smuggling',
      risk: 'High',
      victimCount: 640,
      targetState: 'Gujarat & Rajasthan',
      actionTaken: 'Optic Check Alert Dispatched to RBI Currency Chests'
    }
  ];

  const topStates = [
    { name: 'Delhi NCR', cases: 4210, threat: 94, saved: '₹8.4 Cr', status: 'High Vigilance' },
    { name: 'Maharashtra', cases: 5890, threat: 88, saved: '₹14.2 Cr', status: 'High Vigilance' },
    { name: 'Uttar Pradesh', cases: 6720, threat: 95, saved: '₹16.5 Cr', status: 'Critical Surge' },
    { name: 'Karnataka', cases: 3940, threat: 82, saved: '₹9.8 Cr', status: 'Moderate Risk' },
    { name: 'Jharkhand (Jamtara Corridor)', cases: 3100, threat: 98, saved: '₹6.2 Cr', status: 'Active Raid Zone' }
  ];

  const trendingKeywords = [
    { word: 'CBI Cyber Desk', count: 14200, threat: 'Critical' },
    { word: 'Narcotics Control Bureau WhatsApp', count: 9800, threat: 'Critical' },
    { word: 'Customs Duty Penalty', count: 8400, threat: 'High' },
    { word: 'Digital Arrest Warrant', count: 18200, threat: 'Critical' },
    { word: 'Electricity Bill Cutoff SMS', count: 6200, threat: 'Medium' },
    { word: 'Fake OLX UPI Collect', count: 11400, threat: 'High' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Command Center Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="p-2 rounded-xl bg-red-600/20 border border-red-500/40 text-red-400">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </span>
              <div>
                <h1 className="text-2xl font-black text-white tracking-wider">
                  NATIONAL CYBER FRAUD COMMAND CENTER
                </h1>
                <p className="text-xs text-slate-400 font-mono">
                  Ministry of Home Affairs (MHA) • NCRB • I4C • RBI Cyber Cell Real-Time Operations
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-right">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">System Status</span>
              <span className="text-xs font-bold text-emerald-400 flex items-center justify-end">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-1.5 animate-ping" />
                9/9 AI Agents Active
              </span>
            </div>
            <button
              onClick={() => {
                setLiveFraudCount((prev) => prev + 5);
                setMoneySavedRupees((prev) => prev + 150000);
              }}
              className="p-3 bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 rounded-xl text-cyan-300 transition-colors flex items-center space-x-1 text-xs font-bold"
            >
              <RefreshCw className="w-4 h-4 animate-spin-slow" />
              <span>Refresh Pulse</span>
            </button>
          </div>
        </div>

        {/* Core National Tickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-red-500/30">
            <div className="flex justify-between items-start text-xs font-mono text-slate-400">
              <span>National Threat Index</span>
              <Radio className="w-4 h-4 text-red-500 animate-pulse" />
            </div>
            <div className="flex items-baseline space-x-2 mt-2">
              <span className="text-3xl font-black text-red-400">{threatScore}/100</span>
              <span className="text-xs text-red-400 font-bold uppercase">Critical Surge</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-red-500 h-full rounded-full" style={{ width: `${threatScore}%` }} />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-cyan-500/30">
            <div className="flex justify-between items-start text-xs font-mono text-slate-400">
              <span>Scam Attempts Intercepted Today</span>
              <Activity className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="flex items-baseline space-x-2 mt-2">
              <span className="text-3xl font-black text-cyan-300">{liveFraudCount.toLocaleString('en-IN')}</span>
              <span className="text-xs text-emerald-400 font-bold">+18.4%</span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">1930 Cyber Helpline Integrated</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-emerald-500/30">
            <div className="flex justify-between items-start text-xs font-mono text-slate-400">
              <span>Citizen Money Saved Today</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex items-baseline space-x-2 mt-2">
              <span className="text-2xl font-black text-emerald-400">
                ₹{(moneySavedRupees / 10000000).toFixed(2)} Cr
              </span>
              <span className="text-xs text-emerald-400 font-bold">Verified</span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">Instant Bank Mule Freezes</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-purple-500/30">
            <div className="flex justify-between items-start text-xs font-mono text-slate-400">
              <span>Active Mule Accounts Locked</span>
              <Lock className="w-4 h-4 text-purple-400" />
            </div>
            <div className="flex items-baseline space-x-2 mt-2">
              <span className="text-3xl font-black text-purple-300">3,410</span>
              <span className="text-xs text-purple-400 font-bold">100% Intercept</span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">Fin Shield Bank Agent</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Active Scam Campaigns & State Threat Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Scam Campaigns (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <GlassCard className="p-5 border-slate-800 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center">
                <Flame className="w-5 h-5 text-amber-500 mr-2" />
                Active National Scam Campaigns & Interventions
              </h3>
              <Badge variant="critical">4 High Severity Campaigns</Badge>
            </div>

            <div className="space-y-3">
              {scamCampaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all space-y-2"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">{camp.id}</span>
                      <h4 className="text-sm font-extrabold text-white">{camp.title}</h4>
                    </div>
                    <Badge variant={camp.risk === 'Critical' ? 'critical' : 'danger'}>
                      {camp.risk} Threat
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono text-slate-300 pt-1">
                    <div>Vector: <span className="text-cyan-300">{camp.vector}</span></div>
                    <div>Target Region: <span className="text-amber-300">{camp.targetState}</span></div>
                    <div>Affected Victims: <span className="text-red-400 font-bold">{camp.victimCount}</span></div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-emerald-500/30 flex items-center justify-between text-xs">
                    <span className="text-emerald-400 font-medium flex items-center">
                      <CheckCircle2 className="w-4 h-4 mr-1.5 text-emerald-400 shrink-0" />
                      {camp.actionTaken}
                    </span>
                    <button className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] transition-colors">
                      Trigger Containment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Trending Scam Keywords & Search Vector Cloud */}
          <GlassCard className="p-5 border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center">
              <Search className="w-4 h-4 text-cyan-400 mr-2" />
              Real-Time Coercion Keywords & Phone Search Vectors
            </h3>
            <div className="flex flex-wrap gap-2">
              {trendingKeywords.map((kw, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center space-x-2 text-xs"
                >
                  <span className="font-semibold text-slate-200">{kw.word}</span>
                  <span className="text-[10px] font-mono text-slate-400">({kw.count.toLocaleString()})</span>
                  <span
                    className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                      kw.threat === 'Critical' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                    }`}
                  >
                    {kw.threat}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Top Scam States & Regional Threat Leaderboard (1 col) */}
        <div className="space-y-4">
          <GlassCard className="p-5 border-slate-800 space-y-4">
            <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
              <h3 className="text-base font-bold text-white flex items-center">
                <MapPin className="w-5 h-5 text-red-400 mr-2" />
                Regional Cyber Vulnerability Index
              </h3>
              <span className="text-xs text-slate-400 font-mono">Updated 1m ago</span>
            </div>

            <div className="space-y-3">
              {topStates.map((st, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-slate-200">{st.name}</span>
                    <span
                      className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                        st.threat > 90 ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400'
                      }`}
                    >
                      Risk: {st.threat}/100
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400 font-mono text-[11px]">
                    <span>Incidents: <strong className="text-white">{st.cases}</strong></span>
                    <span>Money Saved: <strong className="text-emerald-400">{st.saved}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Emergency Helpline Dispatch Status */}
          <GlassCard className="p-5 border-red-500/30 bg-gradient-to-br from-slate-950 to-red-950/20 space-y-3">
            <div className="flex items-center space-x-2 text-red-400 font-bold text-sm">
              <PhoneCall className="w-5 h-5 animate-pulse" />
              <span>National Cyber Helpline 1930 Integration</span>
            </div>
            <p className="text-xs text-slate-300">
              Direct API integration with Ministry of Home Affairs 1930 portal for zero-delay bank account freezing.
            </p>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs">
              <div>
                <span className="text-[10px] text-slate-500 font-mono block">Avg. Freeze Latency</span>
                <span className="text-base font-black text-cyan-300">1.8 Seconds</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-mono block">Success Rate</span>
                <span className="text-base font-black text-emerald-400">99.6%</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
