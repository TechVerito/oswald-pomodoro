import { useState, useEffect, useCallback, useRef } from 'react';
import type { TimerState, SessionType, PomodoroSession } from '../types';
import { useSettings } from './useSettings';
import { saveSession } from '../utils/storage';

export const useTimer = () => {
  const { settings } = useSettings();
  const intervalRef = useRef<number | null>(null);
  
  const [timerState, setTimerState] = useState<TimerState>({
    timeRemaining: settings.workDuration * 60,
    isRunning: false,
    currentSessionType: 'work',
    sessionCount: 1,
    completedSessions: 0,
  });

  const getDurationForSessionType = useCallback((type: SessionType): number => {
    switch (type) {
      case 'work':
        return settings.workDuration * 60;
      case 'shortBreak':
        return settings.shortBreakDuration * 60;
      case 'longBreak':
        return settings.longBreakDuration * 60;
      default:
        return settings.workDuration * 60;
    }
  }, [settings]);

  const getNextSessionType = useCallback((currentType: SessionType, sessionCount: number): SessionType => {
    if (currentType === 'work') {
      return sessionCount % settings.longBreakInterval === 0 ? 'longBreak' : 'shortBreak';
    }
    return 'work';
  }, [settings.longBreakInterval]);

  const completeSession = useCallback(() => {
    const session: PomodoroSession = {
      id: Date.now().toString(),
      type: timerState.currentSessionType,
      duration: getDurationForSessionType(timerState.currentSessionType),
      completedAt: new Date(),
      wasCompleted: true,
    };
    
    saveSession(session);
    
    setTimerState(prev => ({
      ...prev,
      completedSessions: prev.completedSessions + 1,
    }));
  }, [timerState.currentSessionType, getDurationForSessionType]);

  const switchToNextSession = useCallback(() => {
    const nextType = getNextSessionType(timerState.currentSessionType, timerState.sessionCount);
    const nextDuration = getDurationForSessionType(nextType);
    
    setTimerState(prev => ({
      ...prev,
      currentSessionType: nextType,
      timeRemaining: nextDuration,
      sessionCount: nextType === 'work' ? prev.sessionCount + 1 : prev.sessionCount,
      isRunning: (nextType === 'work' && settings.autoStartWork) || 
                 (nextType !== 'work' && settings.autoStartBreaks),
    }));
  }, [timerState.currentSessionType, timerState.sessionCount, getNextSessionType, getDurationForSessionType, settings]);

  const startTimer = useCallback(() => {
    setTimerState(prev => ({ ...prev, isRunning: true }));
  }, []);

  const pauseTimer = useCallback(() => {
    setTimerState(prev => ({ ...prev, isRunning: false }));
  }, []);

  const resetTimer = useCallback(() => {
    setTimerState(prev => ({
      ...prev,
      timeRemaining: getDurationForSessionType(prev.currentSessionType),
      isRunning: false,
    }));
  }, [getDurationForSessionType]);

  const skipSession = useCallback(() => {
    completeSession();
    switchToNextSession();
  }, [completeSession, switchToNextSession]);

  const resetAll = useCallback(() => {
    setTimerState({
      timeRemaining: settings.workDuration * 60,
      isRunning: false,
      currentSessionType: 'work',
      sessionCount: 1,
      completedSessions: 0,
    });
  }, [settings.workDuration]);

  useEffect(() => {
    if (timerState.isRunning && timerState.timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimerState(prev => ({
          ...prev,
          timeRemaining: prev.timeRemaining - 1,
        }));
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timerState.isRunning, timerState.timeRemaining]);

  useEffect(() => {
    if (timerState.timeRemaining === 0 && timerState.isRunning) {
      completeSession();
      switchToNextSession();
    }
  }, [timerState.timeRemaining, timerState.isRunning, completeSession, switchToNextSession]);

  useEffect(() => {
    if (!timerState.isRunning) {
      setTimerState(prev => ({
        ...prev,
        timeRemaining: getDurationForSessionType(prev.currentSessionType),
      }));
    }
  }, [settings, getDurationForSessionType, timerState.isRunning]);

  const formatTime = useCallback((seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }, []);

  const getProgress = useCallback((): number => {
    const totalDuration = getDurationForSessionType(timerState.currentSessionType);
    return ((totalDuration - timerState.timeRemaining) / totalDuration) * 100;
  }, [timerState.currentSessionType, timerState.timeRemaining, getDurationForSessionType]);

  return {
    timerState,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
    resetAll,
    formatTime,
    getProgress,
  };
};