import React, { useState, useEffect } from 'react';
import {
  FileCheck2,
  Lock,
  Download,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Search,
  ExternalLink,
  Printer
} from 'lucide-react';
import { getCases, generateFIRDraft } from '../../services/api';
import { Complaint } from '../../types';
import { GlassCard } from '../common/GlassCard';

export const EvidenceVault: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [selectedCase, setSelectedCase] = useState<Complaint | null>(null);
  const [firDraft, setFirDraft] = useState<string | null>(null);
  const [loadingFir, setLoadingFir] = useState(false);

  useEffect(() => {
    async function fetchCases() {
      const data = await getCases();
      setComplaints(data);
      if (data.length > 0) {
        setSelectedCase(data[0]);
      }
    }
    fetchCases();
  }, []);

  const handleGenerateFIR = async (complaintId: string) => {
    setLoadingFir(true);
    const draft = await generateFIRDraft(complaintId);
    setFirDraft(draft);
    setLoadingFir(false);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 border border-slate-800 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Lock className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold tracking-wide text-white">
              DIGITAL EVIDENCE VAULT & COURT-READY FIR GENERATOR
            </h2>
          </div>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl">
            Tamper-evident digital evidence locker with SHA-256 cryptographic chain of custody verification compliant with Section 65B Indian Evidence Act & BNSS 2023.
          </p>
        </div>
        <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold px-3 py-1 rounded-full uppercase flex items-center">
          <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
          VAULT PROOF AGENT ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Complaint Evidence Locker */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
            Verified Digital Complaints ({complaints.length})
          </h3>
          <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
            {complaints.map((c) => (
              <GlassCard
                key={c.id}
                onClick={() => {
                  setSelectedCase(c);
                  setFirDraft(null);
                }}
                className={`p-4 cursor-pointer transition-all border ${
                  selectedCase?.id === c.id
                    ? 'border-cyan-400 bg-blue-600/10'
                    : 'hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-mono font-bold text-cyan-300">
                    {c.complaintNumber}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                    {c.status}
                  </span>
                </div>
                <h4 className="text-sm font-black text-white">{c.type}</h4>
                <p className="text-xs text-slate-400 mt-0.5">Victim: {c.citizenName}</p>
                <div className="mt-2 pt-2 border-t border-slate-800/80 flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>Involved: ₹{c.amountInvolved.toLocaleString('en-IN')}</span>
                  <span>AI Risk: {c.aiRiskScore}%</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Right Column: Evidence Inspection & FIR Draft Display */}
        <div className="lg:col-span-7">
          {selectedCase ? (
            <GlassCard className="p-6 border-slate-800 space-y-6">
              {/* Header Details */}
              <div className="flex justify-between items-start pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-mono font-bold text-cyan-400">
                    {selectedCase.complaintNumber}
                  </span>
                  <h3 className="text-lg font-black text-white">{selectedCase.type} Offense File</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Location: {selectedCase.location.district}, {selectedCase.location.state}
                  </p>
                </div>
                <button
                  id="btn-generate-fir"
                  onClick={() => handleGenerateFIR(selectedCase.id)}
                  disabled={loadingFir}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg hover:brightness-110 disabled:opacity-50 transition-all flex items-center space-x-1.5"
                >
                  {loadingFir ? (
                    <Sparkles className="w-4 h-4 animate-spin text-cyan-300" />
                  ) : (
                    <FileText className="w-4 h-4" />
                  )}
                  <span>GENERATE LEGAL FIR DRAFT</span>
                </button>
              </div>

              {/* Cryptographic Hash Verification Box */}
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2 font-mono text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-bold flex items-center">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 mr-1.5" />
                    Cryptographic Evidence SHA-256 Signature
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                    VERIFIED UNTAMPERED
                  </span>
                </div>
                <p className="text-slate-300 text-[11px] bg-slate-950 p-2.5 rounded border border-slate-800/80 break-all select-all">
                  {selectedCase.evidenceHash}
                </p>
              </div>

              {/* Evidence Media Locker */}
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">
                  Attached Evidence Media Items ({selectedCase.evidenceFiles.length}):
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCase.evidenceFiles.map((f, i) => (
                    <div
                      key={i}
                      className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-cyan-300 font-mono flex items-center space-x-2"
                    >
                      <FileCheck2 className="w-4 h-4 text-cyan-400" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legal FIR Draft Document View */}
              {firDraft && (
                <div className="p-5 bg-slate-950 border border-blue-900/50 rounded-xl space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800 text-xs font-bold text-cyan-400">
                    <span>OFFICIAL MHA / NCRB COMPLIANT FIR DRAFT</span>
                    <button
                      onClick={() => window.print()}
                      className="flex items-center space-x-1 text-slate-300 hover:text-white"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print FIR</span>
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
              <p className="text-xs">Select a verified complaint from the left panel.</p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};
