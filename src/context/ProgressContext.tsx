import React, {
  createContext,
  ReactNode,
  useContext,
  useState,
} from 'react';

import { BADGES } from '@/constants/badges';


/* =======================
   TIPOS
======================= */

type Progress = {
  xp: number;
  level: number;
  badges: string[];
};

type ProgressContextData = {
  xp: number;
  level: number;
  badges: string[];
  addXp: (amount: number) => void;
};

/* =======================
   CONTEXTO
======================= */

const ProgressContext = createContext<
  ProgressContextData | undefined
>(undefined);

/* =======================
   UTIL
======================= */

function xpForNextLevel(level: number) {
  return level * 100;
}

/* =======================
   PROVIDER
======================= */

export function ProgressProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [progress, setProgress] = useState<Progress>({
    xp: 0,
    level: 1,
    badges: [],
  });

  function addXp(amount: number) {
    setProgress(prev => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let newBadges = [...prev.badges];

      while (newXp >= xpForNextLevel(newLevel)) {
        newXp -= xpForNextLevel(newLevel);
        newLevel += 1;
      }

      BADGES.forEach(badge => {
        const alreadyUnlocked = newBadges.includes(badge.id);

        if (
          !alreadyUnlocked &&
          newLevel >= badge.requiredLevel
        ) {
          newBadges.push(badge.id);
        }
      });

      return {
        xp: newXp,
        level: newLevel,
        badges: newBadges,
      };
    });
  }

  return (
    <ProgressContext.Provider
      value={{
        xp: progress.xp,
        level: progress.level,
        badges: progress.badges,
        addXp,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

/* =======================
   HOOK
======================= */

export function useProgress() {
  const context = useContext(ProgressContext);

  if (!context) {
    throw new Error(
      'useProgress must be used within ProgressProvider'
    );
  }

  return context;
}
