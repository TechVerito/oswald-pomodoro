import React from 'react';

interface TimerDisplayProps {
  timeRemaining: number;
  formatTime: (seconds: number) => string;
  progress: number;
  sessionType: 'work' | 'shortBreak' | 'longBreak';
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  timeRemaining,
  formatTime,
  progress,
  sessionType,
}) => {
  const getSessionColor = () => {
    switch (sessionType) {
      case 'work':
        return 'text-red-500';
      case 'shortBreak':
        return 'text-green-500';
      case 'longBreak':
        return 'text-blue-500';
      default:
        return 'text-red-500';
    }
  };

  const getProgressColor = () => {
    switch (sessionType) {
      case 'work':
        return 'stroke-red-500';
      case 'shortBreak':
        return 'stroke-green-500';
      case 'longBreak':
        return 'stroke-blue-500';
      default:
        return 'stroke-red-500';
    }
  };

  const getSessionLabel = () => {
    switch (sessionType) {
      case 'work':
        return 'Work';
      case 'shortBreak':
        return 'Short Break';
      case 'longBreak':
        return 'Long Break';
      default:
        return 'Work';
    }
  };

  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-80 h-80">
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox="0 0 280 280"
        >
          <circle
            cx="140"
            cy="140"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200"
          />
          <circle
            cx="140"
            cy="140"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`transition-all duration-1000 ease-linear ${getProgressColor()}`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className={`text-6xl font-bold font-mono ${getSessionColor()}`}>
            {formatTime(timeRemaining)}
          </div>
          <div className={`text-lg font-medium mt-2 ${getSessionColor()}`}>
            {getSessionLabel()}
          </div>
        </div>
      </div>
    </div>
  );
};