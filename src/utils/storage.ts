import type { PomodoroSession, TimerSettings } from '../types';

const SESSIONS_KEY = 'pomodoro-sessions';
const SETTINGS_KEY = 'pomodoro-settings';

const defaultSettings: TimerSettings = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartWork: false,
};

export const getSessions = (): PomodoroSession[] => {
  try {
    const stored = localStorage.getItem(SESSIONS_KEY);
    if (!stored) return [];
    
    const sessions = JSON.parse(stored);
    return sessions.map((session: any) => ({
      ...session,
      completedAt: new Date(session.completedAt),
    }));
  } catch (error) {
    console.error('Error loading sessions:', error);
    return [];
  }
};

export const saveSession = (session: PomodoroSession): void => {
  try {
    const sessions = getSessions();
    sessions.push(session);
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  } catch (error) {
    console.error('Error saving session:', error);
  }
};

export const clearSessions = (): void => {
  try {
    localStorage.removeItem(SESSIONS_KEY);
  } catch (error) {
    console.error('Error clearing sessions:', error);
  }
};

export const getSettings = (): TimerSettings => {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (!stored) return defaultSettings;
    
    return { ...defaultSettings, ...JSON.parse(stored) };
  } catch (error) {
    console.error('Error loading settings:', error);
    return defaultSettings;
  }
};

export const saveSettings = (settings: TimerSettings): void => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
  }
};

export const resetSettings = (): void => {
  try {
    localStorage.removeItem(SETTINGS_KEY);
  } catch (error) {
    console.error('Error resetting settings:', error);
  }
};