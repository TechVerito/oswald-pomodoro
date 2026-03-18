import React from 'react';

interface SessionCounterProps {
  sessionCount: number;
  sessionType: 'work' | 'shortBreak' | 'longBreak';
  completedSessions: number;
}

export const SessionCounter: React.FC<SessionCounterProps> = ({
  sessionCount,
  sessionType,
  completedSessions,
}) => {
  const getSessionTypeLabel = () => {
    switch (sessionType) {
      case 'work':
        return 'Work Session';
      case 'shortBreak':
        return 'Short Break';
      case 'longBreak':
        return 'Long Break';
      default:
        return 'Work Session';
    }
  };

  const getSessionIcon = () => {
    switch (sessionType) {
      case 'work':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm4-3a1 1 0 00-1 1v1h2V4a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'shortBreak':
      case 'longBreak':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getSessionColor = () => {
    switch (sessionType) {
      case 'work':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'shortBreak':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'longBreak':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default:
        return 'text-red-600 bg-red-50 border-red-200';
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 mb-8">
      <div className={`flex items-center gap-3 px-6 py-3 rounded-full border-2 ${getSessionColor()}`}>
        {getSessionIcon()}
        <span className="text-lg font-semibold">
          {getSessionTypeLabel()}
        </span>
      </div>
      
      <div className="flex items-center gap-8 text-gray-600">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-gray-800">{sessionCount}</span>
          <span className="text-sm font-medium">Current Session</span>
        </div>
        
        <div className="w-px h-12 bg-gray-300"></div>
        
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-gray-800">{completedSessions}</span>
          <span className="text-sm font-medium">Completed Today</span>
        </div>
      </div>
    </div>
  );
};