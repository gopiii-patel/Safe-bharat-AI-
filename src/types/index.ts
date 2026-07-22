export type UserRole = 'citizen' | 'police' | 'bank' | 'government' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  agencyOrBank?: string;
  badgeNumber?: string;
  avatarUrl?: string;
  safetyScore?: number;
  verifiedCitizen?: boolean;
}

export type ThreatLevel = 'safe' | 'suspicious' | 'danger' | 'critical';

export interface ScamAnalysisResult {
  id: string;
  type: 'digital_arrest' | 'phishing_msg' | 'call_recording' | 'qr_scam' | 'fake_app' | 'deepfake';
  threatScore: number; // 0 to 100
  riskLevel: ThreatLevel;
  scamProbability: number;
  voicePatternMatch?: number;
  detectedKeywords: string[];
  emotionAnalysis: string;
  impersonationDetails: {
    agency: string;
    officerName?: string;
    fakeBadgeDetected: boolean;
    suspiciousScript: string;
  };
  reasoningSteps: {
    agent: string;
    step: string;
    confidence: number;
    details: string;
  }[];
  suggestedAction: string;
  createdAt: string;
}

export interface CounterfeitAnalysisResult {
  id: string;
  denomination: number;
  serialNumber: string;
  fakeProbability: number; // 0 to 100
  riskLevel: ThreatLevel;
  features: {
    securityThread: { valid: boolean; confidence: number; note: string };
    watermark: { valid: boolean; confidence: number; note: string };
    microPrinting: { valid: boolean; confidence: number; note: string };
    uvPattern: { valid: boolean; confidence: number; note: string };
    colorAnalysis: { valid: boolean; confidence: number; note: string };
  };
  explanation: string;
  recommendedAction: string;
  createdAt: string;
}

export interface Complaint {
  id: string;
  complaintNumber: string;
  citizenName: string;
  citizenPhone: string;
  type: 'Digital Arrest' | 'Counterfeit Currency' | 'UPI Fraud' | 'WhatsApp Scam' | 'Spoofed Call';
  status: 'Pending' | 'Under Investigation' | 'Blocked Account' | 'FIR Drafted' | 'Resolved';
  amountInvolved: number;
  location: {
    state: string;
    district: string;
    lat: number;
    lng: number;
  };
  evidenceFiles: string[];
  evidenceHash: string; // SHA256
  aiRiskScore: number;
  assignedPoliceStation: string;
  createdAt: string;
  timeline: {
    time: string;
    title: string;
    description: string;
    actor: string;
  }[];
}

export interface BankAlert {
  id: string;
  transactionId: string;
  accountNumber: string;
  upiId: string;
  bankName: string;
  amount: number;
  riskScore: number;
  flagType: 'Money Mule' | 'Suspicious Rapid Transfers' | 'Unusual IP Location' | 'High-Frequency UPI';
  status: 'Active Alert' | 'Account Frozen' | 'Cleared' | 'Under Review';
  timestamp: string;
  location: string;
}

export interface NetworkNode {
  id: string;
  label: string;
  type: 'victim' | 'fraudster' | 'phone' | 'bank_account' | 'upi' | 'device' | 'ip' | 'whatsapp';
  riskScore: number;
  details: string;
}

export interface NetworkEdge {
  id: string;
  source: string;
  target: string;
  relation: string;
  amount?: number;
  timestamp: string;
}

export interface CrimeStat {
  state: string;
  code: string;
  cases: number;
  counterfeitCount: number;
  digitalArrestCount: number;
  moneySavedLakhs: number;
  riskIndex: number;
  lat: number;
  lng: number;
}

export interface AIAgent {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'analyzing' | 'idle' | 'alert';
  avatar: string;
  color: string;
  activeTasks: number;
  accuracy: number;
  description: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'agent';
  text: string;
  timestamp: string;
  language?: string;
  threatLevel?: ThreatLevel;
  confidence?: number;
  suggestedActions?: string[];
}
