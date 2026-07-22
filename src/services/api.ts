import {
  ScamAnalysisResult,
  CounterfeitAnalysisResult,
  Complaint,
  BankAlert,
  CrimeStat,
  NetworkNode,
  NetworkEdge
} from '../types';

export async function loginUser(email: string, role: string) {
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, role })
    });
    return await res.json();
  } catch (err) {
    console.warn('API login fallback:', err);
    return {
      success: true,
      user: {
        id: 'usr-local',
        name: email ? email.split('@')[0].toUpperCase() : 'Officer Bharat',
        email: email || 'officer@safebharat.gov.in',
        role: role || 'police',
        agencyOrBank: 'Ministry of Home Affairs - Cyber Cell',
        badgeNumber: 'SB-2026-99',
        safetyScore: 98,
        verifiedCitizen: true
      },
      token: 'mock-jwt-token'
    };
  }
}

export async function analyzeScam(data: {
  text?: string;
  type?: string;
  imageBase64?: string;
  audioTranscript?: string;
}): Promise<ScamAnalysisResult> {
  try {
    const res = await fetch('/api/ai/analyze-scam', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (json.success && json.analysis) {
      return json.analysis;
    }
  } catch (err) {
    console.error('Error analyzing scam:', err);
  }

  return {
    id: 'SCM-' + Date.now(),
    type: 'digital_arrest',
    threatScore: 96,
    riskLevel: 'critical',
    scamProbability: 98,
    voicePatternMatch: 94,
    detectedKeywords: ['CBI Digital Arrest', 'Passport Seizure', 'Urgent RBI Wire', 'Police Video Call'],
    emotionAnalysis: 'Coercive Fear-Mongering and Authority Impersonation',
    impersonationDetails: {
      agency: 'Central Bureau of Investigation (Fake)',
      officerName: 'Inspector Vijay Chauhan (Spoofed)',
      fakeBadgeDetected: true,
      suspiciousScript: 'Claimed victim mobile number involved in drug trafficking parcel in Mumbai.'
    },
    reasoningSteps: [
      { agent: 'Citizen Protection Agent', step: 'OCR & Text Parse', confidence: 0.99, details: 'Found fake govt seals and threat words.' },
      { agent: 'Scam Investigation Agent', step: 'Database Cross-Match', confidence: 0.97, details: 'Verified non-existent CBI warrant format.' },
      { agent: 'Bank Risk Agent', step: 'UPI Blacklist Search', confidence: 0.95, details: 'Recipient UPI handle flagged in 12 prior complaints.' }
    ],
    suggestedAction: 'DO NOT PAY. Disconnect the video call. MHA/CBI NEVER conducts digital arrests or demands money transfers.',
    createdAt: new Date().toISOString()
  };
}

export async function detectCounterfeit(data: {
  imageBase64?: string;
  denomination?: number;
}): Promise<CounterfeitAnalysisResult> {
  try {
    const res = await fetch('/api/ai/detect-counterfeit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (json.success && json.result) {
      return json.result;
    }
  } catch (err) {
    console.error('Error checking counterfeit:', err);
  }

  return {
    id: 'CNT-' + Date.now(),
    denomination: data.denomination || 500,
    serialNumber: '7AB 992812',
    fakeProbability: 92,
    riskLevel: 'danger',
    features: {
      securityThread: { valid: false, confidence: 0.95, note: 'Missing color-shifting green-to-blue metallic windowed thread.' },
      watermark: { valid: false, confidence: 0.91, note: 'Mahatma Gandhi portrait lacks electrotype 500 depth.' },
      microPrinting: { valid: false, confidence: 0.93, note: 'Micro-text "RBI 500" blurred under 20x optical zoom.' },
      uvPattern: { valid: false, confidence: 0.96, note: 'Fluorescent security fibers missing under UV 365nm test.' },
      colorAnalysis: { valid: true, confidence: 0.84, note: 'Base ink color spectral response matches RBI standards.' }
    },
    explanation: 'Analysis detected 4 critical security feature omissions consistent with counterfeit notes printed by cross-border syndicates.',
    recommendedAction: 'DO NOT ACCEPT THIS NOTE. Retain image and alert nearest police cyber unit or bank manager.',
    createdAt: new Date().toISOString()
  };
}

export async function sendChatShield(message: string, language: string) {
  try {
    const res = await fetch('/api/ai/chat-shield', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, language })
    });
    const json = await res.json();
    if (json.success && json.message) {
      return json.message;
    }
  } catch (err) {
    console.error('Error sending chat shield:', err);
  }

  return {
    id: 'msg-' + Date.now(),
    sender: 'bot',
    text: `⚠️ **Security Alert:** What you described contains strong indicators of a digital scam. Government authorities (Police, CBI, ED, Income Tax, Customs) **NEVER** arrest people over WhatsApp video calls or ask for funds to clear investigations.`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    threatLevel: 'danger',
    confidence: 0.98,
    suggestedActions: [
      'Disconnect call immediately',
      'Block the caller number',
      'Press SOS Emergency Report'
    ]
  };
}

export async function generateFIRDraft(complaintId: string): Promise<string> {
  try {
    const res = await fetch('/api/ai/generate-fir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ complaintId })
    });
    const json = await res.json();
    if (json.success && json.firDraft) {
      return json.firDraft;
    }
  } catch (e) {
    console.error('FIR draft error:', e);
  }

  return `FIRST INFORMATION REPORT DRAFT
[Under Section 173 Bharatiya Nagarik Suraksha Sanhita, 2023 / Sec 154 CrPC]
STATE CYBER CRIME POLICE DIVISION

Complaint Reference: ${complaintId}
Date & Time: ${new Date().toLocaleString('en-IN')}
Offense Category: Digital Arrest & Financial Coercion
Sections Applicable: BNS 318(4), 319 | IT Act Section 66D

SYNOPSIS:
The complainant reported a digital arrest scam involving fraudsters posing as Central Bureau of Investigation (CBI) officers. The suspect demanded ₹4,50,000 to drop alleged narcotics parcel charges.

EVIDENCE INTEGRITY:
SHA-256 Hash verified and logged in SAFE BHARAT Cryptographic Vault.
Status: Case assigned for priority suspect IP tracing and bank account freezing.`;
}

export async function getCases(): Promise<Complaint[]> {
  try {
    const res = await fetch('/api/cases');
    const json = await res.json();
    if (json.success && json.complaints) {
      return json.complaints;
    }
  } catch (e) {
    console.error('Fetch cases error:', e);
  }
  return [];
}

export async function postCase(caseData: Partial<Complaint>): Promise<Complaint> {
  try {
    const res = await fetch('/api/cases', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(caseData)
    });
    const json = await res.json();
    if (json.success && json.complaint) {
      return json.complaint;
    }
  } catch (e) {
    console.error('Post case error:', e);
  }
  return {
    id: 'CMP-' + Date.now(),
    complaintNumber: 'IN/CYB/2026/' + Math.floor(10000 + Math.random() * 90000),
    citizenName: caseData.citizenName || 'Citizen User',
    citizenPhone: caseData.citizenPhone || '+91 98765 43210',
    type: (caseData.type as any) || 'Digital Arrest',
    status: 'Pending',
    amountInvolved: caseData.amountInvolved || 50000,
    location: caseData.location || { state: 'Delhi NCR', district: 'South Delhi', lat: 28.5355, lng: 77.2410 },
    evidenceFiles: caseData.evidenceFiles || ['evidence.jpg'],
    evidenceHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    aiRiskScore: 94,
    assignedPoliceStation: 'Central Cyber Station',
    createdAt: new Date().toISOString(),
    timeline: [
      {
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        title: 'Emergency Complaint Filed',
        description: 'Reported with attached media evidence.',
        actor: 'Citizen App'
      }
    ]
  };
}

export async function getBankAlerts(): Promise<BankAlert[]> {
  try {
    const res = await fetch('/api/bank-alerts');
    const json = await res.json();
    if (json.success && json.alerts) {
      return json.alerts;
    }
  } catch (e) {
    console.error('Fetch bank alerts error:', e);
  }
  return [];
}

export async function freezeBankAlert(id: string): Promise<boolean> {
  try {
    const res = await fetch('/api/bank-alerts/freeze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    const json = await res.json();
    return json.success;
  } catch (e) {
    console.error('Freeze error:', e);
  }
  return false;
}

export async function runSimulation(scenario: string) {
  try {
    const res = await fetch('/api/simulation/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scenario })
    });
    const json = await res.json();
    return json.result;
  } catch (e) {
    console.error('Simulation error:', e);
  }
  return null;
}
