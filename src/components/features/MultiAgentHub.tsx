import React, { useState, useEffect } from 'react';
import {
  Brain,
  Shield,
  Building,
  Radio,
  FileText,
  Lock,
  Cpu,
  Zap,
  CheckCircle2,
  Play,
  RefreshCw,
  Sparkles,
  ArrowRight,
  MessageSquare,
  Database
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export interface AgentInfo {
  id: string;
  name: string;
  role: string;
  icon: string;
  color: string;
  borderColor: string;
  bgGradient: string;
  status: 'active' | 'collaborating' | 'processing';
  activeMemory: string;
  accuracy: number;
}

export const MultiAgentHub: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState<'digital_arrest' | 'counterfeit' | 'mule_freeze'>('digital_arrest');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);
  const [sharedContextLog, setSharedContextLog] = useState<
    { id: string; time: string; from: string; to: string; message: string; dataHash?: string }[]
  >([
    {
      id: 'ctx-01',
      time: '08:15:02',
      from: 'Citizen AI Agent',
      to: 'Threat Intelligence Agent',
      message: 'Detected live WhatsApp video call with fake CBI officer background & coercive threat keywords.',
      dataHash: 'sha256-a9f8e...'
    },
    {
      id: 'ctx-02',
      time: '08:15:05',
      from: 'Threat Intelligence Agent',
      to: 'Evidence Analysis Agent',
      message: 'Correlated suspect voice print against Jamtara syndicate DB. 98.4% deepfake match.',
      dataHash: 'sha256-e3b0c...'
    },
    {
      id: 'ctx-03',
      time: '08:15:08',
      from: 'Evidence Analysis Agent',
      to: 'Bank AI Agent',
      message: 'Generated cryptographic evidence seal. Transmitting target UPI handle `cbi-verify@ybl`.',
      dataHash: 'sha256-4c91d...'
    },
    {
      id: 'ctx-04',
      time: '08:15:11',
      from: 'Bank AI Agent',
      to: 'Police AI Agent',
      message: 'Mule account 30291XXXX88 successfully frozen. ₹4,50,000 secured. Transmitting transaction log.',
      dataHash: 'sha256-[#9928]'
    },
    {
      id: 'ctx-05',
      time: '08:15:14',
      from: 'Police AI Agent',
      to: 'Telecom AI Agent',
      message: 'Generated zero-click FIR under BNS 318(4). Requesting immediate IMEI/SIM suspension.',
      dataHash: 'sha256-[FIR-8891]'
    }
  ]);

  const agents: AgentInfo[] = [
    {
      id: 'agent-citizen',
      name: 'Citizen AI Agent',
      role: 'Victim Protection & Live Threat Detection',
      icon: '🛡️',
      color: 'text-cyan-400',
      borderColor: 'border-cyan-500/50',
      bgGradient: 'from-cyan-950/40 to-slate-900',
      status: 'active',
      activeMemory: 'Analyzing incoming voice stream & screenshot OCR for digital arrest cues',
      accuracy: 99.4
    },
    {
      id: 'agent-police',
      name: 'Police AI Agent',
      role: 'Zero-Click FIR & Cyber Crime Dispatch',
      icon: '👮',
      color: 'text-amber-400',
      borderColor: 'border-amber-500/50',
      bgGradient: 'from-amber-950/40 to-slate-900',
      status: 'collaborating',
      activeMemory: 'Drafting legal FIR under Bharatiya Nyaya Sanhita (BNS) & IT Act Sec 66D',
      accuracy: 98.8
    },
    {
      id: 'agent-bank',
      name: 'Bank AI Agent',
      role: '1930 Emergency Account & UPI Freeze',
      icon: '🏦',
      color: 'text-emerald-400',
      borderColor: 'border-emerald-500/50',
      bgGradient: 'from-emerald-950/40 to-slate-900',
      status: 'active',
      activeMemory: 'Monitors money mule passes & dispatches automated freeze requests to SBI/HDFC',
      accuracy: 99.6
    },
    {
      id: 'agent-telecom',
      name: 'Telecom AI Agent',
      role: 'VoIP Spoof Intercept & SIM/IMEI Block',
      icon: '📡',
      color: 'text-indigo-400',
      borderColor: 'border-indigo-500/50',
      bgGradient: 'from-indigo-950/40 to-slate-900',
      status: 'active',
      activeMemory: 'Traces caller ID origin, identifies virtual number series & requests IMEI lock',
      accuracy: 98.2
    },
    {
      id: 'agent-threat',
      name: 'Threat Intelligence Agent',
      role: 'Dark Web & Cross-Case Pattern Matcher',
      icon: '🔮',
      color: 'text-purple-400',
      borderColor: 'border-purple-500/50',
      bgGradient: 'from-purple-950/40 to-slate-900',
      status: 'collaborating',
      activeMemory: 'Scanning national I4C cyber database for matching fake police badges',
      accuracy: 99.1
    },
    {
      id: 'agent-evidence',
      name: 'Evidence Analysis Agent',
      role: 'Cryptographic Hash & Admissibility Vault',
      icon: '🔐',
      color: 'text-rose-400',
      borderColor: 'border-rose-500/50',
      bgGradient: 'from-rose-950/40 to-slate-900',
      status: 'processing',
      activeMemory: 'Generating SHA-256 digital signature for court submission',
      accuracy: 100.0
    },
    {
      id: 'agent-fraudpred',
      name: 'Fraud Prediction Agent',
      role: 'Scam Surge Forecasting & High Risk Alerting',
      icon: '⚡',
      color: 'text-yellow-400',
      borderColor: 'border-yellow-500/50',
      bgGradient: 'from-yellow-950/40 to-slate-900',
      status: 'active',
      activeMemory: 'Predictive surge model estimating high vulnerability in senior citizen groups',
      accuracy: 97.5
    }
  ];

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setSimulationStep(0);

    const simulationSteps = [
      {
        from: 'Citizen AI Agent',
        to: 'Threat Intelligence Agent',
        msg: '🚨 Emergency SOS! User received fake WhatsApp video call demanding ₹8.5 Lakh for digital clearance.'
      },
      {
        from: 'Threat Intelligence Agent',
        to: 'Evidence Analysis Agent',
        msg: 'Analyzed caller voice: 96.8% deepfake probability. Badge matched fake CBI officer template #42.'
      },
      {
        from: 'Evidence Analysis Agent',
        to: 'Bank AI Agent',
        msg: 'Cryptographic hash calculated: sha256-e9821. Dispatched target UPI handle `customs-clear@ybl`.'
      },
      {
        from: 'Bank AI Agent',
        to: 'Police AI Agent',
        msg: 'Account frozen in 1.4 seconds on SBI Cyber API. Funds secured.'
      },
      {
        from: 'Police AI Agent',
        to: 'Telecom AI Agent',
        msg: 'Zero-click FIR draft compiled. Requesting SIM deactivation for caller ID +91 98112 00192.'
      }
    ];

    simulationSteps.forEach((step, idx) => {
      setTimeout(() => {
        setSimulationStep(idx + 1);
        setSharedContextLog((prev) => [
          {
            id: 'sim-' + Date.now() + idx,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            from: step.from,
            to: step.to,
            message: step.msg,
            dataHash: 'sha256-' + Math.random().toString(36).substring(2, 9)
          },
          ...prev
        ]);

        if (idx === simulationSteps.length - 1) {
          setIsSimulating(false);
        }
      }, (idx + 1) * 1200);
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 border border-purple-500/30 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-mono font-bold uppercase">
                Multi-Agent Intelligence Network
              </span>
              <span className="text-xs text-emerald-400 font-mono font-bold flex items-center">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-1 animate-ping" />
                7 Autonomous Specialized Agents
              </span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-wider mt-2">
              COLLABORATIVE MULTI-AGENT SWARM
            </h1>
            <p className="text-xs text-slate-300 max-w-2xl mt-1">
              Real-time context sharing, autonomous task handoffs, and consensus building across Citizen, Police, Bank, Telecom, Threat Intel, Evidence, and Fraud Prediction Agents.
            </p>
          </div>

          <button
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className={`px-5 py-3 rounded-xl font-bold text-xs flex items-center space-x-2 shadow-lg transition-all ${
              isSimulating
                ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white hover:brightness-110 active:scale-95 shadow-purple-500/25'
            }`}
          >
            {isSimulating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-purple-300" />
                <span>Simulating Joint Investigation...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Simulate Joint Multi-Agent Handoff</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Visual Agents Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((ag) => (
          <GlassCard
            key={ag.id}
            className={`p-4 border ${ag.borderColor} bg-gradient-to-br ${ag.bgGradient} relative group hover:scale-[1.01] transition-transform`}
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center space-x-2.5">
                <span className="text-2xl p-1.5 rounded-lg bg-slate-950/80 border border-slate-800">
                  {ag.icon}
                </span>
                <div>
                  <h3 className={`text-sm font-black ${ag.color}`}>{ag.name}</h3>
                  <span className="text-[10px] text-slate-400 font-mono block">{ag.role}</span>
                </div>
              </div>
              <Badge variant="success" className="text-[9px]">
                {ag.accuracy}% Accuracy
              </Badge>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 mt-3 space-y-1">
              <div className="text-[10px] font-mono text-slate-500 flex items-center justify-between">
                <span>ACTIVE CONTEXT MEMORY</span>
                <span className="text-cyan-400 font-bold flex items-center">
                  <Sparkles className="w-3 h-3 mr-0.5 animate-pulse" /> LIVE
                </span>
              </div>
              <p className="text-xs text-slate-200 leading-snug">{ag.activeMemory}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Live Shared Context & Message Passing Feed */}
      <GlassCard className="p-5 border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-3 gap-2">
          <div className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-extrabold text-white">
              Shared Context Store & Real-Time Agent Handoff Log
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            Cryptographically Signed Protocol Packets
          </span>
        </div>

        <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
          {sharedContextLog.map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div className="space-y-1 flex-1">
                <div className="flex items-center space-x-2 text-slate-400 font-mono text-[11px]">
                  <span className="text-cyan-400 font-bold">{log.time}</span>
                  <span className="text-slate-200 font-semibold">{log.from}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span className="text-amber-300 font-semibold">{log.to}</span>
                </div>
                <p className="text-slate-200 font-medium">{log.message}</p>
              </div>

              {log.dataHash && (
                <span className="px-2 py-1 rounded bg-slate-950 text-slate-400 border border-slate-800 font-mono text-[10px] shrink-0 self-start sm:self-center">
                  {log.dataHash}
                </span>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};
