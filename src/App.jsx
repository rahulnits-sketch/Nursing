import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import HomeDashboard from './components/HomeDashboard';
import TestsListView from './components/TestsListView';
import TestTakingView from './components/TestTakingView';
import TestResultView from './components/TestResultView';
import DetailedSolutionView from './components/DetailedSolutionView';
import LeaderboardView from './components/LeaderboardView';
import HighYieldNotesView from './components/HighYieldNotesView';

import { mockQuestions, mockTestSeriesList } from './data/mockQuestions';
import { calculateRankStats } from './data/mockLeaderboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [activeTest, setActiveTest] = useState(null);
  const [lastResult, setLastResult] = useState(null);

  // Load last result from localStorage if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem('nurse_sathi_last_result');
      if (saved) {
        setLastResult(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleStartTest = (test = mockTestSeriesList[0]) => {
    setActiveTest(test);
    setCurrentScreen('test-taking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitTest = () => {
    setActiveTest(null);
    setCurrentScreen('home');
  };

  const handleSubmitTest = ({ answers, marked, timeSpentSeconds }) => {
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    mockQuestions.forEach((q) => {
      const studentAns = answers[q.id];
      if (!studentAns) {
        unattemptedCount++;
      } else if (studentAns === q.correctAnswer) {
        correctCount++;
      } else {
        incorrectCount++;
      }
    });

    const negPerMistake = activeTest?.negativeMarking || 0.33;
    const rawScore = (correctCount * 1.0) - (incorrectCount * negPerMistake);
    const score = Math.max(0, rawScore);
    const attemptedCount = correctCount + incorrectCount;
    const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

    // Calculate All-India Rank
    const rankStats = calculateRankStats(score, mockQuestions.length, activeTest?.attemptsCount || 1420);

    const resultPayload = {
      test: activeTest,
      answers,
      marked,
      correctCount,
      incorrectCount,
      unattemptedCount,
      totalMarks: mockQuestions.length,
      score,
      accuracy,
      rankStats,
      timeSpentSeconds,
      completedAt: new Date().toISOString()
    };

    setLastResult(resultPayload);
    try {
      localStorage.setItem('nurse_sathi_last_result', JSON.stringify(resultPayload));
    } catch (e) {}

    setCurrentScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (screenId) => {
    setCurrentScreen(screenId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Top Header (hidden during active test for full focus) */}
      {currentScreen !== 'test-taking' && (
        <Header 
          currentScreen={currentScreen} 
          onNavigate={handleNavigate} 
        />
      )}

      {/* Screen Views */}
      <main className="flex-1">
        {currentScreen === 'home' && (
          <HomeDashboard 
            onStartTest={handleStartTest} 
            onNavigate={handleNavigate} 
            lastResult={lastResult} 
            mockTests={mockTestSeriesList} 
          />
        )}

        {currentScreen === 'tests' && (
          <TestsListView 
            onStartTest={handleStartTest} 
            lastResult={lastResult}
            onViewSolutions={() => handleNavigate('solutions')}
          />
        )}

        {currentScreen === 'test-taking' && (
          <TestTakingView 
            test={activeTest || mockTestSeriesList[0]} 
            questions={mockQuestions} 
            onSubmitTest={handleSubmitTest} 
            onExitTest={handleExitTest} 
          />
        )}

        {currentScreen === 'result' && lastResult && (
          <TestResultView 
            result={lastResult} 
            onViewSolutions={() => handleNavigate('solutions')} 
            onViewLeaderboard={() => handleNavigate('leaderboard')} 
            onReattempt={() => handleStartTest(lastResult.test)} 
            onGoHome={() => handleNavigate('home')} 
          />
        )}

        {currentScreen === 'solutions' && (
          <DetailedSolutionView 
            questions={mockQuestions} 
            userAnswers={lastResult?.answers || {}} 
            onBackToResult={() => handleNavigate('result')} 
            onGoHome={() => handleNavigate('home')} 
          />
        )}

        {currentScreen === 'leaderboard' && (
          <LeaderboardView 
            lastResult={lastResult} 
            onGoHome={() => handleNavigate('home')} 
          />
        )}

        {currentScreen === 'notes' && (
          <HighYieldNotesView 
            onStartTest={handleStartTest} 
            mockTests={mockTestSeriesList} 
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation */}
      <BottomNav 
        currentScreen={currentScreen} 
        onNavigate={handleNavigate} 
        hasActiveTest={!!activeTest} 
        isResultAvailable={!!lastResult} 
      />
    </div>
  );
}
