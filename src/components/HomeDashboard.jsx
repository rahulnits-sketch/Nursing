import React from 'react';
import { 
  Play, 
  Trophy, 
  FileCheck2, 
  HelpCircle, 
  Sparkles, 
  Flame, 
  BookOpen, 
  Award, 
  ChevronRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function HomeDashboard({ 
  onStartTest, 
  onNavigate, 
  lastResult, 
  mockTests 
}) {
  return (
    <div className="max-w-md mx-auto pb-24 px-4 pt-3 space-y-4">
      {/* Brand Hero Card (Inspired by Image 1) */}
      <div className="relative overflow-hidden bg-gradient-to-b from-nurse-900 via-nurse-800 to-nurse-900 text-white rounded-3xl p-5 shadow-xl border border-nurse-700/60 text-center">
        {/* Background glow & accents */}
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 bg-nurse-500/20 rounded-full blur-2xl pointer-events-none"></div>

        {/* Circular Emblem */}
        <div className="relative mx-auto w-24 h-24 mb-3">
          <div className="w-full h-full rounded-full bg-white p-1 shadow-lg border-2 border-amber-400 flex items-center justify-center">
            <div className="w-full h-full rounded-full border border-dashed border-nurse-600 flex flex-col items-center justify-center p-1 relative bg-gradient-to-b from-sky-50 to-white">
              <span className="text-3xl">👩‍⚕️</span>
              <span className="text-[7.5px] font-extrabold uppercase text-nurse-800 tracking-tighter mt-0.5">
                Target High
              </span>
            </div>
          </div>
          {/* Medical Red Crosses on sides */}
          <span className="absolute -left-2 top-1/2 -translate-y-1/2 text-red-500 font-black text-xl">✚</span>
          <span className="absolute -right-2 top-1/2 -translate-y-1/2 text-red-500 font-black text-xl">✚</span>
        </div>

        {/* Main Title Badge */}
        <div className="inline-block bg-nurse-950/90 border border-nurse-600/60 rounded-xl px-4 py-1.5 shadow-inner mb-2">
          <div className="text-[11px] font-extrabold text-nurse-200 tracking-widest uppercase">
            Nursing Officer in the Making
          </div>
          <h2 className="text-xl font-black text-white tracking-tight uppercase">
            NURSE <span className="text-amber-400">SATHI</span>
          </h2>
          <div className="text-[11px] font-bold text-amber-300">
            AIIMS TARGET HIGH
          </div>
        </div>

        {/* Yellow Banner Ribbon */}
        <div className="bg-amber-400 text-nurse-950 text-[10px] font-black uppercase tracking-wider py-1 px-3 rounded-full mx-auto inline-block shadow-sm">
          Being a Part of Nurses' Future
        </div>

        <p className="text-xs text-nurse-200 mt-2 font-medium">
          Your Trusted Platform for Nursing Exam Preparation
        </p>
      </div>

      {/* If test was completed, show Quick Rank Card */}
      {lastResult && (
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-4 text-white shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded-full">
                Recent Attempt
              </span>
              <div className="text-lg font-black mt-1 flex items-center space-x-2">
                <span>Rank #{lastResult.rankStats.rank}</span>
                <span className="text-xs font-normal opacity-90">/ {lastResult.rankStats.totalParticipants} Candidates</span>
              </div>
              <p className="text-xs text-emerald-100 font-medium mt-0.5">
                Score: {lastResult.score.toFixed(2)} | Accuracy: {lastResult.accuracy}%
              </p>
            </div>
            <button
              onClick={() => onNavigate('solutions')}
              className="bg-white text-emerald-800 text-xs font-bold px-3 py-2 rounded-xl shadow active:scale-95 transition-transform flex items-center space-x-1"
            >
              <span>Solutions</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 6 Grid Tiles from Reference Image 1 */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-1">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-nurse-600" />
            <span>Preparation Modules</span>
          </h3>
          <span className="text-[11px] font-medium text-slate-500">NORCET 2026 Ready</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {/* Tile 1: Mock Tests */}
          <div 
            onClick={() => onNavigate('tests')}
            className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col items-center text-center cursor-pointer active:scale-95 transition-all hover:border-nurse-300"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-500 text-white flex items-center justify-center shadow-md shadow-blue-500/20 mb-2">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-800 leading-tight">Mock Tests</span>
            <span className="text-[9px] text-nurse-600 font-semibold mt-0.5">Live Series</span>
          </div>

          {/* Tile 2: PYQs */}
          <div 
            onClick={() => onNavigate('tests')}
            className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col items-center text-center cursor-pointer active:scale-95 transition-all hover:border-nurse-300"
          >
            <div className="w-12 h-12 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow-md shadow-rose-500/20 mb-2">
              <Clock className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-800 leading-tight">PYQs</span>
            <span className="text-[9px] text-rose-600 font-semibold mt-0.5">Memory Based</span>
          </div>

          {/* Tile 3: Study Notes */}
          <div 
            onClick={() => onNavigate('notes')}
            className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col items-center text-center cursor-pointer active:scale-95 transition-all hover:border-nurse-300"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 mb-2">
              <BookOpen className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-800 leading-tight">Study Notes</span>
            <span className="text-[9px] text-emerald-600 font-semibold mt-0.5">Gold Standard</span>
          </div>

          {/* Tile 4: Performance Analysis */}
          <div 
            onClick={() => onNavigate('leaderboard')}
            className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col items-center text-center cursor-pointer active:scale-95 transition-all hover:border-nurse-300"
          >
            <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/20 mb-2">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-800 leading-tight">Performance</span>
            <span className="text-[9px] text-orange-600 font-semibold mt-0.5">Rank & Metrics</span>
          </div>

          {/* Tile 5: High-Yield Topics */}
          <div 
            onClick={() => onNavigate('notes')}
            className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col items-center text-center cursor-pointer active:scale-95 transition-all hover:border-nurse-300"
          >
            <div className="w-12 h-12 rounded-xl bg-pink-500 text-white flex items-center justify-center shadow-md shadow-pink-500/20 mb-2">
              <Flame className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-800 leading-tight">High-Yield</span>
            <span className="text-[9px] text-pink-600 font-semibold mt-0.5">Priority Tips</span>
          </div>

          {/* Tile 6: Detailed Explanations */}
          <div 
            onClick={() => {
              if (lastResult) {
                onNavigate('solutions');
              } else {
                onStartTest(mockTests[0]);
              }
            }}
            className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col items-center text-center cursor-pointer active:scale-95 transition-all hover:border-nurse-300"
          >
            <div className="w-12 h-12 rounded-xl bg-sky-500 text-white flex items-center justify-center shadow-md shadow-sky-500/20 mb-2">
              <HelpCircle className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-800 leading-tight">Explanations</span>
            <span className="text-[9px] text-sky-600 font-semibold mt-0.5">Why Wrong?</span>
          </div>
        </div>
      </div>

      {/* Featured Live Test Series Card */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
            <Flame className="w-4 h-4 text-red-500" />
            <span>Featured Live Tests</span>
          </h3>
          <span className="text-xs text-nurse-600 font-bold cursor-pointer" onClick={() => onNavigate('tests')}>
            View All ({mockTests.length})
          </span>
        </div>

        {mockTests.map((test) => (
          <div 
            key={test.id}
            className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-block bg-nurse-100 text-nurse-800 text-[10px] font-black uppercase px-2 py-0.5 rounded-full mb-1">
                  {test.examType}
                </span>
                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  {test.title}
                </h4>
              </div>
            </div>

            {/* Test metadata tags */}
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {test.tags.map((tag, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded-md">
                  {tag}
                </span>
              ))}
            </div>

            {/* Test info stats */}
            <div className="grid grid-cols-3 gap-2 py-3 mt-2 border-t border-b border-slate-100 text-center">
              <div>
                <span className="text-[10px] text-slate-400 font-medium block">Questions</span>
                <span className="text-xs font-bold text-slate-800">{test.totalQuestions} Qs</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-medium block">Duration</span>
                <span className="text-xs font-bold text-slate-800">{test.durationMinutes} Mins</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-medium block">Attempts</span>
                <span className="text-xs font-bold text-emerald-600">{test.attemptsCount}+</span>
              </div>
            </div>

            {/* Negative marking notice & Start Button */}
            <div className="flex items-center justify-between mt-3 pt-1">
              <div className="text-[10px] text-slate-500 flex items-center space-x-1">
                <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                <span>Negative Marking: -{test.negativeMarking}</span>
              </div>
              <button
                onClick={() => onStartTest(test)}
                className="bg-nurse-600 hover:bg-nurse-700 active:scale-95 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md shadow-nurse-600/30 flex items-center space-x-1.5 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Test</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Motivational Bottom Bar */}
      <div className="bg-nurse-900 text-white rounded-2xl p-3 text-center text-xs font-semibold shadow border border-nurse-800">
        🩺 "Har Kadam Pe Aapka Sathi — Nurse Sathi"
        <div className="text-[10px] text-nurse-300 font-normal mt-0.5">
          Detailed Solutions • Instant All-India Rank • Clinical Tips
        </div>
      </div>
    </div>
  );
}
