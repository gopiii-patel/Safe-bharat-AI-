import React, { useState } from 'react';
import { UserRole } from '../../types';
import { GlassCard } from './GlassCard';
import { ShieldCheck, User, Building, Lock, Mail, Key, X, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (user: any) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLoginSuccess }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState<UserRole>('citizen');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userObj = {
      id: 'usr-' + Date.now(),
      name: name || (role === 'citizen' ? 'Aarav Sharma' : role === 'police' ? 'Inspector V. Chauhan' : 'SBI Fraud Officer'),
      email: email || 'user@safebharat.gov.in',
      role,
      department: role === 'police' ? 'Delhi Police Cyber Cell' : role === 'bank' ? 'State Bank of India' : undefined
    };
    onLoginSuccess(userObj);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl">
      <GlassCard className="max-w-md w-full p-6 border-cyan-500/40 relative space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-0.5 mx-auto mb-2 flex items-center justify-center text-white">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-black text-white">
            {isSignup ? 'REGISTER GOVT & PUBLIC PORTAL' : 'AUTHENTICATE TO SAFE BHARAT AI'}
          </h3>
          <p className="text-xs text-slate-400">
            Secure Role-Based Access Control (RBAC) System
          </p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-3 gap-2 text-xs font-bold">
          {[
            { id: 'citizen', label: 'Citizen' },
            { id: 'police', label: 'Police Officer' },
            { id: 'bank', label: 'Bank Official' }
          ].map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id as UserRole)}
              className={`p-2.5 rounded-xl border transition-all ${
                role === r.id
                  ? 'bg-blue-600 text-white border-cyan-400 shadow-md'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {isSignup && (
            <div>
              <label className="block text-xs text-slate-400 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
          )}

          <div>
            <label className="block text-xs text-slate-400 mb-1">Official Govt Email / Username</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. officer@mha.gov.in or user@gmail.com"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Passcode / Govt Security Token</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-extrabold text-xs tracking-wider rounded-xl hover:brightness-110 shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center space-x-2"
          >
            <span>{isSignup ? 'CREATE SECURE ACCOUNT' : 'SECURE LOGIN & ENTER DASHBOARD'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2 border-t border-slate-800 text-xs text-slate-400">
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-cyan-400 font-bold hover:underline"
          >
            {isSignup ? 'Already registered? Log in here' : 'Need new role access? Register here'}
          </button>
        </div>
      </GlassCard>
    </div>
  );
};
