import React from 'react';
import { ThreatLevel } from '../../types';

interface BadgeProps {
  level?: ThreatLevel | string;
  variant?: 'critical' | 'danger' | 'warning' | 'suspicious' | 'safe' | 'verified' | 'success' | 'info' | 'default' | string;
  className?: string;
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ level, variant, className = '', children }) => {
  const rawText = level || children || variant || 'INFO';

  const getColors = () => {
    const key = String(level || variant || (typeof children === 'string' ? children : '') || '').toLowerCase();
    switch (key) {
      case 'critical':
      case 'danger':
        return 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse';
      case 'suspicious':
      case 'warning':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'safe':
      case 'verified':
      case 'success':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      case 'info':
        return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40';
      default:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/40';
    }
  };

  const displayText = typeof rawText === 'string' ? rawText.toUpperCase() : rawText;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border ${getColors()} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 inline-block shrink-0"></span>
      {displayText}
    </span>
  );
};

