import React from 'react';
import { Home, FileText, Trophy, BookOpen, CheckCircle2 } from 'lucide-react';

export default function BottomNav({ currentScreen, onNavigate, hasActiveTest, isResultAvailable }) {
  // Hide bottom nav during active test taking to prevent accidental departure
  if (currentScreen === 'test-taking') {
    return null;
  }

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tests', label: 'Test Series', icon: FileText, badge: 'Live' },
    { id: 'leaderboard', label: 'Ranks', icon: Trophy },
    { id: 'notes', label: 'High-Yield', icon: BookOpen },
    ...(isResultAvailable ? [{ id: 'solutions', label: 'Solutions', icon: CheckCircle2, highlight: true }] : [])
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg">
      <div className="max-w-md mx-auto grid grid-cols-4 sm:grid-cols-5 h-16 items-center px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center h-full w-full relative transition-colors ${
                isActive ? 'text-nurse-700 font-bold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'scale-110 text-nurse-600' : ''} transition-transform`} />
                {item.badge && (
                  <span className="absolute -top-1 -right-3 bg-red-500 text-white text-[8px] font-extrabold px-1 rounded-full uppercase">
                    {item.badge}
                  </span>
                )}
                {item.highlight && !isActive && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                )}
              </div>
              <span className={`text-[11px] mt-1 tracking-tight ${isActive ? 'font-bold text-nurse-800' : 'font-medium'}`}>
                {item.label}
              </span>
              {isActive && (
                <div className="absolute top-0 w-8 h-0.5 bg-nurse-600 rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
