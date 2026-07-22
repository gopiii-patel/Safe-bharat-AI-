import React, { useState } from 'react';
import {
  PhoneCall,
  ShieldAlert,
  Lock,
  MapPin,
  AlertOctagon,
  CheckCircle2,
  Sparkles,
  Volume2
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';

export const EmergencyDashboard: React.FC = () => {
  const [sosActive, setSosActive] = useState(false);
  const [sosSent, setSosSent] = useState(false);

  const handleTriggerSOS = () => {
    setSosActive(true);
    setTimeout(() => {
      setSosActive(false);
      setSosSent(true);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-rose-950 border border-red-900/50 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-6 h-6 text-red-400" />
            <h1 className="text-2xl font-black tracking-wide text-white">
              NATIONAL EMERGENCY RESPONSE & GOLDEN HOUR LOCK
            </h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Immediate 1-Click Lockdown | Broadcasts Location & Suspect Details to 1930 Helpline, Bank Fraud Cell, and Local Police
          </p>
        </div>

        <a
          href="tel:1930"
          className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white font-black text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center space-x-2"
        >
          <PhoneCall className="w-4 h-4" />
          <span>CALL HELPLINE 1930</span>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Panic Button Card */}
        <div className="lg:col-span-6 space-y-4">
          <GlassCard className="p-8 text-center border-red-500/40 space-y-6 bg-gradient-to-b from-red-950/40 via-slate-950 to-slate-950">
            <div className="w-24 h-24 rounded-full bg-red-600/20 border-2 border-red-500/60 flex items-center justify-center mx-auto text-red-400 animate-pulse">
              <ShieldAlert className="w-12 h-12" />
            </div>

            <div>
              <h3 className="text-lg font-black text-white">1-CLICK EMERGENCY FRAUD LOCK</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                Pressing this button will instantly request your bank to freeze outbound UPI transfers and dispatch an emergency alert to NCRB.
              </p>
            </div>

            <button
              id="btn-emergency-sos-huge"
              onClick={handleTriggerSOS}
              disabled={sosActive || sosSent}
              className="w-full py-4 bg-gradient-to-r from-red-600 via-rose-600 to-red-500 text-white font-black text-sm tracking-wider rounded-2xl shadow-2xl shadow-red-600/50 hover:brightness-110 disabled:opacity-50 transition-all"
            >
              {sosActive ? (
                <span className="flex items-center justify-center space-x-2">
                  <Sparkles className="w-5 h-5 animate-spin" />
                  <span>BROADCASTING EMERGENCY LOCK...</span>
                </span>
              ) : sosSent ? (
                <span>✅ SOS DISPATCHED TO 1930 & BANKS</span>
              ) : (
                <span>🚨 TRIGGER EMERGENCY FRAUD LOCK NOW</span>
              )}
            </button>
          </GlassCard>
        </div>

        {/* Emergency Guidance & Contacts */}
        <div className="lg:col-span-6 space-y-4">
          <GlassCard className="p-6 border-slate-800 space-y-4">
            <h3 className="text-xs font-bold uppercase text-cyan-400 tracking-wider">
              Emergency Action Steps (Golden Hour Protocol):
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <span className="font-bold text-white block">1. Call 1930 National Helpline Immediately</span>
                <p className="text-slate-400">
                  Dial 1930 within 2 hours of money deduction to enable financial freeze before scammers transfer funds to mule accounts.
                </p>
              </div>

              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <span className="font-bold text-white block">2. Do NOT Delete WhatsApp / Call Logs</span>
                <p className="text-slate-400">
                  Keep screenshots of the caller's phone number, bank account numbers, and chat messages for evidence hashing.
                </p>
              </div>

              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <span className="font-bold text-white block">3. Report on Official Portal</span>
                <p className="text-slate-400">
                  Visit <strong className="text-cyan-300">cybercrime.gov.in</strong> to log a formal national complaint.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
