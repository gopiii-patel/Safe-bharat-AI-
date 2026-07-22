import React from 'react';
import {
  Award,
  X,
  Building2,
  ShieldCheck,
  TrendingUp,
  Clock,
  CheckCircle2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

interface ExecutiveModeModalProps {
  onClose: () => void;
}

export const ExecutiveModeModal: React.FC<ExecutiveModeModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-2xl animate-fadeIn">
      <GlassCard className="max-w-3xl w-full p-6 border-cyan-500/50 relative space-y-6 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Banner */}
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="p-3 bg-gradient-to-tr from-cyan-600 to-blue-600 rounded-2xl text-white shadow-lg shadow-cyan-500/20">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-black text-white tracking-wider">
                EXECUTIVE BRIEFING (30-SECOND SUMMARY)
              </h2>
              <Badge variant="success">Deployable Ready</Badge>
            </div>
            <p className="text-xs text-cyan-300 font-mono">
              Prepared for MHA, MeitY, RBI & National Cyber Command Officials
            </p>
          </div>
        </div>

        {/* 3 Core Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-slate-900 border border-emerald-500/30 space-y-2">
            <span className="text-emerald-400 font-mono font-bold uppercase text-[10px] block">1. Financial Protection</span>
            <div className="text-xl font-black text-white">₹248.5 Crore</div>
            <p className="text-slate-300 text-[11px]">
              Prevented cyber financial loss via instant 1.4-second 1930 helpline bank mule account freezes.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-cyan-500/30 space-y-2">
            <span className="text-cyan-400 font-mono font-bold uppercase text-[10px] block">2. Investigation Speed</span>
            <div className="text-xl font-black text-white">72 Hrs → 4 Mins</div>
            <p className="text-slate-300 text-[11px]">
              99.4% speedup in police FIR generation under Bharatiya Nyaya Sanhita (BNS) legal frameworks.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-purple-500/30 space-y-2">
            <span className="text-purple-400 font-mono font-bold uppercase text-[10px] block">3. Multi-Agent AI Swarm</span>
            <div className="text-xl font-black text-white">7 Gemini Agents</div>
            <p className="text-slate-300 text-[11px]">
              Specialized AI agents handling voice spectrographs, OCR, bank webhooks, legal drafting, and evidence vaulting.
            </p>
          </div>
        </div>

        {/* Executive Action Summary */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
          <h3 className="font-extrabold text-white text-sm">Strategic Readiness for Immediate Pilot Rollout</h3>
          <p className="text-slate-300 leading-relaxed">
            SAFE BHARAT AI is fully compliant with ISO 27001, CERT-In guidelines, and Section 65B Indian Evidence Act standard. It requires zero replacement of existing infrastructure, plugging natively into existing 1930, NCRP, and CCTNS police control room software.
          </p>
        </div>

        <div className="text-center pt-2">
          <button
            onClick={onClose}
            className="px-8 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xs rounded-xl shadow-lg shadow-cyan-500/20"
          >
            Acknowledge & Enter Command Center
          </button>
        </div>
      </GlassCard>
    </div>
  );
};
