import React from 'react';
import {
  BarChart2,
  TrendingUp,
  PieChart,
  ShieldCheck,
  DollarSign,
  AlertTriangle
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';

export const AnalyticsDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-900/50 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <BarChart2 className="w-6 h-6 text-cyan-400" />
            <h1 className="text-2xl font-black tracking-wide text-white">
              NATIONAL CYBER SAFETY ANALYTICS & INTELLIGENCE
            </h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Data Analytics Engine | Real-Time Threat Distribution | Recovery Metrics Across India
          </p>
        </div>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scam Vector Breakdown */}
        <div className="lg:col-span-6">
          <GlassCard className="p-6 border-slate-800 space-y-4">
            <h3 className="text-xs font-extrabold uppercase text-cyan-400 tracking-wider flex items-center">
              <PieChart className="w-4 h-4 mr-2" />
              Scam Category Share (2026 National Data)
            </h3>

            <div className="space-y-3 text-xs">
              {[
                { label: 'Digital Arrest Calls (CBI / Customs / Police)', pct: 45, color: 'bg-red-500' },
                { label: 'UPI Collect & QR Code Fraud', pct: 28, color: 'bg-amber-500' },
                { label: 'Counterfeit Currency Circulation', pct: 15, color: 'bg-emerald-500' },
                { label: 'Part-Time Work / Telegram Task Scam', pct: 12, color: 'bg-blue-500' }
              ].map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between font-bold text-white">
                    <span>{item.label}</span>
                    <span className="font-mono">{item.pct}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${item.pct}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Monthly Recovery Trend */}
        <div className="lg:col-span-6">
          <GlassCard className="p-6 border-slate-800 space-y-4">
            <h3 className="text-xs font-extrabold uppercase text-emerald-400 tracking-wider flex items-center">
              <TrendingUp className="w-4 h-4 mr-2" />
              Monthly Fraud Recovery vs Total Reported Loss
            </h3>

            <div className="space-y-4 pt-2">
              {[
                { month: 'Jan 2026', loss: '₹4.2 Cr', recovered: '₹3.1 Cr', rate: '73%' },
                { month: 'Feb 2026', loss: '₹5.8 Cr', recovered: '₹4.5 Cr', rate: '77%' },
                { month: 'Mar 2026', loss: '₹6.1 Cr', recovered: '₹5.2 Cr', rate: '85%' },
                { month: 'Apr 2026', loss: '₹3.9 Cr', recovered: '₹3.6 Cr', rate: '92%' }
              ].map((m, i) => (
                <div key={i} className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <span className="font-extrabold text-white block">{m.month}</span>
                    <span className="text-slate-400 text-[10px]">Reported Loss: {m.loss}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-black text-emerald-400 block text-sm">{m.recovered}</span>
                    <span className="text-[10px] text-cyan-300 font-bold font-mono">Recovery Rate: {m.rate}</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
