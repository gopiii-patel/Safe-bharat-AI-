import {
  User,
  Complaint,
  BankAlert,
  NetworkNode,
  NetworkEdge,
  CrimeStat,
  AIAgent
} from '../types';

export const mockUser: User = {
  id: 'usr-001',
  name: 'Inspector Vikram Sharma',
  email: 'vikram.sharma@ncrb.gov.in',
  role: 'police',
  agencyOrBank: 'Delhi Cyber Crime Cell - North',
  badgeNumber: 'DL-CYBER-8842',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  safetyScore: 98,
  verifiedCitizen: true
};

export const mockAgents: AIAgent[] = [
  {
    id: 'agent-1',
    name: 'Sentinel Alpha',
    role: 'Citizen Protection Agent',
    status: 'active',
    avatar: '🛡️',
    color: 'from-blue-500 to-cyan-500',
    activeTasks: 1420,
    accuracy: 99.4,
    description: 'Evaluates messages, links, audio clips, and calls in 12 Indian languages for citizen safety.'
  },
  {
    id: 'agent-2',
    name: 'Cipher Mind',
    role: 'Scam Investigation Agent',
    status: 'analyzing',
    avatar: '🔍',
    color: 'from-purple-500 to-indigo-500',
    activeTasks: 890,
    accuracy: 98.9,
    description: 'Deconstructs Digital Arrest scripts, CBI/ED fake logos, voice impersonation & psychological pressure tactics.'
  },
  {
    id: 'agent-3',
    name: 'Optic Check',
    role: 'Counterfeit Analysis Agent',
    status: 'active',
    avatar: '💵',
    color: 'from-emerald-500 to-teal-500',
    activeTasks: 620,
    accuracy: 99.1,
    description: 'Scans high-resolution currency notes for security thread, micro-printing, UV response, and serial anomalies.'
  },
  {
    id: 'agent-4',
    name: 'Law Nexus',
    role: 'Police Intelligence Agent',
    status: 'active',
    avatar: '👮',
    color: 'from-amber-500 to-orange-500',
    activeTasks: 2150,
    accuracy: 97.8,
    description: 'Automates FIR drafting, maps suspect hotspots, tracks repeat offenses, and compiles court-ready evidence.'
  },
  {
    id: 'agent-5',
    name: 'Fin Shield',
    role: 'Bank Risk Agent',
    status: 'active',
    avatar: '🏦',
    color: 'from-red-500 to-rose-500',
    activeTasks: 3410,
    accuracy: 99.6,
    description: 'Detects money mule accounts, rapid mule pass-through transfers, and issues automated emergency UPI freezes.'
  },
  {
    id: 'agent-6',
    name: 'Net Tracer',
    role: 'Telecom Fraud Agent',
    status: 'active',
    avatar: '📡',
    color: 'from-indigo-500 to-blue-600',
    activeTasks: 1890,
    accuracy: 98.5,
    description: 'Detects spoofed caller IDs, SIM-swap rings, and coordinates national IMEI blacklisting.'
  },
  {
    id: 'agent-7',
    name: 'Vault Proof',
    role: 'Evidence Verification Agent',
    status: 'idle',
    avatar: '🔐',
    color: 'from-slate-600 to-slate-800',
    activeTasks: 410,
    accuracy: 100.0,
    description: 'Generates SHA-256 cryptographic hashes and tamper-proof digital evidence chains for judicial submission.'
  },
  {
    id: 'agent-8',
    name: 'Oracle Predict',
    role: 'Threat Prediction Agent',
    status: 'active',
    avatar: '🔮',
    color: 'from-violet-500 to-purple-600',
    activeTasks: 1100,
    accuracy: 96.7,
    description: 'Forecasts emerging scam trends, high-risk targeted demographics, and regional cyber crime spikes.'
  },
  {
    id: 'agent-9',
    name: 'Docu Gen',
    role: 'Report Generation Agent',
    status: 'idle',
    avatar: '📑',
    color: 'from-sky-500 to-blue-500',
    activeTasks: 320,
    accuracy: 99.9,
    description: 'Formats multi-agency reports into standardized MHA/NCRB compliant FIR and evidence packages.'
  }
];

export const mockComplaints: Complaint[] = [
  {
    id: 'CMP-2026-8891',
    complaintNumber: 'DL/CYB/2026/08891',
    citizenName: 'Ramesh Sundaram',
    citizenPhone: '+91 98765 43210',
    type: 'Digital Arrest',
    status: 'Under Investigation',
    amountInvolved: 450000,
    location: {
      state: 'Delhi',
      district: 'South Delhi',
      lat: 28.5355,
      lng: 77.2410
    },
    evidenceFiles: ['fake_cbi_notice.pdf', 'call_recording_01.mp3'],
    evidenceHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    aiRiskScore: 96,
    assignedPoliceStation: 'Vasant Kunj Cyber Cell',
    createdAt: '2026-07-22T08:15:00Z',
    timeline: [
      {
        time: '08:15 AM',
        title: 'SOS Emergency Triggered',
        description: 'Citizen reported live WhatsApp video call posing as Telecom Authority & CBI officer.',
        actor: 'Citizen App'
      },
      {
        time: '08:16 AM',
        title: 'AI Threat Score: 96/100 (CRITICAL)',
        description: 'Cipher Mind detected spoofed CBI police badge background and coercion keywords.',
        actor: 'Scam Investigation Agent'
      },
      {
        time: '08:17 AM',
        title: 'Bank Account Flagged',
        description: 'Fin Shield agent alerted State Bank of India to freeze mule account 30291XXXX88.',
        actor: 'Bank Risk Agent'
      },
      {
        time: '08:20 AM',
        title: 'FIR Draft Generated',
        description: 'Automatic legal format compiled under IPC 420, 419 & IT Act Section 66D.',
        actor: 'Police Intelligence Agent'
      }
    ]
  },
  {
    id: 'CMP-2026-8892',
    complaintNumber: 'MH/CYB/2026/04112',
    citizenName: 'Priya Mehta',
    citizenPhone: '+91 91234 56789',
    type: 'Counterfeit Currency',
    status: 'Pending',
    amountInvolved: 50000,
    location: {
      state: 'Maharashtra',
      district: 'Mumbai City',
      lat: 19.0760,
      lng: 72.8777
    },
    evidenceFiles: ['front_note_500.jpg', 'back_note_500.jpg'],
    evidenceHash: '8f4e21b92a3c712891d1e43c52a0a1928374921abcf837210293129837a28190',
    aiRiskScore: 92,
    assignedPoliceStation: 'Bandra Cyber Unit',
    createdAt: '2026-07-22T07:40:00Z',
    timeline: [
      {
        time: '07:40 AM',
        title: 'Note Scanned in Shop',
        description: 'Optic Check agent flagged missing raised Mahatma Gandhi portrait and fake security thread.',
        actor: 'Counterfeit Agent'
      },
      {
        time: '07:45 AM',
        title: 'Serial Number Matched Syndicate Batch',
        description: 'Serial "7AB 992812" matched 14 prior fake notes reported across Gujarat and Maharashtra.',
        actor: 'Crime Intelligence'
      }
    ]
  },
  {
    id: 'CMP-2026-8893',
    complaintNumber: 'KA/CYB/2026/09120',
    citizenName: 'Anil Kulkarni',
    citizenPhone: '+91 88990 11223',
    type: 'UPI Fraud',
    status: 'Blocked Account',
    amountInvolved: 125000,
    location: {
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      lat: 12.9716,
      lng: 77.5946
    },
    evidenceFiles: ['upi_collect_request.png'],
    evidenceHash: 'a12b34c56d78e90f123456789abcdef0123456789abcdef0123456789abcdef0',
    aiRiskScore: 88,
    assignedPoliceStation: 'Koramangala Police Station',
    createdAt: '2026-07-21T18:30:00Z',
    timeline: [
      {
        time: 'Yesterday 06:30 PM',
        title: 'Fake OLX Buyer QR Code',
        description: 'User scanned collect request disguised as payment credit.',
        actor: 'Citizen Shield'
      },
      {
        time: 'Yesterday 06:32 PM',
        title: 'HDFC Bank Auto Freeze',
        description: 'Fin Shield Agent froze recipient UPI handle `refund-pay@icici`.',
        actor: 'Bank Agent'
      }
    ]
  },
  {
    id: 'CMP-2026-8894',
    complaintNumber: 'UP/CYB/2026/03341',
    citizenName: 'Sunita Sharma',
    citizenPhone: '+91 70112 33445',
    type: 'WhatsApp Scam',
    status: 'FIR Drafted',
    amountInvolved: 280000,
    location: {
      state: 'Uttar Pradesh',
      district: 'Noida',
      lat: 28.5355,
      lng: 77.3910
    },
    evidenceFiles: ['whatsapp_chat_log.txt'],
    evidenceHash: 'c7890123456789abcdef0123456789abcdef0123456789abcdef0123456789a',
    aiRiskScore: 94,
    assignedPoliceStation: 'Noida Cyber Cell Sector 108',
    createdAt: '2026-07-21T14:10:00Z',
    timeline: [
      {
        time: 'Yesterday 02:10 PM',
        title: 'Fake Stock Market Advisory Group',
        description: 'Promises of 800% returns via fake trading app APK.',
        actor: 'Citizen Shield'
      }
    ]
  }
];

export const mockBankAlerts: BankAlert[] = [
  {
    id: 'ALT-1092',
    transactionId: 'TXN9928172901',
    accountNumber: '30291827391',
    upiId: 'cbi-verify-officer@ybl',
    bankName: 'State Bank of India',
    amount: 450000,
    riskScore: 98,
    flagType: 'Money Mule',
    status: 'Account Frozen',
    timestamp: '2026-07-22T08:17:00Z',
    location: 'Mewat / Jamtara Corridor'
  },
  {
    id: 'ALT-1093',
    transactionId: 'TXN8819201928',
    accountNumber: '50100928172',
    upiId: 'refund-kyc-trai@paytm',
    bankName: 'HDFC Bank',
    amount: 180000,
    riskScore: 91,
    flagType: 'Suspicious Rapid Transfers',
    status: 'Active Alert',
    timestamp: '2026-07-22T08:05:00Z',
    location: 'Noida Sector 62'
  },
  {
    id: 'ALT-1094',
    transactionId: 'TXN7726192812',
    accountNumber: '91029381726',
    upiId: 'customs-duty-release@sbi',
    bankName: 'ICICI Bank',
    amount: 320000,
    riskScore: 95,
    flagType: 'Unusual IP Location',
    status: 'Account Frozen',
    timestamp: '2026-07-22T06:50:00Z',
    location: 'Phagwara / Chandigarh'
  },
  {
    id: 'ALT-1095',
    transactionId: 'TXN6629182731',
    accountNumber: '10293847561',
    upiId: 'electricity-bill-pay@okaxis',
    bankName: 'Axis Bank',
    amount: 75000,
    riskScore: 86,
    flagType: 'High-Frequency UPI',
    status: 'Under Review',
    timestamp: '2026-07-21T21:15:00Z',
    location: 'Kolkata'
  }
];

export const mockCrimeStats: CrimeStat[] = [
  { state: 'Delhi NCR', code: 'DL', cases: 4210, counterfeitCount: 320, digitalArrestCount: 1840, moneySavedLakhs: 840, riskIndex: 92, lat: 28.6139, lng: 77.2090 },
  { state: 'Maharashtra', code: 'MH', cases: 5890, counterfeitCount: 680, digitalArrestCount: 2100, moneySavedLakhs: 1420, riskIndex: 88, lat: 19.7515, lng: 75.7139 },
  { state: 'Karnataka', code: 'KA', cases: 3940, counterfeitCount: 240, digitalArrestCount: 1650, moneySavedLakhs: 980, riskIndex: 82, lat: 15.3173, lng: 75.7139 },
  { state: 'Uttar Pradesh', code: 'UP', cases: 6720, counterfeitCount: 910, digitalArrestCount: 2450, moneySavedLakhs: 1650, riskIndex: 95, lat: 26.8467, lng: 80.9462 },
  { state: 'Jharkhand', code: 'JH', cases: 3100, counterfeitCount: 180, digitalArrestCount: 1920, moneySavedLakhs: 620, riskIndex: 96, lat: 23.6102, lng: 85.2799 },
  { state: 'Haryana', code: 'HR', cases: 2890, counterfeitCount: 310, digitalArrestCount: 1410, moneySavedLakhs: 540, riskIndex: 89, lat: 29.0588, lng: 76.0856 },
  { state: 'Telangana', code: 'TG', cases: 2450, counterfeitCount: 190, digitalArrestCount: 980, moneySavedLakhs: 480, riskIndex: 78, lat: 18.1124, lng: 79.0193 },
  { state: 'West Bengal', code: 'WB', cases: 3680, counterfeitCount: 840, digitalArrestCount: 1120, moneySavedLakhs: 790, riskIndex: 87, lat: 22.9868, lng: 87.8550 },
  { state: 'Gujarat', code: 'GJ', cases: 2980, counterfeitCount: 420, digitalArrestCount: 890, moneySavedLakhs: 610, riskIndex: 75, lat: 22.2587, lng: 71.1924 },
  { state: 'Punjab', code: 'PB', cases: 2150, counterfeitCount: 290, digitalArrestCount: 780, moneySavedLakhs: 430, riskIndex: 81, lat: 31.1471, lng: 75.3412 }
];

export const mockNodes: NetworkNode[] = [
  { id: 'node-v1', label: 'Ramesh Sundaram (Victim)', type: 'victim', riskScore: 10, details: 'Target of Digital Arrest call' },
  { id: 'node-f1', label: 'Jamtara Cyber Syndicate #4', type: 'fraudster', riskScore: 99, details: 'Operating fake CBI calling center' },
  { id: 'node-p1', label: '+91 98112 00192', type: 'phone', riskScore: 98, details: 'Spoofed number impersonating CBI HQ' },
  { id: 'node-p2', label: '+91 88201 99281', type: 'whatsapp', riskScore: 96, details: 'WhatsApp account sending fake arrest warrant' },
  { id: 'node-b1', label: 'SBI Acct 30291827391', type: 'bank_account', riskScore: 95, details: 'Mule account registered in Mewat' },
  { id: 'node-u1', label: 'cbi-verify-officer@ybl', type: 'upi', riskScore: 97, details: 'Fake official UPI ID' },
  { id: 'node-d1', label: 'IMEI 869281092819201', type: 'device', riskScore: 92, details: 'Mobile phone used for 140+ scam calls' },
  { id: 'node-ip1', label: '103.211.89.42', type: 'ip', riskScore: 88, details: 'VPN Exit node traced to Cambodia call hub' }
];

export const mockEdges: NetworkEdge[] = [
  { id: 'e1', source: 'node-f1', target: 'node-p1', relation: 'Controls Number', timestamp: '2026-07-22' },
  { id: 'e2', source: 'node-p1', target: 'node-v1', relation: 'Digital Arrest Call', timestamp: '2026-07-22 08:15' },
  { id: 'e3', source: 'node-p2', target: 'node-v1', relation: 'Sent Fake Warrant PDF', timestamp: '2026-07-22 08:16' },
  { id: 'e4', source: 'node-v1', target: 'node-u1', relation: 'Demanded ₹4.5 Lakh', amount: 450000, timestamp: '2026-07-22 08:17' },
  { id: 'e5', source: 'node-u1', target: 'node-b1', relation: 'Auto-Routed Funds', amount: 450000, timestamp: '2026-07-22 08:17' },
  { id: 'e6', source: 'node-f1', target: 'node-d1', relation: 'Device Hash Match', timestamp: '2026-07-20' },
  { id: 'e7', source: 'node-d1', target: 'node-ip1', relation: 'IP Connection', timestamp: '2026-07-22' }
];
