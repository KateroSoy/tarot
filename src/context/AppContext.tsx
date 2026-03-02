import React, { createContext, useContext, useState, useEffect } from 'react';

type AppState = {
  hasCompletedOnboarding: boolean;
  hasLifetimeAccess: boolean;
  vibe: string;
  zodiac: string;
  journal: any[];
  streak: number;
  lastPullDate: string | null;
};

type AppContextType = {
  state: AppState;
  completeOnboarding: (vibe: string, zodiac: string) => void;
  unlockLifetime: () => void;
  addJournalEntry: (entry: any) => void;
  recordDailyPull: () => void;
};

const defaultState: AppState = {
  hasCompletedOnboarding: false,
  hasLifetimeAccess: false,
  vibe: 'Calm',
  zodiac: '',
  journal: [],
  streak: 0,
  lastPullDate: null,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('tarot_app_state');
    return saved ? JSON.parse(saved) : defaultState;
  });

  useEffect(() => {
    localStorage.setItem('tarot_app_state', JSON.stringify(state));
  }, [state]);

  const completeOnboarding = (vibe: string, zodiac: string) => {
    setState(s => ({ ...s, hasCompletedOnboarding: true, vibe, zodiac }));
  };

  const unlockLifetime = () => {
    setState(s => ({ ...s, hasLifetimeAccess: true }));
  };

  const addJournalEntry = (entry: any) => {
    setState(s => ({ ...s, journal: [entry, ...s.journal] }));
  };

  const recordDailyPull = () => {
    const today = new Date().toISOString().split('T')[0];
    setState(s => {
      let newStreak = s.streak;
      if (s.lastPullDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (s.lastPullDate === yesterday.toISOString().split('T')[0]) {
          newStreak += 1;
        } else {
          newStreak = 1;
        }
      }
      return { ...s, streak: newStreak, lastPullDate: today };
    });
  };

  return (
    <AppContext.Provider value={{ state, completeOnboarding, unlockLifetime, addJournalEntry, recordDailyPull }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
