import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  MinusCircle, 
  ArrowRight, 
  BarChart3, 
  RotateCcw, 
  Share2, 
  Sparkles,
  Award,
  Zap,
  Clock,
  ChevronRight
} from 'lucide-react';

export default function TestResultView({ 
  result, 
  onViewSolutions, 
  onViewLeaderboard, 
  onReattempt, 
  onGoHome 
}) {
  const { 
    score, 
    totalMarks, 
    correctCount, 
    incorrectCount, 
    unattemptedCount, 
    accuracy, 
    rankStats, 
    timeSpentSeconds, 
    test 
  } = result;

  useEffect(() => {
    // Fire festive celebratory confetti on result screen
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // safe fallback
    }
  }, []);

  const formatMinutes = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}m ${rem}s`;
  };

  return (
    <div className="max-w-md mx-auto pb-24 px-4 pt-3 space-y-4">
      {/* Test Title header */}
      <div className="text-center pt-2">
        <span className="text-[10px] font-black uppercase tracking-wider text-nurse-800 bg-nurse-100 px-3 py-1 rounded-full">
          {test.examType} • Test Completed
        </span>
        <h2 className="text-base font-black text-slate-900 mt-1">
          {test.title}
        </h2>
      </div>

      {/* 🏆 BIG RANK & PERCENTILE HERO CARD */}
      <div className="bg-gradient-to-br from-nurse-900 via-nurse-800 to-nurse-950 text-white rounded-3xl p-5 shadow-xl border border-amber-400/30 relative overflow-hidden text-center">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="inline-flex items-center space-x-1.5 bg-amber-400 text-nurse-950 text-[11px] font-black uppercase px-3 py-0.5 rounded-full mb-3 shadow">
          <Trophy className="w-3.5 h-3.5 fill-current" />
          <span>All India Standing</span>
        </div>

        {/* User Rank Display */}
        <div className="space-y-1">
          <div className="text-xs text-nurse-200 font-semibold tracking-wide">
            Aapki Overal Rank
          </div>
          <div className="text-4xl font-black text-white flex items-center justify-center space-x-2">
            <span className="text-amber-400">#{rankStats.rank}</span>
            <span className="text-sm font-normal text-nurse-300">
              / {rankStats.totalParticipants.toLocaleString()} Students
            </span>
          </div>
          <p className="text-[11px] text-nurse-200 font-medium">
            Total <span className="text-amber-300 font-bold">{rankStats.totalParticipants}</span> bachho ne ye test diya hai
          </p>
        </div>

        {/* 3 Pillars in Hero: Percentile, Score, Accuracy */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-nurse-700/60">
          <div className="bg-white/10 rounded-2xl p-2.5 backdrop-blur-xs">
            <span className="text-[10px] text-nurse-200 font-medium block">Percentile</span>
            <span className="text-sm font-black text-amber-300">{rankStats.percentile}%</span>
          </div>

          <div className="bg-white/10 rounded-2xl p-2.5 backdrop-blur-xs">
            <span className="text-[10px] text-nurse-200 font-medium block">Total Marks</span>
            <span className="text-sm font-black text-white">{score.toFixed(2)} <span className="text-[10px] text-nurse-300 font-normal">/{totalMarks}</span></span>
          </div>

          <div className="bg-white/10 rounded-2xl p-2.5 backdrop-blur-xs">
            <span className="text-[10px] text-nurse-200 font-medium block">Accuracy</span>
            <span className="text-sm font-black text-emerald-400">{accuracy}%</span>
          </div>
        </div>
      </div>

      {/* PRIMARY CTA: Check Detailed Solution & Explanation */}
      <div className="bg-white rounded-3xl p-4 shadow-md border-2 border-nurse-600 space-y-3">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-nurse-100 text-nurse-800 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-nurse-600" />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-900 leading-tight">
              View Detailed Solutions & Notes
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Har question ka gold-standard explanation, "Why other options are wrong", Priority Nursing & Exam Tips dekhein.
            </p>
          </div>
        </div>

        <button
          onClick={onViewSolutions}
          className="w-full bg-nurse-600 hover:bg-nurse-700 active:scale-95 text-white font-bold text-xs sm:text-sm py-3.5 rounded-2xl shadow-lg shadow-nurse-600/30 flex items-center justify-center space-x-2 transition-transform"
        >
          <span>Open Detailed Explanations</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Answer Performance Matrix */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200 space-y-3">
        <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center justify-between">
          <span>Question Response Breakdown</span>
          <span className="text-[10px] text-slate-500 font-normal">Time: {formatMinutes(timeSpentSeconds)}</span>
        </h4>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          {/* Correct */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
            <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-1">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span className="text-lg font-black text-emerald-700 block">{correctCount}</span>
            <span className="text-[10px] font-bold text-emerald-800 uppercase">Correct (+{correctCount})</span>
          </div>

          {/* Incorrect */}
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3">
            <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 mx-auto flex items-center justify-center mb-1">
              <XCircle className="w-4 h-4" />
            </div>
            <span className="text-lg font-black text-rose-700 block">{incorrectCount}</span>
            <span className="text-[10px] font-bold text-rose-800 uppercase">Wrong (-{(incorrectCount * test.negativeMarking).toFixed(2)})</span>
          </div>

          {/* Unattempted */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3">
            <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 mx-auto flex items-center justify-center mb-1">
              <MinusCircle className="w-4 h-4" />
            </div>
            <span className="text-lg font-black text-slate-700 block">{unattemptedCount}</span>
            <span className="text-[10px] font-bold text-slate-600 uppercase">Skipped (0)</span>
          </div>
        </div>
      </div>

      {/* AIIMS NORCET Expected Cutoff Meter */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200">
        <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
          <Zap className="w-4 h-4 text-amber-500" />
          <span>NORCET 2026 Expected Cut-Off Benchmark</span>
        </h4>
        <div className="space-y-2 text-xs">
          <div>
            <div className="flex justify-between text-slate-600 text-[11px] mb-1">
              <span>UR / EWS Cut-off: ~50%</span>
              <span className={score >= totalMarks * 0.5 ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
                {score >= totalMarks * 0.5 ? 'Cleared ✅' : 'Below Target'}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-nurse-600 rounded-full"
                style={{ width: `${Math.min(100, (score / totalMarks) * 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Actions */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={onViewLeaderboard}
          className="bg-white border border-slate-300 hover:bg-slate-50 active:scale-95 text-slate-800 font-bold text-xs py-3 rounded-2xl shadow-sm flex items-center justify-center space-x-1.5"
        >
          <Award className="w-4 h-4 text-amber-500" />
          <span>Leaderboard</span>
        </button>

        <button
          onClick={onReattempt}
          className="bg-white border border-slate-300 hover:bg-slate-50 active:scale-95 text-slate-800 font-bold text-xs py-3 rounded-2xl shadow-sm flex items-center justify-center space-x-1.5"
        >
          <RotateCcw className="w-4 h-4 text-nurse-600" />
          <span>Re-attempt</span>
        </button>
      </div>

      <button
        onClick={onGoHome}
        className="w-full text-center text-xs font-bold text-nurse-700 py-2 hover:underline"
      >
        ← Back to Home Dashboard
      </button>
    </div>
  );
}
