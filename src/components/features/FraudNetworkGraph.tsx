import React, { useState } from 'react';
import {
  Network,
  Users,
  Phone,
  CreditCard,
  Smartphone,
  Globe,
  AlertTriangle,
  Info,
  Filter,
  ZoomIn,
  ZoomOut,
  RefreshCw
} from 'lucide-react';
import { mockNodes, mockEdges } from '../../data/mockData';
import { NetworkNode } from '../../types';
import { GlassCard } from '../common/GlassCard';

export const FraudNetworkGraph: React.FC = () => {
  const [nodes, setNodes] = useState(mockNodes);
  const [edges, setEdges] = useState(mockEdges);
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(mockNodes[1]);
  const [filterType, setFilterType] = useState<string>('all');

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'victim':
        return '👤';
      case 'fraudster':
        return '⚠️';
      case 'phone':
      case 'whatsapp':
        return '📞';
      case 'bank_account':
      case 'upi':
        return '💳';
      case 'device':
        return '📱';
      case 'ip':
        return '🌐';
      default:
        return '🔍';
    }
  };

  const getNodeColor = (type: string, risk: number) => {
    if (type === 'fraudster' || risk > 90) return 'border-red-500 bg-red-950/80 text-red-300';
    if (type === 'victim') return 'border-cyan-500 bg-cyan-950/80 text-cyan-300';
    if (risk > 70) return 'border-amber-500 bg-amber-950/80 text-amber-300';
    return 'border-blue-500 bg-slate-900 text-blue-300';
  };

  const filteredNodes = nodes.filter((n) => filterType === 'all' || n.type === filterType);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-900/50 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Network className="w-6 h-6 text-purple-400" />
            <h2 className="text-xl font-extrabold tracking-wide text-white">
              FRAUD NETWORK INTELLIGENCE & SYNDICATE GRAPH
            </h2>
          </div>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl">
            Autonomous AI clustering connects phone numbers, mule bank accounts, spoofed UPI handles, IP addresses, and victim reports into real-time crime syndicate maps.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          {['all', 'fraudster', 'phone', 'bank_account', 'upi', 'device'].map((f) => (
            <button
              key={f}
              onClick={() => setFilterType(f)}
              className={`px-2.5 py-1 rounded-lg capitalize transition-colors ${
                filterType === f
                  ? 'bg-purple-600 text-white font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {f.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Network Canvas Visualization */}
        <div className="lg:col-span-8">
          <GlassCard className="p-4 relative min-h-[520px] flex flex-col justify-between overflow-hidden bg-slate-950/90">
            <div className="flex justify-between items-center text-xs text-slate-400 mb-2 border-b border-slate-800 pb-2">
              <span className="font-bold text-white flex items-center">
                <Network className="w-4 h-4 text-purple-400 mr-1.5" />
                Live Cluster Topology (8 Nodes | 7 Edges)
              </span>
              <span className="text-[10px] text-cyan-400 font-mono">Auto-Clustered by Law Nexus Agent</span>
            </div>

            {/* Canvas Node Diagram Mock Grid */}
            <div className="relative w-full h-[430px] rounded-xl bg-slate-900/60 border border-slate-800 p-4 flex flex-col items-center justify-center overflow-auto">
              {/* Background grid dots */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, #06b6d4 1px, transparent 1px)',
                  backgroundSize: '24px 24px'
                }}
              ></div>

              {/* Node Cards Layout */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 z-10 w-full max-w-2xl">
                {filteredNodes.map((node) => (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all duration-300 hover:scale-105 shadow-xl ${getNodeColor(
                      node.type,
                      node.riskScore
                    )} ${selectedNode?.id === node.id ? 'ring-2 ring-cyan-400 scale-105' : ''}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xl">{getNodeIcon(node.type)}</span>
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950/80">
                        {node.riskScore}% Risk
                      </span>
                    </div>
                    <h4 className="text-xs font-extrabold truncate">{node.label}</h4>
                    <p className="text-[10px] opacity-80 mt-1 uppercase tracking-wider font-semibold">
                      {node.type.replace('_', ' ')}
                    </p>
                  </div>
                ))}
              </div>

              {/* Relationship Lines Legend */}
              <div className="absolute bottom-3 left-3 bg-slate-950/90 border border-slate-800 p-2.5 rounded-xl text-[10px] text-slate-400 space-y-1">
                <p className="font-bold text-white">Discovered Relationships:</p>
                <div className="flex items-center space-x-3">
                  <span className="text-red-400">🔴 Coercive Call</span>
                  <span className="text-amber-400">🟡 UPI Money Route</span>
                  <span className="text-cyan-400">🔵 Device IMEI Link</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Node Inspector Panel */}
        <div className="lg:col-span-4 space-y-4">
          {selectedNode ? (
            <GlassCard className="p-5 border-purple-500/30 space-y-4">
              <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-cyan-400">
                    Selected Entity Profile
                  </span>
                  <h3 className="text-base font-extrabold text-white flex items-center mt-0.5">
                    <span className="mr-2 text-lg">{getNodeIcon(selectedNode.type)}</span>
                    {selectedNode.label}
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-black bg-red-500/20 text-red-400 border border-red-500/40">
                  {selectedNode.riskScore}% RISK
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-500 block">Entity Classification:</span>
                  <span className="text-white font-bold uppercase">{selectedNode.type}</span>
                </div>

                <div>
                  <span className="text-slate-500 block">AI Investigation Details:</span>
                  <p className="text-slate-200 bg-slate-900 p-2.5 rounded-lg border border-slate-800 mt-1">
                    {selectedNode.details}
                  </p>
                </div>

                <div>
                  <span className="text-slate-500 block mb-1">Direct Network Connections:</span>
                  <div className="space-y-1.5">
                    {edges
                      .filter((e) => e.source === selectedNode.id || e.target === selectedNode.id)
                      .map((e) => {
                        const otherId = e.source === selectedNode.id ? e.target : e.source;
                        const otherNode = nodes.find((n) => n.id === otherId);
                        return (
                          <div
                            key={e.id}
                            className="p-2 rounded bg-slate-900 border border-slate-800 flex justify-between items-center text-[11px]"
                          >
                            <span className="text-cyan-300 font-medium">
                              {otherNode?.label || otherId}
                            </span>
                            <span className="text-slate-400 font-mono text-[10px]">{e.relation}</span>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>

              <button className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs rounded-xl transition-all shadow-lg shadow-red-600/30">
                FLAG ENTITY ACROSS ALL BANKS & TELECOMS
              </button>
            </GlassCard>
          ) : (
            <GlassCard className="p-8 text-center text-slate-400">
              <Info className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-xs">Click any network node on the left to inspect intelligence details.</p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};
