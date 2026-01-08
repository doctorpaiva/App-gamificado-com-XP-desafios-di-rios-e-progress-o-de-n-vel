import { useProgress } from '@/context/ProgressContext';
import { useState } from 'react';

export type DailyChallenge = {
  id: string;
  title: string;
  xp: number;
  completed: boolean;
};

const DAILY_CHALLENGES: DailyChallenge[] = [
  {
    id: 'xp_10',
    title: 'Ganhe 10 XP',
    xp: 10,
    completed: false,
  },
  {
    id: 'xp_50',
    title: 'Ganhe 50 XP',
    xp: 50,
    completed: false,
  },
  {
    id: 'login',
    title: 'Abrir o app hoje',
    xp: 5,
    completed: false,
  },
];

export function useDailyChallenges() {
  const { addXp } = useProgress();

  const [challenges, setChallenges] =
    useState<DailyChallenge[]>(DAILY_CHALLENGES);

  function completeChallenge(id: string) {
    setChallenges(prev =>
      prev.map(challenge => {
        if (challenge.id === id && !challenge.completed) {
          addXp(challenge.xp);

          return {
            ...challenge,
            completed: true,
          };
        }
        return challenge;
      })
    );
  }

  function resetChallenges() {
    setChallenges(DAILY_CHALLENGES);
  }

  return {
    challenges,
    completeChallenge,
    resetChallenges,
  };
}
