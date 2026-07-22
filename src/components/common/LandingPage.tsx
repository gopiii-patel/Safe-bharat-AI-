import React from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Banknote,
  MessageSquare,
  Network,
  MapPin,
  Play,
  ArrowRight,
  Lock,
  PhoneCall,
  CheckCircle2,
  Sparkles,
  Zap,
  Globe
} from 'lucide-react';
import { GlassCard } from './GlassCard';

interface LandingPageProps {
  onNavigateTab: (tab: string) => void;
  onOpenDemo: () => void;
  onOpenPresentation: () => void;
  onTriggerSOS: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigateTab,
  onOpenDemo,
  onOpenPresentation,
  onTriggerSOS
}) => {
  return (
    <div className="space-y-12 py-4">
      {/* Hero Section */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950/80 to-slate-950 border border-blue-900/40 p-8 sm:p-12 text-white overflow-hidden shadow-2xl">
        {/* Glowing background circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>ET AI HACKATHON 2026 • PROBLEM STATEMENT 6</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            DEFEATING DIGITAL ARREST & COUNTERFEIT FRAUD WITH{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
              AUTONOMOUS AI
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            National Public Safety Command Center uniting Citizens, State Police, and Banks against Digital Arrest coercion scripts, fake CBI video calls, and counterfeit currency networks.
          </p>

          {/* Call To Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              id="btn-hero-scam-detect"
              onClick={() => onNavigateTab('citizen')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-black text-xs uppercase tracking-wider shadow-xl shadow-blue-500/25 hover:scale-105 transition-all flex items-center space-x-2"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>DETECT DIGITAL ARREST SCAM</span>
            </button>

            <button
              id="btn-hero-note-scan"
              onClick={() => onNavigateTab('citizen')}
              className="px-6 py-3.5 rounded-xl bg-slate-900 border border-emerald-500/50 text-emerald-400 font-black text-xs uppercase tracking-wider hover:bg-emerald-950/40 hover:scale-105 transition-all flex items-center space-x-2"
            >
              <Banknote className="w-4 h-4" />
              <span>SCAN ₹500 COUNTERFEIT NOTE</span>
            </button>

            <button
              id="btn-hero-run-demo"
              onClick={onOpenDemo}
              className="px-5 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-purple-600/30 flex items-center space-x-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>RUN 1-CLICK DEMO</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div>
              <span className="text-slate-500 block uppercase font-bold text-[10px]">FRAUD PREVENTED</span>
              <span className="text-lg font-black text-emerald-400">₹18.4 Crore</span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase font-bold text-[10px]">SCAM DETECTION SPEED</span>
              <span className="text-lg font-black text-cyan-300">1.2 Seconds</span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase font-bold text-[10px]">ACTIVE AI AGENTS</span>
              <span className="text-lg font-black text-purple-400">9 Specialists</span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase font-bold text-[10px]">HELPLINE INTEGRATED</span>
              <span className="text-lg font-black text-red-400">1930 / MHA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Pillars Grid */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h2 className="text-xl font-extrabold text-white tracking-wider uppercase">
            SAFE BHARAT AI ARCHITECTURE PILLARS
          </h2>
          <p className="text-xs text-slate-400">
            End-to-End Threat Intelligence Ecosystem Built for ET AI Hackathon 2026
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              id: 'scam_detect',
              title: 'Digital Arrest Interceptor',
              desc: 'AI coercion script verifier, fake CBI badge detector, and voice pattern match.',
              icon: ShieldAlert,
              color: 'text-red-400',
              border: 'border-red-500/30',
              tab: 'citizen'
            },
            {
              id: 'note_scan',
              title: 'Counterfeit Note Scanner',
              desc: 'RBI 5-Pillar optic check: Security thread, watermark, micro-printing, UV fibers.',
              icon: Banknote,
              color: 'text-emerald-400',
              border: 'border-emerald-500/30',
              tab: 'citizen'
            },
            {
              id: 'chatbot_p',
              title: 'Multilingual Chat Shield',
              desc: 'Conversational AI in 10 Indian languages answering suspect scam queries.',
              icon: MessageSquare,
              color: 'text-cyan-400',
              border: 'border-cyan-500/30',
              tab: 'assistant'
            },
            {
              id: 'graph_p',
              title: 'Fraud Syndicate Graph',
              desc: 'Autonomous node linking connecting suspect phones, UPIs, and mule bank accounts.',
              icon: Network,
              color: 'text-purple-400',
              border: 'border-purple-500/30',
              tab: 'map'
            }
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <GlassCard
                key={pillar.id}
                onClick={() => onNavigateTab(pillar.tab)}
                className={`p-6 cursor-pointer border hover:scale-[1.03] transition-all space-y-3 ${pillar.border}`}
              >
                <div className={`p-3 rounded-xl bg-slate-900 border border-slate-800 w-fit ${pillar.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-white">{pillar.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                <div className="pt-2 flex items-center text-xs font-bold text-cyan-400 space-x-1">
                  <span>Explore Feature</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
};
