import React, { useState } from 'react';
import { Trophy, Medal, Award, User, Sparkles, Filter, ChevronLeft } from 'lucide-react';
import { mockRankers } from '../data/mockLeaderboard';

export default function LeaderboardView({ lastResult, onGoHome }) {
  const [filterExam, setFilterExam] = useState('All');

  const userRankStats = lastResult?.rankStats || {
    rank: 14,
    totalParticipants: 1420,
    percentile: 98.4
  };

  return (
    <div className="max-w-md mx-auto pb-24 px-4 pt-3 space-y-4">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl p-4 text-white shadow-lg text-center relative overflow-hidden">
        <div className="w-12 h-12 bg-white/20 rounded-full mx-auto flex items-center justify-center mb-2">
          <Trophy className="w-7 h-7 text-white fill-current" />
        </div>
        <h2 className="text-lg font-black tracking-tight">
          All India Nursing Leaderboard
        </h2>
        <p className="text-xs text-amber-100 font-medium mt-0.5">
          Real-time rankings among {userRankStats.totalParticipants.toLocaleString()} nursing aspirants
        </p>
      </div>

      {/* User's Own Standing Card (Highlighted) */}
      <div className="bg-nurse-900 border-2 border-amber-400 text-white rounded-3xl p-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-nurse-950 font-black text-lg flex items-center justify-center shadow">
              #{userRankStats.rank}
            </div>
            <div>
              <div className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
                Aapki Live Standing
              </div>
              <h3 className="text-sm font-bold text-white">
                You (Nursing Officer Aspirant)
              </h3>
              <p className="text-[11px] text-nurse-200">
                {lastResult ? `Score: ${lastResult.score.toFixed(2)} • ${lastResult.accuracy}% Accuracy` : 'Top 2% in Batch'}
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold text-amber-300">{userRankStats.percentile}%ile</div>
            <span className="text-[10px] text-nurse-300 block">Out of {userRankStats.totalParticipants}</span>
          </div>
        </div>
      </div>

      {/* Top Rankers List */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200 space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Top Performing Students</span>
          </h3>
          <span className="text-[10px] text-slate-500 font-medium">Updated Live</span>
        </div>

        <div className="space-y-2">
          {mockRankers.map((ranker) => {
            let rankBadge = (
              <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                #{ranker.rank}
              </span>
            );

            if (ranker.rank === 1) {
              rankBadge = (
                <span className="w-7 h-7 rounded-full bg-amber-400 text-nurse-950 font-black text-xs flex items-center justify-center shadow-sm">
                  🥇
                </span>
              );
            } else if (ranker.rank === 2) {
              rankBadge = (
                <span className="w-7 h-7 rounded-full bg-slate-300 text-slate-800 font-black text-xs flex items-center justify-center shadow-sm">
                  🥈
                </span>
              );
            } else if (ranker.rank === 3) {
              rankBadge = (
                <span className="w-7 h-7 rounded-full bg-amber-700 text-white font-black text-xs flex items-center justify-center shadow-sm">
                  🥉
                </span>
              );
            }

            return (
              <div
                key={ranker.rank}
                className="p-3 rounded-2xl border border-slate-100 hover:border-slate-200 bg-slate-50/50 flex items-center justify-between transition-colors"
              >
                <div className="flex items-center space-x-3">
                  {rankBadge}
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 flex items-center space-x-1">
                      <span>{ranker.name}</span>
                      <span className="text-xs">{ranker.avatar}</span>
                    </h4>
                    <span className="text-[10px] text-slate-500">
                      {ranker.state} • Time: {ranker.timeTaken}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-black text-emerald-700">
                    {ranker.score.toFixed(2)} Marks
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500">
                    {ranker.accuracy} Acc.
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
