import React from 'react';
import type { PomodoroSession } from '../types';

interface StatisticsProps {
  sessions: PomodoroSession[];
}

export const Statistics: React.FC<StatisticsProps> = ({ sessions }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todaySessions = sessions.filter(session => {
    const sessionDate = new Date(session.completedAt);
    sessionDate.setHours(0, 0, 0, 0);
    return sessionDate.getTime() === today.getTime();
  });

  const thisWeek = new Date();
  thisWeek.setDate(thisWeek.getDate() - 7);

  const weekSessions = sessions.filter(session => 
    new Date(session.completedAt) >= thisWeek
  );

  const completedSessions = sessions.filter(session => session.wasCompleted);
  const completedTodaySessions = todaySessions.filter(session => session.wasCompleted);
  const completedWeekSessions = weekSessions.filter(session => session.wasCompleted);

  const workSessions = completedSessions.filter(session => session.type === 'work');
  const workSessionsToday = completedTodaySessions.filter(session => session.type === 'work');
  const workSessionsWeek = completedWeekSessions.filter(session => session.type === 'work');

  const totalFocusTime = workSessions.reduce((total, session) => total + session.duration, 0);
  const todayFocusTime = workSessionsToday.reduce((total, session) => total + session.duration, 0);
  const weekFocusTime = workSessionsWeek.reduce((total, session) => total + session.duration, 0);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const completionRate = sessions.length > 0 
    ? Math.round((completedSessions.length / sessions.length) * 100)
    : 0;

  const todayCompletionRate = todaySessions.length > 0
    ? Math.round((completedTodaySessions.length / todaySessions.length) * 100)
    : 0;

  const stats = [
    {
      label: 'Total Sessions',
      value: sessions.length.toString(),
      subValue: `${completedSessions.length} completed`,
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
        </svg>
      ),
      color: 'text-blue-600 bg-blue-50',
    },
    {
      label: 'Total Focus Time',
      value: formatTime(totalFocusTime),
      subValue: `${workSessions.length} work sessions`,
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm4-3a1 1 0 00-1 1v1h2V4a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      ),
      color: 'text-red-600 bg-red-50',
    },
    {
      label: 'Today',
      value: todaySessions.length.toString(),
      subValue: formatTime(todayFocusTime),
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
        </svg>
      ),
      color: 'text-green-600 bg-green-50',
    },
    {
      label: 'This Week',
      value: weekSessions.length.toString(),
      subValue: formatTime(weekFocusTime),
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
        </svg>
      ),
      color: 'text-purple-600 bg-purple-50',
    },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Statistics</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm font-medium text-gray-600">{stat.label}</div>
              <div className="text-xs text-gray-500">{stat.subValue}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Completion Rate</h4>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Overall</span>
                <span className="text-sm font-bold text-gray-900">{completionRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${completionRate}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Today</span>
                <span className="text-sm font-bold text-gray-900">{todayCompletionRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${todayCompletionRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Session Breakdown</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-600">Work Sessions</span>
              </div>
              <span className="text-sm font-bold text-gray-900">{workSessions.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-600">Short Breaks</span>
              </div>
              <span className="text-sm font-bold text-gray-900">
                {completedSessions.filter(s => s.type === 'shortBreak').length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-600">Long Breaks</span>
              </div>
              <span className="text-sm font-bold text-gray-900">
                {completedSessions.filter(s => s.type === 'longBreak').length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {sessions.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No data yet</h3>
          <p className="text-gray-500">Start completing pomodoro sessions to see your statistics!</p>
        </div>
      )}
    </div>
  );
};