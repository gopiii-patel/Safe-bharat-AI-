import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  X,
  CheckCircle2,
  Sparkles,
  ShieldAlert,
  Lock,
  Building,
  FileText,
  Check,
  Activity,
  MapPin,
  Clock,
  RotateCcw,
  Zap,
  ArrowRight
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';

interface DemoModeWalkthroughProps {
  onClose: () => void;
}

export const DemoModeWalkthrough: React.FC<DemoModeWalkthroughProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const steps = [
    {
      stepNum: 1,
      title: 'Incoming Scam Call Intercepted',
      desc: 'Citizen receives fake WhatsApp video call posing as CBI Cyber Officer demanding ₹8,50,000.',
      icon: '📞',
      detail: 'Caller ID: +91 98112 00192 | Virtual VoIP Hub Traced'
    },
    {
      stepNum: 2,
      title: 'Citizen Panic & Live Voice Stream Signal',
      desc: 'Citizen presses SOS Emergency. Live speech & video feed streamed to SAFE BHARAT AI.',
      icon: '🚨',
      detail: 'Audio Buffer Captured | Coercion Analysis Active'
    },
    {
      stepNum: 3,
      title: 'Multi-Agent AI Detection & Voice Print Match',
      desc: 'Sentinel Alpha & Cipher Mind detect 98.4% deepfake voice spectrogram anomaly & fake CBI badge.',
      icon: '🧠',
      detail: 'Keywords Flagged: "Digital Arrest", "Narcotics Clearance", "Immediate Transfer"'
    },
    {
      stepNum: 4,
      title: '1930 Bank Mule Emergency Account Freeze',
      desc: 'Fin Shield Agent dispatches direct API freeze to SBI for mule account 30291XXXX88.',
      icon: '🏦',
      detail: 'Target Account & UPI `cbi-verify@ybl` Locked in 1.4s'
    },
    {
      stepNum: 5,
      title: 'Police Cyber Cell Emergency Dispatch',
      desc: 'Law Nexus Agent routes incident package to Delhi Cyber Police Cell for immediate field response.',
      icon: '👮',
      detail: 'Dispatched to Vasant Kunj Cyber Division Inspector'
    },
    {
      stepNum: 6,
      title: 'Cryptographic Evidence Vault Generation',
      desc: 'Vault Proof Agent locks audio spectrogram & video frame with immutable SHA-256 signature.',
      icon: '🔐',
      detail: 'SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
    },
    {
      stepNum: 7,
      title: 'Zero-Click FIR Draft Generation',
      desc: 'Law Nexus Agent auto-compiles legal FIR under BNS Sec 318(4), 319 & IT Act 66D.',
      icon: '📑',
      detail: 'Court-Ready Legal Document Generated'
    },
    {
      stepNum: 8,
      title: 'National Crime Network Graph Update',
      desc: 'Links suspect VoIP number +91 98112 00192 to 14 active complaints in Jamtara syndicate.',
      icon: '🕸️',
      detail: 'Syndicate Node #4 Connected to 8 Mule Accounts'
    },
    {
      stepNum: 9,
      title: 'National Threat Heatmap Intensity Boost',
      desc: 'Heatmap automatically updates regional risk vector for Delhi NCR & Jamtara Corridor.',
      icon: '🗺️',
      detail: 'Vulnerability Index Updated in Command Center'
    },
    {
      stepNum: 10,
      title: 'Case Resolved & ₹8,50,000 Preserved',
      desc: 'Full cycle complete! Citizen money secured, mule account frozen, FIR filed, syndicate mapped.',
      icon: '✅',
      detail: 'Complete Cycle Completed in < 45 Seconds'
    }
  ];

  // Auto-play timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && currentStep < steps.length - 1) {
      timer = setInterval(() => {
        setCurrentStep((prev) => prev + 1);
      }, 3500);
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentStep]);

  // Elapsed seconds ticker
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && elapsedSeconds < 90) {
      timer = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, elapsedSeconds]);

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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-xl text-white shadow-lg shadow-purple-500/20">
              <Play className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white tracking-wider">
                1-CLICK JUDGE DEMO MODE (&lt; 90 SECONDS)
              </h2>
              <p className="text-xs text-cyan-400 font-mono">
                Simulated Digital Arrest Incident Resolution Loop
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 bg-slate-950 p-2 rounded-xl border border-slate-800 text-xs font-mono">
            <div>
              <span className="text-[10px] text-slate-500 block">Timer</span>
              <span className="text-sm font-black text-cyan-300">{elapsedSeconds}s / 90s</span>
            </div>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>
            <button
              onClick={() => {
                setCurrentStep(0);
                setElapsedSeconds(0);
                setIsPlaying(true);
              }}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
              title="Reset Demo"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 10 Step Progression Feed */}
        <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
          {steps.map((st, idx) => {
            const isCompleted = idx < currentStep;
            const isCurrent = idx === currentStep;

            return (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border transition-all duration-300 flex items-start space-x-3 text-xs ${
                  isCurrent
                    ? 'bg-blue-600/20 border-cyan-400 shadow-lg shadow-blue-500/20 scale-[1.01]'
                    : isCompleted
                    ? 'bg-emerald-950/30 border-emerald-800/60 text-slate-300'
                    : 'bg-slate-900/40 border-slate-800/60 opacity-40'
                }`}
              >
                <div className="text-xl shrink-0 mt-0.5">{st.icon}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-white text-xs">
                      Step {st.stepNum}: {st.title}
                    </span>
                    {isCompleted && (
                      <span className="text-[10px] text-emerald-400 font-bold flex items-center">
                        <Check className="w-3.5 h-3.5 mr-0.5" /> DONE
                      </span>
                    )}
                    {isCurrent && (
                      <span className="text-[10px] text-cyan-400 font-bold flex items-center animate-pulse">
                        <Sparkles className="w-3.5 h-3.5 mr-0.5" /> ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-slate-300 text-[11px] mt-1">{st.desc}</p>
                  {isCurrent && (
                    <p className="text-[10px] font-mono text-cyan-300 mt-1.5 bg-slate-950 p-2 rounded border border-slate-800">
                      {st.detail}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Success Completion Modal Footer */}
        {currentStep === steps.length - 1 && (
          <div className="p-4 bg-emerald-950/80 border border-emerald-500/80 rounded-xl text-center space-y-2 animate-fadeIn">
            <h4 className="text-base font-black text-emerald-400">
              🎉 10-STEP INCIDENT CYCLE RESOLVED IN {elapsedSeconds} SECONDS
            </h4>
            <p className="text-xs text-slate-300">
              Demonstrating National Command Center AI Capability for Hackathon Grand Jury Review.
            </p>
            <button
              onClick={onClose}
              className="mt-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-xl shadow-lg shadow-emerald-500/20"
            >
              Return to Platform
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
};
