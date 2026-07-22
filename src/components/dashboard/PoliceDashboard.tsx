import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  FileText,
  Search,
  Filter,
  CheckCircle2,
  Lock,
  Building,
  UserCheck,
  Printer,
  Sparkles,
  Phone
} from 'lucide-react';
import { getCases, generateFIRDraft } from '../../services/api';
import { Complaint } from '../../types';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const PoliceDashboard: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [selectedCase, setSelectedCase] = useState<Complaint | null>(null);
  const [firDraft, setFirDraft] = useState<string | null>(null);
  const [loadingFir, setLoadingFir] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    async function loadData() {
      const data = await getCases();
      setComplaints(data);
      if (data.length > 0) setSelectedCase(data[0]);
    }
    loadData();
  }, []);

  const handleGenerateFIR = async (id: string) => {
    setLoadingFir(true);
    const draft = await generateFIRDraft(id);
    setFirDraft(draft);
    setLoadingFir(false);
  };

  const filteredComplaints = complaints.filter(
    (c) => statusFilter === 'all' || c.status.toLowerCase().includes(statusFilter)
  );

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 border border-slate-800 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Building className="w-6 h-6 text-amber-400" />
            <h1 className="text-2xl font-black tracking-wide text-white">
              STATE POLICE CYBER CRIME COMMAND CENTER
            </h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Law Enforcement Portal | Automated FIR Drafting (BNS / IT Act) | Suspect Syndicate Tracking
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          {['all', 'pending', 'investigation', 'resolved'].map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-3 py-1.5 rounded-lg capitalize transition-colors ${
                statusFilter === f
                  ? 'bg-amber-600 text-white font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List Column */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
            Live Incident Queue ({filteredComplaints.length})
          </h3>
          <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
            {filteredComplaints.map((c) => (
              <GlassCard
                key={c.id}
                onClick={() => {
                  setSelectedCase(c);
                  setFirDraft(null);
                }}
                className={`p-4 cursor-pointer transition-all border ${
                  selectedCase?.id === c.id
                    ? 'border-amber-400 bg-amber-950/20'
                    : 'hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-mono font-bold text-amber-400">
                    {c.complaintNumber}
                  </span>
                  <Badge level={c.aiRiskScore > 90 ? 'critical' : 'danger'} />
                </div>
                <h4 className="text-sm font-black text-white">{c.type}</h4>
                <p className="text-xs text-slate-300 mt-0.5">Victim: {c.citizenName} ({c.citizenPhone})</p>
                <div className="mt-2 pt-2 border-t border-slate-800/80 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                  <span>Station: {c.assignedPoliceStation}</span>
                  <span className="text-emerald-400 font-bold">₹{c.amountInvolved.toLocaleString('en-IN')}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Right Detail & FIR Column */}
        <div className="lg:col-span-7">
          {selectedCase ? (
            <GlassCard className="p-6 border-slate-800 space-y-6">
              <div className="flex justify-between items-start pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-mono font-bold text-amber-400">
                    {selectedCase.complaintNumber}
                  </span>
                  <h3 className="text-lg font-black text-white">{selectedCase.type} Investigation File</h3>
                  <p className="text-xs text-slate-400">
                    Assigned: {selectedCase.assignedPoliceStation} | Location: {selectedCase.location.district}
                  </p>
                </div>

                <button
                  id="btn-police-fir"
                  onClick={() => handleGenerateFIR(selectedCase.id)}
                  disabled={loadingFir}
                  className="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold text-xs rounded-xl shadow-lg hover:brightness-110 disabled:opacity-50 transition-all flex items-center space-x-1.5"
                >
                  {loadingFir ? (
                    <Sparkles className="w-4 h-4 animate-spin" />
                  ) : (
                    <FileText className="w-4 h-4" />
                  )}
                  <span>DRAFT LEGAL FIR</span>
                </button>
              </div>

              {/* Case Investigation Timeline */}
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">
                  AI Investigation Chronology:
                </h4>
                <div className="space-y-2">
                  {selectedCase.timeline.map((t, i) => (
                    <div key={i} className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-0.5">
                      <div className="flex justify-between text-cyan-400 font-bold">
                        <span>{t.title}</span>
                        <span className="text-slate-500 font-mono text-[10px]">{t.time}</span>
                      </div>
                      <p className="text-slate-300 text-[11px]">{t.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FIR Draft Viewer */}
              {firDraft && (
                <div className="p-5 bg-slate-950 border border-amber-500/40 rounded-xl space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-amber-400 pb-2 border-b border-slate-800">
                    <span>COURT-READY FIR DRAFT (BNSS 2023 / IT ACT 66D)</span>
                    <button
                      onClick={() => window.print()}
                      className="flex items-center space-x-1 text-slate-300 hover:text-white"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Document</span>
                    </button>
                  </div>
                  <pre className="text-xs text-slate-200 font-mono whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
                    {firDraft}
                  </pre>
                </div>
              )}
            </GlassCard>
          ) : (
            <GlassCard className="p-12 text-center text-slate-400">
              <FileText className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-xs">Select a case file from the left queue.</p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};
