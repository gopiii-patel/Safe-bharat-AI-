import React from 'react';
import {
  ShieldCheck,
  Brain,
  Eye,
  UserCheck,
  Lock,
  AlertTriangle,
  CheckCircle2,
  Scale,
  FileText
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const ResponsibleAIPanel: React.FC = () => {
  const pillars = [
    {
      title: '1. Privacy & Data Anonymization',
      icon: Lock,
      color: 'text-emerald-400',
      description: 'All citizen audio streams and screenshots undergo client-side PII scrubbing before reaching Gemini AI.'
    },
    {
      title: '2. Demographic Bias Mitigation',
      icon: Scale,
      color: 'text-cyan-400',
      description: 'Models evaluated on 50,000+ multi-dialect Indian voice samples across 22 scheduled languages.'
    },
    {
      title: '3. Mandatory Human Review Safeguard',
      icon: UserCheck,
      color: 'text-amber-400',
      description: 'High-impact police FIRs and bank account freezes require Senior Officer explicit digital sign-off.'
    },
    {
      title: '4. Full XAI Explainability & Provenance',
      icon: Brain,
      color: 'text-purple-400',
      description: 'Every classification exposes feature weights, spectrographs, OCR matches, and probability rationale.'
    },
    {
      title: '5. Immutable Cryptographic Auditability',
      icon: FileText,
      color: 'text-blue-400',
      description: 'SHA-256 evidence chain prevents tampering and guarantees Section 65B Indian Evidence Act admissibility.'
    },
    {
      title: '6. Explicit Model Limitations Boundary',
      icon: AlertTriangle,
      color: 'text-rose-400',
      description: 'AI operates purely as a decision-support system and NEVER executes unilateral arrests or police actions.'
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 border border-teal-500/30 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-mono font-bold uppercase">
            Ethical Governance & Compliance Framework
          </span>
          <h1 className="text-2xl font-black text-white tracking-wider mt-2">
            RESPONSIBLE AI & ETHICAL GOVERNANCE
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl mt-1">
            Built on NITI Aayog Responsible AI principles, ISO 27001 data privacy, and mandatory human-in-the-loop safeguards.
          </p>
        </div>
        <Badge variant="success">NITI Aayog AI Guidelines Compliant</Badge>
      </div>

      {/* 6 Ethical Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pillars.map((pil, idx) => {
          const Icon = pil.icon;
          return (
            <GlassCard key={idx} className="p-5 border-slate-800 bg-slate-950 space-y-2">
              <div className="flex justify-between items-center">
                <span className="p-2 rounded bg-slate-900 border border-slate-800">
                  <Icon className={`w-5 h-5 ${pil.color}`} />
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <h3 className="text-sm font-extrabold text-white">{pil.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{pil.description}</p>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};
