import React from 'react';
import { ShieldCheck, HeartPulse, Sparkles, User, Award } from 'lucide-react';

export default function Header({ currentScreen, onNavigate, userStats }) {
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-nurse-900 via-nurse-800 to-nurse-900 text-white shadow-md border-b border-nurse-700/50">
      <div className="max-w-md mx-auto px-4 py-2.5 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div 
          onClick={() => onNavigate('home')} 
          className="flex items-center space-x-2.5 cursor-pointer active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 rounded-full bg-white p-1 flex items-center justify-center shadow-md border-2 border-amber-400">
            <div className="relative flex items-center justify-center">
              <span className="text-xl">🩺</span>
              <span className="absolute -top-1 -right-1 text-[9px] bg-red-600 text-white font-black rounded-full px-1">RN</span>
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h1 className="text-lg font-black tracking-tight text-white leading-tight">
                NURSE <span className="text-amber-400">SATHI</span>
              </h1>
              <span className="bg-red-500 text-[10px] font-bold px-1.5 py-0.2 rounded-full uppercase tracking-wider animate-pulse">
                Live
              </span>
            </div>
            <p className="text-[10px] text-nurse-200 font-medium tracking-wide">
              AIIMS • NORCET • PGI • ESIC Target
            </p>
          </div>
        </div>

        {/* Action icons / stats */}
        <div className="flex items-center space-x-2">
          <div 
            onClick={() => onNavigate('leaderboard')}
            className="flex items-center space-x-1 bg-nurse-800/80 border border-nurse-600/60 rounded-full px-2.5 py-1 text-xs text-amber-300 font-semibold cursor-pointer active:bg-nurse-700"
          >
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[11px]">Rank Hub</span>
          </div>

          <div 
            onClick={() => onNavigate('profile')}
            className="w-8 h-8 rounded-full bg-nurse-700 flex items-center justify-center border border-nurse-500/50 text-white text-xs font-bold cursor-pointer active:scale-95"
            title="My Profile"
          >
            <User className="w-4 h-4 text-nurse-200" />
          </div>
        </div>
      </div>
    </header>
  );
}
