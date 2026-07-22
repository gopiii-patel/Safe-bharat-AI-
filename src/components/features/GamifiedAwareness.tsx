import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Zap,
  HelpCircle,
  Trophy,
  Sparkles
} from 'lucide-react';
import { GlassCard } from '../common/GlassCard';

export const GamifiedAwareness: React.FC = () => {
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const quizQuestions = [
    {
      q: 'Does Indian Police, CBI, or Customs EVER place citizens under "Digital Arrest" over WhatsApp video calls?',
      options: ['Yes, if urgent', 'NO, Digital Arrest is 100% a Scam', 'Only during weekends'],
      ans: 1,
      explanation: 'Indian Police and CBI NEVER conduct video arrests or demand money to clear cases.'
    },
    {
      q: 'You receive a QR code on WhatsApp with text: "Scan this QR code to receive ₹10,000 in your account". What happens when you scan and enter your UPI PIN?',
      options: ['You will get ₹10,000', 'Money will be DEDUCTED from your account', 'Nothing happens'],
      ans: 1,
      explanation: 'UPI PIN is ONLY required to SEND money. You NEVER enter UPI PIN to receive money.'
    },
    {
      q: 'What is the official National Cyber Crime Helpline number in India?',
      options: ['100', '1930', '108', '112'],
      ans: 1,
      explanation: '1930 is the official National Cyber Crime Helpline for immediate financial fraud response.'
    }
  ];

  const handleSelectOption = (index: number) => {
    setSelectedOption(index);
    if (index === quizQuestions[currentQuiz].ans) {
      setScore((prev) => prev + 10);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    if (currentQuiz < quizQuestions.length - 1) {
      setCurrentQuiz((prev) => prev + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-indigo-950 border border-cyan-900/50 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-extrabold tracking-wide text-white">
              CITIZEN FRAUD AWARENESS & VERIFIED BADGE
            </h2>
          </div>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl">
            Test your cyber safety knowledge, earn your Verified Cyber Guard Badge, and help make Digital India scam-free.
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-emerald-500/20 border border-emerald-500/40 px-3 py-1.5 rounded-xl text-emerald-400 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>CYBER SAFETY SCORE: {80 + score}/100</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quiz Component */}
        <div className="lg:col-span-8">
          <GlassCard className="p-6 border-cyan-500/30 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 text-xs">
              <span className="font-bold text-cyan-400 uppercase">
                Interactive Cyber Safety Quiz ({currentQuiz + 1}/{quizQuestions.length})
              </span>
              <span className="font-mono font-bold text-amber-400">Score: {score} Points</span>
            </div>

            <h3 className="text-base font-extrabold text-white leading-relaxed">
              {quizQuestions[currentQuiz].q}
            </h3>

            <div className="space-y-2 pt-2">
              {quizQuestions[currentQuiz].options.map((opt, idx) => {
                let btnStyle = 'bg-slate-900 border-slate-800 text-slate-200 hover:border-cyan-500/50';
                if (selectedOption !== null) {
                  if (idx === quizQuestions[currentQuiz].ans) {
                    btnStyle = 'bg-emerald-950 border-emerald-500 text-emerald-300 font-bold';
                  } else if (selectedOption === idx) {
                    btnStyle = 'bg-red-950 border-red-500 text-red-300';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1">
                <span className="font-bold text-cyan-300 block">Explanation:</span>
                <p className="text-slate-300">{quizQuestions[currentQuiz].explanation}</p>
              </div>
            )}

            {selectedOption !== null && (
              <button
                onClick={handleNext}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs rounded-xl shadow-lg hover:brightness-110"
              >
                {currentQuiz < quizQuestions.length - 1 ? 'NEXT QUESTION' : 'QUIZ COMPLETED!'}
              </button>
            )}
          </GlassCard>
        </div>

        {/* Verified Citizen Badge Card */}
        <div className="lg:col-span-4 space-y-4">
          <GlassCard className="p-6 text-center space-y-4 border-amber-500/30">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 p-0.5 mx-auto shadow-xl shadow-amber-500/20">
              <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-amber-400">
                <Trophy className="w-10 h-10" />
              </div>
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white">VERIFIED CYBER GUARD</h3>
              <p className="text-xs text-slate-400 mt-1">
                Badge Issued by Ministry of Home Affairs Digital Safety Program
              </p>
            </div>
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 font-mono">
              STATUS: <strong className="text-emerald-400">ACTIVE PROTECTED</strong>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
