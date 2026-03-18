import React from 'react';
import { Navigation } from '../components/Navigation';
import { TimerDisplay } from '../components/TimerDisplay';
import { TimerControls } from '../components/TimerControls';
import { SessionCounter } from '../components/SessionCounter';
import { useTimer } from '../hooks/useTimer';

export const Timer: React.FC = () => {
  const {
    timerState,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
    resetAll,
    formatTime,
    getProgress,
  } = useTimer();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Pomodoro Timer</h1>
          <p className="text-gray-600">Stay focused and productive with the Pomodoro Technique</p>
        </div>

        <div className="flex flex-col items-center">
          <SessionCounter
            sessionCount={timerState.sessionCount}
            sessionType={timerState.currentSessionType}
            completedSessions={timerState.completedSessions}
          />

          <TimerDisplay
            timeRemaining={timerState.timeRemaining}
            formatTime={formatTime}
            progress={getProgress()}
            sessionType={timerState.currentSessionType}
          />

          <TimerControls
            isRunning={timerState.isRunning}
            onStart={startTimer}
            onPause={pauseTimer}
            onReset={resetTimer}
            onSkip={skipSession}
            sessionType={timerState.currentSessionType}
          />

          <div className="mt-8">
            <button
              onClick={resetAll}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              Reset All Sessions
            </button>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm4-3a1 1 0 00-1 1v1h2V4a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Work</h3>
              <p className="text-sm text-gray-600">Focus on your task for 25 minutes without distractions</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Short Break</h3>
              <p className="text-sm text-gray-600">Take a 5-minute break to recharge and relax</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Long Break</h3>
              <p className="text-sm text-gray-600">After 4 work sessions, take a longer 15-minute break</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};