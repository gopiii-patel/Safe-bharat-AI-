import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Bot,
  ShieldCheck,
  Globe,
  Sparkles,
  HelpCircle,
  AlertTriangle,
  PhoneCall
} from 'lucide-react';
import { sendChatShield } from '../../services/api';
import { GlassCard } from '../common/GlassCard';

interface FraudShieldChatbotProps {
  selectedLang: string;
  setSelectedLang: (l: string) => void;
}

const LANGUAGES = [
  'English',
  'Hindi',
  'Marathi',
  'Gujarati',
  'Tamil',
  'Telugu',
  'Kannada',
  'Punjabi',
  'Bengali',
  'Malayalam'
];

export const FraudShieldChatbot: React.FC<FraudShieldChatbotProps> = ({
  selectedLang,
  setSelectedLang
}) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<any[]>([
    {
      id: 'msg-001',
      sender: 'bot',
      text: `Namaste! I am **Sentinel**, your AI Citizen Fraud Shield. Ask me anything in your preferred language (${selectedLang}):
- "Is this WhatsApp message fake?"
- "Is this QR code safe to collect money?"
- "Someone calling from CBI says my Aadhaar is blocked?"
- "Should I install this APK for electricity bill payment?"`,
      timestamp: 'Just now',
      threatLevel: 'safe'
    }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (textToSend?: string) => {
    const messageText = textToSend || input;
    if (!messageText.trim() || loading) return;

    const userMsg = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    const botRes = await sendChatShield(messageText, selectedLang);
    setMessages((prev) => [...prev, botRes]);
    setLoading(false);
  };

  const samplePrompts = [
    'Is a call from CBI officer asking for video arrest real?',
    'I got an SMS saying my electricity bill is unpaid, click link to pay ₹10',
    'Someone sent a QR code and said scanning it will credit ₹5,000 to my account',
    'A WhatsApp message offers ₹3,000 per day for liking YouTube videos via APK file'
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-indigo-950 to-slate-900 border border-blue-900/50 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold tracking-wide text-white">
              CITIZEN FRAUD SHIELD — MULTILINGUAL CONVERSATIONAL AI
            </h2>
          </div>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl">
            Ask questions in 10 major Indian languages. Powered by Gemini 3.6 Flash trained on NCRB, RBI, and DoT cyber fraud pattern databases.
          </p>
        </div>

        {/* Language selector pill */}
        <div className="flex items-center space-x-2 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl">
          <Globe className="w-4 h-4 text-cyan-400" />
          <span className="text-xs text-slate-400 font-semibold">Language:</span>
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            className="bg-transparent text-xs text-cyan-300 font-bold focus:outline-none cursor-pointer"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l} className="bg-slate-900 text-white">
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chat Window */}
        <div className="lg:col-span-8 flex flex-col h-[580px]">
          <GlassCard className="flex-1 flex flex-col p-4 overflow-hidden">
            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 ${
                      m.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-br-none shadow-md'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-1.5">
                      <span className="font-bold text-xs text-cyan-300">
                        {m.sender === 'user' ? 'You' : 'Sentinel Citizen Shield'}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">{m.timestamp}</span>
                    </div>
                    <p className="leading-relaxed whitespace-pre-line text-xs">{m.text}</p>

                    {m.suggestedActions && m.suggestedActions.length > 0 && (
                      <div className="mt-3 pt-2 border-t border-slate-800 space-y-1">
                        <span className="text-[10px] font-bold text-cyan-400 uppercase">
                          Recommended Steps:
                        </span>
                        {m.suggestedActions.map((act: string, idx: number) => (
                          <div
                            key={idx}
                            className="p-1.5 rounded bg-slate-950 border border-slate-800 text-[11px] text-slate-300 font-medium flex items-center space-x-1"
                          >
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{act}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl rounded-bl-none text-slate-400 text-xs flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
                    <span>Sentinel verifying query in {selectedLang}...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Box */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={`Ask Sentinel in ${selectedLang} (e.g. "Is this WhatsApp message genuine?")...`}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={() => handleSend()}
                disabled={loading}
                className="px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl hover:brightness-110 disabled:opacity-50 transition-all font-bold flex items-center space-x-1"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Ask</span>
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Right Sidebar: Sample Queries & Citizen Helpline */}
        <div className="lg:col-span-4 space-y-4">
          <GlassCard className="p-4">
            <h3 className="text-xs font-bold text-white mb-3 flex items-center uppercase tracking-wider">
              <HelpCircle className="w-4 h-4 text-cyan-400 mr-2" />
              Frequently Asked Fraud Queries
            </h3>
            <div className="space-y-2">
              {samplePrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 text-xs text-slate-300 hover:border-cyan-500/50 hover:text-white transition-colors"
                >
                  💬 "{prompt}"
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-4 bg-gradient-to-br from-red-950/60 via-slate-900 to-slate-950 border-red-900/50">
            <h3 className="text-xs font-extrabold text-red-400 mb-2 flex items-center uppercase">
              <PhoneCall className="w-4 h-4 mr-1.5" />
              Immediate Financial Fraud Help
            </h3>
            <p className="text-xs text-slate-300 mb-3">
              If money has already been deducted from your account within the last 2 hours, call 1930 immediately to trigger golden-hour bank account freeze.
            </p>
            <a
              href="tel:1930"
              className="block w-full text-center py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs shadow-lg shadow-red-600/30"
            >
              CALL HELPLINE 1930
            </a>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
