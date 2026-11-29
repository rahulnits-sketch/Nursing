import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Bookmark, 
  ChevronLeft, 
  ChevronRight, 
  Grid, 
  AlertCircle, 
  CheckCircle2, 
  X,
  HelpCircle
} from 'lucide-react';

export default function TestTakingView({ 
  test, 
  questions, 
  onSubmitTest, 
  onExitTest 
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { [qId]: optionId }
  const [markedForReview, setMarkedForReview] = useState(new Set());
  const [timeLeftSeconds, setTimeLeftSeconds] = useState((test?.durationMinutes || 15) * 60);
  const [showPalette, setShowPalette] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinalSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remSecs.toString().padStart(2, '0')}`;
  };

  const currentQ = questions[currentIdx];

  const handleSelectOption = (optionId) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionId
    }));
  };

  const handleClearResponse = () => {
    setUserAnswers((prev) => {
      const copy = { ...prev };
      delete copy[currentQ.id];
      return copy;
    });
  };

  const toggleMarkForReview = () => {
    setMarkedForReview((prev) => {
      const copy = new Set(prev);
      if (copy.has(currentQ.id)) {
        copy.delete(currentQ.id);
      } else {
        copy.add(currentQ.id);
      }
      return copy;
    });
  };

  const answeredCount = Object.keys(userAnswers).length;
  const markedCount = markedForReview.size;
  const unattemptedCount = questions.length - answeredCount;

  const handleFinalSubmit = () => {
    setShowSubmitConfirm(false);
    onSubmitTest({
      answers: userAnswers,
      marked: Array.from(markedForReview),
      timeSpentSeconds: (test.durationMinutes * 60) - timeLeftSeconds
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between max-w-md mx-auto relative select-none">
      {/* Sticky Top Test Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-2.5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => {
                if (window.confirm("Are you sure you want to pause or exit? Your current test will be canceled.")) {
                  onExitTest();
                }
              }}
              className="text-slate-500 hover:text-slate-800 p-1 rounded-lg"
              title="Exit test"
            >
              <X className="w-5 h-5" />
            </button>
            <div>
              <span className="text-[10px] font-black uppercase text-nurse-700 bg-nurse-50 px-1.5 py-0.5 rounded">
                {test.examType}
              </span>
              <div className="text-xs font-bold text-slate-800 truncate max-w-[170px]">
                {test.title}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2.5">
            {/* Timer Badge */}
            <div className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-mono font-bold shadow-inner ${
              timeLeftSeconds < 180 ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-slate-100 text-slate-700'
            }`}>
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTime(timeLeftSeconds)}</span>
            </div>

            {/* Question Palette Toggle */}
            <button
              onClick={() => setShowPalette(true)}
              className="p-1.5 bg-slate-100 rounded-lg text-slate-600 active:bg-slate-200"
              title="View Questions Palette"
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress & Quick stats bar */}
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-1.5">
          <div className="flex items-center space-x-1 font-semibold text-slate-700">
            <span>Question {currentIdx + 1}</span>
            <span className="text-slate-400">/ {questions.length}</span>
          </div>

          <div className="flex items-center space-x-2.5 text-[10px]">
            <span className="text-emerald-700 font-bold">● {answeredCount} Answered</span>
            <span className="text-purple-700 font-bold">● {markedCount} Review</span>
            <span className="text-slate-400">● {unattemptedCount} Left</span>
          </div>
        </div>
      </header>

      {/* Main Question Container */}
      <main className="flex-1 p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-4">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-1.5 mb-3">
            <span className="text-[10px] font-bold text-nurse-800 bg-nurse-100 px-2 py-0.5 rounded-full">
              {currentQ.subject}
            </span>
            <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">
              {currentQ.topic}
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              currentQ.level === 'Hard' ? 'bg-red-100 text-red-700' :
              currentQ.level === 'Moderate' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
            }`}>
              {currentQ.level}
            </span>
            <span className="text-[9.5px] font-medium text-slate-400 ml-auto">
              +1.00 / -{test.negativeMarking}
            </span>
          </div>

          {/* Question Text */}
          <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
            <span className="text-nurse-700 mr-1.5">{currentQ.qNum}.</span>
            {currentQ.question}
          </h2>
        </div>

        {/* Options List */}
        <div className="space-y-2.5">
          {currentQ.options.map((opt) => {
            const isSelected = userAnswers[currentQ.id] === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => handleSelectOption(opt.id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 active:scale-[0.99] ${
                  isSelected 
                    ? 'bg-nurse-50 border-nurse-600 shadow-sm ring-1 ring-nurse-600' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                  isSelected 
                    ? 'bg-nurse-600 text-white' 
                    : 'bg-slate-100 text-slate-600'
                }`}>
                  {opt.id}
                </div>
                <div className={`text-xs sm:text-sm pt-0.5 leading-normal ${
                  isSelected ? 'font-bold text-nurse-950' : 'text-slate-800 font-medium'
                }`}>
                  {opt.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action button: Clear & Mark for Review */}
        <div className="flex items-center justify-between mt-4 px-1">
          <button
            onClick={toggleMarkForReview}
            className={`flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-colors ${
              markedForReview.has(currentQ.id)
                ? 'bg-purple-100 border-purple-400 text-purple-700'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${markedForReview.has(currentQ.id) ? 'fill-current' : ''}`} />
            <span>{markedForReview.has(currentQ.id) ? 'Marked for Review' : 'Mark for Review'}</span>
          </button>

          {userAnswers[currentQ.id] && (
            <button
              onClick={handleClearResponse}
              className="text-xs text-rose-600 font-semibold hover:underline"
            >
              Clear Response
            </button>
          )}
        </div>
      </main>

      {/* Sticky Bottom Actions Bar */}
      <footer className="sticky bottom-0 z-30 bg-white border-t border-slate-200 p-3 shadow-lg">
        <div className="flex items-center justify-between space-x-2">
          {/* Previous Button */}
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
            <span>Prev</span>
          </button>

          {/* Save & Next / Next Button */}
          {currentIdx < questions.length - 1 ? (
            <button
              onClick={() => setCurrentIdx((prev) => prev + 1)}
              className="flex-1 bg-nurse-600 hover:bg-nurse-700 active:scale-95 text-white font-bold text-xs py-2.5 rounded-xl shadow-md shadow-nurse-600/30 flex items-center justify-center space-x-1"
            >
              <span>Save & Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => setShowSubmitConfirm(true)}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs py-2.5 rounded-xl shadow-md shadow-emerald-600/30 flex items-center justify-center space-x-1"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Submit Test</span>
            </button>
          )}

          {/* Quick Submit Button (if not on last question) */}
          {currentIdx < questions.length - 1 && (
            <button
              onClick={() => setShowSubmitConfirm(true)}
              className="px-3 py-2.5 rounded-xl font-bold text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 active:bg-emerald-100"
            >
              Submit
            </button>
          )}
        </div>
      </footer>

      {/* Question Palette Drawer / Modal */}
      {showPalette && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center">
          <div className="bg-white w-full max-w-md rounded-t-3xl p-5 shadow-2xl max-h-[80vh] flex flex-col animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-1.5">
                <Grid className="w-4 h-4 text-nurse-600" />
                <span>Question Palette</span>
              </h3>
              <button 
                onClick={() => setShowPalette(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Status Legend */}
            <div className="grid grid-cols-3 gap-2 my-3 text-[10px] font-semibold text-center">
              <div className="bg-emerald-50 text-emerald-800 p-2 rounded-xl border border-emerald-200">
                <span className="block font-black text-xs">{answeredCount}</span>
                Answered
              </div>
              <div className="bg-purple-50 text-purple-800 p-2 rounded-xl border border-purple-200">
                <span className="block font-black text-xs">{markedCount}</span>
                Review
              </div>
              <div className="bg-slate-50 text-slate-700 p-2 rounded-xl border border-slate-200">
                <span className="block font-black text-xs">{unattemptedCount}</span>
                Unattempted
              </div>
            </div>

            {/* Questions Numbers Grid */}
            <div className="overflow-y-auto py-2 grid grid-cols-5 gap-2.5 flex-1">
              {questions.map((q, idx) => {
                const isCurrent = currentIdx === idx;
                const isAnswered = !!userAnswers[q.id];
                const isMarked = markedForReview.has(q.id);

                let bgClass = "bg-slate-100 text-slate-700 border-slate-200";
                if (isAnswered) bgClass = "bg-emerald-600 text-white border-emerald-700";
                if (isMarked) bgClass = "bg-purple-600 text-white border-purple-700";

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentIdx(idx);
                      setShowPalette(false);
                    }}
                    className={`h-11 rounded-xl font-bold text-xs flex flex-col items-center justify-center border transition-all ${bgClass} ${
                      isCurrent ? 'ring-2 ring-offset-2 ring-nurse-600 scale-105' : ''
                    }`}
                  >
                    <span>Q{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                setShowPalette(false);
                setShowSubmitConfirm(true);
              }}
              className="mt-4 w-full bg-emerald-600 text-white py-3 rounded-2xl font-bold text-xs shadow-md shadow-emerald-600/30 flex items-center justify-center space-x-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Proceed to Submit Test</span>
            </button>
          </div>
        </div>
      )}

      {/* Submit Confirmation Dialog */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl border border-slate-100 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-base font-black text-slate-900">
                Submit Test Now?
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Aapka rank & detailed explanation test submit hote hi generate ho jayega.
              </p>
            </div>

            {/* Test Summary Box */}
            <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200 text-xs space-y-1.5 text-left">
              <div className="flex justify-between text-slate-600">
                <span>Total Questions:</span>
                <span className="font-bold text-slate-900">{questions.length}</span>
              </div>
              <div className="flex justify-between text-emerald-600">
                <span>Answered:</span>
                <span className="font-bold">{answeredCount}</span>
              </div>
              <div className="flex justify-between text-purple-600">
                <span>Marked for Review:</span>
                <span className="font-bold">{markedCount}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Unattempted:</span>
                <span className="font-bold">{unattemptedCount}</span>
              </div>
              <div className="flex justify-between text-slate-500 pt-1 border-t border-slate-200">
                <span>Time Remaining:</span>
                <span className="font-bold font-mono text-nurse-800">{formatTime(timeLeftSeconds)}</span>
              </div>
            </div>

            <div className="flex space-x-2 pt-1">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 font-bold text-xs text-slate-700 active:bg-slate-100"
              >
                Resume Test
              </button>
              <button
                onClick={handleFinalSubmit}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/30 active:scale-95"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
