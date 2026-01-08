export type DailyChallenge = {
  id: string;
  title: string;
  description: string;
  xp: number;
};

export const DAILY_CHALLENGES: DailyChallenge[] = [
  {
    id: 'study_10',
    title: 'Estudo rápido',
    description: 'Estude por pelo menos 10 minutos',
    xp: 30,
  },
  {
    id: 'study_30',
    title: 'Foco total',
    description: 'Estude por 30 minutos',
    xp: 80,
  },
  {
    id: 'open_app',
    title: 'Constância',
    description: 'Abrir o app hoje',
    xp: 20,
  },
];
