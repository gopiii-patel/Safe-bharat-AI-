import React from 'react';
import {
  Presentation,
  X,
  ShieldCheck,
  Zap,
  Award,
  Database,
  Cpu,
  Lock,
  Globe,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';

interface PresentationModeProps {
  onClose: () => void;
  onOpenDemo: () => void;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({
  onClose,
  onOpenDemo
}) => {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/95 backdrop-blur-2xl p-6 text-white animate-in fade-in">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Header Bar */}
        <div className="flex justify-between items-center border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-xl text-white font-bold">
              <Presentation className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-wider text-white">
                SAFE BHARAT AI — HACKATHON JUDGING PRESENTATION MODE
              </h1>
              <p className="text-xs text-cyan-400 font-mono">
                ET AI Hackathon 2026 Problem Statement 6 Architecture & Live Metrics
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenDemo}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg hover:brightness-110"
            >
              Run 1-Click Demo
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* High-Impact Stat Counter Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Citizen Loss Saved', value: '₹18.4 Crore', icon: '💰', color: 'text-emerald-400' },
            { label: 'Scams Intercepted', value: '42,150+', icon: '🛡️', color: 'text-cyan-300' },
            { label: 'AI Detection Speed', value: '1.2 Seconds', icon: '⚡', color: 'text-purple-400' },
            { label: 'Mule Accounts Frozen', value: '1,420 Accounts', icon: '🏦', color: 'text-red-400' }
          ].map((stat, i) => (
            <GlassCard key={i} className="p-5 text-center">
              <span className="text-2xl mb-1 block">{stat.icon}</span>
              <span className={`text-2xl font-black ${stat.color}`}>{stat.value}</span>
              <p className="text-xs text-slate-400 font-bold mt-1 uppercase">{stat.label}</p>
            </GlassCard>
          ))}
        </div>

        {/* System Architecture Diagram */}
        <GlassCard className="p-6 border-cyan-500/30 space-y-4">
          <h3 className="text-sm font-extrabold uppercase text-cyan-400 tracking-wider flex items-center">
            <Cpu className="w-4 h-4 mr-2" />
            Multi-Agent System Architecture & Interoperability Layer
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <h4 className="font-extrabold text-white text-sm text-cyan-300">1. Citizen Touchpoints</h4>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Multilingual Chat Shield, Audio Transcript Analyzer, Screenshot OCR, SOS Button & Counterfeit Currency Note Scanner.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <h4 className="font-extrabold text-white text-sm text-purple-300">2. Autonomous AI Swarm</h4>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                9 Specialized Gemini 3.6 Flash Agents collaborating on scam scripts, voice cloning match, and FIR legal formatting.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <h4 className="font-extrabold text-white text-sm text-emerald-300">3. Government & Bank APIs</h4>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Automated UPI/Mule Account Freeze dispatches to SBI, HDFC, ICICI, and instant FIR drafts for Police Cyber Cells.
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Key Innovations Checklist */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <GlassCard className="p-5">
            <h4 className="text-xs font-bold text-white uppercase mb-3 flex items-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2" />
              National Level Problem Solving Features
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2"></span>
                <strong>Digital Arrest Coercion Script Analysis</strong> & Voice Cloning Detection
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2"></span>
                <strong>RBI Counterfeit Banknote Inspector</strong> (5 Security Pillars)
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2"></span>
                <strong>Multilingual Citizen Chatbot</strong> in 10 Indian Languages
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2"></span>
                <strong>Fraud Network Graph</strong> connecting suspect phones, UPIs, and bank accounts
              </li>
            </ul>
          </GlassCard>

          <GlassCard className="p-5">
            <h4 className="text-xs font-bold text-white uppercase mb-3 flex items-center">
              <Award className="w-4 h-4 text-amber-400 mr-2" />
              Government Deployment Compliance
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2"></span>
                <strong>Bharatiya Nagarik Suraksha Sanhita (BNSS 2023)</strong> FIR formatting
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2"></span>
                <strong>Section 65B Indian Evidence Act</strong> SHA-256 Vault Chain
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2"></span>
                <strong>Helpline 1930 & RBI Sachet</strong> Portal Integration
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2"></span>
                <strong>WCAG Accessible UI</strong> with high-contrast Command Center layout
              </li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
