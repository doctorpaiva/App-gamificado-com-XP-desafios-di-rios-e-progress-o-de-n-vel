import { useProgress } from '@/context/ProgressContext';
import { useState } from 'react';

export type DailyChallenge = {
  id: string;
  title: string;
  description: string;
  xp: number;
  completed: boolean;
};

const INITIAL_CHALLENGES: DailyChallenge[] = [
  {
    id: '1',
    title: 'Complete um desafio',
    description: 'Finalize qualquer desafio diário',
    xp: 20,
    completed: false,
  },
  {
    id: '2',
    title: 'Ganhe XP',
    description: 'Ganhe qualquer quantidade de XP',
    xp: 30,
    completed: false,
  },
  {
    id: '3',
    title: 'Suba de nível',
    description: 'Avance pelo menos 1 nível',
    xp: 50,
    completed: false,
  },
];

export function useDailyChallenges() {
  const [challenges, setChallenges] =
    useState<DailyChallenge[]>(INITIAL_CHALLENGES);

  const { addXp } = useProgress();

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

  return {
    challenges,
    completeChallenge,
  };
}
