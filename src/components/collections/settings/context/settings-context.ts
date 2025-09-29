import { useContext, createContext } from 'react';

// ----------------------------------------------------------------------

interface SettingsContextType {
  // Settings state
  themeDirection: 'ltr' | 'rtl';
  themeMode: 'light' | 'dark';
  themeColorPresets: string;
  themeLayout: string;
  themeStretch: boolean;
  themeContrast: 'default' | 'bold';
  // UI state
  open: boolean;
  canReset: boolean;
  // Methods
  onUpdate: (name: string, value: unknown) => void;
  onReset: () => void;
  onClose: () => void;
}

const defaultSettings: SettingsContextType = {
  themeDirection: 'ltr',
  themeMode: 'light',
  themeColorPresets: 'default',
  themeLayout: 'vertical',
  themeStretch: false,
  themeContrast: 'default',
  open: false,
  canReset: false,
  onUpdate: () => {},
  onReset: () => {},
  onClose: () => {},
};

export const SettingsContext = createContext<SettingsContextType>(defaultSettings);

export const useSettingsContext = (): SettingsContextType => {
  const context = useContext(SettingsContext);

  if (!context) throw new Error('useSettingsContext must be use inside SettingsProvider');

  return context;
};
