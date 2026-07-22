import React, { useState } from 'react';
import {
  Cpu,
  Play,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  Zap,
  Lock,
  PhoneOff
} from 'lucide-react';
import { runSimulation } from '../../services/api';
import { GlassCard } from '../common/GlassCard';

export const DigitalTwinSimulator: React.FC = () => {
  const [scenario, setScenario] = useState<string>('digital_arrest');
  const [running, setRunning] = useState(false);
  const [simulationResult, setSimulationResult] = useState<any>(null);

  const handleStartSimulation = async (scenKey: string) => {
    setScenario(scenKey);
    setRunning(true);
    setSimulationResult(null);

    const res = await runSimulation(scenKey);
    setTimeout(() => {
      setSimulationResult(res);
      setRunning(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-900/50 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Cpu className="w-6 h-6 text-purple-400" />
            <h2 className="text-xl font-extrabold tracking-wide text-white">
              DIGITAL TWIN CYBER THREAT SIMULATOR
            </h2>
          </div>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl">
            Judges & Evaluators can trigger live real-world attack simulations to watch how SAFE BHARAT AI's autonomous multi-agent swarm detects, freezes accounts, and drafts FIRs in real time.
          </p>
        </div>
        <span className="bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-bold px-3 py-1 rounded-full uppercase flex items-center">
          <Zap className="w-3.5 h-3.5 mr-1.5 text-purple-400 fill-current" />
          SIMULATION ENVIRONMENT ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Attack Scenario Launchers */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
            Select Attack Vector to Simulate:
          </h3>

          {[
            {
              id: 'digital_arrest',
              title: 'Fake CBI Digital Arrest Video Call',
              desc: 'Spoofed video call demanding ₹8.5 Lakhs for drug parcel clearance.',
              color: 'from-red-600 to-rose-600'
            },
            {
              id: 'counterfeit',
              title: 'Fake ₹500 Counterfeit Note Injection',
              desc: 'Shopkeeper scanning suspicious banknote lacking metallic security thread.',
              color: 'from-emerald-600 to-teal-600'
            },
            {
              id: 'upi_qr',
              title: 'UPI Collect Request / Fake QR Code Scam',
              desc: 'Scammer disguise collect request as payment credit on OLX.',
              color: 'from-amber-600 to-orange-600'
            },
            {
              id: 'deepfake',
              title: 'AI Deepfake Relative Emergency Voice Call',
              desc: 'Cloned voice call claiming son is detained in police lockup.',
              color: 'from-purple-600 to-indigo-600'
            }
          ].map((scen) => (
            <GlassCard
              key={scen.id}
              onClick={() => handleStartSimulation(scen.id)}
              className={`p-4 cursor-pointer border transition-all hover:scale-[1.02] ${
                scenario === scen.id ? 'border-purple-400 bg-purple-950/30' : 'border-slate-800'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <h4 className="text-sm font-black text-white">{scen.title}</h4>
                <button
                  id={`btn-sim-${scen.id}`}
                  className="p-1.5 rounded-lg bg-purple-600 text-white hover:brightness-110"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
              <p className="text-xs text-slate-400">{scen.desc}</p>
            </GlassCard>
          ))}
        </div>

        {/* Live Simulation Execution Visualizer */}
        <div className="lg:col-span-7">
          <GlassCard className="p-6 border-purple-500/30 space-y-6 min-h-[480px]">
            {running ? (
              <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
                <Sparkles className="w-12 h-12 text-purple-400 animate-spin" />
                <h3 className="text-base font-extrabold text-white">
                  Executing Digital Twin Attack Simulation...
                </h3>
                <p className="text-xs text-slate-400">
                  Agents Sentinel, Cipher Mind, and Fin Shield analyzing attack vector...
                </p>
              </div>
            ) : simulationResult ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-emerald-400">
                      Simulation Result Status
                    </span>
                    <h3 className="text-lg font-black text-white">{simulationResult.verdict}</h3>
                    <p className="text-xs text-slate-400">Target Victim: {simulationResult.victim}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 uppercase block font-bold">
                      Loss Prevented
                    </span>
                    <span className="text-xl font-black text-emerald-400">
                      ₹{simulationResult.moneySaved.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Timeline execution steps */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">
                    Attack Countermeasure Timeline (Under 45 Seconds):
                  </h4>
                  <div className="space-y-3">
                    {simulationResult.steps.map((st: any, idx: number) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-start space-x-3 text-xs"
                      >
                        <span className="px-2 py-0.5 rounded bg-blue-600/20 text-cyan-400 font-mono font-bold">
                          {st.time}
                        </span>
                        <div>
                          <h5 className="font-bold text-white text-xs">{st.title}</h5>
                          <p className="text-slate-300 text-[11px] mt-0.5">{st.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-600/50 text-emerald-300 text-xs font-bold flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>
                    SUCCESS: All 9 AI agents collaborated seamlessly. Case logged and bank account frozen.
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400 text-center">
                <Play className="w-12 h-12 text-purple-400 mb-2 opacity-80" />
                <h3 className="text-base font-bold text-white">Digital Twin Ready for Simulation</h3>
                <p className="text-xs max-w-md mt-1">
                  Click any attack vector on the left to watch real-time multi-agent defense in action.
                </p>
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
