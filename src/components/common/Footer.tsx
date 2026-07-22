import React from 'react';
import {
  ShieldCheck,
  PhoneCall,
  Lock,
  Globe,
  FileText,
  AlertOctagon,
  Award,
  ExternalLink
} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1 - Agency Branding */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-600/20 border border-blue-500/40 rounded-xl text-cyan-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-base font-extrabold text-white tracking-wider">
                SAFE BHARAT AI
              </span>
              <p className="text-[10px] text-cyan-400 font-semibold">
                Ministry of Home Affairs & CERT-In Initiative
              </p>
            </div>
          </div>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            National Level AI Powered Public Safety Intelligence Platform built for ET AI Hackathon 2026 Problem Statement 6. Defeating Counterfeiting, Fraud & Digital Arrest Scams across India.
          </p>
          <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>SYSTEM ENCRYPTION: SHA-256 / BNS COMPLIANT</span>
          </div>
        </div>

        {/* Col 2 - Emergency Cyber Helpline & Contacts */}
        <div>
          <h4 className="text-sm font-bold text-white mb-3 flex items-center">
            <PhoneCall className="w-4 h-4 text-red-400 mr-2" />
            National Emergency Contacts
          </h4>
          <ul className="space-y-2 text-[11px]">
            <li className="p-2 bg-red-950/40 border border-red-900/50 rounded-lg text-red-300 font-mono font-bold flex justify-between items-center">
              <span>National Cyber Helpline:</span>
              <span className="text-sm text-red-400">1930</span>
            </li>
            <li className="flex justify-between text-slate-300">
              <span>RBI Financial Fraud Portal:</span>
              <span className="font-mono text-cyan-400">sachet.rbi.org.in</span>
            </li>
            <li className="flex justify-between text-slate-300">
              <span>CERT-In Cyber Incident:</span>
              <span className="font-mono text-cyan-400">incident@cert-in.org.in</span>
            </li>
            <li className="flex justify-between text-slate-300">
              <span>National Crime Reporting:</span>
              <span className="font-mono text-cyan-400">cybercrime.gov.in</span>
            </li>
          </ul>
        </div>

        {/* Col 3 - Government Partner Network */}
        <div>
          <h4 className="text-sm font-bold text-white mb-3 flex items-center">
            <Award className="w-4 h-4 text-cyan-400 mr-2" />
            Stakeholder Network
          </h4>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <span className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 font-medium hover:border-slate-700 transition-colors">
              MHA India
            </span>
            <span className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 font-medium hover:border-slate-700 transition-colors">
              NCRB Cyber Cell
            </span>
            <span className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 font-medium hover:border-slate-700 transition-colors">
              Reserve Bank of India
            </span>
            <span className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 font-medium hover:border-slate-700 transition-colors">
              NPCI / UPI Network
            </span>
            <span className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 font-medium hover:border-slate-700 transition-colors">
              DoT Telecom Cell
            </span>
            <span className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 font-medium hover:border-slate-700 transition-colors">
              State Police Units
            </span>
          </div>
        </div>

        {/* Col 4 - Security & Compliance */}
        <div>
          <h4 className="text-sm font-bold text-white mb-3 flex items-center">
            <Lock className="w-4 h-4 text-emerald-400 mr-2" />
            Security & Legal
          </h4>
          <p className="text-[11px] text-slate-400 mb-3">
            All AI evidence packages are cryptographically signed with SHA-256 hashes and aligned with Bharatiya Nagarik Suraksha Sanhita (BNSS 2023) and Section 65B of Indian Evidence Act.
          </p>
          <div className="p-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-[10px] text-slate-400">
            <strong>Notice:</strong> SAFE BHARAT AI operates in real-time collaboration mode across Citizen, Police, and Bank dashboards.
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500">
        <p>© 2026 SAFE BHARAT AI — Government of India Digital Public Safety Intelligence Initiative.</p>
        <div className="flex space-x-4 mt-2 sm:mt-0">
          <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300 transition-colors">Legal Terms</a>
          <a href="#" className="hover:text-slate-300 transition-colors">API Specs</a>
        </div>
      </div>
    </footer>
  );
};
