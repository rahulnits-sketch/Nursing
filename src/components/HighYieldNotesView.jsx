import React, { useState } from 'react';
import { BookOpen, Sparkles, Stethoscope, Lightbulb, CheckCircle2, Search } from 'lucide-react';
import { mockQuestions } from '../data/mockQuestions';

export default function HighYieldNotesView({ onStartTest, mockTests }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'clinical', 'exam'

  const filtered = mockQuestions.filter(q => 
    q.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.priorityNursingTip?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.examTip?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-md mx-auto pb-24 px-4 pt-3 space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-nurse-900 to-nurse-800 rounded-3xl p-4 text-white shadow-md">
        <div className="flex items-center space-x-2.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-400 text-nurse-950 flex items-center justify-center font-black">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-black">High-Yield Nursing Notes</h2>
            <p className="text-[11px] text-nurse-200">
              Exam Tips, Priority Nursing Actions & Key Points
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative mt-3">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search topic (e.g. Pharmacology, ROTTO, Extravasation)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-nurse-950/70 text-white placeholder-nurse-300/60 text-xs rounded-xl pl-9 pr-3 py-2 border border-nurse-700/60 focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1.5 text-xs font-bold">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-2 rounded-xl border text-center transition-colors ${
            activeTab === 'all'
              ? 'bg-nurse-800 text-white border-nurse-800'
              : 'bg-white text-slate-600 border-slate-200'
          }`}
        >
          All Topics
        </button>
        <button
          onClick={() => setActiveTab('clinical')}
          className={`flex-1 py-2 rounded-xl border text-center transition-colors flex items-center justify-center space-x-1 ${
            activeTab === 'clinical'
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-white text-emerald-700 border-emerald-200'
          }`}
        >
          <Stethoscope className="w-3.5 h-3.5" />
          <span>Priority Tips</span>
        </button>
        <button
          onClick={() => setActiveTab('exam')}
          className={`flex-1 py-2 rounded-xl border text-center transition-colors flex items-center justify-center space-x-1 ${
            activeTab === 'exam'
              ? 'bg-amber-600 text-white border-amber-600'
              : 'bg-white text-amber-700 border-amber-200'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5" />
          <span>Exam Tips</span>
        </button>
      </div>

      {/* High-Yield Cards */}
      <div className="space-y-3">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-nurse-800 bg-nurse-100 px-2.5 py-0.5 rounded-full">
                {item.subject} • {item.topic}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">Q{item.qNum} Topic</span>
            </div>

            <h3 className="text-xs font-bold text-slate-900 leading-snug">
              {item.question}
            </h3>

            {/* Priority Nursing Tip */}
            {(activeTab === 'all' || activeTab === 'clinical') && item.priorityNursingTip && (
              <div className="bg-[#ecfdf5] border-l-4 border-[#059669] p-2.5 rounded-r-xl">
                <div className="flex items-center space-x-1 text-[10px] font-black uppercase text-[#065f46] tracking-wider mb-0.5">
                  <Stethoscope className="w-3 h-3" />
                  <span>PRIORITY NURSING ACTION</span>
                </div>
                <p className="text-[11px] text-[#064e3b] font-medium leading-relaxed">
                  {item.priorityNursingTip}
                </p>
              </div>
            )}

            {/* Exam Tip */}
            {(activeTab === 'all' || activeTab === 'exam') && item.examTip && (
              <div className="bg-[#fffbeb] border-l-4 border-[#d97706] p-2.5 rounded-r-xl">
                <div className="flex items-center space-x-1 text-[10px] font-black uppercase text-[#92400e] tracking-wider mb-0.5">
                  <Lightbulb className="w-3 h-3" />
                  <span>EXAM RECALL TIP</span>
                </div>
                <p className="text-[11px] text-[#78350f] font-medium leading-relaxed">
                  {item.examTip}
                </p>
              </div>
            )}

            {/* Key revision points */}
            {activeTab === 'all' && item.highYieldKeyPoints && (
              <div className="pt-2 border-t border-slate-100">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-600 block mb-1">
                  Bullet Points for Quick Revision:
                </span>
                <ul className="space-y-1 text-[11px] text-slate-700">
                  {item.highYieldKeyPoints.slice(0, 3).map((pt, idx) => (
                    <li key={idx} className="flex items-start space-x-1.5">
                      <span className="text-nurse-600 font-bold">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
