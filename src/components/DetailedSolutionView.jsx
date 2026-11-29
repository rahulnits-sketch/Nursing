import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  MinusCircle, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  AlertTriangle, 
  Lightbulb, 
  Share2, 
  Star,
  BookmarkCheck,
  Stethoscope
} from 'lucide-react';

export default function DetailedSolutionView({ 
  questions, 
  userAnswers = {}, 
  onBackToResult, 
  onGoHome 
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [filterMode, setFilterMode] = useState('all'); // 'all', 'incorrect', 'correct', 'unattempted'

  // Categorize questions
  const filteredQuestions = questions.filter((q) => {
    const studentAns = userAnswers[q.id];
    if (filterMode === 'correct') return studentAns === q.correctAnswer;
    if (filterMode === 'incorrect') return studentAns && studentAns !== q.correctAnswer;
    if (filterMode === 'unattempted') return !studentAns;
    return true; // 'all'
  });

  const activeQuestion = filteredQuestions[currentIdx] || questions[0];
  const originalQIndex = questions.findIndex(q => q.id === activeQuestion?.id);

  const studentAns = userAnswers[activeQuestion?.id];
  const isCorrect = studentAns === activeQuestion?.correctAnswer;
  const isUnattempted = !studentAns;

  return (
    <div className="max-w-md mx-auto pb-28 px-3 pt-2 space-y-3 font-sans">
      {/* Top Header bar with Back button & Exam Info */}
      <div className="flex items-center justify-between bg-white rounded-2xl p-3 shadow-sm border border-slate-200 sticky top-14 z-20">
        <div className="flex items-center space-x-2">
          <button
            onClick={onBackToResult}
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 active:scale-95 transition-all"
            title="Back to Scorecard"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h3 className="text-xs font-black text-slate-900 leading-tight">
              Detailed Solutions & Notes
            </h3>
            <span className="text-[10px] text-nurse-600 font-semibold">
              NORCET / PGI Standard Explanations
            </span>
          </div>
        </div>

        {/* Question Counter */}
        <span className="text-xs font-bold bg-nurse-100 text-nurse-800 px-2.5 py-1 rounded-full">
          Q {originalQIndex + 1} of {questions.length}
        </span>
      </div>

      {/* Filter Tabs for quick revision */}
      <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 no-scrollbar text-[11px] font-bold">
        <button
          onClick={() => { setFilterMode('all'); setCurrentIdx(0); }}
          className={`px-3 py-1.5 rounded-full border shrink-0 transition-colors ${
            filterMode === 'all'
              ? 'bg-nurse-800 text-white border-nurse-800 shadow-sm'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          All ({questions.length})
        </button>
        <button
          onClick={() => { setFilterMode('incorrect'); setCurrentIdx(0); }}
          className={`px-3 py-1.5 rounded-full border shrink-0 transition-colors flex items-center space-x-1 ${
            filterMode === 'incorrect'
              ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
              : 'bg-white text-rose-600 border-rose-200 hover:bg-rose-50'
          }`}
        >
          <span>Incorrect</span>
          <span className="text-[9px] bg-rose-100 text-rose-800 px-1.5 rounded-full">
            {questions.filter(q => userAnswers[q.id] && userAnswers[q.id] !== q.correctAnswer).length}
          </span>
        </button>
        <button
          onClick={() => { setFilterMode('correct'); setCurrentIdx(0); }}
          className={`px-3 py-1.5 rounded-full border shrink-0 transition-colors flex items-center space-x-1 ${
            filterMode === 'correct'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
              : 'bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50'
          }`}
        >
          <span>Correct</span>
          <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 rounded-full">
            {questions.filter(q => userAnswers[q.id] === q.correctAnswer).length}
          </span>
        </button>
        <button
          onClick={() => { setFilterMode('unattempted'); setCurrentIdx(0); }}
          className={`px-3 py-1.5 rounded-full border shrink-0 transition-colors ${
            filterMode === 'unattempted'
              ? 'bg-slate-700 text-white border-slate-700'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          Skipped ({questions.filter(q => !userAnswers[q.id]).length})
        </button>
      </div>

      {/* Student Status Indicator on this Question */}
      <div className={`p-2.5 rounded-2xl border text-xs flex items-center justify-between ${
        isCorrect 
          ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
          : isUnattempted 
          ? 'bg-slate-100 border-slate-200 text-slate-700'
          : 'bg-rose-50 border-rose-200 text-rose-800'
      }`}>
        <div className="flex items-center space-x-2">
          {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
          {!isCorrect && !isUnattempted && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
          {isUnattempted && <MinusCircle className="w-4 h-4 text-slate-500 shrink-0" />}
          <span className="font-semibold">
            {isCorrect 
              ? 'Aapne Sahi Uttar Diya (+1.00 Marks)' 
              : isUnattempted 
              ? 'Aapne ye question attempt nahi kiya' 
              : `Aapka Chuna Hua Option: ${studentAns} (Galat -0.33 Marks)`}
          </span>
        </div>
      </div>

      {/* MAIN QUESTION & EXPLANATION CARD (EXACT REPLICA OF REFERENCE IMAGES 2-5) */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-md border border-slate-200 space-y-4">
        {/* 1. Question Number & Title with red accent and star */}
        <div>
          <h2 className="text-sm sm:text-base font-extrabold text-[#991b1b] leading-snug flex items-start">
            <span className="mr-1.5 text-base">{activeQuestion.qNum}.</span>
            <span>{activeQuestion.question}</span>
            <span className="text-amber-500 ml-1 shrink-0">★</span>
          </h2>

          {/* Exam Tag line in italics */}
          <div className="text-[11px] text-[#991b1b]/80 italic mt-1 font-medium">
            ({activeQuestion.exam})
          </div>
        </div>

        {/* 2. Metadata Badges (Subject, Topic, Level) */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <div className="bg-[#e0f2fe] text-[#0369a1] text-[10.5px] font-bold px-2.5 py-0.5 rounded-md border border-[#bae6fd]">
            <span className="opacity-75 uppercase mr-1">SUBJECT</span>
            <span>{activeQuestion.subject}</span>
          </div>

          <div className="bg-[#f0fdf4] text-[#15803d] text-[10.5px] font-bold px-2.5 py-0.5 rounded-md border border-[#bbf7d0]">
            <span className="opacity-75 uppercase mr-1">TOPIC</span>
            <span>{activeQuestion.topic}</span>
          </div>

          <div className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-md border ${
            activeQuestion.level === 'Hard' 
              ? 'bg-[#fee2e2] text-[#b91c1c] border-[#fecaca]' 
              : activeQuestion.level === 'Moderate'
              ? 'bg-[#ffedd5] text-[#c2410c] border-[#fed7aa]'
              : 'bg-[#fef9c3] text-[#a16207] border-[#fef08a]'
          }`}>
            <span className="opacity-75 uppercase mr-1">LEVEL</span>
            <span>{activeQuestion.level}</span>
          </div>
        </div>

        {/* 3. Options List with visual correctness indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {activeQuestion.options.map((opt) => {
            const isThisCorrect = opt.id === activeQuestion.correctAnswer;
            const isStudentChosen = studentAns === opt.id;

            let borderStyle = "border-slate-200 bg-white text-slate-800";
            if (isThisCorrect) {
              borderStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold ring-1 ring-emerald-500";
            } else if (isStudentChosen && !isThisCorrect) {
              borderStyle = "border-rose-400 bg-rose-50 text-rose-950 line-through opacity-85";
            }

            return (
              <div
                key={opt.id}
                className={`p-2.5 rounded-xl border flex items-center space-x-2.5 text-xs transition-colors ${borderStyle}`}
              >
                <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-xs shrink-0 ${
                  isThisCorrect 
                    ? 'bg-emerald-600 text-white' 
                    : isStudentChosen 
                    ? 'bg-rose-600 text-white' 
                    : 'bg-slate-100 text-slate-700'
                }`}>
                  {opt.id}
                </span>
                <span className="leading-snug flex-1">
                  {opt.text}
                </span>
                {isThisCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
                {isStudentChosen && !isThisCorrect && (
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* 4. Highlighted Answer Banner */}
        <div className="bg-[#eff6ff] border-b-2 border-[#1d4ed8] p-2 rounded-t-lg">
          <div className="text-xs sm:text-sm font-black text-[#1e40af] flex items-center space-x-1.5">
            <span>Answer ➜</span>
            <span className="underline decoration-2 underline-offset-4">
              {activeQuestion.correctAnswer}. {activeQuestion.options.find(o => o.id === activeQuestion.correctAnswer)?.text}
            </span>
          </div>
        </div>

        {/* 5. EXPLANATION Section */}
        <div className="space-y-2 pt-1">
          <h4 className="text-xs font-black uppercase tracking-wider text-[#0e7490] flex items-center space-x-1">
            <span>EXPLANATION</span>
          </h4>
          <ul className="space-y-2 text-xs text-slate-800 leading-relaxed pl-1">
            {activeQuestion.explanation.map((point, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-[#0284c7] font-black text-sm leading-none mt-0.5">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 6. WHY THE OTHER OPTIONS ARE WRONG Section */}
        {activeQuestion.whyOtherOptionsWrong && activeQuestion.whyOtherOptionsWrong.length > 0 && (
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#0e7490]">
              WHY THE OTHER OPTIONS ARE WRONG
            </h4>

            <div className="space-y-2 text-xs text-slate-800 pl-1">
              {activeQuestion.whyOtherOptionsWrong.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-2 leading-relaxed">
                  <span className="w-4 h-4 rounded-full bg-rose-100 text-rose-700 font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {item.option}
                  </span>
                  <div>
                    <strong className="text-slate-900 font-bold">{item.title} : </strong>
                    <span>{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. Special Callout Cards: PRIORITY NURSING TIP & EXAM TIP */}
        <div className="grid grid-cols-1 gap-2.5 pt-2">
          {/* 🟢 Priority Nursing Tip */}
          {activeQuestion.priorityNursingTip && (
            <div className="bg-[#ecfdf5] border-l-4 border-[#059669] p-3 rounded-r-2xl shadow-xs">
              <div className="flex items-center space-x-1.5 text-[11px] font-black uppercase text-[#065f46] tracking-wider mb-1">
                <Stethoscope className="w-3.5 h-3.5" />
                <span>PRIORITY NURSING TIP</span>
              </div>
              <p className="text-xs text-[#064e3b] font-medium leading-relaxed">
                {activeQuestion.priorityNursingTip}
              </p>
            </div>
          )}

          {/* 🟡 Exam Tip */}
          {activeQuestion.examTip && (
            <div className="bg-[#fffbeb] border-l-4 border-[#d97706] p-3 rounded-r-2xl shadow-xs">
              <div className="flex items-center space-x-1.5 text-[11px] font-black uppercase text-[#92400e] tracking-wider mb-1">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>EXAM TIP</span>
              </div>
              <p className="text-xs text-[#78350f] font-medium leading-relaxed">
                {activeQuestion.examTip}
              </p>
            </div>
          )}
        </div>

        {/* 8. HIGH-YIELD KEY POINTS Section */}
        {activeQuestion.highYieldKeyPoints && activeQuestion.highYieldKeyPoints.length > 0 && (
          <div className="space-y-2 pt-3 border-t border-slate-100">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#0e7490] flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>HIGH-YIELD KEY POINTS</span>
            </h4>
            <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-200">
              <ul className="grid grid-cols-1 gap-2 text-xs text-slate-800">
                {activeQuestion.highYieldKeyPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-[#0284c7] font-black leading-none mt-1">•</span>
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Footer Brand Watermark like Image 2 */}
        <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 font-medium">
          <div className="font-bold text-nurse-800">
            NURSE SATHI • AIIMS TARGET HIGH
          </div>
          <div className="text-slate-400 mt-1 sm:mt-0">
            Helpline: <span className="font-semibold text-nurse-700">8290712098</span> | Your Success, Our Mission
          </div>
        </div>
      </div>

      {/* Sticky Bottom Question Navigator */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 shadow-xl">
        <div className="max-w-md mx-auto flex items-center justify-between space-x-2">
          <button
            onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
            disabled={currentIdx === 0}
            className={`px-3 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1 ${
              currentIdx === 0 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-slate-100 text-slate-700 active:bg-slate-200'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={onBackToResult}
            className="flex-1 bg-nurse-800 hover:bg-nurse-900 active:scale-95 text-white font-bold text-xs py-2.5 rounded-xl shadow-md text-center"
          >
            Back to Scorecard & Rank
          </button>

          <button
            onClick={() => setCurrentIdx((prev) => Math.min(filteredQuestions.length - 1, prev + 1))}
            disabled={currentIdx === filteredQuestions.length - 1}
            className={`px-3 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1 ${
              currentIdx === filteredQuestions.length - 1 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-slate-100 text-slate-700 active:bg-slate-200'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
