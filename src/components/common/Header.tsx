import React, { useState, useEffect } from 'react';
import {
  Shield,
  ShieldAlert,
  AlertTriangle,
  Flame,
  Globe,
  Sun,
  Moon,
  Play,
  Presentation,
  User,
  Radio,
  Menu,
  X,
  ChevronDown,
  Activity,
  Cpu,
  Award,
  Zap
} from 'lucide-react';
import { UserRole } from '../../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  theme?: 'dark' | 'light';
  setTheme?: (t: 'dark' | 'light') => void;
  selectedLang: string;
  setSelectedLang: (lang: string) => void;
  onTriggerSOS: () => void;
  onOpenDemo: () => void;
  onOpenPresentation: () => void;
  onOpenScorecard?: () => void;
  onOpenExecutiveModal?: () => void;
  onOpenJudgeDemoModal?: () => void;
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

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  theme,
  setTheme,
  selectedLang,
  setSelectedLang,
  onTriggerSOS,
  onOpenDemo,
  onOpenPresentation,
  onOpenScorecard,
  onOpenExecutiveModal,
  onOpenJudgeDemoModal
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' IST');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'command_center', label: 'Command Center' },
    { id: 'deploy_center', label: '1930 / Govt Integrations' },
    { id: 'data_flow', label: 'Data Flow' },
    { id: 'trust_dash', label: 'Trust Telemetry' },
    { id: 'tech_mode', label: 'Technical Specs' },
    {
      id: 'dashboards',
      label: 'Agency Portals',
      subItems: [
        { id: 'citizen_dash', label: 'Citizen Shield', role: 'citizen' },
        { id: 'police_dash', label: 'Police Cyber Cell', role: 'police' },
        { id: 'bank_dash', label: 'Bank Risk Hub', role: 'bank' },
        { id: 'admin_dash', label: 'Command Center Admin', role: 'admin' },
        { id: 'emergency_dash', label: 'Emergency SOS Center', role: 'all' },
        { id: 'analytics_dash', label: 'National Analytics', role: 'all' }
      ]
    },
    { id: 'multi_agent', label: 'Multi-Agent AI' },
    { id: 'impact', label: 'Impact' },
    { id: 'responsible_ai', label: 'Responsible AI' },
    { id: 'disaster_recovery', label: 'DR & Failover' },
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'testing_suite', label: 'Tests' }
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/90 border-b border-slate-800/80 text-white transition-colors duration-300">
      {/* Top Banner - Government Agency Command Status */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border-b border-blue-900/40 px-4 py-1.5 text-xs font-mono flex flex-wrap justify-between items-center text-slate-300">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center text-cyan-400 font-semibold">
            <Radio className="w-3.5 h-3.5 mr-1 animate-pulse text-red-500" />
            NATIONAL THREAT LEVEL: HIGH (DIGITAL ARREST SCAM WAVE)
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline text-slate-400">MHA / NCRB / CERT-In Integrated System</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-cyan-300 font-semibold hidden md:inline">{timeStr}</span>
          <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 text-[10px] uppercase font-bold flex items-center">
            <Cpu className="w-3 h-3 mr-1" /> AI AGENTS ACTIVE (9/9)
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Emblem */}
          <div
            id="brand-logo"
            onClick={() => setActiveTab('landing')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Shield className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-black tracking-wider bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                  SAFE BHARAT AI
                </span>
                <span className="bg-blue-600/30 text-cyan-300 border border-blue-500/30 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                  2026
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-tight">
                Digital Public Safety & Fraud Prevention Platform
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 text-sm font-medium">
            {navItems.map((item) => {
              if (item.subItems) {
                return (
                  <div key={item.id} className="relative group">
                    <button className="flex items-center px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors">
                      {item.label}
                      <ChevronDown className="w-4 h-4 ml-1 opacity-70 group-hover:rotate-180 transition-transform" />
                    </button>
                    <div className="absolute top-full left-0 mt-1 w-56 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-1.5 hidden group-hover:block z-50 backdrop-blur-2xl">
                      {item.subItems.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => setActiveTab(sub.id)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                            activeTab === sub.id
                              ? 'bg-blue-600 text-white font-semibold'
                              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-600/20 text-cyan-300 border border-blue-500/40 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools */}
          <div className="hidden lg:flex items-center space-x-2">
            {/* Executive Mode Button */}
            {onOpenExecutiveModal && (
              <button
                id="btn-executive-mode"
                onClick={onOpenExecutiveModal}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-blue-900/60 hover:bg-blue-800 border border-blue-500/40 text-cyan-300 text-xs font-bold transition-all active:scale-95"
                title="30-Second Executive Briefing for Officials"
              >
                <span>30s Executive</span>
              </button>
            )}

            {/* Judge 3-Min Suite Launcher */}
            {onOpenJudgeDemoModal && (
              <button
                id="btn-judge-suite"
                onClick={onOpenJudgeDemoModal}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-black shadow-lg shadow-cyan-500/20 transition-all active:scale-95"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Judge Mode</span>
              </button>
            )}

            {/* Grand Jury Scorecard Button */}
            {onOpenScorecard && (
              <button
                id="btn-jury-scorecard"
                onClick={onOpenScorecard}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 text-xs font-black shadow-lg shadow-amber-500/20 hover:brightness-110 transition-all active:scale-95"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Score 99/100</span>
              </button>
            )}

            {/* Demo Mode Button */}
            <button
              id="btn-demo-mode"
              onClick={onOpenDemo}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold shadow-lg shadow-purple-500/20 hover:brightness-110 transition-all active:scale-95"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>1-Click Demo</span>
            </button>

            {/* Presentation Mode Button */}
            <button
              id="btn-presentation-mode"
              onClick={onOpenPresentation}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-bold transition-all active:scale-95"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>Hackathon Mode</span>
            </button>

            {/* Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsRoleOpen(!isRoleOpen)}
                className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 hover:border-slate-700"
              >
                <User className="w-3.5 h-3.5 text-cyan-400" />
                <span className="capitalize">{userRole} View</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              {isRoleOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-1.5 z-50">
                  <div className="px-2 py-1 text-[10px] font-bold text-slate-500 uppercase">
                    Select Command Role
                  </div>
                  {(['citizen', 'police', 'bank', 'government', 'admin'] as UserRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setUserRole(r);
                        setIsRoleOpen(false);
                        if (r === 'citizen') setActiveTab('citizen_dash');
                        if (r === 'police') setActiveTab('police_dash');
                        if (r === 'bank') setActiveTab('bank_dash');
                        if (r === 'admin') setActiveTab('admin_dash');
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs capitalize transition-colors ${
                        userRole === r ? 'bg-blue-600 text-white font-bold' : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {r} Portal
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
                title="Select Language"
              >
                <Globe className="w-4 h-4 text-cyan-400" />
              </button>
              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-40 max-h-60 overflow-y-auto rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-1.5 z-50">
                  <div className="px-2 py-1 text-[10px] font-bold text-slate-500 uppercase">
                    Select Indian Language
                  </div>
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setSelectedLang(lang);
                        setIsLangOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                        selectedLang === lang ? 'bg-cyan-600 text-white font-bold' : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Emergency SOS Button */}
            <button
              id="btn-header-sos"
              onClick={onTriggerSOS}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-500 text-white text-xs font-extrabold shadow-lg shadow-red-600/30 animate-pulse hover:brightness-125 transition-all active:scale-95 border border-red-400/40"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>SOS EMERGENCY</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onTriggerSOS}
              className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-xs font-bold animate-pulse"
            >
              SOS
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950 p-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onOpenDemo();
                setIsMobileMenuOpen(false);
              }}
              className="p-2 bg-purple-600 text-white text-xs font-bold rounded-lg flex items-center justify-center space-x-1"
            >
              <Play className="w-3.5 h-3.5" />
              <span>1-Click Demo</span>
            </button>
            <button
              onClick={() => {
                onOpenPresentation();
                setIsMobileMenuOpen(false);
              }}
              className="p-2 bg-slate-800 text-cyan-300 border border-slate-700 text-xs font-bold rounded-lg flex items-center justify-center space-x-1"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>Hackathon Mode</span>
            </button>
          </div>

          <div className="space-y-1 pt-2">
            <p className="text-[10px] uppercase font-bold text-slate-500 px-2">Navigation</p>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (!item.subItems) {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                  activeTab === item.id ? 'bg-blue-600 text-white font-bold' : 'text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
            <span>Role: <strong className="text-white capitalize">{userRole}</strong></span>
            <span>Lang: <strong className="text-cyan-400">{selectedLang}</strong></span>
          </div>
        </div>
      )}
    </header>
  );
};
