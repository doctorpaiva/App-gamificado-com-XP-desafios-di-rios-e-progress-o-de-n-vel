import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from 'react';

import { DAILY_CHALLENGES, DailyChallenge } from '@/challenges/dailyChallenges';
import { useProgress } from '@/context/ProgressContext';

type ChallengeContextData = {
  challenges: DailyChallenge[];
  completed: string[];
  completeChallenge: (id: string) => void;
};

const ChallengeContext = createContext<ChallengeContextData | null>(null);

function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}

export function ChallengeProvider({ children }: { children: ReactNode }) {
  const { addXp } = useProgress();

  const [challenges, setChallenges] = useState<DailyChallenge[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [dayKey, setDayKey] = useState(getTodayKey());

  useEffect(() => {
    const today = getTodayKey();

    if (today !== dayKey) {
      setDayKey(today);
      setCompleted([]);
      setChallenges(DAILY_CHALLENGES);
    }
  }, []);

  useEffect(() => {
    setChallenges(DAILY_CHALLENGES);
  }, []);

  function completeChallenge(id: string) {
    if (completed.includes(id)) return;

    const challenge = challenges.find(c => c.id === id);
    if (!challenge) return;

    addXp(challenge.xp);
    setCompleted(prev => [...prev, id]);
  }

  return (
    <ChallengeContext.Provider
      value={{
        challenges,
        completed,
        completeChallenge,
      }}
    >
      {children}
    </ChallengeContext.Provider>
  );
}

export function useChallenges() {
  const context = useContext(ChallengeContext);
  if (!context) {
    throw new Error(
      'useChallenges must be used within ChallengeProvider'
    );
  }
  return context;
}
