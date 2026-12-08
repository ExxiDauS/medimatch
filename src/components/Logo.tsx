import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', className = '', showText = true }) => {
  const iconDimensions = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 rounded-lg p-1 ${className}`}>
      {/* Icon M Emblem */}
      <div className={`${iconDimensions[size]} bg-gradient-to-br from-teal-600 to-teal-800 text-white rounded-xl shadow-sm flex items-center justify-center p-1.5 transform group-hover:scale-105 transition-transform duration-200`}>
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white" aria-hidden="true">
          {/* M Shape + Healthcare Plus integration */}
          <path
            d="M8 32V10L17 24L20 19.5L23 24L32 10V32"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Pulse/Heartbeat or Plus dot */}
          <circle cx="20" cy="11" r="2.5" fill="#38BDF8" />
        </svg>
      </div>

      {showText && (
        <span className={`${textSizes[size]} font-bold tracking-tight text-slate-900 flex items-center`}>
          Medi<span className="text-teal-600">match</span>
        </span>
      )}
    </Link>
  );
};
