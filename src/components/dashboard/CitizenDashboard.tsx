import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  PhoneCall,
  AlertOctagon,
  Search,
  Lock,
  Plus,
  Send,
  Sparkles
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';
import { DigitalArrestDetector } from '../features/DigitalArrestDetector';
import { CounterfeitCurrencyScanner } from '../features/CounterfeitCurrencyScanner';
import { FraudShieldChatbot } from '../features/FraudShieldChatbot';
import { GamifiedAwareness } from '../features/GamifiedAwareness';

interface CitizenDashboardProps {
  selectedLang: string;
  setSelectedLang: (l: string) => void;
  onTriggerSOS: () => void;
}

export const CitizenDashboard: React.FC<CitizenDashboardProps> = ({
  selectedLang,
  setSelectedLang,
  onTriggerSOS
}) => {
  const [subTab, setSubTab] = useState<'scam_detector' | 'counterfeit' | 'chatbot' | 'awareness'>('scam_detector');

  return (
    <div className="space-y-6">
      {/* Top Welcome Card */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-900/50 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
            <h1 className="text-2xl font-black tracking-wide text-white">
              CITIZEN PUBLIC SAFETY & FRAUD SHIELD
            </h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Protected by SAFE BHARAT AI Autonomous Multi-Agent Swarm | Real-Time Digital Arrest Interceptor
          </p>
        </div>

        <button
          onClick={onTriggerSOS}
          className="px-5 py-2.5 bg-gradient-to-r from-red-600 to-rose-600 text-white font-black text-xs rounded-xl shadow-lg shadow-red-600/30 animate-pulse hover:brightness-125 transition-all border border-red-400/40 flex items-center space-x-2"
        >
          <ShieldAlert className="w-4 h-4" />
          <span>TRIGGER EMERGENCY SOS</span>
        </button>
      </div>

      {/* Sub Navigation Bar */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-2">
        {[
          { id: 'scam_detector', label: 'Digital Arrest Detector' },
          { id: 'counterfeit', label: 'Counterfeit Currency Scanner' },
          { id: 'chatbot', label: 'Citizen AI Chat Shield' },
          { id: 'awareness', label: 'Cyber Quiz & Safety Score' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              subTab === tab.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active Sub-Tab View */}
      {subTab === 'scam_detector' && <DigitalArrestDetector />}
      {subTab === 'counterfeit' && <CounterfeitCurrencyScanner />}
      {subTab === 'chatbot' && (
        <FraudShieldChatbot selectedLang={selectedLang} setSelectedLang={setSelectedLang} />
      )}
      {subTab === 'awareness' && <GamifiedAwareness />}
    </div>
  );
};
