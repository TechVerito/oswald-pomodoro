export interface PomodoroSession {
  id: string;
  type: 'work' | 'shortBreak' | 'longBreak';
  duration: number;
  completedAt: Date;
  wasCompleted: boolean;
}

export interface TimerSettings {
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;
  autoStartBreaks: boolean;
  autoStartWork: boolean;
}

export interface TimerState {
  timeRemaining: number;
  isRunning: boolean;
  currentSessionType: 'work' | 'shortBreak' | 'longBreak';
  sessionCount: number;
  completedSessions: number;
}

export type SessionType = 'work' | 'shortBreak' | 'longBreak';