import React, { useState } from 'react';
import {
  Building2,
  Server,
  Radio,
  CheckCircle2,
  Shield,
  Activity,
  ArrowRight,
  RefreshCw,
  ExternalLink,
  Zap,
  Lock,
  FileCheck
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';

export const EnterpriseDeploymentCenter: React.FC = () => {
  const [activeIntegration, setActiveIntegration] = useState<string>('helpline_1930');

  const integrations = [
    {
      id: 'helpline_1930',
      name: '1930 National Cyber Helpline Portal',
      agency: 'Ministry of Home Affairs (MHA) / I4C',
      protocol: 'REST / HTTPS Webhooks',
      latency: '1.2s',
      status: 'Connected & Live',
      description: 'Zero-delay emergency bank account freeze and victim complaint logging hotline integration.',
      apiEndpoint: 'POST https://api.cybercrime.gov.in/v2/1930/emergency-freeze',
      samplePayload: `{
  "complaintId": "1930-DEL-2026-8819",
  "victimPhone": "+91 98102 33411",
  "targetBank": "State Bank of India",
  "targetAccount": "3092189812",
  "targetUPI": "cbi-verify@ybl",
  "holdAmountRupees": 850000,
  "freezeTriggerSource": "SAFE_BHARAT_AI_AGENT"
}`
    },
    {
      id: 'ncrp',
      name: 'National Cyber Crime Reporting Portal (NCRP)',
      agency: 'MHA Cyber Division',
      protocol: 'GraphQL API',
      latency: '2.1s',
      status: 'Connected & Live',
      description: 'Automatic bi-directional synchronization of citizen fraud dossiers, audio evidence, and evidence hashes.',
      apiEndpoint: 'POST https://ncrp.gov.in/api/v1/dossier/sync',
      samplePayload: `{
  "ncrpTicket": "NCRP-2026-99212",
  "crimeCategory": "Digital Arrest / Fake Law Enforcement",
  "evidenceHash": "sha256-e3b0c44298fc1c149afbf4c8996fb924",
  "firDraftEligible": true
}`
    },
    {
      id: 'ncrb',
      name: 'National Crime Records Bureau (NCRB / CCTNS)',
      agency: 'MHA NCRB Wing',
      protocol: 'gRPC / TLS 1.3',
      latency: '1.8s',
      status: 'Connected & Live',
      description: 'Direct dispatch of AI-generated legal FIR drafts into state police CCTNS station registers under BNS.',
      apiEndpoint: 'cctns.ncrb.gov.in:443/CCTNSFirService/DraftFIR',
      samplePayload: `{
  "bnsSections": ["318(4)", "319", "IT Act 66D"],
  "policeStationCode": "PS-VASANT-KUNJ-DELHI",
  "suspectVoIP": "+91 98112 00192"
}`
    },
    {
      id: 'cert_in',
      name: 'Indian Computer Emergency Response Team (CERT-In)',
      agency: 'MeitY (Ministry of Electronics & IT)',
      protocol: 'STIX / TAXII Threat Feed',
      latency: '0.8s',
      status: 'Connected & Live',
      description: 'Automated takedown requests for phishing APKs, malicious domain URLs, and fake RBI app mirrors.',
      apiEndpoint: 'POST https://cert-in.gov.in/api/v1/malicious-url/takedown',
      samplePayload: `{
  "domain": "fake-rbi-digital-rupee.apk",
  "ipAddress": "185.220.101.5",
  "threatClass": "Banking Trojan / Phishing"
}`
    },
    {
      id: 'rbi_banks',
      name: 'RBI Central Fraud Registry & Core Banking System (CBS)',
      agency: 'Reserve Bank of India & Indian Banks Association (IBA)',
      protocol: 'ISO 20022 Financial Webhooks',
      latency: '0.5s',
      status: 'Connected & Live',
      description: 'Instant debit lock and mule account tracking across 42 Indian public & private sector banks.',
      apiEndpoint: 'POST https://cfr.rbi.org.in/api/v3/mule/debit-hold',
      samplePayload: `{
  "ifscCode": "SBIN0001234",
  "accountNumber": "3092189812",
  "action": "IMMEDIATE_DEBIT_FREEZE"
}`
    },
    {
      id: 'telecom_tafcop',
      name: 'DoT TAFCOP & Telecom Operator Portal',
      agency: 'Department of Telecommunications (DoT)',
      protocol: 'HTTPS REST API',
      latency: '1.4s',
      status: 'Connected & Live',
      description: 'Immediate IMEI tracking and rogue SIM card suspension for VoIP spoofers across Jio, Airtel, and Vi.',
      apiEndpoint: 'POST https://tafcop.sancharsaathi.gov.in/api/sim/block',
      samplePayload: `{
  "msisdn": "+919811200192",
  "imei": "862194050192831",
  "reason": "DIGITAL_ARREST_DEEPFAKE_SCAM"
}`
    }
  ];

  const selectedSpec = integrations.find((i) => i.id === activeIntegration) || integrations[0];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-blue-500/30 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="px-2.5 py-1 rounded-lg bg-blue-500/20 text-blue-300 border border-blue-500/40 text-xs font-mono font-bold uppercase">
              Production Interoperability Hub
            </span>
            <h1 className="text-2xl font-black text-white tracking-wider mt-2">
              ENTERPRISE GOVERNMENT INTEGRATION CENTER
            </h1>
            <p className="text-xs text-slate-300 max-w-2xl mt-1">
              Seamless REST, gRPC, and ISO 20022 webhooks connecting SAFE BHARAT AI directly into MHA 1930, NCRP, NCRB CCTNS, CERT-In, RBI, Banks, and DoT Telecom Sanchar Saathi.
            </p>
          </div>
          <Badge variant="success">6 Active National Gateway APIs</Badge>
        </div>
      </div>

      {/* Integration Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {integrations.map((item) => (
          <GlassCard
            key={item.id}
            onClick={() => setActiveIntegration(item.id)}
            className={`p-4 cursor-pointer transition-all border ${
              activeIntegration === item.id
                ? 'border-cyan-400 bg-blue-950/40 shadow-lg shadow-cyan-500/10 scale-[1.01]'
                : 'border-slate-800 bg-slate-950 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="p-2 rounded-lg bg-slate-900 text-cyan-400 border border-slate-800">
                <Building2 className="w-5 h-5" />
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/30 flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1 animate-ping" />
                {item.latency}
              </span>
            </div>

            <h3 className="text-sm font-extrabold text-white">{item.name}</h3>
            <span className="text-[10px] text-cyan-400 font-mono block mt-0.5">{item.agency}</span>
            <p className="text-xs text-slate-400 mt-2 line-clamp-2">{item.description}</p>
          </GlassCard>
        ))}
      </div>

      {/* Active Gateway API & Spec Inspector */}
      <GlassCard className="p-6 border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-3 gap-2">
          <div>
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">
              Selected Gateway Specification
            </span>
            <h3 className="text-base font-black text-white">{selectedSpec.name}</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">Protocol: <strong className="text-emerald-400">{selectedSpec.protocol}</strong></span>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono text-slate-400">Endpoint URL:</div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-mono text-xs overflow-x-auto">
            {selectedSpec.apiEndpoint}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono text-slate-400">Production Webhook Payload Contract:</div>
          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs overflow-x-auto">
            {selectedSpec.samplePayload}
          </pre>
        </div>
      </GlassCard>
    </div>
  );
};
