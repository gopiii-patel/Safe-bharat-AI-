import React, { useState } from 'react';
import {
  Banknote,
  CheckCircle,
  XCircle,
  Scan,
  ShieldCheck,
  AlertOctagon,
  Sparkles,
  FileCheck2,
  RefreshCw
} from 'lucide-react';
import { detectCounterfeit } from '../../services/api';
import { CounterfeitAnalysisResult } from '../../types';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const CounterfeitCurrencyScanner: React.FC = () => {
  const [denomination, setDenomination] = useState<number>(500);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CounterfeitAnalysisResult | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRunScan = async () => {
    setLoading(true);
    setResult(null);

    const data = await detectCounterfeit({
      denomination,
      imageBase64: imagePreview || undefined
    });

    setResult(data);
    setLoading(false);
  };

  // Sample Note Presets
  const loadPreset = (faked: boolean) => {
    if (faked) {
      // Fake note mockup preset
      setImagePreview('https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&q=80&w=600');
    } else {
      // Genuine note mockup preset
      setImagePreview('https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=600');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-900/50 p-6 rounded-2xl text-white shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Banknote className="w-6 h-6 text-emerald-400" />
              <h2 className="text-xl font-extrabold tracking-wide text-white">
                COUNTERFEIT CURRENCY AI INSPECTOR (RBI SPECIFICATION)
              </h2>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Upload front/back note scan. AI analyzes the 5 Pillars of Banknote Security: Metallic Security Thread, Mahatma Gandhi Electrotype Watermark, Micro-printing, UV Fluorescent Fiber, and Serial Alignment.
            </p>
          </div>
          <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold px-3 py-1 rounded-full uppercase flex items-center">
            <Scan className="w-3.5 h-3.5 mr-1.5 animate-spin text-emerald-400" />
            OPTIC CHECK AGENT READY
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Upload & Denomination Selection */}
        <div className="lg:col-span-5 space-y-4">
          <GlassCard className="p-5">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center">
              <Scan className="w-4 h-4 text-emerald-400 mr-2" />
              Note Inspection Parameters
            </h3>

            {/* Denomination Picker */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                Select Indian Currency Denomination
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[100, 200, 500, 2000].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDenomination(d)}
                    className={`py-2 rounded-xl text-xs font-black transition-all ${
                      denomination === d
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    ₹{d}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Demo Sample Loaders */}
            <div className="mb-4 space-y-1.5">
              <span className="text-[11px] font-semibold text-slate-400">Load Test Sample Image:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => loadPreset(true)}
                  className="p-2 rounded-xl bg-red-950/40 border border-red-800/60 text-red-300 text-xs font-bold hover:bg-red-900/60 transition-colors"
                >
                  ⚠️ Load Fake ₹500 Note
                </button>
                <button
                  onClick={() => loadPreset(false)}
                  className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs font-bold hover:bg-emerald-900/60 transition-colors"
                >
                  ✅ Load Genuine Note
                </button>
              </div>
            </div>

            {/* Upload Area */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Upload Currency Image (Front or Back)
              </label>
              <div className="border-2 border-dashed border-slate-800 rounded-xl p-5 text-center hover:border-emerald-500/50 transition-colors bg-slate-950/60">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="currency-file-upload"
                />
                <label htmlFor="currency-file-upload" className="cursor-pointer space-y-1 block">
                  <Banknote className="w-8 h-8 text-slate-500 mx-auto" />
                  <span className="text-xs text-emerald-400 font-bold block">
                    {imagePreview ? 'Note Image Selected' : 'Click to Upload High-Res Note Image'}
                  </span>
                  <span className="text-[10px] text-slate-500">Optic Check AI detects sub-millimeter features</span>
                </label>
              </div>
              {imagePreview && (
                <div className="mt-3 relative rounded-xl overflow-hidden border border-slate-700 max-h-48">
                  <img src={imagePreview} alt="Currency Scan" className="w-full object-cover" />
                  <div className="absolute inset-0 bg-emerald-500/10 pointer-events-none border-2 border-emerald-400/50 rounded-xl"></div>
                </div>
              )}
            </div>

            <button
              id="btn-scan-counterfeit"
              onClick={handleRunScan}
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-black text-xs tracking-wider rounded-xl hover:brightness-110 disabled:opacity-50 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-emerald-600/20"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>ANALYZING SECURITY THREAD & WATERMARK...</span>
                </>
              ) : (
                <>
                  <Scan className="w-4 h-4" />
                  <span>INSPECT BANKNOTE SECURITY FEATURES</span>
                </>
              )}
            </button>
          </GlassCard>
        </div>

        {/* Right Column: Inspection Analysis Report */}
        <div className="lg:col-span-7">
          {result ? (
            <GlassCard className="p-6 border-emerald-500/30 space-y-6">
              {/* Verdict Banner */}
              <div className="flex flex-wrap justify-between items-center pb-4 border-b border-slate-800 gap-2">
                <div>
                  <div className="flex items-center space-x-3">
                    <span
                      className={`text-3xl font-black ${
                        result.fakeProbability > 50 ? 'text-red-500' : 'text-emerald-400'
                      }`}
                    >
                      {result.fakeProbability}%
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {result.fakeProbability > 50 ? 'FAKE / COUNTERFEIT DETECTED' : 'GENUINE BANKNOTE VERIFIED'}
                      </h3>
                      <p className="text-xs text-slate-400">
                        Denomination: ₹{result.denomination} | Serial No: <strong className="text-cyan-300 font-mono">{result.serialNumber}</strong>
                      </p>
                    </div>
                  </div>
                </div>
                <Badge level={result.riskLevel} className="text-sm px-3 py-1" />
              </div>

              {/* Security Features Breakdown Grid */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  5 Pillars Security Analysis Checklist:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { key: 'securityThread', label: 'Windowed Security Thread (Color Shift)' },
                    { key: 'watermark', label: 'Mahatma Gandhi Electrotype Watermark' },
                    { key: 'microPrinting', label: 'Micro-Printing ("RBI 500")' },
                    { key: 'uvPattern', label: '365nm UV Fluorescent Fibers' },
                    { key: 'colorAnalysis', label: 'Intaglio Ink & Base Color Spectrum' }
                  ].map((feat) => {
                    const item = (result.features as any)[feat.key];
                    if (!item) return null;
                    return (
                      <div
                        key={feat.key}
                        className={`p-3 rounded-xl border ${
                          item.valid
                            ? 'bg-emerald-950/30 border-emerald-800/60'
                            : 'bg-red-950/30 border-red-800/60'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-white flex items-center">
                            {item.valid ? (
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 mr-1.5" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5 text-red-400 mr-1.5" />
                            )}
                            {feat.label}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            {Math.round(item.confidence * 100)}%
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 mt-1">{item.note}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Analytical Explanation */}
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                <h4 className="text-xs font-bold text-cyan-400 uppercase">Optic Check AI Summary:</h4>
                <p className="text-xs text-slate-200 leading-relaxed">{result.explanation}</p>
              </div>

              {/* Guidance Box */}
              <div
                className={`p-4 rounded-xl border flex items-start space-x-3 ${
                  result.fakeProbability > 50
                    ? 'bg-red-950/50 border-red-600/50 text-red-300'
                    : 'bg-emerald-950/50 border-emerald-600/50 text-emerald-300'
                }`}
              >
                <AlertOctagon className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase">Official Guidance:</h4>
                  <p className="text-xs mt-0.5">{result.recommendedAction}</p>
                </div>
              </div>
            </GlassCard>
          ) : (
            <GlassCard className="p-12 text-center flex flex-col items-center justify-center min-h-[450px]">
              <div className="w-16 h-16 rounded-full bg-emerald-600/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                <Banknote className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-white">Banknote Inspection Ready</h3>
              <p className="text-xs text-slate-400 max-w-md mt-1">
                Select a test sample above or upload a currency note photo to verify optical security features.
              </p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};
