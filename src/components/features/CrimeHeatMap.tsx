import React, { useState } from 'react';
import {
  MapPin,
  Flame,
  Filter,
  Shield,
  TrendingUp,
  AlertTriangle,
  BarChart2,
  Compass
} from 'lucide-react';
import { mockCrimeStats } from '../../data/mockData';
import { CrimeStat } from '../../types';
import { GlassCard } from '../common/GlassCard';

export const CrimeHeatMap: React.FC = () => {
  const [stats, setStats] = useState<CrimeStat[]>(mockCrimeStats);
  const [selectedState, setSelectedState] = useState<CrimeStat>(mockCrimeStats[0]);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'digital_arrest' | 'counterfeit'>('all');

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-900/50 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold tracking-wide text-white">
              NATIONAL GEO-AI CRIME HEATMAP & HOTSPOT DETECTOR
            </h2>
          </div>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl">
            Real-time crime density, counterfeit currency corridors (Mewat, Jamtara, Indo-Nepal border), and Digital Arrest scam hotspot tracking across all States & Union Territories.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          {[
            { id: 'all', label: 'All Cyber Crimes' },
            { id: 'digital_arrest', label: 'Digital Arrest' },
            { id: 'counterfeit', label: 'Counterfeit Currency' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id as any)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                categoryFilter === cat.id
                  ? 'bg-blue-600 text-white font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Map Visualization Grid */}
        <div className="lg:col-span-7">
          <GlassCard className="p-4 relative min-h-[500px] flex flex-col bg-slate-950/90">
            <div className="flex justify-between items-center text-xs text-slate-400 mb-3 pb-2 border-b border-slate-800">
              <span className="font-bold text-white flex items-center">
                <Compass className="w-4 h-4 text-cyan-400 mr-1.5" />
                India Cyber Crime Density Heatmap (Statewise)
              </span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">
                10 States Active Monitored
              </span>
            </div>

            {/* India Map Grid Simulation */}
            <div className="flex-1 bg-slate-900/80 rounded-xl border border-slate-800 p-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {stats.map((st) => {
                const isSelected = selectedState.code === st.code;
                return (
                  <div
                    key={st.code}
                    onClick={() => setSelectedState(st)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all duration-300 hover:border-cyan-400 ${
                      isSelected
                        ? 'bg-blue-600/30 border-cyan-400 shadow-lg shadow-blue-500/20'
                        : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-black text-white">{st.state}</span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          st.riskIndex > 90
                            ? 'bg-red-500/20 text-red-400'
                            : st.riskIndex > 80
                            ? 'bg-amber-500/20 text-amber-400'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}
                      >
                        {st.riskIndex} Risk
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 space-y-0.5 font-mono">
                      <p>Total Cases: <strong className="text-white">{st.cases}</strong></p>
                      <p>Digital Arrests: <strong className="text-cyan-300">{st.digitalArrestCount}</strong></p>
                      <p>Fake Currency: <strong className="text-emerald-400">{st.counterfeitCount}</strong></p>
                      <p>Saved: <strong className="text-emerald-300">₹{st.moneySavedLakhs}L</strong></p>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* State Detail Inspector Panel */}
        <div className="lg:col-span-5 space-y-4">
          <GlassCard className="p-6 border-cyan-500/30 space-y-5">
            <div className="flex justify-between items-start border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500">
                  State Intelligence Breakdown
                </span>
                <h3 className="text-xl font-black text-white mt-0.5">{selectedState.state}</h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-red-500/20 text-red-400 border border-red-500/40">
                RISK INDEX: {selectedState.riskIndex}/100
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Total Complaints</span>
                <span className="text-lg font-black text-white">{selectedState.cases}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Money Recovered</span>
                <span className="text-lg font-black text-emerald-400">₹{selectedState.moneySavedLakhs} Lakhs</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Digital Arrest Cases</span>
                <span className="text-lg font-black text-cyan-300">{selectedState.digitalArrestCount}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Counterfeit Scans</span>
                <span className="text-lg font-black text-amber-400">{selectedState.counterfeitCount}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
              <h4 className="text-xs font-bold uppercase text-cyan-400 flex items-center">
                <Shield className="w-4 h-4 mr-1.5" />
                State Patrol & Resource Optimization Advice
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Deploy additional police officers to high-risk caller corridors and increase public advisories regarding fake CBI video calls in {selectedState.state}.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
