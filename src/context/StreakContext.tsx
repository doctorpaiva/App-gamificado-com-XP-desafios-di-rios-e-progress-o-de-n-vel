import React, {
    createContext,
    ReactNode,
    useContext,
    useState,
} from 'react';

type StreakContextData = {
  streak: number;
  lastCompletedDate: string | null;
  registerToday: () => boolean;
};

const StreakContext = createContext<
  StreakContextData | undefined
>(undefined);

function todayString() {
  return new Date().toISOString().split('T')[0];
}

export function StreakProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [streak, setStreak] = useState(0);
  const [lastCompletedDate, setLastCompletedDate] =
    useState<string | null>(null);

  function registerToday() {
    const today = todayString();

    if (lastCompletedDate === today) {
      return false; // já contou hoje
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayStr = yesterday
      .toISOString()
      .split('T')[0];

    if (lastCompletedDate === yesterdayStr) {
      setStreak(prev => prev + 1);
    } else {
      setStreak(1);
    }

    setLastCompletedDate(today);
    return true;
  }

  return (
    <StreakContext.Provider
      value={{
        streak,
        lastCompletedDate,
        registerToday,
      }}
    >
      {children}
    </StreakContext.Provider>
  );
}

export function useStreak() {
  const context = useContext(StreakContext);

  if (!context) {
    throw new Error(
      'useStreak must be used within StreakProvider'
    );
  }

  return context;
}
