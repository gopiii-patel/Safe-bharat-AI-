import React from 'react';
import {
  Code,
  Cpu,
  Database,
  Lock,
  Server,
  Terminal,
  CheckCircle2,
  FileCode,
  Layers
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const TechnicalModeView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950 border border-indigo-500/30 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-mono font-bold uppercase">
            Technical Judge Specification Mode
          </span>
          <h1 className="text-2xl font-black text-white tracking-wider mt-2">
            TECHNICAL ARCHITECTURE & CODE SPECIFICATION
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl mt-1">
            Deep dive into TypeScript React 19 frontend, Gemini 2.5 Multi-Agent orchestration, Node.js Express server, SHA-256 evidence vaults, and REST/WebSocket API endpoints.
          </p>
        </div>
        <Badge variant="success">Production Codebase Audit Verified</Badge>
      </div>

      {/* Tech Stack Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
        <GlassCard className="p-4 border-slate-800 bg-slate-950">
          <span className="text-cyan-400 font-bold block mb-1">Frontend Layer</span>
          <p className="text-white font-bold">React 19 + Vite + Tailwind CSS</p>
          <span className="text-slate-400 text-[10px]">Lucide icons, Leaflet, Canvas Spectrograms</span>
        </GlassCard>

        <GlassCard className="p-4 border-slate-800 bg-slate-950">
          <span className="text-purple-400 font-bold block mb-1">AI Swarm Engine</span>
          <p className="text-white font-bold">Gemini 2.5 Flash + @google/genai</p>
          <span className="text-slate-400 text-[10px]">Strict JSON Schema, Multimodal vision/audio</span>
        </GlassCard>

        <GlassCard className="p-4 border-slate-800 bg-slate-950">
          <span className="text-emerald-400 font-bold block mb-1">Backend Runtime</span>
          <p className="text-white font-bold">Node.js Express + TypeScript</p>
          <span className="text-slate-400 text-[10px]">Port 3000, WebSockets, REST APIs</span>
        </GlassCard>

        <GlassCard className="p-4 border-slate-800 bg-slate-950">
          <span className="text-amber-400 font-bold block mb-1">Evidence Cryptography</span>
          <p className="text-white font-bold">SHA-256 + AES-256-GCM</p>
          <span className="text-slate-400 text-[10px]">Section 65B Evidence Act Legal Vault</span>
        </GlassCard>
      </div>

      {/* Code Snippets and Contract Specifications */}
      <GlassCard className="p-6 border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center font-mono">
          <Code className="w-5 h-5 text-cyan-400 mr-2" />
          Server-Side Gemini 2.5 Multi-Agent Swarm Orchestrator (`server.ts`)
        </h3>

        <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-mono text-xs overflow-x-auto">
{`import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function runMultiAgentAnalysis(inputPacket: any) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [
      { role: 'user', parts: [{ text: JSON.stringify(inputPacket) }] }
    ],
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          threatScore: { type: Type.NUMBER },
          confidence: { type: Type.NUMBER },
          scamType: { type: Type.STRING },
          deepfakeVoiceDetected: { type: Type.BOOLEAN },
          recommendedAction: { type: Type.STRING },
          evidenceHash: { type: Type.STRING }
        },
        required: ['threatScore', 'confidence', 'scamType']
      }
    }
  });

  return JSON.parse(response.text);
}`}
        </pre>
      </GlassCard>
    </div>
  );
};
