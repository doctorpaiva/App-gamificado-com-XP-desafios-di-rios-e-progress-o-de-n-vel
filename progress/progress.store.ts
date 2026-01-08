import { createContext, useContext, useState } from 'react';
import { ProgressData } from './progress.types';
import { calculateLevel } from './progress.utils';

type ProgressContextType = {
  progress: ProgressData;
  addXP: (amount: number) => void;
  completeCase: () => void;
  completeModule: () => void;
};

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressData>({
    xp: 0,
    level: 1,
    completedCases: 0,
    completedModules: 0,
  });

  function addXP(amount: number) {
    setProgress(prev => {
      const newXP = prev.xp + amount;
      return {
        ...prev,
        xp: newXP,
        level: calculateLevel(newXP),
      };
    });
  }

  function completeCase() {
    setProgress(prev => ({
      ...prev,
      completedCases: prev.completedCases + 1,
    }));
    addXP(50);
  }

  function completeModule() {
    setProgress(prev => ({
      ...prev,
      completedModules: prev.completedModules + 1,
    }));
    addXP(30);
  }

  return (
    <ProgressContext.Provider
      value={{ progress, addXP, completeCase, completeModule }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress deve ser usado dentro de ProgressProvider');
  }
  return context;
}
