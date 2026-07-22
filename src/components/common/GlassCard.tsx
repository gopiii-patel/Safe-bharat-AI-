import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'blue' | 'red' | 'emerald' | 'purple' | 'amber' | 'none';
  onClick?: () => void;
  id?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glowColor = 'none',
  onClick,
  id
}) => {
  const getGlow = () => {
    switch (glowColor) {
      case 'blue':
        return 'hover:border-cyan-500/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)]';
      case 'red':
        return 'hover:border-red-500/50 hover:shadow-[0_0_25px_rgba(239,68,68,0.15)]';
      case 'emerald':
        return 'hover:border-emerald-500/50 hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]';
      case 'purple':
        return 'hover:border-purple-500/50 hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]';
      case 'amber':
        return 'hover:border-amber-500/50 hover:shadow-[0_0_25px_rgba(245,158,11,0.15)]';
      default:
        return 'hover:border-blue-500/30';
    }
  };

  return (
    <div
      id={id}
      onClick={onClick}
      className={`relative backdrop-blur-xl bg-slate-900/80 dark:bg-slate-950/80 border border-slate-800/80 rounded-2xl transition-all duration-300 ${getGlow()} ${className}`}
    >
      {children}
    </div>
  );
};
