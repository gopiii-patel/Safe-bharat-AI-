import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Lock,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Search,
  ShieldCheck,
  Building2,
  DollarSign
} from 'lucide-react';
import { getBankAlerts, freezeBankAlert } from '../../services/api';
import { BankAlert } from '../../types';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const BankDashboard: React.FC = () => {
  const [alerts, setAlerts] = useState<BankAlert[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAlerts() {
      const data = await getBankAlerts();
      setAlerts(data);
    }
    fetchAlerts();
  }, []);

  const handleFreeze = async (id: string) => {
    setLoadingId(id);
    await freezeBankAlert(id);
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Account Frozen' as const } : a))
    );
    setLoadingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-indigo-950 border border-red-900/50 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Building2 className="w-6 h-6 text-red-400" />
            <h1 className="text-2xl font-black tracking-wide text-white">
              BANKING FRAUD PREVENTION & MONEY MULE INTERCEPTOR
            </h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            RBI Sachet & NPCI UPI Integrated Emergency Account Freeze Portal | Fin Shield AI Agent Active
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-3 py-1.5 rounded-xl text-xs font-bold font-mono">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>GOLDEN HOUR AUTOMATED FREEZE READY</span>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Mule Alerts', val: alerts.filter((a) => a.status === 'Active Alert').length, color: 'text-red-400' },
          { label: 'Accounts Frozen Today', val: alerts.filter((a) => a.status === 'Account Frozen').length, color: 'text-emerald-400' },
          { label: 'High Risk UPIs Flagged', val: '420 Handles', color: 'text-amber-400' },
          { label: 'Funds Protected Today', val: '₹1.02 Crore', color: 'text-cyan-300' }
        ].map((s, idx) => (
          <GlassCard key={idx} className="p-4 text-center">
            <span className={`text-2xl font-black ${s.color}`}>{s.val}</span>
            <p className="text-xs text-slate-400 font-bold uppercase mt-1">{s.label}</p>
          </GlassCard>
        ))}
      </div>

      {/* Bank Alerts Table */}
      <GlassCard className="p-6 border-slate-800 space-y-4">
        <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center">
          <CreditCard className="w-4 h-4 text-red-400 mr-2" />
          Live Suspicious Bank Transactions & Mule Account Feed
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 text-slate-400 uppercase font-bold text-[10px] border-b border-slate-800">
              <tr>
                <th className="p-3">Txn ID / Time</th>
                <th className="p-3">Mule Account / UPI Handle</th>
                <th className="p-3">Bank Name</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Risk Pattern</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Emergency Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-mono">
              {alerts.map((a) => (
                <tr key={a.id} className="hover:bg-slate-900/50 transition-colors">
                  <td className="p-3">
                    <span className="font-bold text-white block">{a.transactionId}</span>
                    <span className="text-[10px] text-slate-500">
                      {new Date(a.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="text-cyan-300 font-bold block">{a.upiId}</span>
                    <span className="text-[10px] text-slate-400">Acct: {a.accountNumber}</span>
                  </td>
                  <td className="p-3 font-sans font-bold text-slate-200">{a.bankName}</td>
                  <td className="p-3 text-red-400 font-bold">₹{a.amount.toLocaleString('en-IN')}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800 text-[10px] font-bold">
                      {a.flagType}
                    </span>
                  </td>
                  <td className="p-3">
                    <Badge level={a.status === 'Account Frozen' ? 'safe' : 'critical'} />
                  </td>
                  <td className="p-3 text-right">
                    {a.status === 'Account Frozen' ? (
                      <span className="text-emerald-400 font-bold text-[11px] flex items-center justify-end">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> FROZEN
                      </span>
                    ) : (
                      <button
                        onClick={() => handleFreeze(a.id)}
                        disabled={loadingId === a.id}
                        className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] rounded-lg shadow-md shadow-red-600/30 transition-all flex items-center space-x-1 ml-auto"
                      >
                        {loadingId === a.id ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Lock className="w-3.5 h-3.5" />
                        )}
                        <span>FREEZE ACCOUNT</span>
                      </button>
                    )}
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
