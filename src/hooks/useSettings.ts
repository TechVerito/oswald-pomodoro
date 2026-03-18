import { useState, useEffect, useCallback } from 'react';
import type { TimerSettings } from '../types';
import { getSettings, saveSettings, resetSettings } from '../utils/storage';

export const useSettings = () => {
  const [settings, setSettings] = useState<TimerSettings>(getSettings());

  const updateSettings = useCallback((newSettings: Partial<TimerSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    saveSettings(updatedSettings);
  }, [settings]);

  const resetToDefaults = useCallback(() => {
    resetSettings();
    const defaultSettings = getSettings();
    setSettings(defaultSettings);
  }, []);

  useEffect(() => {
    const loadedSettings = getSettings();
    setSettings(loadedSettings);
  }, []);

  return {
    settings,
    updateSettings,
    resetToDefaults,
  };
};