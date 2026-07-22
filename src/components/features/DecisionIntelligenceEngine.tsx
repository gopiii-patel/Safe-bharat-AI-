import React, { useState } from 'react';
import {
  Brain,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Shield,
  HelpCircle,
  Sparkles,
  ChevronRight,
  Database,
  Lock,
  UserCheck,
  Scale
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export interface DecisionIntelligenceProps {
  threatScore?: number;
  confidence?: number; // e.g. 0.98 or 98
  scamType?: string;
  reasons?: { feature: string; weight: number; impact: 'High' | 'Critical' | 'Medium' }[];
  evidenceUsed?: { name: string; type: string; hash?: string; source: string }[];
  alternatives?: { classification: string; probability: number; rationale: string }[];
  recommendations?: { role: string; action: string; urgency: 'Immediate' | 'High' | 'Normal' }[];
  humanReviewReq?: string;
}

export const DecisionIntelligenceEngine: React.FC<DecisionIntelligenceProps> = ({
  threatScore = 96,
  confidence = 98.4,
  scamType = 'Digital Arrest & CBI Impersonation',
  reasons = [
    { feature: 'Fake Police Seal & Background OCR', weight: 35, impact: 'Critical' },
    { feature: 'Coercive Threat Script Pattern', weight: 28, impact: 'Critical' },
    { feature: 'Deepfake Voice Synthesizer Artifacts', weight: 22, impact: 'High' },
    { feature: 'Unregistered Virtual VoIP Number Series', weight: 15, impact: 'High' }
  ],
  evidenceUsed = [
    { name: 'WhatsApp Call Voice Recording (12s)', type: 'Audio Spectrogram', hash: 'sha256-e3b0c442...', source: 'Citizen Device Live Stream' },
    { name: 'Fake CBI Identity Badge Screenshot', type: 'OCR & Template Match', hash: 'sha256-8f4e21b...', source: 'I4C Master Scam Badge Database' },
    { name: 'Target UPI Handle `cbi-verify@ybl`', type: 'Bank Risk Ledger', hash: 'sha256-302918...', source: 'RBI Central Fraud Registry' }
  ],
  alternatives = [
    { classification: 'Digital Arrest Cyber Scam', probability: 96.2, rationale: 'Matches known Jamtara/Mewat syndicate script with high confidence.' },
    { classification: 'Legitimate Government / Police IVR Call', probability: 1.8, rationale: 'CBI and Police never issue arrest notices or ask money via video calls.' },
    { classification: 'Automated Commercial Telemarketing', probability: 2.0, rationale: 'High pressure coercion rules out general sales or marketing.' }
  ],
  recommendations = [
    { role: 'Citizen', action: 'DO NOT PAY. Disconnect video call immediately. MHA & CBI NEVER conduct video arrests or demand money.', urgency: 'Immediate' },
    { role: 'Bank Officer', action: 'Freeze recipient account 30291XXXX88 under 1930 Cyber Helpline Emergency Mandate.', urgency: 'Immediate' },
    { role: 'Police Cyber Cell', action: 'Issue zero-click FIR draft under BNS 318(4) & trace virtual number +91 98112 00192.', urgency: 'High' },
    { role: 'Telecom Provider', action: 'Initiate IMEI & SIM swap verification lock on suspect device ID.', urgency: 'High' }
  ],
  humanReviewReq = 'Requires Senior Cyber Inspector Sign-off within 15 minutes.'
}) => {
  const [selectedTab, setSelectedTab] = useState<'why' | 'evidence' | 'alternatives' | 'actions'>('why');

  const confPercent = confidence > 1 ? confidence : Math.round(confidence * 100);

  return (
    <GlassCard className="p-6 border-cyan-500/40 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/40 space-y-6">
      {/* Top Title & Universal AI Trust Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400">
            <Brain className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-black text-white tracking-wider">
                DECISION INTELLIGENCE & TRUST ENGINE
              </h2>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                XAI Standard Verified
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Classification: <strong className="text-cyan-300">{scamType}</strong>
            </p>
          </div>
        </div>

        {/* Global Trust Metrics */}
        <div className="flex items-center space-x-3 bg-slate-950 p-2 rounded-xl border border-slate-800 text-xs">
          <div>
            <span className="text-[10px] text-slate-500 font-mono block">AI Confidence</span>
            <span className="text-sm font-black text-emerald-400">{confPercent}%</span>
          </div>
          <div className="h-6 w-px bg-slate-800" />
          <div>
            <span className="text-[10px] text-slate-500 font-mono block">Threat Score</span>
            <span className="text-sm font-black text-red-400">{threatScore}/100</span>
          </div>
        </div>
      </div>

      {/* Universal Trust Card Summary Block (Every Output Mandatory Requirement) */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
        <div className="text-xs font-bold text-slate-400 uppercase font-mono flex items-center justify-between">
          <span>AI Decision & Trust Provenance Summary</span>
          <span className="text-cyan-400 font-mono text-[10px]">Source: I4C / CERT-In / RBI Registry</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1">
            <span className="text-slate-400 text-[11px] block">Reasoning Summary:</span>
            <p className="text-slate-200 font-medium">
              High coercion frequency detected combined with deepfake voice spectrograph anomalies and fake CBI badge template matches.
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-[11px] block">Human Review Recommendation:</span>
            <p className="text-amber-300 font-bold bg-amber-950/40 p-2 rounded border border-amber-800/40 text-[11px]">
              ⚠️ {humanReviewReq}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Explanation Tabs */}
      <div className="space-y-4">
        <div className="flex space-x-2 border-b border-slate-800 pb-2 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setSelectedTab('why')}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              selectedTab === 'why' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Why AI Reached This Decision
          </button>
          <button
            onClick={() => setSelectedTab('evidence')}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              selectedTab === 'evidence' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Evidence Used ({evidenceUsed.length})
          </button>
          <button
            onClick={() => setSelectedTab('alternatives')}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              selectedTab === 'alternatives' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Alternative Possibilities
          </button>
          <button
            onClick={() => setSelectedTab('actions')}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              selectedTab === 'actions' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Recommended Actions ({recommendations.length})
          </button>
        </div>

        {/* Tab 1: Feature Weight Contribution */}
        {selectedTab === 'why' && (
          <div className="space-y-3 animate-fadeIn">
            <p className="text-xs text-slate-300">
              The neural model evaluated the suspect call against 140+ risk features. Primary weighted contributors:
            </p>
            <div className="space-y-2.5">
              {reasons.map((r, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-200">{r.feature}</span>
                    <span className="text-cyan-400 font-mono font-bold">Weight: {r.weight}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full"
                      style={{ width: `${r.weight * 2.2}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Evidence Used */}
        {selectedTab === 'evidence' && (
          <div className="space-y-2.5 animate-fadeIn">
            {evidenceUsed.map((e, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center text-xs"
              >
                <div>
                  <h4 className="font-bold text-white">{e.name}</h4>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                    Type: <span className="text-cyan-300">{e.type}</span> | Source: <span className="text-amber-300">{e.source}</span>
                  </div>
                </div>
                {e.hash && (
                  <span className="px-2 py-1 bg-slate-950 border border-slate-800 rounded font-mono text-[10px] text-slate-400">
                    {e.hash}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Alternative Possibilities */}
        {selectedTab === 'alternatives' && (
          <div className="space-y-2.5 animate-fadeIn">
            {alternatives.map((alt, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-200">{alt.classification}</span>
                  <span
                    className={`font-mono font-bold ${
                      alt.probability > 80 ? 'text-red-400' : 'text-slate-400'
                    }`}
                  >
                    {alt.probability}% Probability
                  </span>
                </div>
                <p className="text-slate-400 text-[11px]">{alt.rationale}</p>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Recommended Actions */}
        {selectedTab === 'actions' && (
          <div className="space-y-2.5 animate-fadeIn">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-extrabold text-cyan-300 uppercase font-mono">{rec.role} Action</span>
                  <Badge variant={rec.urgency === 'Immediate' ? 'critical' : 'danger'}>
                    {rec.urgency} Urgency
                  </Badge>
                </div>
                <p className="text-slate-200 font-medium">{rec.action}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </GlassCard>
  );
};
