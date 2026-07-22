import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Shield,
  Brain,
  Database,
  Building2,
  Lock,
  FileCheck,
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const DataFlowExplorer: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);

  const flowNodes = [
    {
      id: 'step_citizen',
      stage: '1. Citizen Vector',
      title: 'Incoming Coercive Call or Fake Currency Note',
      actor: 'Citizen Device (Android / iOS / Web PWA)',
      desc: 'Citizen triggers SOS during suspected WhatsApp Digital Arrest video call or scans suspected counterfeit ₹500 banknote.',
      dataObject: '{ callAudioStream: "RTP_8820", OCR_Image: "fake_cbi_badge.png", lat: 28.6139, lng: 77.2090 }'
    },
    {
      id: 'step_ai',
      stage: '2. Multi-Agent AI Swarm',
      title: 'Gemini 2.5 Flash Speech & Vision Inference',
      actor: 'Sentinel Alpha & Cipher Mind AI Swarm',
      desc: 'Extracts deepfake spectrographs, OCR badge text, and coercion threat script vectors in 1.2 seconds.',
      dataObject: '{ threatScore: 98.4, deepfakeProbability: 0.98, coercionKeywords: ["Digital Arrest", "CBI Arrest"] }'
    },
    {
      id: 'step_intel',
      stage: '3. Fraud Intelligence Engine',
      title: 'Dark Web & Cross-Case Pattern Correlation',
      actor: 'I4C Master Cyber Threat Registry',
      desc: 'Correlates VoIP number +91 98112 00192 against Jamtara/Mewat scam syndicate graph nodes.',
      dataObject: '{ syndicateId: "Mewat-Node-42", linkedMuleAccounts: ["SBIN3092189812", "HDFC99102812"] }'
    },
    {
      id: 'step_bank',
      stage: '4. Bank 1930 Emergency Lock',
      title: 'Instant Mule Account & UPI Hold Dispatch',
      actor: 'Fin Shield Agent / SBI Core Banking API',
      desc: 'Automated 1930 emergency webhook places immediate debit freeze on recipient mule account ₹8,50,000.',
      dataObject: '{ holdStatus: "SUCCESS", amountFrozen: 850000, bankReference: "SBI-HOLD-2026-9921" }'
    },
    {
      id: 'step_police',
      stage: '5. Law Enforcement Dispatch',
      title: 'Zero-Click FIR Draft & Cyber Cell Alert',
      actor: 'Law Nexus Agent / CCTNS Register',
      desc: 'Generates court-ready legal FIR draft under BNS 318(4) & dispatches alert to Delhi Vasant Kunj Cyber Division.',
      dataObject: '{ firNumber: "FIR-DEL-2026-8819", bnsSections: ["318(4)", "319", "IT Act 66D"] }'
    },
    {
      id: 'step_vault',
      stage: '6. Evidence Vault Hashing',
      title: 'Cryptographic SHA-256 Admissibility Chain',
      actor: 'Vault Proof Cryptographic Engine',
      desc: 'Generates Section 65B Indian Evidence Act digital signature and locks evidence packet into immutable vault.',
      dataObject: '{ sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855" }'
    },
    {
      id: 'step_closure',
      stage: '7. Case Closure & Citizen Safety',
      title: 'Victim Restitution & Threat Neutralization',
      actor: 'National Cyber Command Center',
      desc: 'Money secured, rogue SIM card deactivated via DoT Sanchar Saathi, and citizen notified via SMS.',
      dataObject: '{ resolutionTime: "3.8 Minutes", status: "CLOSED_FUNDS_PROTECTED" }'
    }
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAutoPlay && activeStep < flowNodes.length - 1) {
      timer = setInterval(() => {
        setActiveStep((prev) => prev + 1);
      }, 2500);
    } else if (activeStep === flowNodes.length - 1) {
      setIsAutoPlay(false);
    }
    return () => clearInterval(timer);
  }, [isAutoPlay, activeStep]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-mono font-bold uppercase">
            End-to-End Data Pipeline Visualizer
          </span>
          <h1 className="text-2xl font-black text-white tracking-wider mt-2">
            NATIONAL FRAUD DATA FLOW EXPLORER
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl mt-1">
            Trace how a digital arrest threat or counterfeit currency alert travels through AI detection, bank freezes, police dispatch, and evidence hashing.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center space-x-1.5"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isAutoPlay ? 'Pause Flow' : 'Animate Data Flow'}</span>
          </button>
          <button
            onClick={() => {
              setActiveStep(0);
              setIsAutoPlay(false);
            }}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Step Timeline */}
      <div className="flex overflow-x-auto space-x-2 pb-2">
        {flowNodes.map((node, i) => (
          <button
            key={node.id}
            onClick={() => {
              setActiveStep(i);
              setIsAutoPlay(false);
            }}
            className={`p-3 rounded-xl border text-left shrink-0 w-44 transition-all ${
              activeStep === i
                ? 'bg-blue-600/20 border-cyan-400 shadow-lg shadow-cyan-500/20'
                : i < activeStep
                ? 'bg-emerald-950/20 border-emerald-800 text-slate-300'
                : 'bg-slate-900 border-slate-800 opacity-50'
            }`}
          >
            <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase">{node.stage}</div>
            <div className="text-xs font-extrabold text-white truncate mt-1">{node.title}</div>
          </button>
        ))}
      </div>

      {/* Active Node Detail Inspector */}
      <GlassCard className="p-6 border-cyan-500/30 space-y-4">
        <div className="flex justify-between items-start border-b border-slate-800 pb-3">
          <div>
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase">
              {flowNodes[activeStep].stage}
            </span>
            <h3 className="text-lg font-black text-white">{flowNodes[activeStep].title}</h3>
            <span className="text-xs text-amber-300 font-mono mt-0.5 block">
              Responsible Entity: {flowNodes[activeStep].actor}
            </span>
          </div>
          <Badge variant="success">Active Data Packet</Badge>
        </div>

        <p className="text-sm text-slate-200">{flowNodes[activeStep].desc}</p>

        <div className="space-y-2">
          <div className="text-xs font-mono text-slate-400">Cryptographic JSON Data Packet in Transit:</div>
          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-mono text-xs overflow-x-auto">
            {flowNodes[activeStep].dataObject}
          </pre>
        </div>
      </GlassCard>
    </div>
  );
};
