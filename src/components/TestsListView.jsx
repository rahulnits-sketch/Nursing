import React, { useState } from 'react';
import { Play, AlertCircle, Clock, CheckCircle2, Trophy, Sparkles } from 'lucide-react';
import { mockTestSeriesList } from '../data/mockQuestions';

export default function TestsListView({ onStartTest, lastResult, onViewSolutions }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'AIIMS NORCET', 'PGI Chandigarh', 'ESIC / DSSSB'];

  const filteredTests = selectedCategory === 'All'
    ? mockTestSeriesList
    : mockTestSeriesList.filter(t => t.examType.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <div className="max-w-md mx-auto pb-24 px-4 pt-3 space-y-4">
      {/* Title */}
      <div>
        <h2 className="text-base font-black text-slate-900 tracking-tight">
          Nursing Officer Mock Test Series
        </h2>
        <p className="text-xs text-slate-500">
          Ranked All-India tests with detailed post-exam rationale & explanations
        </p>
      </div>

      {/* Categories chips */}
      <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 no-scrollbar text-xs font-bold">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full border shrink-0 transition-colors ${
              selectedCategory === cat
                ? 'bg-nurse-800 text-white border-nurse-800 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tests list */}
      <div className="space-y-3">
        {filteredTests.map((test) => (
          <div
            key={test.id}
            className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-block bg-nurse-100 text-nurse-800 text-[10px] font-black uppercase px-2 py-0.5 rounded-full mb-1">
                  {test.examType}
                </span>
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {test.title}
                </h3>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {test.tags.map((tag, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded-md">
                  {tag}
                </span>
              ))}
            </div>

            {/* Test info */}
            <div className="grid grid-cols-3 gap-2 py-3 mt-2.5 border-t border-b border-slate-100 text-center">
              <div>
                <span className="text-[10px] text-slate-400 font-medium block">Total Qs</span>
                <span className="text-xs font-bold text-slate-800">{test.totalQuestions} Questions</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-medium block">Time Allowed</span>
                <span className="text-xs font-bold text-slate-800">{test.durationMinutes} Mins</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-medium block">Candidates</span>
                <span className="text-xs font-bold text-emerald-600">{test.attemptsCount}+</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between mt-3">
              <div className="text-[10px] text-slate-500 flex items-center space-x-1">
                <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                <span>Marking: +1 / -{test.negativeMarking}</span>
              </div>

              <div className="flex space-x-2">
                {lastResult && lastResult.test.id === test.id && (
                  <button
                    onClick={onViewSolutions}
                    className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-2 rounded-xl active:scale-95 transition-transform"
                  >
                    Solutions
                  </button>
                )}
                <button
                  onClick={() => onStartTest(test)}
                  className="bg-nurse-600 hover:bg-nurse-700 active:scale-95 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md shadow-nurse-600/30 flex items-center space-x-1.5 transition-transform"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Test</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
