export type Badge = {
  id: string;
  title: string;
  description: string;
  icon: string;
  requiredLevel: number;
};

export const BADGES: Badge[] = [
  {
    id: 'starter',
    title: 'Iniciante',
    description: 'Alcançou o nível 2',
    icon: '🥉',
    requiredLevel: 2,
  },
  {
    id: 'student',
    title: 'Estudioso',
    description: 'Alcançou o nível 5',
    icon: '🥈',
    requiredLevel: 5,
  },
  {
    id: 'expert',
    title: 'Especialista',
    description: 'Alcançou o nível 10',
    icon: '🥇',
    requiredLevel: 10,
  },
];
