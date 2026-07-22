import React, { useState } from 'react';
import {
  ShieldAlert,
  Upload,
  Mic,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Search,
  Cpu,
  Lock,
  PhoneOff
} from 'lucide-react';
import { analyzeScam } from '../../services/api';
import { ScamAnalysisResult } from '../../types';
import { Badge } from '../common/Badge';
import { GlassCard } from '../common/GlassCard';

export const DigitalArrestDetector: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [scamType, setScamType] = useState<'digital_arrest' | 'phishing_msg' | 'call_recording' | 'deepfake'>('digital_arrest');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setResult(null);

    const data = await analyzeScam({
      text: inputText,
      type: scamType,
      imageBase64: imagePreview || undefined,
      audioTranscript: inputText
    });

    setResult(data);
    setLoading(false);
  };

  const handleQuickPreset = (presetText: string) => {
    setInputText(presetText);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-indigo-950 border border-red-900/50 p-6 rounded-2xl text-white shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-6 h-6 text-red-400" />
              <h2 className="text-xl font-extrabold tracking-wide text-white">
                DIGITAL ARREST & SCAM AI DETECTOR
              </h2>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Upload call transcripts, WhatsApp screenshots, or suspect audio recordings. Our multi-agent AI system analyzes coercion scripts, fake government logos, and voice impersonation patterns in real time.
            </p>
          </div>
          <span className="bg-red-500/20 text-red-400 border border-red-500/40 text-xs font-bold px-3 py-1 rounded-full uppercase flex items-center">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-ping mr-2"></span>
            ACTIVE AI THREAT SCANNER
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Upload & Input Panel */}
        <div className="lg:col-span-5 space-y-4">
          <GlassCard className="p-5">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center">
              <Upload className="w-4 h-4 text-cyan-400 mr-2" />
              Select Scam Type & Upload Evidence
            </h3>

            {/* Type Selector */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {[
                { id: 'digital_arrest', label: 'Digital Arrest Call' },
                { id: 'phishing_msg', label: 'SMS / WhatsApp Chat' },
                { id: 'call_recording', label: 'Audio Call Recording' },
                { id: 'deepfake', label: 'Deepfake Video Call' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setScamType(t.id as any)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    scamType === t.id
                      ? 'bg-blue-600 text-white border-cyan-400 shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Quick Presets */}
            <div className="mb-4">
              <p className="text-[11px] font-semibold text-slate-400 mb-1.5">Try Quick Sample Attack Scripts:</p>
              <div className="space-y-1.5">
                <button
                  onClick={() =>
                    handleQuickPreset(
                      'I am Inspector Chauhan from CBI HQ. Your Aadhaar card is linked to a seized parcel in Mumbai containing 1.2kg MDMA drugs and 5 illegal passports. You are under Digital Arrest. Transfer 4.5 Lakhs immediately for clearance.'
                    )
                  }
                  className="w-full text-left p-2 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 hover:border-red-500/50 hover:text-white transition-colors"
                >
                  🚨 CBI Officer Fake Arrest Call (Drug Parcel)
                </button>
                <button
                  onClick={() =>
                    handleQuickPreset(
                      'TRAI NOTICE: Your mobile number +91 9811200192 will be permanently disconnected in 2 hours due to illegal bulk cyber scam SMS activity. Press 1 to speak with Telecom Security Officer.'
                    )
                  }
                  className="w-full text-left p-2 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 hover:border-amber-500/50 hover:text-white transition-colors"
                >
                  ⚠️ TRAI Mobile Disconnection Threat Notice
                </button>
              </div>
            </div>

            {/* Image File Upload */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Upload Screenshot or Image Evidence (Optional)
              </label>
              <div className="border-2 border-dashed border-slate-800 rounded-xl p-4 text-center hover:border-cyan-500/50 transition-colors cursor-pointer bg-slate-950/60">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="scam-image-upload"
                />
                <label htmlFor="scam-image-upload" className="cursor-pointer space-y-1 block">
                  <Upload className="w-6 h-6 text-slate-500 mx-auto" />
                  <span className="text-xs text-cyan-400 font-semibold block">
                    {imagePreview ? 'Image Uploaded (Click to Change)' : 'Click or Drag Screenshot Here'}
                  </span>
                  <span className="text-[10px] text-slate-500">Supports PNG, JPG, WebP up to 10MB</span>
                </label>
              </div>
              {imagePreview && (
                <div className="mt-2 relative rounded-lg overflow-hidden border border-slate-700 max-h-36">
                  <img src={imagePreview} alt="Evidence" className="w-full object-cover" />
                </div>
              )}
            </div>

            {/* Text Transcript Box */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Enter Message, Call Transcript, or URL
              </label>
              <textarea
                rows={4}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste the caller's dialogue, SMS text, or suspect WhatsApp message here..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Action Submit */}
            <button
              id="btn-run-scam-analysis"
              onClick={handleAnalyze}
              disabled={loading || (!inputText && !imagePreview)}
              className="w-full py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-extrabold text-xs tracking-wider rounded-xl hover:brightness-110 disabled:opacity-50 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/20"
            >
              {loading ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-cyan-300" />
                  <span>AI AGENTS ANALYZING THREAT...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>RUN MULTI-AGENT THREAT ANALYSIS</span>
                </>
              )}
            </button>
          </GlassCard>
        </div>

        {/* Right Column: AI Analysis Verdict */}
        <div className="lg:col-span-7">
          {result ? (
            <GlassCard className="p-6 border-red-500/30 space-y-6">
              {/* Verdict Banner */}
              <div className="flex flex-wrap justify-between items-center pb-4 border-b border-slate-800 gap-2">
                <div>
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl font-black text-red-500">{result.threatScore}/100</span>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        AI SCAM THREAT SCORE: {result.threatScore}%
                      </h3>
                      <p className="text-xs text-slate-400">Scam Probability: {result.scamProbability}%</p>
                    </div>
                  </div>
                </div>
                <Badge level={result.riskLevel} className="text-sm px-3 py-1" />
              </div>

              {/* Impersonation Analysis Card */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center">
                  <Cpu className="w-4 h-4 mr-1.5" />
                  Government Authority Impersonation Analysis
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block">Target Agency Claimed:</span>
                    <span className="text-slate-200 font-semibold">{result.impersonationDetails.agency}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Spoofed Officer Name:</span>
                    <span className="text-slate-200 font-semibold">{result.impersonationDetails.officerName || 'Unknown'}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Fake Badge / Seal:</span>
                    <span className="text-red-400 font-bold">
                      {result.impersonationDetails.fakeBadgeDetected ? 'DETECTED (Fake Seal)' : 'None'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Voice Cloning Match:</span>
                    <span className="text-amber-400 font-bold">{result.voicePatternMatch || 90}% Synthetic</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-800 text-xs">
                  <span className="text-slate-400 block font-semibold mb-1">Coercion Script Detected:</span>
                  <p className="text-slate-300 italic bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                    "{result.impersonationDetails.suspiciousScript}"
                  </p>
                </div>
              </div>

              {/* Detected Keywords */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 mb-2">Flagged Coercion & Urgency Keywords:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {result.detectedKeywords.map((kw, i) => (
                    <span key={i} className="px-2.5 py-1 bg-red-950/60 border border-red-800/60 text-red-300 text-xs rounded-lg font-mono">
                      ⚠️ {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Multi-Agent Reasoning Chain */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 mb-2">Collaborative AI Agent Reasoning:</h4>
                <div className="space-y-2">
                  {result.reasoningSteps.map((step, idx) => (
                    <div key={idx} className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-start space-x-3 text-xs">
                      <div className="p-1.5 bg-blue-600/20 text-cyan-400 rounded-lg font-bold font-mono">
                        #{idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-cyan-300">{step.agent}</span>
                          <span className="text-[10px] text-slate-500 font-mono">Confidence: {Math.round(step.confidence * 100)}%</span>
                        </div>
                        <p className="font-semibold text-slate-200 text-xs mt-0.5">{step.step}</p>
                        <p className="text-slate-400 text-[11px] mt-1">{step.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Guidance Box */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-red-950 to-slate-900 border border-red-600/50 flex items-start space-x-3">
                <PhoneOff className="w-6 h-6 text-red-400 shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs font-black uppercase text-red-400 tracking-wider">
                    CRITICAL CITIZEN ACTION RECOMMENDED
                  </h4>
                  <p className="text-xs text-slate-200 mt-1 font-medium">{result.suggestedAction}</p>
                </div>
              </div>
            </GlassCard>
          ) : (
            <GlassCard className="p-12 text-center flex flex-col items-center justify-center min-h-[450px]">
              <div className="w-16 h-16 rounded-full bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-cyan-400 mb-4">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-white">Ready for AI Threat Analysis</h3>
              <p className="text-xs text-slate-400 max-w-md mt-1">
                Select a sample attack script on the left or upload suspect call details to run real-time multi-agent coercion verification.
              </p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};
