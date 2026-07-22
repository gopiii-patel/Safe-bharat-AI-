import React, { useState } from 'react';
import { Bot, Send, X, Sparkles, Shield, Cpu, Minimize2, CheckCircle2, ChevronRight } from 'lucide-react';
import { sendChatShield } from '../../services/api';
import { mockAgents } from '../../data/mockData';

interface FloatingAIAssistantProps {
  selectedLang: string;
}

export const FloatingAIAssistant: React.FC<FloatingAIAssistantProps> = ({ selectedLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<any[]>([
    {
      id: 'init-1',
      sender: 'bot',
      text: `Jai Hind! I am **Sentinel Alpha**, your SAFE BHARAT AI Multi-Agent Guardian. I collaborate with 8 specialist AI agents (Police Intelligence, Bank Risk, Counterfeit Scanner) to protect you. How can I assist you today?`,
      timestamp: 'Just now',
      threatLevel: 'safe'
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'agents'>('chat');

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setLoading(true);

    const botResponse = await sendChatShield(currentInput, selectedLang);
    setMessages((prev) => [...prev, botResponse]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          id="btn-open-ai-floating"
          onClick={() => setIsOpen(true)}
          className="relative group flex items-center space-x-2 px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold shadow-2xl shadow-blue-500/40 hover:scale-105 transition-all border border-cyan-300/30"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-300"></span>
          </span>
          <Bot className="w-5 h-5 text-cyan-200" />
          <span className="text-xs tracking-wider uppercase font-black">AI Command Widget</span>
        </button>
      ) : (
        <div className="w-96 h-[520px] rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl flex flex-col overflow-hidden backdrop-blur-2xl animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 p-3.5 border-b border-slate-800 flex justify-between items-center text-white">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 bg-cyan-500/20 border border-cyan-400/40 rounded-lg text-cyan-300">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-black tracking-wider text-cyan-300">
                  SAFE BHARAT MULTI-AGENT HUB
                </h3>
                <p className="text-[10px] text-slate-400 font-mono">9 Autonomous AI Specialists Active</p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tab Bar */}
          <div className="flex border-b border-slate-800 bg-slate-900 text-xs font-semibold text-slate-400">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-2 text-center border-b-2 transition-colors ${
                activeTab === 'chat'
                  ? 'border-cyan-400 text-cyan-300 bg-slate-950 font-bold'
                  : 'border-transparent hover:text-slate-200'
              }`}
            >
              Citizen Chat Shield
            </button>
            <button
              onClick={() => setActiveTab('agents')}
              className={`flex-1 py-2 text-center border-b-2 transition-colors ${
                activeTab === 'agents'
                  ? 'border-cyan-400 text-cyan-300 bg-slate-950 font-bold'
                  : 'border-transparent hover:text-slate-200'
              }`}
            >
              Active Agents (9)
            </button>
          </div>

          {/* Content */}
          {activeTab === 'chat' ? (
            <div className="flex-1 flex flex-col p-3 overflow-hidden bg-slate-950/90">
              {/* Message List */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-3 ${
                        m.sender === 'user'
                          ? 'bg-blue-600 text-white rounded-br-none shadow-md'
                          : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                      }`}
                    >
                      <p className="leading-relaxed whitespace-pre-line">{m.text}</p>
                      {m.suggestedActions && m.suggestedActions.length > 0 && (
                        <div className="mt-2.5 pt-2 border-t border-slate-800 space-y-1">
                          <p className="text-[10px] font-bold text-cyan-400 uppercase">Suggested Steps:</p>
                          {m.suggestedActions.map((act: string, idx: number) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setInput(act);
                              }}
                              className="w-full text-left px-2 py-1 rounded bg-slate-800/80 hover:bg-slate-700 text-[10px] text-cyan-300 font-medium flex items-center justify-between"
                            >
                              <span>{act}</span>
                              <ChevronRight className="w-3 h-3 text-cyan-400" />
                            </button>
                          ))}
                        </div>
                      )}
                      <span className="text-[9px] text-slate-500 mt-1 block text-right font-mono">
                        {m.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl rounded-bl-none text-slate-400 text-xs flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
                      <span>Sentinel & Law Nexus Agents collaborating...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="mt-3 flex items-center space-x-2 pt-2 border-t border-slate-800">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={`Ask in ${selectedLang} (e.g., "Is this CBI call fake?")...`}
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
                <button
                  onClick={handleSend}
                  disabled={loading}
                  className="p-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl hover:brightness-110 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-slate-950">
              {mockAgents.map((ag) => (
                <div
                  key={ag.id}
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-start space-x-3 text-xs"
                >
                  <span className="text-xl">{ag.avatar}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-white text-xs">{ag.name}</h4>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono font-bold">
                        {ag.accuracy}% Acc
                      </span>
                    </div>
                    <p className="text-[10px] text-cyan-400 font-medium">{ag.role}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{ag.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
