import React, { useState, useEffect } from 'react';
import { Navigation } from '../components/Navigation';
import { SessionList } from '../components/SessionList';
import { Statistics } from '../components/Statistics';
import type { PomodoroSession } from '../types';
import { getSessions, clearSessions } from '../utils/storage';

export const History: React.FC = () => {
  const [sessions, setSessions] = useState<PomodoroSession[]>([]);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    const loadSessions = () => {
      const loadedSessions = getSessions();
      setSessions(loadedSessions);
    };

    loadSessions();
    
    const interval = setInterval(loadSessions, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleClearHistory = () => {
    clearSessions();
    setSessions([]);
    setShowClearConfirm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Session History</h1>
            <p className="text-gray-600">Track your productivity and view completed sessions</p>
          </div>
          
          {sessions.length > 0 && (
            <div className="flex items-center gap-3">
              {!showClearConfirm ? (
                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 border border-red-300 rounded-lg transition-colors duration-200"
                >
                  Clear History
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Are you sure?</span>
                  <button
                    onClick={handleClearHistory}
                    className="px-3 py-1 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors duration-200"
                  >
                    Yes, Clear
                  </button>
                  <button
                    onClick={() => setShowClearConfirm(false)}
                    className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-8">
          <Statistics sessions={sessions} />
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <SessionList sessions={sessions} />
          </div>
        </div>
      </div>
    </div>
  );
};