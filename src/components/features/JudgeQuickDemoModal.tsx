import React, { useState } from 'react';
import {
  Zap,
  X,
  Play,
  CheckCircle2,
  Shield,
  Phone,
  Banknote,
  FileText,
  Building2,
  Lock,
  Sparkles
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

interface JudgeQuickDemoModalProps {
  onClose: () => void;
  onNavigateTab: (tab: string) => void;
}

export const JudgeQuickDemoModal: React.FC<JudgeQuickDemoModalProps> = ({ onClose, onNavigateTab }) => {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const demoShortcuts = [
    {
      id: 'demo_digital_arrest',
      title: '1. Simulated Digital Arrest & Deepfake Call',
      time: '25s',
      tabTarget: 'multi_agent',
      description: 'See Gemini 2.5 voice spectrograph detection flag fake CBI video officer.'
    },
    {
      id: 'demo_banknote',
      title: '2. RBI Counterfeit Note Vision Verification',
      time: '30s',
      tabTarget: 'citizen_dash',
      description: 'Upload ₹500 banknote image and detect missing Gandhi watermark & serial number irregularities.'
    },
    {
      id: 'demo_1930_freeze',
      title: '3. 1930 Bank Mule Account Emergency Hold',
      time: '20s',
      tabTarget: 'bank_dash',
      description: 'Execute zero-latency webhook freeze on SBI mule account under 1930 Helpline mandate.'
    },
    {
      id: 'demo_fir_generator',
      title: '4. Zero-Click Police FIR Draft under BNS',
      time: '30s',
      tabTarget: 'police_dash',
      description: 'Generate court-admissible BNS 318(4) FIR draft with attached SHA-256 evidence hash.'
    },
    {
      id: 'demo_heatmaps',
      title: '5. National Crime Heatmap & Network Graph',
      time: '25s',
      tabTarget: 'crime_map',
      description: 'Inspect Jamtara/Mewat scam syndicate clusters and regional risk vectors.'
    },
    {
      id: 'demo_vault',
      title: '6. Cryptographic Section 65B Evidence Vault',
      time: '20s',
      tabTarget: 'evidence_vault',
      description: 'Verify immutable SHA-256 hashes for digital arrest audio and video streams.'
    }
  ];

  const handleLaunchDemo = (tab: string, demoId: string) => {
    setActiveDemo(demoId);
    setTimeout(() => {
      onNavigateTab(tab);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-2xl animate-fadeIn">
      <GlassCard className="max-w-3xl w-full p-6 border-cyan-500/50 relative space-y-6 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="p-3 bg-gradient-to-tr from-cyan-600 to-emerald-600 rounded-2xl text-white shadow-lg shadow-cyan-500/20">
            <Zap className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-black text-white tracking-wider">
                3-MINUTE JUDGE DEMO SUITE
              </h2>
              <Badge variant="success">Problem Statement 6 Benchmarked</Badge>
            </div>
            <p className="text-xs text-cyan-300 font-mono">
              Instant 1-Click Launchers for Every Major Feature Module
            </p>
          </div>
        </div>

        {/* Shortcuts List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {demoShortcuts.map((demo) => (
            <div
              key={demo.id}
              onClick={() => handleLaunchDemo(demo.tabTarget, demo.id)}
              className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 cursor-pointer transition-all hover:bg-slate-850 space-y-2 group"
            >
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-white text-sm group-hover:text-cyan-300 transition-colors">
                  {demo.title}
                </span>
                <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono text-[10px] font-bold border border-cyan-500/30">
                  {demo.time}
                </span>
              </div>
              <p className="text-slate-300 text-[11px]">{demo.description}</p>

              <div className="flex items-center text-cyan-400 text-[10px] font-mono font-bold pt-1">
                <span>Launch Interactive Demo</span>
                <Play className="w-3 h-3 ml-1 fill-current" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl"
          >
            Close Launcher
          </button>
        </div>
      </GlassCard>
    </div>
  );
};
